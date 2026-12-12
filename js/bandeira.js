/* O estandarte da casa: o emblema oficial da série, sem redesenho, no meio de um pano
   vertical na cor dele, que desce até a ponta. Desenrola do alto, pesa e balança. */
(function () {
  const ARQUIVO = { g: "gryffindor", s: "slytherin", c: "ravenclaw", l: "hufflepuff" };
  const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const L = 700, A = 1500, PONTA = 250;
  const carregar = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });

  function contorno(g, recuo) {
    g.beginPath();
    g.moveTo(recuo, recuo);
    g.lineTo(L - recuo, recuo);
    g.lineTo(L - recuo, A - PONTA - recuo * 0.35);
    g.lineTo(L / 2, A - recuo * 1.2);
    g.lineTo(recuo, A - PONTA - recuo * 0.35);
    g.closePath();
  }

  const artes = {};
  /* a arte plana do pano (também usada na imagem e no PDF) */
  function arte(c) {
    return artes[c] || (artes[c] = carregar(`assets/bandeiras/${ARQUIVO[c]}-emblema.png`).then((emblema) => {
      const tela = document.createElement("canvas");
      tela.width = L;
      tela.height = A;
      const g = tela.getContext("2d", { willReadFrequently: true });
      // a cor do pano é a do próprio emblema
      let cor = "#333";
      if (emblema) {
        const a = document.createElement("canvas");
        a.width = a.height = 450;
        const x = a.getContext("2d", { willReadFrequently: true });
        x.drawImage(emblema, 0, 0, 450, 450);
        const d = x.getImageData(70, 105, 12, 12).data;
        const m = [0, 1, 2].map((k) => { let s = 0; for (let i = k; i < d.length; i += 4) s += d[i]; return Math.round(s / (d.length / 4)); });
        cor = `rgb(${m.join()})`;
      }
      contorno(g, 0);
      g.save();
      g.clip();
      g.fillStyle = cor;
      g.fillRect(0, 0, L, A);
      // o desenho do próprio tecido, bem discreto
      g.strokeStyle = "rgba(255,235,190,.055)";
      g.lineWidth = 2;
      for (let y = -40; y < A + 40; y += 76) for (let x = (Math.round(y / 76) % 2) * 38; x < L + 40; x += 76) {
        g.beginPath();
        g.moveTo(x, y - 26); g.quadraticCurveTo(x + 6, y - 6, x + 22, y); g.quadraticCurveTo(x + 6, y + 6, x, y + 26);
        g.quadraticCurveTo(x - 6, y + 6, x - 22, y); g.quadraticCurveTo(x - 6, y - 6, x, y - 26);
        g.stroke();
      }
      const sombra = g.createLinearGradient(0, 0, 0, A);
      sombra.addColorStop(0, "rgba(0,0,0,.22)");
      sombra.addColorStop(0.3, "rgba(0,0,0,0)");
      sombra.addColorStop(0.7, "rgba(0,0,0,.02)");
      sombra.addColorStop(1, "rgba(0,0,0,.26)");
      g.fillStyle = sombra;
      g.fillRect(0, 0, L, A);
      g.restore();
      const ouro = g.createLinearGradient(0, 0, L, A);
      [["#8d6a2c", 0], ["#e9cd86", 0.25], ["#a07a36", 0.5], ["#f0d99b", 0.75], ["#8d6a2c", 1]].forEach(([k, p]) => ouro.addColorStop(p, k));
      g.strokeStyle = ouro;
      g.lineJoin = "miter";
      [[20, 14], [44, 4]].forEach(([recuo, largura]) => { g.lineWidth = largura; contorno(g, recuo); g.stroke(); });
      if (emblema) {
        const cx = L / 2, cy = 610, r = 268;
        g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fillStyle = cor; g.fill();
        g.save();
        g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.clip();
        g.drawImage(emblema, cx - r - 4, cy - r - 4, r * 2 + 8, r * 2 + 8);
        g.restore();
        g.lineWidth = 11; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.stroke();
        g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, r + 20, 0, Math.PI * 2); g.stroke();
      }
      return tela;
    }));
  }

  const VERT = `#version 300 es
    in vec2 p;
    in vec3 d;
    uniform float t, abre, forca, onde, sombra;
    out vec2 uv;
    out vec3 pos;
    out float rolo;
    const float H = ${(A / L).toFixed(5)};
    vec3 pano(vec2 q) {
      float y = q.y, solto = 0.25 + 0.75 * smoothstep(0.0, 0.8, y);
      // pregas verticais de tecido grosso
      float z = (sin(q.x * 17.0 + sin(t * 0.35) * 0.6 + y * 0.7) * 0.030 + sin(q.x * 7.5 - t * 0.55 + y * 1.6) * 0.024) * solto;
      // uma brisa que nunca para, e o mouse a engrossa aos poucos
      z += sin(y * 4.6 - t * 1.5 + q.x * 3.2) * 0.026 * y;
      z += forca * sin(y * 6.0 - t * 2.8 + (q.x - onde) * 3.5) * 0.055 * y * (0.45 + 0.55 * exp(-abs(q.x - onde) * 1.4));
      float x = q.x - 0.5 + sin(t * 1.05 - y * 2.4) * (0.008 + forca * 0.026) * y * y;
      float alto = y * H, fim = abre * H;
      if (alto > fim) {
        float r = 0.07 - 0.035 * clamp((alto - fim) / H, 0.0, 1.0);
        float a = (alto - fim) / r;
        z += r * (1.0 - cos(a));
        alto = fim + r * sin(a);
      }
      // o tecido tem um limite de quanto pode ir para os lados, para baixo e para a frente: nunca sai do quadro
      return vec3(x + clamp(d.x, -0.12, 0.12), alto + clamp(d.y, -0.05, 0.06), clamp(z + d.z, -0.3, 0.2));
    }
    void main() {
      // a sombra na parede é o mesmo pano, um pouco maior, para a borda ficar macia
      vec2 q = p * (1.0 + sombra * vec2(0.16, 0.05)) - sombra * vec2(0.08, 0.0);
      uv = q;
      pos = pano(q);
      rolo = max(0.0, q.y - abre);
      float k = 1.0 / (1.0 - pos.z * 0.4);
      // margem segura: a tela de desenho é 8,6% mais alta e mais larga que o pano, então ele balança sem encostar na borda
      gl_Position = vec4((pos.x * k + sombra * 0.085) * 2.0 / 1.52, 1.0 - 2.0 * (pos.y * k + sombra * 0.07) / (H * 1.14), -pos.z * 0.5, 1.0);
    }`;
  const FRAG = `#version 300 es
    precision highp float;
    uniform sampler2D arte;
    uniform float t, sombra, abre;
    in vec2 uv;
    in vec3 pos;
    in float rolo;
    out vec4 saida;
    void main() {
      if (sombra > 0.5) {
        float x = min(uv.x, 1.0 - uv.x);
        float y = (1.0 - ${(PONTA / A).toFixed(5)} * abs(uv.x * 2.0 - 1.0) - uv.y) * ${(A / L).toFixed(5)};
        float a = smoothstep(-0.07, 0.07, min(x, y)) * step(uv.y, abre) * 0.62;
        saida = vec4(0.0, 0.0, 0.0, a);
        return;
      }
      vec4 base = texture(arte, uv);
      if (base.a < 0.5) discard;
      vec3 cr = cross(dFdx(pos), dFdy(pos));
      float comp = length(cr);
      vec3 n = comp > 1e-9 ? cr / comp : vec3(0.0, 0.0, 1.0);
      if (n.z < 0.0) n = -n;
      n.y = -n.y;
      float chama = 0.965 + 0.025 * sin(t * 7.3) + 0.015 * sin(t * 12.7);
      // duas luzes quentes de vela, de baixo e dos lados, e um resto de luar
      float a = max(dot(n, normalize(vec3(-0.75, -0.25, 0.6))), 0.0);
      float b = max(dot(n, normalize(vec3(0.7, -0.1, 0.65))), 0.0);
      vec3 luz = vec3(0.13, 0.12, 0.16) + vec3(1.0, 0.82, 0.58) * (a * a * 0.74 + b * b * 0.5) * chama + vec3(0.5, 0.55, 0.7) * max(n.y, 0.0) * 0.25;
      float trama = sin(uv.x * 1300.0) * sin(uv.y * 2780.0);
      vec3 cor = base.rgb * (0.975 + 0.035 * trama) * luz;
      // o veludo brilha nas dobras vistas de lado
      cor += base.rgb * pow(1.0 - n.z, 1.4) * 1.1;
      cor *= 0.55 + 0.45 * smoothstep(0.0, 0.07, uv.y);
      cor *= 1.0 - 0.28 * smoothstep(0.55, 1.0, uv.y);
      cor *= rolo > 0.0 ? 0.62 : 1.0;
      saida = vec4(cor, 1.0);
    }`;

  /* O pano como física de verdade: uma grade de massas ligadas por molas, presa na barra do alto.
     O peso o puxa para baixo, uma brisa o embala e o mouse o empurra, mais forte quanto mais perto e mais rápido. */
  function Pano() {
    const NX = 20, NY = 44, N = NX * NY, H = A / L;
    const dx = 1 / (NX - 1), dy = H / (NY - 1);
    const rx = new Float32Array(N), ry = new Float32Array(N);
    const x = new Float32Array(N * 3), a = new Float32Array(N * 3);
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
      const k = j * NX + i;
      rx[k] = i * dx - 0.5; ry[k] = j * dy;
      x[k * 3] = a[k * 3] = rx[k]; x[k * 3 + 1] = a[k * 3 + 1] = ry[k];
    }
    // molas: de lado, em diagonal (contra o esgarçar) e de dois em dois (contra o dobrar)
    const mola = [];
    const liga = (i0, j0, i1, j1) => {
      if (i1 < 0 || i1 >= NX || j1 >= NY) return;
      const p = j0 * NX + i0, q = j1 * NX + i1;
      mola.push([p, q, Math.hypot(rx[p] - rx[q], ry[p] - ry[q])]);
    };
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
      liga(i, j, i + 1, j); liga(i, j, i, j + 1);
      liga(i, j, i + 1, j + 1); liga(i, j, i - 1, j + 1);
      liga(i, j, i + 2, j); liga(i, j, i, j + 2);
    }
    const GRAVIDADE = 9, AMORTECE = 0.9935;
    // o mouse: posição e velocidade (em unidades do pano), suavizadas
    const m = { x: 0, y: 0, vx: 0, vy: 0, vivo: false, t: 0 };
    let tempo = 0, calma = true;

    function passo(h) {
      tempo += h;
      const vento = calma ? 0 : 0.12 + 0.34 * Math.sin(tempo * 0.7) + 0.22 * Math.sin(tempo * 1.9 + 1.3);
      for (let j = 1; j < NY; j++) {
        const sobe = j / (NY - 1);
        for (let i = 0; i < NX; i++) {
          const k = (j * NX + i) * 3;
          // inércia (Verlet) e forças
          const px = x[k], py = x[k + 1], pz = x[k + 2];
          let ax = 0, ay = GRAVIDADE, az = 0;
          // brisa que nunca para: sopra de trás e muda de intensidade ao longo do pano
          if (!calma) {
            az += (vento * 1.3 + Math.sin(tempo * 1.3 - sobe * 3.5 + i * 0.35) * 0.55) * (0.2 + sobe);
            ax += Math.sin(tempo * 0.9 + sobe * 2.0) * 0.22 * sobe;
          }
          if (m.vivo) {
            const ddx = px - m.x, ddy = py - m.y;
            const d2 = ddx * ddx + ddy * ddy, R = 0.42;
            if (d2 < R * R) {
              const perto = 1 - Math.sqrt(d2) / R, f = perto * perto;
              const v = Math.hypot(m.vx, m.vy);
              // quanto mais rápido o gesto, maior a ondulação; ele empurra o pano para fora e arrasta para o lado
              const forca = Math.min(1, v / 2.6);
              az += f * (3 + 46 * forca) * (0.5 + 0.5 * Math.sin(tempo * 9 + j * 0.5));
              ax += f * m.vx * 14;
              ay += f * m.vy * 5;
            }
          }
          // a velocidade de cada massa tem teto: o tecido nunca "dispara"
          const lim = (v) => (v > 0.04 ? 0.04 : v < -0.04 ? -0.04 : v);
          const nx = px + lim((px - a[k]) * AMORTECE + ax * h * h);
          const ny = py + lim((py - a[k + 1]) * AMORTECE + ay * h * h);
          const nz = pz + lim((pz - a[k + 2]) * AMORTECE + az * h * h);
          a[k] = px; a[k + 1] = py; a[k + 2] = pz;
          x[k] = nx; x[k + 1] = ny; x[k + 2] = nz;
        }
      }
      // as molas puxam as massas de volta; a primeira fileira não sai da barra
      for (let it = 0; it < 12; it++) {
        for (let n = 0; n < mola.length; n++) {
          const [p, q, r] = mola[n];
          const P = p * 3, Q = q * 3;
          const ex = x[Q] - x[P], ey = x[Q + 1] - x[P + 1], ez = x[Q + 2] - x[P + 2];
          const d = Math.hypot(ex, ey, ez) || 1e-6;
          const c = (d - r) / d * 0.5;
          const fixoP = p < NX, fixoQ = q < NX;
          if (fixoP && fixoQ) continue;
          const kp = fixoP ? 0 : fixoQ ? 1 : 1, kq = fixoQ ? 0 : fixoP ? 1 : 1;
          const f2 = fixoP || fixoQ ? 2 : 1;
          x[P] += ex * c * kp * f2; x[P + 1] += ey * c * kp * f2; x[P + 2] += ez * c * kp * f2;
          x[Q] -= ex * c * kq * f2; x[Q + 1] -= ey * c * kq * f2; x[Q + 2] -= ez * c * kq * f2;
        }
      }
    }

    // primeiro o pano assenta com o próprio peso; o repouso passa a ser essa posição
    for (let s = 0; s < 500; s++) passo(1 / 120);
    const base = Float32Array.from(x);
    /* guarda de segurança: nenhuma massa fica fora de uma caixa em torno do repouso (para os lados, para baixo e,
       principalmente, para trás ou para a frente, onde o tecido atravessaria a parede) nem com valor inválido */
    const LIM = [0.12, 0.06, 0.2];
    const LIMZ_TRAS = -0.1;
    function guardar() {
      for (let k = 0; k < N; k++) {
        for (let c = 0; c < 3; c++) {
          const o = k * 3 + c, d = x[o] - base[o];
          if (!(d === d) || !isFinite(d)) { x[o] = base[o]; a[o] = base[o]; continue; }
          const lo = c === 2 ? LIMZ_TRAS : -LIM[c], hi = LIM[c];
          if (d > hi) { x[o] = base[o] + hi; } else if (d < lo) { x[o] = base[o] + lo; }
        }
      }
    }
    calma = false;
    tempo = 0;

    function avancar(dt) {
      // o gesto do mouse vai esfriando; a física anda em passos fixos
      m.vx *= Math.pow(0.02, dt); m.vy *= Math.pow(0.02, dt);
      if (performance.now() - m.t > 140) m.vivo = false;
      const n = Math.max(1, Math.min(4, Math.round(dt * 120)));
      for (let s = 0; s < n; s++) passo(dt / n);
      guardar();
    }

    /* grade da simulação -> vértices da malha desenhada */
    function preencher(saida, nx, ny, fator) {
      for (let j = 0; j <= ny; j++) {
        const gy = (j / ny) * (NY - 1), j0 = Math.min(NY - 2, Math.floor(gy)), wy = gy - j0;
        for (let i = 0; i <= nx; i++) {
          const gx = (i / nx) * (NX - 1), i0 = Math.min(NX - 2, Math.floor(gx)), wx = gx - i0;
          const k00 = j0 * NX + i0, k10 = k00 + 1, k01 = k00 + NX, k11 = k01 + 1;
          const w00 = (1 - wx) * (1 - wy), w10 = wx * (1 - wy), w01 = (1 - wx) * wy, w11 = wx * wy;
          const o = (j * (nx + 1) + i) * 3;
          for (let c = 0; c < 3; c++) {
            const dp = (k) => x[k * 3 + c] - base[k * 3 + c];
            saida[o + c] = (dp(k00) * w00 + dp(k10) * w10 + dp(k01) * w01 + dp(k11) * w11) * fator;
          }
        }
      }
    }
    return { avancar, preencher, mouse: m };
  }

  function tecido(canvas, imagem) {
    const gl = canvas.getContext("webgl2", { alpha: true, antialias: true });
    if (!gl) return null;
    const programa = gl.createProgram();
    for (const [tipo, fonte] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
      const s = gl.createShader(tipo);
      gl.shaderSource(s, fonte);
      gl.compileShader(s);
      gl.attachShader(programa, s);
    }
    gl.linkProgram(programa);
    if (!gl.getProgramParameter(programa, gl.LINK_STATUS)) return null;
    gl.useProgram(programa);
    const NX = 70, NY = 120, v = [], idx = [];
    for (let j = 0; j <= NY; j++) for (let i = 0; i <= NX; i++) v.push(i / NX, j / NY);
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
      const a = j * (NX + 1) + i, b = a + NX + 1;
      idx.push(a, b, a + 1, a + 1, b, b + 1);
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
    const p = gl.getAttribLocation(programa, "p");
    gl.enableVertexAttribArray(p);
    gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
    // o deslocamento de cada vértice vem da simulação do pano (massas e molas)
    const pd = gl.getAttribLocation(programa, "d");
    const bufD = gl.createBuffer();
    const deslocamento = new Float32Array((NX + 1) * (NY + 1) * 3);
    gl.bindBuffer(gl.ARRAY_BUFFER, bufD);
    gl.bufferData(gl.ARRAY_BUFFER, deslocamento, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(pd);
    gl.vertexAttribPointer(pd, 3, gl.FLOAT, false, 0, 0);
    const sim = parado ? null : Pano();
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, imagem);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.enable(gl.DEPTH_TEST);
    const u = {};
    ["t", "abre", "forca", "onde", "sombra"].forEach((n) => (u[n] = gl.getUniformLocation(programa, n)));

    let inicio = Infinity, visivel = false, rodando = false, antes = 0;
    // o mouse não dá tranco: só sobe ou desce, devagar, a força da ondulação
    let alvo = 0, forca = 0, onde = 0.5, ondeAlvo = 0.5, dentro = false, xAntes = null;
    function quadro(agora) {
      if (!canvas.isConnected) { rodando = false; soltar(); return; }
      if (!visivel) { rodando = false; return; }
      const dt = Math.min(0.033, (agora - antes) / 1000) || 0.016;
      antes = agora;
      if (sim) sim.avancar(dt);
      const larg = Math.min(1100, Math.round(canvas.clientWidth * Math.min(2, devicePixelRatio || 1))), alt = Math.round(larg * (canvas.clientHeight / canvas.clientWidth || 1.6));
      if (canvas.width !== larg || canvas.height !== alt) { canvas.width = larg; canvas.height = alt; gl.viewport(0, 0, larg, alt); }
      alvo = Math.max(dentro ? 0.55 : 0, alvo * Math.pow(0.45, dt));
      forca += (alvo - forca) * Math.min(1, dt * 1.8);
      onde += (ondeAlvo - onde) * Math.min(1, dt * 2.5);
      const k = parado ? 1 : Math.min(1, Math.max(0, (agora - inicio) / 2600));
      // cai com o próprio peso e assenta
      const abre = k >= 1 ? 1.03 : k * k * (3 - 2 * k) * 1.03;
      if (sim) {
        sim.preencher(deslocamento, NX, NY, Math.min(1, abre / 1.03));
        gl.bindBuffer(gl.ARRAY_BUFFER, bufD);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, deslocamento);
      }
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform1f(u.t, parado ? 2 : agora / 1000);
      gl.uniform1f(u.abre, abre);
      gl.uniform1f(u.forca, forca);
      gl.uniform1f(u.onde, onde);
      // sem a sombra chapada na parede: só o pano (a luz das velas está no CSS)
      gl.uniform1f(u.sombra, 0);
      gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0);
      if (parado) { rodando = false; return; }
      requestAnimationFrame(quadro);
    }
    const acordar = () => { if (!rodando && visivel) { rodando = true; requestAnimationFrame(quadro); } };
    /* cada estandarte novo cria um contexto 3D; quando ele sai da página, o contexto é devolvido ao navegador
       (senão, refazendo o questionário várias vezes, o Chrome passa do limite de contextos e derruba os que estão em uso) */
    let solto = false;
    function soltar() {
      if (solto) return;
      solto = true;
      try { io.disconnect(); const e = gl.getExtension("WEBGL_lose_context"); if (e) e.loseContext(); } catch (e) { /* já perdido */ }
    }
    const io = new IntersectionObserver(([e]) => { visivel = e.isIntersecting; if (!canvas.isConnected) soltar(); else acordar(); });
    io.observe(canvas);
    if (!parado) {
      canvas.addEventListener("pointermove", (e) => {
        const r = canvas.getBoundingClientRect(), x = (e.clientX - r.left) / r.width;
        ondeAlvo = Math.max(0, Math.min(1, (x - 0.5) * 1.52 + 0.5));
        if (xAntes !== null) alvo = Math.min(1, alvo + Math.abs(x - xAntes) * 2.2);
        xAntes = x;
        dentro = true;
        if (sim) {
          const y = (e.clientY - r.top) / r.height, m = sim.mouse, agora = performance.now();
          // da tela de desenho (152% da largura e 1,0857 da altura do pano) para as unidades do pano
          const cx = (x - 0.5) * 1.52, cy = y * (A / L) * 1.14;
          const dt = Math.max(0.008, (agora - m.t) / 1000);
          if (m.vivo) {
            m.vx += (Math.max(-3.5, Math.min(3.5, (cx - m.x) / dt)) - m.vx) * 0.5;
            m.vy += (Math.max(-3.5, Math.min(3.5, (cy - m.y) / dt)) - m.vy) * 0.5;
          }
          m.x = cx; m.y = cy; m.t = agora; m.vivo = true;
        }
      });
      canvas.addEventListener("pointerleave", () => { dentro = false; xAntes = null; if (sim) sim.mouse.vivo = false; });
    }
    return {
      soltar,
      desenrolar(atraso = 0) {
        inicio = performance.now() + atraso;
        if (!parado) setTimeout(() => (alvo = 0.6), atraso + 2300);
        acordar();
      },
    };
  }

  /* devolve o estandarte, ainda enrolado; desenrolar() o solta */
  function criar(c, descricao) {
    const caixa = document.createElement("div");
    caixa.className = "bandeira";
    caixa.setAttribute("role", "img");
    caixa.setAttribute("aria-label", descricao);
    caixa.innerHTML = '<canvas class="pano-vivo" aria-hidden="true"></canvas><img class="mastro" src="assets/salao/mastro.webp" alt="" width="1500" height="360">';
    const canvas = caixa.querySelector("canvas");
    let pano = null, pedido = null;
    arte(c).then((tela) => {
      pano = tecido(canvas, tela);
      if (!pano) { tela.className = "pano-parado"; canvas.replaceWith(tela); return; }
      if (pedido !== null) pano.desenrolar(pedido);
    });
    caixa.desenrolar = (atraso) => { pedido = atraso; if (pano) pano.desenrolar(atraso); };
    // devolve o contexto 3D ao navegador (chamado quando o estandarte é trocado por outro)
    caixa.descartar = () => { pedido = null; if (pano && pano.soltar) pano.soltar(); };
    return caixa;
  }

  window.Bandeira = { criar, arte };
})();
