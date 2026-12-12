/* O Chapéu Seletor em 3D. A boca, os olhos e as sobrancelhas são deformações da
   própria superfície (formas de expressão calculadas no Blender), não uma imagem esticada.
   Arraste para girar; ele reclama quando fica de costas. */
(function () {
  const secao = document.querySelector("#selecao");
  const palco = secao && secao.querySelector(".palco-chapeu");
  if (!palco) return;
  const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const DIR = "assets/chapeu3d/";
  const NOMES = ["abre", "sorriso", "desgosto", "lado", "sobe", "brava", "fecha", "arregala"];

  const EXPRESSOES = {
    neutro: {},
    ouvindo: { sobe: 0.55, arregala: 0.2 },
    curioso: { sobe: 0.9, lado: 0.65 },
    feliz: { sorriso: 1.05, sobe: 0.7, arregala: 0.45, abre: 0.16 },
    bravo: { brava: 0.58, desgosto: 0.95, abre: 0.22 },
    surpreso: { arregala: 1, sobe: 1, abre: 0.55 },
    desconfiado: { brava: 0.4, lado: -0.7, fecha: 0.4 },
    ironico: { lado: 0.7, sobe: 0.55, fecha: 0.25 },
    pensando: { fecha: 0.85, lado: 0.75, desgosto: 0.35 },
    resmungo: { desgosto: 0.8, fecha: 0.35, brava: 0.3 },
    decisao: { brava: 0.5, sorriso: 0.45, fecha: 0.3 },
    anuncio: { abre: 1, sobe: 1, arregala: 0.7, sorriso: 0.55 },
  };

  const canvas = document.createElement("canvas");
  canvas.className = "chapeu-3d";
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", "O Chapéu Seletor, sobre uma mesa de madeira.");
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: true, premultipliedAlpha: true });

  const ouvintes = [], cutucoes = [];
  let pronto = false, expressao = "neutro", ate = 0, fala = null, yaw = 0, vel = 0, solto = -1e9, arrastando = false, deCostas = false;
  const peso = Object.fromEntries(NOMES.map((n) => [n, 0])), impulso = Object.assign({}, peso);

  window.Chapeu = {
    reagir(nome, ms = 1700) { expressao = EXPRESSOES[nome] ? nome : "neutro"; ate = performance.now() + ms; acordar(); },
    falar(texto) {
      const agora = performance.now();
      fala = { texto, ini: agora, fim: agora + Math.min(5200, Math.max(900, texto.length * 48)) };
      acordar();
    },
    calar() { fala = null; },
    olhar(forca = 1) { if (!parado) { impulso.sobe += 0.05 * forca; impulso.abre += 0.035 * forca; acordar(); } },
    deCostas(fn) { ouvintes.push(fn); },
    cutucado(fn) { cutucoes.push(fn); },
  };
  if (!gl) return;                       // fica a imagem parada

  const VERT = `#version 300 es
    precision highp float;
    in vec3 pos; in vec3 nor; in vec2 uv; in vec4 extra;
    ${NOMES.map((_, i) => `in vec3 d${i};`).join(" ")}
    uniform float p[8], e[8];
    uniform mat4 mvp;
    uniform mat3 giro;
    out vec3 mundo, normal; out vec2 tex; out vec4 mais;
    const vec3 EIXO = vec3(0.12, 0.05, 0.0);
    void main() {
      vec3 q = pos ${NOMES.map((_, i) => `+ d${i} * (p[${i}] * e[${i}])`).join(" ")};
      vec3 r = giro * (q - EIXO) + EIXO;
      mundo = r;
      normal = giro * nor;
      tex = uv;
      mais = extra;
      gl_Position = mvp * vec4(r, 1.0);
    }`;
  const FRAG = `#version 300 es
    precision highp float;
    uniform sampler2D cor, relevo, grao, graoCor;
    uniform vec3 olho;
    uniform float aberta, fechado, arregalado;
    in vec3 mundo, normal; in vec2 tex; in vec4 mais;
    out vec4 saida;

    // luz como a do Blender: difusa de Lambert mais o brilho largo do couro
    vec3 luz(vec3 n, vec3 v, vec3 l, vec3 e, vec3 base, float aspero) {
      float nl = max(0.0, dot(n, l));
      vec3 h = normalize(l + v);
      float a = aspero * aspero, nh = max(0.0, dot(n, h));
      float d = a * a / (3.14159 * pow(nh * nh * (a * a - 1.0) + 1.0, 2.0));
      float f = 0.04 + 0.96 * pow(1.0 - max(0.0, dot(h, v)), 5.0);
      return e * nl * (base + vec3(d * f * 0.75));
    }

    // revelação de cor "AgX", a mesma família usada no render
    vec3 agx(vec3 c) {
      const mat3 entra = mat3(0.842479062253094, 0.0423282422610123, 0.0423756549057051, 0.0784335999999992, 0.878468636469772, 0.0784336, 0.0792237451477643, 0.0791661274605434, 0.879142973793104);
      const mat3 sai = mat3(1.19687900512017, -0.0528968517574562, -0.0529716355144438, -0.0980208811401368, 1.15190312990417, -0.0980434501171241, -0.0990297440797205, -0.0989611768448433, 1.15107367264116);
      c = clamp(log2(max(entra * c, vec3(1e-10))), -12.47393, 4.026069);
      c = (c + 12.47393) / 16.5;
      vec3 c2 = c * c, c4 = c2 * c2;
      c = 15.5 * c4 * c2 - 40.14 * c4 * c + 31.96 * c4 - 6.868 * c2 * c + 0.4298 * c2 + 0.1191 * c - 0.00232;
      c = pow(max(c, 0.0), vec3(1.28));                    // contraste "medium high"
      float y = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = y + (c - y) * 1.02;
      return clamp(sai * c, 0.0, 1.0);
    }

    void main() {
      vec3 v = normalize(olho - mundo);
      vec3 n = normalize(normal);
      if (dot(n, v) < -0.25) n = -n;
      // base tangente a partir das derivadas, para o relevo do couro
      vec3 dp1 = dFdx(mundo), dp2 = dFdy(mundo);
      vec2 du1 = dFdx(tex), du2 = dFdy(tex);
      vec3 dp2p = cross(dp2, n), dp1p = cross(n, dp1);
      vec3 t = dp2p * du1.x + dp1p * du2.x, b = dp2p * du1.y + dp1p * du2.y;
      float k = max(dot(t, t), dot(b, b));
      // o grão fino se repete por cima, nas mesmas medidas do material original
      vec2 fino = tex.y > 0.42 ? (tex - vec2(0.002, 0.425)) * vec2(3.012, 3.316) : tex * vec2(3.012, 1.651);
      float grosso = texture(graoCor, fino).r;
      if (k > 0.0 && mais.x < 0.5) {
        float inv = inversesqrt(k);
        vec3 m = texture(relevo, tex).xyz * 2.0 - 1.0;
        vec3 g = texture(grao, fino).xyz * 2.0 - 1.0;
        m = normalize(vec3(m.xy + g.xy * 1.35, m.z));
        n = normalize(mat3(t * inv, b * inv, n) * m);
      }
      vec3 base = pow(texture(cor, tex).rgb, vec3(2.2)) * mix(0.5, 1.45, smoothstep(0.02, 0.36, grosso));
      if (mais.x > 0.5) base = vec3(0.34, 0.23, 0.12);
      vec3 c = base * mix(vec3(0.030, 0.022, 0.018), vec3(0.07, 0.052, 0.042), n.z * 0.5 + 0.5);
      c += luz(n, v, normalize(vec3(-3.72, -2.8, 2.4)), vec3(1.38, 1.02, 0.68), base, 0.56);   // vela
      c += luz(n, v, normalize(vec3(3.68, -3.2, -0.1)), vec3(0.2, 0.24, 0.34), base, 0.62);    // janela fria
      c += luz(n, v, normalize(vec3(2.08, 3.0, 2.2)), vec3(2.1, 1.68, 1.19), base, 0.55);      // contorno
      // o fundo da boca e das órbitas
      float boca = mais.y * smoothstep(0.02, 0.45, aberta);
      c = mix(c, vec3(0.0015, 0.0006, 0.0004), clamp(boca * 1.25, 0.0, 0.97));
      float olhos = mais.z * (1.0 - smoothstep(0.1, 0.85, fechado));
      c *= 1.0 - clamp(olhos * (0.72 + 0.2 * arregalado), 0.0, 0.93);
      saida = vec4(agx(c), 1.0);
    }`;

  let programa, u = {}, vao, total = 0, pesoLoc, escalas;

  function compilar(tipo, fonte) {
    const s = gl.createShader(tipo);
    gl.shaderSource(s, fonte);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  }
  const abrir = (src) => new Promise((ok, erro) => { const i = new Image(); i.onload = () => ok(i); i.onerror = erro; i.src = src; });

  async function carregar() {
    const [meta, bin, imCor, imNor, imGrao, imGraoCor] = await Promise.all([
      fetch(DIR + "modelo.json").then((r) => r.json()),
      // o modelo viaja compactado sem perda (3 MB em vez de 13,7 MB) e é aberto aqui; sem suporte, baixa o original
      (typeof DecompressionStream === "function"
        ? fetch(DIR + "modelo.bin.gz").then((r) => { if (!r.ok) throw new Error("gz"); return new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(); })
        : Promise.reject(new Error("sem DecompressionStream"))
      ).catch(() => fetch(DIR + "modelo.bin").then((r) => r.arrayBuffer())),
      abrir(DIR + "cor.webp"), abrir(DIR + "normal.webp"), abrir(DIR + "grao.webp"), abrir(DIR + "grao-cor.webp"),
    ]);
    programa = gl.createProgram();
    gl.attachShader(programa, compilar(gl.VERTEX_SHADER, VERT));
    gl.attachShader(programa, compilar(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(programa);
    if (!gl.getProgramParameter(programa, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(programa));
    gl.useProgram(programa);
    vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const atributo = (nome, dados, n, tipo, normal, passo = 0) => {
      const l = gl.getAttribLocation(programa, nome);
      if (l < 0) return;
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, dados, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(l);
      gl.vertexAttribPointer(l, n, tipo, normal, passo, 0);
    };
    const V = meta.vertices, C = meta.copa;
    atributo("pos", new Float32Array(bin, meta.pos, V * 3), 3, gl.FLOAT, false);
    atributo("nor", new Int8Array(bin, meta.nor, V * 4), 3, gl.BYTE, true, 4);
    atributo("uv", new Uint16Array(bin, meta.uv, V * 2), 2, gl.UNSIGNED_SHORT, true);
    atributo("extra", new Uint8Array(bin, meta.extra, V * 4), 4, gl.UNSIGNED_BYTE, true);
    // cada expressão é um deslocamento das posições da copa; o resto da malha não se mexe
    escalas = new Float32Array(8);
    meta.alvos.forEach((a, i) => {
      const dados = new Int16Array(V * 4);
      dados.set(new Int16Array(bin, a.pos, C * 4));
      atributo("d" + i, dados, 3, gl.SHORT, true, 8);
      escalas[i] = a.escala;
    });
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(bin, meta.ind, meta.indices), gl.STATIC_DRAW);
    total = meta.indices;
    for (const n of ["mvp", "giro", "cor", "relevo", "grao", "graoCor", "olho", "aberta", "fechado", "arregalado"]) u[n] = gl.getUniformLocation(programa, n);
    u.p = gl.getUniformLocation(programa, "p");
    u.e = gl.getUniformLocation(programa, "e");
    [imCor, imNor, imGrao, imGraoCor].forEach((img, i) => {
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      const borda = i < 2 ? gl.CLAMP_TO_EDGE : gl.REPEAT;
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, borda);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, borda);
    });
    gl.uniform1i(u.cor, 0);
    gl.uniform1i(u.relevo, 1);
    gl.uniform1i(u.grao, 2);
    gl.uniform1i(u.graoCor, 3);
    gl.enable(gl.DEPTH_TEST);
    palco.append(canvas);
    palco.classList.add("em-3d");
    pronto = true;
    medir();
    desenhar();
  }

  /* ---------- câmera (a mesma do chapéu renderizado) ---------- */
  const ALVO = [0.12, 0, 1.0], AZ = (-9 * Math.PI) / 180, EL = (14 * Math.PI) / 180, DIST = 11.6;
  const OLHO = [ALVO[0] + Math.sin(AZ) * Math.cos(EL) * DIST, ALVO[1] - Math.cos(AZ) * Math.cos(EL) * DIST, ALVO[2] + Math.sin(EL) * DIST];
  function matriz() {
    const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
    const norm = (a) => { const d = Math.hypot(...a); return a.map((x) => x / d); };
    const vx = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const f = norm(sub(ALVO, OLHO)), s = norm(vx(f, [0, 0, 1])), c = vx(s, f);
    const k = 1 / Math.tan(Math.atan(18 / 100)), perto = 5, longe = 20;
    const a = (longe + perto) / (perto - longe), b = (2 * longe * perto) / (perto - longe);
    const t = [-dot(s, OLHO), -dot(c, OLHO), dot(f, OLHO)];
    // projeção * visão, em colunas
    return new Float32Array([
      k * s[0], k * c[0], a * -f[0], f[0],
      k * s[1], k * c[1], a * -f[1], f[1],
      k * s[2], k * c[2], a * -f[2], f[2],
      k * t[0], k * t[1], a * t[2] + b, -t[2],
    ]);
  }
  const MVP = matriz();

  function medir() {
    const lado = Math.round(palco.clientWidth * Math.min(devicePixelRatio || 1, 2));
    if (lado && canvas.width !== lado) canvas.width = canvas.height = lado;
  }

  function desenhar() {
    if (!pronto) return;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniformMatrix4fv(u.mvp, false, MVP);
    const c = Math.cos(yaw), s = Math.sin(yaw);
    gl.uniformMatrix3fv(u.giro, false, [c, s, 0, -s, c, 0, 0, 0, 1]);
    gl.uniform3fv(u.olho, OLHO);
    gl.uniform1fv(u.p, NOMES.map((n) => peso[n]));
    gl.uniform1fv(u.e, escalas);
    gl.uniform1f(u.aberta, Math.max(0, peso.abre));
    gl.uniform1f(u.fechado, Math.max(0, peso.fecha));
    gl.uniform1f(u.arregalado, Math.max(0, peso.arregala));
    gl.drawElements(gl.TRIANGLES, total, gl.UNSIGNED_INT, 0);
  }

  /* ---------- o rosto ---------- */
  let rodando = false, visivel = false, antes = 0, pisca = performance.now() + 2500, ultima = "";

  function quadro(agora) {
    if (!visivel || !pronto) { rodando = false; return; }
    const dt = Math.min(0.05, (agora - antes) / 1000) || 0.016;
    antes = agora;
    if (ate && agora > ate) { expressao = "neutro"; ate = 0; }
    const alvo = Object.assign(Object.fromEntries(NOMES.map((n) => [n, 0])), EXPRESSOES[expressao]);
    if (fala) {
      if (agora > fala.fim) fala = null;
      else if (!parado) {
        const t = (agora - fala.ini) / 1000;
        const letra = fala.texto[Math.floor(((agora - fala.ini) / (fala.fim - fala.ini)) * fala.texto.length)] || "";
        const silaba = Math.abs(Math.sin(t * 11.3) * Math.sin(t * 6.1 + 1.3));
        alvo.abre = Math.max(alvo.abre * 0.4, /[ .,!?…“”]/.test(letra) ? 0.04 : 0.15 + silaba * 0.72);
        alvo.sorriso *= 0.6;
        alvo.lado *= 0.6;
        alvo.sobe += Math.max(0, Math.sin(t * 2.4)) * 0.28;
        alvo.lado += Math.sin(t * 1.7) * 0.18;
      }
    }
    if (!parado) {
      if (agora > pisca + 240) pisca = agora + 2600 + Math.random() * 4200;
      const k = (agora - pisca) / 240;
      if (k > 0 && k < 1) alvo.fecha = Math.max(alvo.fecha, Math.sin(k * Math.PI));
    }
    // molas: o tecido passa um pouco do ponto e volta
    for (const n of NOMES) {
      if (parado) { peso[n] = alvo[n]; continue; }
      const dura = n === "abre" || n === "fecha" ? 520 : 150;
      impulso[n] += (alvo[n] - peso[n]) * dura * dt * dt;
      impulso[n] *= Math.pow(n === "abre" || n === "fecha" ? 0.00002 : 0.0006, dt);
      peso[n] = Math.max(-0.85, Math.min(1.12, peso[n] + impulso[n]));
    }
    // giro: inércia, e depois volta de frente
    if (!arrastando) {
      yaw += vel * dt;
      vel *= Math.pow(0.04, dt);
      if (agora - solto > 3500) {
        const frente = Math.round(yaw / (Math.PI * 2)) * Math.PI * 2;
        yaw += (frente - yaw) * Math.min(1, dt * 2.2);
      }
    }
    const volta = Math.abs(Math.atan2(Math.sin(yaw), Math.cos(yaw)));
    if (!deCostas && volta > 2.35) { deCostas = true; ouvintes.forEach((f) => f()); }
    else if (deCostas && volta < 0.9) deCostas = false;

    const chave = NOMES.map((n) => peso[n].toFixed(3)).join() + yaw.toFixed(3) + canvas.width;
    if (chave !== ultima) { ultima = chave; desenhar(); }
    requestAnimationFrame(quadro);
  }
  function acordar() {
    if (rodando || !visivel || !pronto) return;
    rodando = true;
    antes = performance.now();
    requestAnimationFrame(quadro);
  }

  /* ele fica fixo; um toque ainda arranca um resmungo */
  canvas.addEventListener("click", () => cutucoes.forEach((f) => f()));

  /* 15 MB: baixa quando a pessoa chega perto ou quando o resto da carga já acabou (evento "carga-livre") */
  let pedido = false;
  const baixar = () => { if (pedido) return; pedido = true; carregar().catch((err) => console.error("chapéu 3D:", err)); };
  new IntersectionObserver(([e], o) => {
    if (!e.isIntersecting) return;
    o.disconnect();
    baixar();
  }, { rootMargin: "400% 0px" }).observe(secao);
  addEventListener("carga-livre", baixar, { once: true });
  new IntersectionObserver(([e]) => { visivel = e.isIntersecting; acordar(); }).observe(palco);
  new ResizeObserver(() => { medir(); ultima = ""; acordar(); }).observe(palco);
})();
