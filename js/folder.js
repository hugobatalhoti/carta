/* O mapa dobrado como folder, em 3D: capa, abas que se abrem a partir do centro,
   espessura, vinco, sombra e as pegadas que levam até a saída. */
(function () {
  const { formato, blob, limitar, trecho } = Carta;
  const suave = (v) => v * v * (3 - 2 * v);
  const mistura = (a, b, k) => a + (b - a) * k;

  const VERT = `#version 300 es
    uniform vec3 O, U, V;                 // canto e lados do retângulo
    uniform vec3 olho, cima, frente;
    uniform vec2 lente;                   // foco em unidades de tela
    uniform float prof;                   // desempate de profundidade
    out vec3 mundo;
    out vec2 local;
    void main() {
      local = vec2(gl_VertexID & 1, gl_VertexID >> 1);
      mundo = O + U * local.x + V * local.y;
      vec3 r = mundo - olho;
      float z = dot(r, frente);
      gl_Position = vec4(r.x * lente.x, dot(r, cima) * lente.y, z * ((40.0 + 0.1) / (40.0 - 0.1)) - 2.0 * 40.0 * 0.1 / (40.0 - 0.1) - prof * z, z);
    }`;

  const FRAG = `#version 300 es
    precision highp float;
    uniform sampler2D papel, tampo, dentro, capa;
    uniform int tipo;                     // 0 mesa, 1 aba, 2 borda, 3 pegada
    uniform vec3 U, V, olho, normal;
    uniform vec4 atlas, atlasFora;        // uv = xy + local * zw
    uniform vec4 plano, planoFora;        // posição na folha aberta (para o papel)
    uniform int fora;                     // face de fora: 0 lisa, 1 capa
    uniform vec4 dobras;                  // quais lados têm vinco: esq, dir, baixo, cima
    uniform vec3 sO[7], sU[7], sV[7];     // abas que fazem sombra
    uniform int eu;
    uniform vec2 res, vista, meio;        // meio: centro da capa na tela, ao fim do mergulho
    uniform float mh, revela, apaga, alfa, lateral;
    in vec3 mundo;
    in vec2 local;
    out vec4 cor;

    const vec3 NANQUIM = vec3(0.16, 0.085, 0.035);
    const vec3 LUZ = vec3(-0.36, 0.42, 0.83);

    float espelhar(float v) { return 1.0 - abs(mod(v, 2.0) - 1.0); }
    float sorte(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

    vec3 pergaminho(vec2 flat_) {
      // mesma posição de tela que o papel tinha no fim do mergulho
      vec2 p = meio + vec2(flat_.x, -flat_.y) * mh;
      vec2 tam = vec2(textureSize(papel, 0));
      float k = max(vista.x / tam.x, vista.y / tam.y);
      vec2 uv = (p - (vista - tam * k) * 0.5) / (tam * k);
      return texture(papel, vec2(espelhar(uv.x), espelhar(uv.y))).rgb;
    }
    vec3 madeira(vec2 w) {
      vec2 uv = w * vec2(0.34, -0.34 * float(textureSize(tampo, 0).x) / float(textureSize(tampo, 0).y)) + 0.5;
      return texture(tampo, vec2(espelhar(uv.x), espelhar(uv.y))).rgb * 0.82;
    }

    float sombra(vec3 p) {
      float s = 0.0;
      vec3 l = normalize(LUZ);
      for (int i = 0; i < 7; i++) {
        if (i == eu) continue;
        vec3 n = cross(sU[i], sV[i]);
        float d = dot(l, n);
        if (abs(d) < 1e-5) continue;
        float t = dot(sO[i] - p, n) / d;
        if (t < 0.0015) continue;
        vec3 q = p + l * t - sO[i];
        float a = dot(q, sU[i]) / dot(sU[i], sU[i]), b = dot(q, sV[i]) / dot(sV[i], sV[i]);
        float borda = min(min(a, 1.0 - a) * length(sU[i]), min(b, 1.0 - b) * length(sV[i]));
        float macio = 0.008 + t * 0.16;
        s = max(s, smoothstep(-macio, macio, borda) * (1.0 - smoothstep(0.1, 1.6, t) * 0.6));
      }
      return s;
    }

    void main() {
      vec2 tela_ = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y) / res * vista;
      vec3 c;
      if (tipo == 3) {
        // sola e calcanhar
        vec2 q = local * 2.0 - 1.0;
        float sola = 1.0 - smoothstep(0.85, 1.0, length((q - vec2(0.28, 0.0)) / vec2(0.62, 0.72)));
        float salto = 1.0 - smoothstep(0.85, 1.0, length((q - vec2(-0.62, 0.0)) / vec2(0.33, 0.52)));
        float a = max(sola, salto) * alfa;
        if (a < 0.02) discard;
        cor = vec4(vec3(0.27, 0.05, 0.05), a);
        return;
      }
      if (tipo == 0) {
        c = madeira(mundo.xy);
        c *= 1.0 - 0.55 * sombra(mundo);
        // no começo a mesa ainda é a própria folha do mergulho
        c = mix(pergaminho(vec2((tela_.x - meio.x) / mh, (meio.y - tela_.y) / mh)), c, revela);
      } else if (tipo == 2) {
        c = pergaminho(plano.xy + local * plano.zw) * mix(1.0, 0.62, revela);
      } else {
        vec3 ver = olho - mundo;
        vec3 n = normal;
        bool interna = dot(ver, n) > 0.0;
        if (!interna) n = -n;
        float tinta = 0.0;
        vec2 flat_;
        if (interna) {
          flat_ = plano.xy + local * plano.zw;
          tinta = texture(dentro, atlas.xy + local * atlas.zw).r;
        } else {
          flat_ = planoFora.xy + local * planoFora.zw;
          if (fora == 1) tinta = texture(capa, atlasFora.xy + local * atlasFora.zw).r;
          else {
            vec2 m = min(local, 1.0 - local) * vec2(length(U), length(V));
            float d = min(m.x, m.y);
            tinta = (smoothstep(0.004, 0.0, abs(d - 0.028)) + smoothstep(0.002, 0.0, abs(d - 0.040))) * 0.55;
          }
        }
        c = mix(pergaminho(flat_), NANQUIM, tinta * 0.93);
        // vincos: sombra no fundo da dobra e um fio de luz ao lado
        vec2 tam = vec2(length(U), length(V));
        vec4 d = vec4(local.x * tam.x, (1.0 - local.x) * tam.x, local.y * tam.y, (1.0 - local.y) * tam.y);
        for (int i = 0; i < 4; i++) {
          if (dobras[i] < 0.5) continue;
          c *= 1.0 - revela * 0.30 * (1.0 - smoothstep(0.0, 0.045, d[i]));
          c += revela * 0.07 * smoothstep(0.012, 0.0, abs(d[i] - 0.016));
        }
        float luz = 0.50 + 0.60 * max(0.0, dot(n, normalize(LUZ)));
        c *= mix(1.0, luz * (1.0 - 0.42 * sombra(mundo + n * 0.001)), revela);
        c += (sorte(gl_FragCoord.xy) - 0.5) / 255.0;
      }
      // mesmas bordas e vinheta do fim do mergulho
      c *= mix(mix(0.72, 1.0, smoothstep(0.0, lateral, min(tela_.x, vista.x - tela_.x))), 1.0, revela);
      c *= 1.0 - 0.28 * smoothstep(0.55, 1.15, length((tela_ - vista * 0.5) / vista) * 1.55);
      cor = vec4(c * apaga, 1.0);
    }`;

  // caminho das pegadas em "unidades de aba": -1..1 centro, ±2 primeira aba, ±3 segunda
  const TRILHA = [[0, 0.02], [-0.7, -0.12], [-1.5, -0.12], [-2.5, 0.02], [-2.6, -0.28], [-1.7, -0.33], [-0.7, -0.24],
    [0.5, -0.30], [1.45, -0.02], [2.4, 0.04], [2.55, -0.28], [1.6, -0.34], [0.85, -0.42], [0.35, -0.62], [0.06, -0.75], [0.0, -0.86]];

  window.Folder = function (gl, palco) {
    const dir = `assets/${formato}/`;
    let programa, tex = [], M, L = 0, A = 0, trilha = [], passos = [];
    const u = {};

    function compilar(tipo, fonte) {
      const s = gl.createShader(tipo);
      gl.shaderSource(s, fonte);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      return s;
    }

    function textura(img) {
      const t = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      const an = gl.getExtension("EXT_texture_filter_anisotropic");
      if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 8);
      img.close();
      return t;
    }

    async function carregar() {
      M = await fetch(dir + "folder.json").then((r) => r.json());
      const opcoes = { colorSpaceConversion: "none", premultiplyAlpha: "none" };
      const imgs = await Promise.all(["papel.webp", "tampo.webp", "mapa-dentro.webp", "mapa-capa.webp"]
        .map((n) => blob(dir + n).then((b) => createImageBitmap(b, opcoes))));
      tex = imgs.map(textura);
      programa = gl.createProgram();
      gl.attachShader(programa, compilar(gl.VERTEX_SHADER, VERT));
      gl.attachShader(programa, compilar(gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(programa);
      if (!gl.getProgramParameter(programa, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(programa));
      for (const n of ["O", "U", "V", "olho", "cima", "frente", "lente", "prof", "tipo", "normal", "atlas", "atlasFora", "plano", "planoFora",
        "fora", "dobras", "sO", "sU", "sV", "eu", "res", "vista", "meio", "mh", "revela", "apaga", "alfa", "lateral", "papel", "tampo", "dentro", "capa"]) {
        u[n] = gl.getUniformLocation(programa, n);
      }
      preparar();
    }

    /* "unidades de aba" -> posição na folha aberta */
    function posicao([a, y]) {
      const c2 = M.c / 2, x = Math.abs(a) <= 1 ? a * c2 : Math.sign(a) * (c2 + (Math.abs(a) - 1) * M.f);
      return [x, y > -0.5 ? y : -0.5 + ((y + 0.5) / 0.47) * M.t];
    }
    function preparar() {
      const p = TRILHA.map(posicao);
      trilha = [];
      for (let i = 0; i < p.length - 1; i++) {
        const a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(p.length - 1, i + 2)];
        for (let k = 0; k < 30; k++) {
          const t = k / 30, t2 = t * t, t3 = t2 * t;
          trilha.push([0, 1].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t3)));
        }
      }
      trilha.push(p[p.length - 1]);
      // mesma distância entre os pontos: a câmera anda em velocidade constante
      const soma = [0];
      for (let i = 1; i < trilha.length; i++) soma.push(soma[i - 1] + Math.hypot(trilha[i][0] - trilha[i - 1][0], trilha[i][1] - trilha[i - 1][1]));
      const total = soma[soma.length - 1], N = 600, igual = [];
      for (let n = 0, i = 1; n <= N; n++) {
        const d = (total * n) / N;
        while (i < trilha.length - 1 && soma[i] < d) i++;
        const k = limitar((d - soma[i - 1]) / (soma[i] - soma[i - 1] || 1));
        igual.push([mistura(trilha[i - 1][0], trilha[i][0], k), mistura(trilha[i - 1][1], trilha[i][1], k)]);
      }
      trilha = igual;
      const intervalo = formato === "m" ? 0.04 : 0.052;
      passos = [];
      let andado = 0, lado = 1;
      for (let i = 1; i < trilha.length; i++) {
        andado += Math.hypot(trilha[i][0] - trilha[i - 1][0], trilha[i][1] - trilha[i - 1][1]);
        if (andado >= intervalo) {
          andado = 0;
          lado = -lado;
          const ang = Math.atan2(trilha[i][1] - trilha[i - 1][1], trilha[i][0] - trilha[i - 1][0]);
          const d = intervalo * 0.3 * lado;
          // nunca além da beirada do mapa, nem a ponta do pé
          const bx = M.c / 2 + 2 * M.f - intervalo, by = 0.5 + M.t - intervalo;
          passos.push({ x: limitar(trilha[i][0] - Math.sin(ang) * d, -bx, bx), y: limitar(trilha[i][1] + Math.cos(ang) * d, -by, by), ang, i: i / (trilha.length - 1) });
        }
      }
    }

    /* ponto do caminho em um índice quebrado: sem arredondar, a câmera não anda aos saltos */
    function naTrilha(k) {
      k = limitar(k, 0, trilha.length - 1);
      const i = Math.min(Math.floor(k), trilha.length - 2), f = k - i;
      return [mistura(trilha[i][0], trilha[i + 1][0], f), mistura(trilha[i][1], trilha[i + 1][1], f)];
    }

    /* ---------- as abas para um grau de abertura a (0..1) ---------- */
    function abas(a) {
      const c = M.c, c2 = c / 2, f = M.f, t = M.t, th = 0.004;
      const meiaL = c2 + 2 * f, meiaA = 0.5 + t;
      const PI = Math.PI;
      const fase = (x, y) => suave(trecho(a, x, y));
      // retângulo na folha aberta -> coordenadas da textura (v = 0 em cima)
      const noAtlas = (x0, y0, dx, dy) => [(x0 + meiaL) / (2 * meiaL), (meiaA - y0) / (2 * meiaA), dx / (2 * meiaL), -dy / (2 * meiaA)];
      const naCapa = (x0, y0, dx, dy) => [(x0 + c2) / c, 0.5 - y0, dx / c, -dy];

      const lista = [{
        O: [-c2, -0.5, 0], U: [c, 0, 0], V: [0, 1, 0], N: [0, 0, 1],
        atlas: noAtlas(-c2, -0.5, c, 1), plano: [-c2, -0.5, c, 1], planoFora: [-c2, -0.5, c, 1], fora: 0, dobras: [1, 1, 1, 1],
      }];

      // laterais: s = -1 esquerda, +1 direita
      for (const [s, ini1, ini2] of [[-1, 0.0, 0.58], [1, 0.07, 0.68]]) {
        const fi = PI * fase(ini1, ini1 + 0.27);
        const k = fase(ini2, ini2 + 0.25);
        const dir1 = [-s * Math.cos(fi), 0, Math.sin(fi)];
        const z1 = (3 * th * (1 + Math.cos(fi))) / 2;
        const O1 = [s * c2, -0.5, z1];
        const interna1 = [-s * Math.sin(fi), 0, -Math.cos(fi)];
        lista.push({
          O: O1, U: dir1.map((v) => v * f), V: [0, 1, 0], N: interna1,
          atlas: noAtlas(s * c2, -0.5, s * f, 1), plano: [s * c2, -0.5, s * f, 1],
          atlasFora: naCapa(s * c2, -0.5, -s * f, 1), planoFora: [s * c2, -0.5, -s * f, 1], fora: 1,
          dobras: [1, 1, 0, 0],
        });
        const psi = fi - PI * (1 - k);
        const dir2 = [-s * Math.cos(psi), 0, Math.sin(psi)];
        const O2 = [0, 1, 2].map((j) => O1[j] + dir1[j] * f + interna1[j] * th * (1 - k));
        lista.push({
          O: O2, U: dir2.map((v) => v * f), V: [0, 1, 0], N: [-s * Math.sin(psi), 0, -Math.cos(psi)],
          atlas: noAtlas(s * (c2 + f), -0.5, s * f, 1), plano: [s * (c2 + f), -0.5, s * f, 1],
          planoFora: [s * (c2 + f), -0.5, -s * f, 1], fora: 0, dobras: [1, 0, 0, 0],
        });
      }

      // de cima e de baixo
      for (const [s, ini] of [[1, 0.27], [-1, 0.39]]) {
        const x = PI * fase(ini, ini + 0.21);
        const z = (th * (1 + Math.cos(x))) / 2;
        lista.push({
          O: [-c2, s * 0.5, z], U: [c, 0, 0], V: [0, -s * Math.cos(x) * t, Math.sin(x) * t],
          N: [0, -s * Math.sin(x), -Math.cos(x)],
          atlas: noAtlas(-c2, s * 0.5, c, s * t), plano: [-c2, s * 0.5, c, s * t],
          planoFora: [-c2, s * 0.5, c, -s * t], fora: 0, dobras: [0, 0, 1, 0],
        });
      }
      return lista;
    }

    function medir() {
      L = palco.clientWidth;
      A = palco.clientHeight;
    }

    /* ---------- câmera ---------- */
    function cameraEm(s) {
      const visivel = Math.min(A, innerHeight);
      const F = A * 2.4;
      const mh = Math.min(visivel, L / M.c);
      const largura = M.c + 4 * M.f, altura = 1 + 2 * M.t;
      const dist = (mundoPorPixel) => F * mundoPorPixel;
      const fim = trilha[trilha.length - 1];

      const fechada = dist(1 / mh) + 0.012;
      const recuada = dist(1 / (mh * 0.78));
      const aberta = dist(Math.max(largura / (L * 0.95), altura / (visivel * 0.9)));
      const perto = dist(formato === "m" ? 0.86 / L : Math.max(1.9 / L, 1.05 / visivel));
      const a = trecho(s, 0.07, 0.56);

      let tx = 0, ty = 0, D = fechada, incl = 0;
      if (s < 0.07) {
        D = mistura(fechada, recuada, suave(trecho(s, 0, 0.07)));
      } else if (s < 0.62) {
        D = Math.exp(mistura(Math.log(recuada), Math.log(aberta), suave(trecho(a, 0, 0.92))));
        incl = 0.42 * Math.sin(Math.PI * trecho(s, 0.07, 0.62));
      } else {
        // desce até as pegadas e as acompanha
        const chega = suave(trecho(s, 0.62, 0.70));
        const k = trecho(s, 0.66, 0.97) * (trilha.length - 1);
        let px = 0, py = 0, n = 0;
        for (let j = -60; j <= 60; j += 4) {
          const p = naTrilha(k + j);
          px += p[0]; py += p[1]; n++;
        }
        px /= n; py /= n;
        const sai = suave(trecho(s, 0.95, 1));
        tx = mistura(0, mistura(px, fim[0], sai), chega);
        ty = mistura(0, mistura(py, fim[1] + 0.1, sai), chega);
        D = Math.exp(mistura(Math.log(aberta), Math.log(perto), chega));
        incl = 0.34 * chega;
      }
      return { ...montarCamera(tx, ty, D, incl), a, alvo: { tx, ty, D, incl } };
    }

    /* câmera olhando o ponto (tx, ty) da mesa; D é a distância e incl a inclinação */
    function montarCamera(tx, ty, D, incl) {
      const visivel = Math.min(A, innerHeight), F = A * 2.4;
      ty -= ((A - visivel) / 2) * (D / F);
      return {
        olho: [tx, ty - D * Math.sin(incl), D * Math.cos(incl)],
        cima: [0, Math.cos(incl), Math.sin(incl)], frente: [0, Math.sin(incl), -Math.cos(incl)],
        lente: [(2 * F) / L, (2 * F) / A], mh: Math.min(visivel, L / M.c), meio: [L / 2, visivel / 2], a: 1,
      };
    }

    /* s: 0 capa fechada, 1 saída do mapa; outra: câmera que já saiu do mapa */
    function desenhar(s, outra) {
      if (!programa) return;
      const cam = outra || cameraEm(s);
      const apaga = 1;
      const lista = abas(cam.a);
      gl.useProgram(programa);
      ["papel", "tampo", "dentro", "capa"].forEach((n, i) => {
        gl.activeTexture(gl.TEXTURE0 + i);
        gl.bindTexture(gl.TEXTURE_2D, tex[i]);
        gl.uniform1i(u[n], i);
      });
      gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
      gl.enable(gl.DEPTH_TEST);
      gl.depthFunc(gl.LEQUAL);
      gl.clear(gl.DEPTH_BUFFER_BIT);
      gl.disable(gl.BLEND);
      gl.uniform3fv(u.olho, cam.olho);
      gl.uniform3fv(u.cima, cam.cima);
      gl.uniform3fv(u.frente, cam.frente);
      gl.uniform2fv(u.lente, cam.lente);
      gl.uniform2f(u.res, gl.canvas.width, gl.canvas.height);
      gl.uniform2f(u.vista, L, A);
      gl.uniform2fv(u.meio, cam.meio);
      gl.uniform1f(u.mh, cam.mh);
      gl.uniform1f(u.lateral, L * (formato === "m" ? 220 / 1170 : 300 / 2560) * 0.45);
      gl.uniform1f(u.revela, suave(trecho(s, 0.004, 0.07)));
      gl.uniform1f(u.apaga, apaga);
      gl.uniform3fv(u.sO, lista.flatMap((q) => q.O));
      gl.uniform3fv(u.sU, lista.flatMap((q) => q.U));
      gl.uniform3fv(u.sV, lista.flatMap((q) => q.V));

      const ret = (O, U, V) => {
        gl.uniform3fv(u.O, O);
        gl.uniform3fv(u.U, U);
        gl.uniform3fv(u.V, V);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      };

      // mesa
      gl.uniform1i(u.tipo, 0);
      gl.uniform1i(u.eu, -1);
      gl.uniform1f(u.prof, 0);
      ret([-12, -9, -0.006], [24, 0, 0], [0, 18, 0]);

      const esp = 0.0016;
      lista.forEach((q, i) => {
        gl.uniform1i(u.eu, i);
        gl.uniform3fv(u.normal, q.N);
        gl.uniform4fv(u.atlas, q.atlas);
        gl.uniform4fv(u.atlasFora, q.atlasFora || q.atlas);
        gl.uniform4fv(u.plano, q.plano);
        gl.uniform4fv(u.planoFora, q.planoFora);
        gl.uniform1i(u.fora, q.fora);
        gl.uniform4fv(u.dobras, q.dobras);
        const soma = (v, k) => v.map((x, j) => x + q.N[j] * k);
        const O = soma(q.O, esp / 2);
        // espessura: as quatro bordas e depois a face voltada para a câmera
        gl.uniform1i(u.tipo, 2);
        const t = q.N.map((v) => -v * esp);
        ret(O, q.U, t);
        ret(O.map((v, j) => v + q.V[j]), q.U, t);
        ret(O, q.V, t);
        ret(O.map((v, j) => v + q.U[j]), q.V, t);
        gl.uniform1i(u.tipo, 1);
        const visivel = q.N.reduce((acc, v, j) => acc + v * (cam.olho[j] - q.O[j]), 0) > 0;
        ret(soma(q.O, visivel ? esp / 2 : -esp / 2), q.U, q.V);
      });

      // pegadas
      const anda = trecho(s, 0.64, 0.97);
      if (anda > 0) {
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.depthMask(false);
        gl.uniform1i(u.tipo, 3);
        gl.uniform1f(u.prof, 0.0004);
        const tam = formato === "m" ? 0.036 : 0.046;
        for (const p of passos) {
          const idade = anda - p.i;
          if (idade < 0) break;
          // cada pegada pousa aos poucos, um pouco maior, e assenta
          const pousa = suave(limitar(idade * 38));
          gl.uniform1f(u.alfa, pousa * Math.max(0.55, 1 - idade * 2.2) * apaga);
          const t1 = tam * (1.35 - 0.35 * pousa);
          const cx = Math.cos(p.ang) * t1, cy = Math.sin(p.ang) * t1;
          ret([p.x - cx / 2 + cy * 0.31, p.y - cy / 2 - cx * 0.31, 0.012], [cx, cy, 0], [-cy * 0.62, cx * 0.62, 0]);
        }
        gl.depthMask(true);
        gl.disable(gl.BLEND);
      }
      gl.disable(gl.DEPTH_TEST);
    }

    return { carregar, medir, desenhar, montarCamera, passos: () => passos, folha: () => M, final: () => cameraEm(1).alvo, pronto: () => !!programa };
  };
})();
