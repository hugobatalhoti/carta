/* O corredor começa no escuro. [Lumos] troca o cursor por uma varinha acesa.
   A luz é calculada sobre um mapa de relevo do corredor: molduras, telas e placas
   pegam luz pelo volume e fazem sombra. O que foi visto fica na penumbra; com 90%
   da tela iluminada, o corredor acende. Teclado e movimento reduzido já veem aceso. */
(function () {
  const secao = document.querySelector("#quadros");
  if (!secao) return;
  const raiz = document.documentElement;
  const canvas = secao.querySelector(".luz");
  const botao = secao.querySelector(".acender");
  const varinha = document.querySelector(".varinha");
  const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
  let estado = "apagado", L = 0, A = 0, rodando = false, revelar = 0, forca = 0, ultimo = 0;
  const alvo = { x: 0, y: 0, ligado: false }, luz = { x: 0, y: 0 }, anterior = { x: null, y: 0 };

  // os botões flutuantes saem do caminho enquanto o corredor ou o chapéu estão na tela
  const naTela = new Set();
  const vigia = new IntersectionObserver((es) => {
    es.forEach((e) => (e.isIntersecting ? naTela.add(e.target) : naTela.delete(e.target)));
    raiz.classList.toggle("na-selecao", naTela.size > 0);
  }, { threshold: 0.35 });
  [secao, document.querySelector("#selecao")].forEach((e) => e && vigia.observe(e));

  const acordarTodos = () => window.Corredor && window.Corredor.retratos.forEach((r) => r.acordar(true));
  const telas = [...secao.querySelectorAll(".tela-quadro")];
  // antes do Lumos, os quadros não respondem
  const travar = (sim) => telas.forEach((b) => (b.tabIndex = sim ? -1 : 0));

  function aceso(imediato) {
    estado = "aceso";
    travar(false);
    secao.classList.remove("apagada", "com-varinha");
    secao.classList.add("acesa");
    varinha.classList.remove("visivel");
    botao.hidden = true;
    if (imediato) { canvas.hidden = true; revelar = 1; }
    else acordar();
  }

  if (parado || !gl) { aceso(true); return; }
  secao.classList.add("apagada");
  travar(true);

  /* ---------- shader ---------- */
  const VERT = "attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }";
  const FRAG = `
    precision highp float;
    uniform sampler2D relevo, memoria;
    uniform vec2 tela, ponta;             // tamanho em px da seção e posição da luz
    uniform float escala, raio, forca, tempo, revelar;

    float sorte(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
    float ruido(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(sorte(i), sorte(i + vec2(1, 0)), f.x), mix(sorte(i + vec2(0, 1)), sorte(i + vec2(1, 1)), f.x), f.y);
    }
    float nevoa(vec2 p) {
      float v = 0.0, a = 0.5;
      for (int i = 0; i < 4; i++) { v += a * ruido(p); p = p * 2.03 + 7.1; a *= 0.5; }
      return v;
    }
    float alto(vec2 px) { return texture2D(relevo, px / tela).r; }

    void main() {
      vec2 px = vec2(gl_FragCoord.x, tela.y * escala - gl_FragCoord.y) / escala;
      float h = alto(px);
      // inclinação da superfície, tirada do relevo
      vec2 g = vec2(alto(px + vec2(2.5, 0.0)) - alto(px - vec2(2.5, 0.0)), alto(px + vec2(0.0, 2.5)) - alto(px - vec2(0.0, 2.5)));
      vec3 n = normalize(vec3(-g * 7.0, 1.0));

      vec2 fumaca = vec2(nevoa(px * 0.011 + vec2(tempo * 0.22, -tempo * 0.34)), nevoa(px * 0.011 + vec2(-tempo * 0.27, tempo * 0.18) + 19.0)) - 0.47;
      vec2 ate = ponta - px;
      float d = length(ate + fumaca * raio * 0.75);
      float queda = smoothstep(raio * 1.28, raio * 0.05, d);
      queda *= queda * (3.0 - 2.0 * queda) * 0.35 + queda * 0.65;
      vec3 l = normalize(vec3(ate, raio * 0.42 - h * 40.0));
      float lambert = max(0.0, dot(n, l));

      // sombra: anda em direção à ponta da varinha procurando algo mais alto no caminho
      float sombra = 1.0;
      for (int i = 1; i <= 7; i++) {
        float k = (float(i) - sorte(px)) * 4.5;
        float sobe = alto(px + normalize(ate + 0.001) * k) - h - k * 0.0075;
        sombra = min(sombra, 1.0 - clamp(sobe * 3.2, 0.0, 0.8));
      }

      sombra = mix(1.0, sombra, smoothstep(14.0, 70.0, length(ate)));

      float viva = queda * (0.28 + 1.15 * lambert) * sombra * forca;
      // o que já foi visto fica na penumbra, com as bordas desfeitas
      float visto = texture2D(memoria, (px + fumaca * 70.0) / tela).r;
      float penumbra = visto * 0.34 * (0.5 + 0.75 * max(0.0, dot(n, normalize(vec3(-0.45, -0.55, 0.7)))));
      float claro = max(viva, penumbra);
      claro = mix(claro, 1.0, revelar);

      // brilho nas quinas, o dourado do fogo e a névoa que a luz atravessa
      float quina = pow(max(0.0, dot(reflect(-l, n), vec3(0.0, 0.0, 1.0))), 22.0) * smoothstep(0.35, 0.8, h) * queda * sombra * forca;
      float bruma = nevoa(px * 0.0065 + vec2(tempo * 0.05, -tempo * 0.16) + fumaca * 1.6);
      float perto = smoothstep(raio * 0.95, 0.0, length(ate + fumaca * raio * 1.4));
      vec3 soma = vec3(1.0, 0.74, 0.40) * quina * 0.55
                + vec3(1.0, 0.66, 0.30) * queda * forca * 0.055
                + vec3(0.86, 0.80, 0.72) * smoothstep(0.38, 0.78, bruma) * perto * forca * 0.17
                + vec3(1.0, 0.90, 0.68) * exp(-length(ate) / 20.0) * forca * 0.55;
      soma *= 1.0 - revelar;
      float escuro = 1.0 - clamp(claro, 0.0, 1.0);
      gl_FragColor = vec4(soma, escuro * 0.985);
    }`;

  const programa = gl.createProgram();
  [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]].forEach(([tipo, fonte]) => {
    const s = gl.createShader(tipo);
    gl.shaderSource(s, fonte);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s));
    gl.attachShader(programa, s);
  });
  gl.linkProgram(programa);
  gl.useProgram(programa);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(gl.getAttribLocation(programa, "p"));
  gl.vertexAttribPointer(gl.getAttribLocation(programa, "p"), 2, gl.FLOAT, false, 0, 0);
  const u = {};
  ["relevo", "memoria", "tela", "ponta", "escala", "raio", "forca", "tempo", "revelar"].forEach((n) => (u[n] = gl.getUniformLocation(programa, n)));
  gl.uniform1i(u.relevo, 0);
  gl.uniform1i(u.memoria, 1);
  const textura = (unidade) => {
    gl.activeTexture(gl.TEXTURE0 + unidade);
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(([a, b]) => gl.texParameteri(gl.TEXTURE_2D, a, b));
    return t;
  };
  textura(0);
  textura(1);

  /* ---------- o relevo do corredor, desenhado a partir da própria página ---------- */
  const mapa = document.createElement("canvas");
  const memo = document.createElement("canvas");
  const MEMO = 5;                      // a lembrança não precisa de resolução
  let grupos = [];

  function desenharRelevo() {
    const s = secao.getBoundingClientRect();
    mapa.width = Math.round(L / 2);
    mapa.height = Math.round(A / 2);
    const g = mapa.getContext("2d");
    g.scale(0.5, 0.5);
    g.fillStyle = "#2a2a2a";
    g.fillRect(0, 0, L, A);
    // lambris: ripas de madeira em relevo, com o friso em cima
    for (let x = 0; x < L; x += 84) {
      const gr = g.createLinearGradient(x, 0, x + 84, 0);
      gr.addColorStop(0, "#161616");
      gr.addColorStop(0.07, "#363636");
      gr.addColorStop(0.5, "#2e2e2e");
      gr.addColorStop(0.93, "#363636");
      gr.addColorStop(1, "#161616");
      g.fillStyle = gr;
      g.fillRect(x, 0, 84, A);
    }
    for (let i = 0; i < (L * A) / 900; i++) {          // veios e imperfeições
      g.fillStyle = Math.random() < 0.5 ? "rgba(255,255,255,.05)" : "rgba(0,0,0,.09)";
      g.fillRect(Math.random() * L, Math.random() * A, 1.5, 8 + Math.random() * 40);
    }
    const caixa = (e) => { const r = e.getBoundingClientRect(); return [r.left - s.left, r.top - s.top, r.width, r.height]; };
    secao.querySelectorAll(".quadro").forEach((q) => {
      const tela = q.querySelector(".tela-quadro"), moldura = q.querySelector(".moldura"), pintura = q.querySelector("canvas"), placa = q.querySelector("figcaption");
      const [x, y, w, h] = caixa(tela);
      g.shadowColor = "rgba(0,0,0,.7)";
      g.shadowBlur = 22;
      g.shadowOffsetY = 14;
      g.fillStyle = "#555";
      g.fillRect(x + w * 0.04, y + h * 0.035, w * 0.92, h * 0.93);
      g.shadowColor = "transparent";
      const [px, py, pw, ph] = caixa(pintura);
      g.fillStyle = "#4a4a4a";
      g.fillRect(px, py, pw, ph);
      g.filter = "grayscale(1) blur(2px)";
      g.globalAlpha = 0.3;
      g.drawImage(pintura, px, py, pw, ph);
      g.globalAlpha = 1;
      g.filter = "grayscale(1) brightness(1.9) contrast(1.15)";
      if (moldura.complete) g.drawImage(moldura, x, y, w, h);
      g.filter = "none";
      if (placa) {
        const [a, b, c, d] = caixa(placa);
        g.fillStyle = "#777";
        g.beginPath();
        g.roundRect(a, b, c, d, 9);
        g.fill();
        g.fillStyle = "#555";
        g.beginPath();
        g.roundRect(a + 4, b + 4, c - 8, d - 8, 6);
        g.fill();
      }
    });
    secao.querySelectorAll(".castical img").forEach((e) => {
      const [x, y, w, h] = caixa(e);
      if (w && e.complete) { g.filter = "brightness(1.6)"; g.drawImage(e, x, y, w, h); g.filter = "none"; }
    });
    gl.activeTexture(gl.TEXTURE0);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, mapa);
  }

  function medir() {
    const larg = secao.clientWidth, alt = secao.clientHeight;
    if (!larg || (larg === L && alt === A)) return;
    L = larg;
    A = alt;
    const escala = Math.min(devicePixelRatio || 1, 1) * (L > 900 ? 0.75 : 1);
    canvas.width = Math.round(L * escala);
    canvas.height = Math.round(A * escala);
    memo.width = Math.ceil(L / MEMO);
    memo.height = Math.ceil(A / MEMO);
    memo.getContext("2d").fillRect(0, 0, memo.width, memo.height);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(u.tela, L, A);
    gl.uniform1f(u.escala, canvas.width / L);
    marcarAlvos();
    desenharRelevo();
    memorizar();
    pintar(performance.now());
  }

  /* o que precisa ser visto: o texto (título e legenda) e cada um dos quatro quadros */
  function marcarAlvos() {
    const s = secao.getBoundingClientRect();
    const pontos = (rects, passo) => {
      const p = [];
      for (const r of rects) {
        const nx = Math.max(1, Math.round(r.width / passo)), ny = Math.max(1, Math.round(r.height / passo));
        for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) p.push({ x: r.left - s.left + ((i + 0.5) / nx) * r.width, y: r.top - s.top + ((j + 0.5) / ny) * r.height, vista: false });
      }
      return p;
    };
    const linhas = [...secao.querySelectorAll("h2, .sub")].flatMap((e) => { const f = document.createRange(); f.selectNodeContents(e); return [...f.getClientRects()]; });
    const antes = new Set(grupos.flatMap((g) => g.pontos).filter((p) => p.vista).map((p) => Math.round(p.x) + ":" + Math.round(p.y)));
    grupos = [{ minimo: 0.85, pontos: pontos(linhas, 40) }, ...[...secao.querySelectorAll(".tela-quadro")].map((q) => ({ minimo: 0.65, pontos: pontos([q.getBoundingClientRect()], 48) }))];
    grupos.forEach((g) => g.pontos.forEach((p) => (p.vista = antes.has(Math.round(p.x) + ":" + Math.round(p.y)))));
  }

  const raio = () => Math.max(150, Math.min(L, A) * 0.27);

  function memorizar() {
    gl.activeTexture(gl.TEXTURE1);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, memo);
  }

  /* guarda por onde a luz passou e conta quanto da tela já foi visto */
  function lembrar(x, y) {
    const g = memo.getContext("2d"), R = raio();
    const de = anterior.x === null ? { x, y } : anterior;
    const passos = Math.max(1, Math.ceil(Math.hypot(x - de.x, y - de.y) / (R * 0.22)));
    for (let i = 1; i <= passos; i++) {
      const px = de.x + ((x - de.x) * i) / passos, py = de.y + ((y - de.y) * i) / passos;
      const cx = px / MEMO, cy = py / MEMO, r = R / MEMO;
      const gr = g.createRadialGradient(cx, cy, r * 0.2, cx, cy, r * 0.92);
      gr.addColorStop(0, "rgba(255,255,255,.55)");
      gr.addColorStop(1, "rgba(255,255,255,0)");
      g.globalCompositeOperation = "lighter";
      g.fillStyle = gr;
      g.fillRect(cx - r, cy - r, r * 2, r * 2);
      grupos.forEach((q) => q.pontos.forEach((c) => { if (!c.vista && Math.hypot(c.x - px, c.y - py) < R * 0.66) c.vista = true; }));
    }
    anterior.x = x;
    anterior.y = y;
    memorizar();
    if (origem && Math.hypot(x - origem.x, y - origem.y) > 50) origem = null;
    if (window.Corredor && !origem) {
      const s = secao.getBoundingClientRect();
      window.Corredor.retratos.forEach((r) => {
        const b = r.botao.getBoundingClientRect();
        r.luzSobre(x > b.left - s.left + 6 && x < b.right - s.left - 6 && y > b.top - s.top + 6 && y < b.bottom - s.top - 6);
      });
    }
    const feito = grupos.map((q) => q.pontos.filter((c) => c.vista).length / q.pontos.length);
    secao.dataset.vistas = feito.map((f) => Math.round(f * 100)).join(" ");
    // acende quando o texto foi lido e a luz já passou pelos quatro
    const todos = window.Corredor && window.Corredor.retratos.every((r) => r.acordado);
    if (grupos.length && todos && feito.every((f, i) => f >= grupos[i].minimo * (i ? 0.7 : 1))) aceso(false);
  }

  function pintar(agora) {
    const t = agora / 1000;
    // a chama treme: brilho e posição oscilam em ritmos que não se repetem juntos
    const treme = 1 + Math.sin(t * 13.1) * 0.025 + Math.sin(t * 7.3 + 1.7) * 0.035 + Math.sin(t * 23.7) * 0.018;
    gl.uniform2f(u.ponta, luz.x + Math.sin(t * 9.7) * 1.6 + Math.sin(t * 17.3) * 0.9, luz.y + Math.cos(t * 11.9) * 1.6);
    gl.uniform1f(u.raio, raio() * (0.97 + (treme - 1) * 0.8));
    gl.uniform1f(u.forca, forca * treme);
    gl.uniform1f(u.tempo, t);
    gl.uniform1f(u.revelar, revelar);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  function quadro(agora) {
    if (!rodando) return;
    const dt = Math.min(0.05, (agora - ultimo) / 1000) || 0.016;
    ultimo = agora;
    forca += ((alvo.ligado ? 1 : 0) - forca) * Math.min(1, dt * 7);
    luz.x += (alvo.x - luz.x) * Math.min(1, dt * 22);
    luz.y += (alvo.y - luz.y) * Math.min(1, dt * 22);
    if (estado === "aceso") {
      revelar = Math.min(1, revelar + dt / 1.5);
      if (revelar >= 1) { canvas.hidden = true; rodando = false; return; }
    }
    pintar(agora);
    requestAnimationFrame(quadro);
  }
  function acordar() {
    if (rodando || canvas.hidden) return;
    rodando = true;
    ultimo = performance.now();
    requestAnimationFrame(quadro);
  }

  /* ---------- varinha e dedo ---------- */
  /* onde a varinha surgiu: ali ninguém acorda; só quando a luz sai andando */
  let origem = null;
  function apontar(clientX, clientY) {
    const s = secao.getBoundingClientRect();
    alvo.x = clientX - s.left;
    alvo.y = clientY - s.top;
    if (!alvo.ligado) { luz.x = alvo.x; luz.y = alvo.y; }
    alvo.ligado = true;
    varinha.style.translate = `${clientX}px ${clientY}px`;
    varinha.classList.add("visivel");
    lembrar(alvo.x, alvo.y);
  }
  const largar = () => { alvo.ligado = false; anterior.x = null; varinha.classList.remove("visivel"); };

  botao.addEventListener("click", (ev) => {
    // pelo teclado não há onde apontar: o corredor acende direto
    if (!ev.detail) { acordarTodos(); aceso(false); secao.querySelector("[data-retrato]").focus({ preventScroll: true }); return; }
    estado = "varinha";
    travar(false);
    marcarAlvos();
    secao.classList.add("com-varinha");
    secao.classList.remove("apagada");
    desenharRelevo();
    const s = secao.getBoundingClientRect();
    origem = { x: ev.clientX - s.left, y: ev.clientY - s.top };
    apontar(ev.clientX, ev.clientY);
    acordar();
  });
  secao.addEventListener("pointermove", (e) => { if (estado === "varinha" && e.pointerType !== "touch") apontar(e.clientX, e.clientY); }, { passive: true });
  secao.addEventListener("pointerleave", (e) => { if (estado === "varinha" && e.pointerType !== "touch") largar(); });
  // no toque a luz acompanha o dedo, e a página continua rolando
  const dedo = (e) => { if (estado === "varinha") apontar(e.touches[0].clientX, e.touches[0].clientY); };
  secao.addEventListener("touchstart", (e) => { anterior.x = null; dedo(e); }, { passive: true });
  secao.addEventListener("touchmove", dedo, { passive: true });
  secao.addEventListener("touchend", () => { anterior.x = null; if (estado === "varinha") varinha.classList.remove("visivel"); }, { passive: true });
  secao.addEventListener("focusin", (e) => {
    if (estado !== "aceso" && e.target !== botao && e.target.matches(":focus-visible")) { acordarTodos(); aceso(false); }
  });

  new IntersectionObserver(([e]) => {
    if (estado === "aceso") return;
    if (e.isIntersecting) { medir(); desenharRelevo(); pintar(performance.now()); if (estado === "varinha") acordar(); }
    else { rodando = false; largar(); }
  }).observe(secao);
  new ResizeObserver(() => { if (estado !== "aceso") medir(); }).observe(secao);
  addEventListener("load", () => { if (estado !== "aceso" && L) { desenharRelevo(); pintar(performance.now()); } });
})();
