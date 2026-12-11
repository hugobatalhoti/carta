/* Mergulho no papel, num shader: a tinta da carta escorre e desenha a capa do mapa. */
(function () {
  const { formato, blob, limitar } = Carta;

  const VERTICE = `#version 300 es
    void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4.0 - 1.0, 0.0, 1.0); }`;

  const FRAGMENTO = `#version 300 es
    precision highp float;
    uniform sampler2D papelFim, tintaFim, escrito, tela0, tela1, tela2, papel, tampo, rolo;
    uniform vec2 res, vista;      // pixels do canvas e do palco
    uniform vec4 quadro;          // onde o último quadro da carta é desenhado
    uniform vec4 mapa;            // x, margem do topo, largura e altura de cada tela do mapa
    uniform float t;              // mergulho 0..1
    uniform float camera, borda, alturaRolo, afasta, folga;
    out vec4 cor;

    const vec3 NANQUIM = vec3(0.16, 0.085, 0.035);

    float sorte(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float ruido(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(sorte(i), sorte(i + vec2(1, 0)), f.x), mix(sorte(i + vec2(0, 1)), sorte(i + vec2(1, 1)), f.x), f.y);
    }
    float fbm(vec2 p) { return 0.55 * ruido(p) + 0.3 * ruido(p * 2.13) + 0.15 * ruido(p * 4.37); }
    float espelhar(float v) { return 1.0 - abs(mod(v, 2.0) - 1.0); }

    vec2 cobrir(sampler2D img, vec2 p) {
      vec2 tam = vec2(textureSize(img, 0));
      float k = max(vista.x / tam.x, vista.y / tam.y);
      return (p - (vista - tam * k) * 0.5) / (tam * k);
    }

    // r = traço, g = momento em que ele aparece
    vec2 desenho(float i, vec2 uv) {
      if (uv.x < 0.0 || uv.x > 1.0) return vec2(0.0, 1.0);
      if (i < 0.5) return texture(tela0, uv).rg;
      if (i < 1.5) return texture(tela1, uv).rg;
      return texture(tela2, uv).rg;
    }

    void main() {
      vec2 p = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y) / res * vista;
      vec2 centro = vista * 0.5;
      // ao desenrolar, a câmera recua e a mesa aparece dos lados
      vec2 mundo = (p - centro) / afasta + centro + vec2(0.0, camera);
      float menor = min(vista.x, vista.y);
      vec2 q = p / menor;

      // pergaminho
      vec2 base = cobrir(papel, vec2(mundo.x, espelhar(mundo.y / vista.y) * vista.y));
      vec3 c = texture(papel, base).rgb;

      if (t < 1.0) {
        // folha da carta, cada vez mais perto
        vec2 f = (p - centro) / (1.0 + 0.12 * t) + centro;
        vec3 folha = texture(papelFim, (f - quadro.xy) / quadro.zw).rgb;
        c = mix(folha, c, smoothstep(0.22, 0.72, t));
      }

      // coordenada no mapa
      float y = mundo.y - mapa.y;
      float i = clamp(floor(y / mapa.w), 0.0, 2.0);
      vec2 uv = vec2((mundo.x - mapa.x) / mapa.z, y / mapa.w - i);

      // até onde a tinta já chegou
      float frente;
      if (i < 0.5) frente = smoothstep(0.18, 1.0, t) * 1.12;
      else frente = (borda - mapa.y) / mapa.w - folga - i;

      float recente = 1.0 - smoothstep(0.0, 0.22, frente - desenho(i, uv).g);
      vec2 escorre = (vec2(fbm(q * 11.0), fbm(q * 11.0 + 7.3)) - 0.5) * 0.020 * recente * (1.0 - step(0.999, t) * step(0.5, i));
      vec2 d = (y >= 0.0 && y < mapa.w * 3.0) ? desenho(i, uv + escorre) : vec2(0.0, 1.0);
      float chegou = smoothstep(0.0, 0.035, frente - d.g);
      float traco = d.r * chegou;
      float molhado = chegou * (1.0 - smoothstep(0.0, 0.10, frente - d.g));
      c = mix(c, mix(NANQUIM, NANQUIM * 0.35, molhado), clamp(traco * (0.93 + molhado), 0.0, 1.0));

      if (t < 1.0) {
        // a escrita se solta, incha e escorre do centro para fora
        vec2 rumo = (p - centro) / menor;
        float r = length(rumo);
        vec2 onda = vec2(fbm(q * 5.0 + t), fbm(q * 5.0 + 19.1 - t)) - 0.5;
        vec2 f = (p - centro) / (1.0 + 0.12 * t) + centro;
        f -= (rumo * t * t * 0.34 + onda * t * 0.22) * menor;
        vec2 u = (f - quadro.xy) / quadro.zw;
        /* a tinta é a do próprio último quadro da carta (quadro escrito / mesmo quadro sem tinta):
           mesma cor e mesma espessura do começo ao fim; aqui ela só se distorce e some */
        float onde = smoothstep(0.0, 0.2, texture(tintaFim, u).r) * (1.0 - smoothstep(0.34, 0.68, t));
        vec3 razao = clamp(texture(escrito, u).rgb / max(texture(papelFim, u).rgb, vec3(0.04)), 0.0, 1.0);
        c *= mix(vec3(1.0), razao, onde);

        // veios de tinta correndo à frente do desenho
        float ang = atan(rumo.y, rumo.x);
        float veio = fbm(vec2(ang * 7.0 + fbm(q * 4.0) * 3.0, r * 3.0 - t * 4.0));
        float alcance = smoothstep(0.1, 0.95, t) * length(centro / menor) * 1.15;
        float faixa = smoothstep(0.34, 0.0, abs(r - alcance + 0.08));
        float fio = smoothstep(0.60, 0.74, veio) * faixa * smoothstep(0.08, 0.28, r) * smoothstep(0.1, 0.3, t) * (1.0 - smoothstep(0.75, 0.98, t));
        c = mix(c, NANQUIM, fio * 0.75);
      }

      // além das bordas: a mesa; sobre a borda de baixo, o rolo ainda fechado
      float alem = mundo.y - borda;
      float lado = abs(mundo.x - centro.x) - vista.x * 0.5 + (ruido(vec2(mundo.y / menor * 60.0, 1.0)) - 0.5) * 0.004 * menor;
      float fora = max(alem, lado);
      if (fora > 0.0) {
        vec2 m = cobrir(tampo, vec2(espelhar(mundo.x / vista.x) * vista.x, espelhar(mundo.y / vista.y) * vista.y));
        c = texture(tampo, m).rgb * mix(0.30, 0.92, smoothstep(0.0, alturaRolo * 0.9, fora));
      } else {
        c *= mix(0.55, 1.0, smoothstep(0.0, alturaRolo * 0.9, -alem));
        c *= mix(0.72, 1.0, smoothstep(0.0, alturaRolo * 0.45, -lado));
      }
      vec2 r = vec2((mundo.x - centro.x) / (vista.x * 1.07) + 0.5, (alem + alturaRolo * 0.62) / alturaRolo);
      if (r.x > 0.0 && r.x < 1.0 && r.y > 0.0 && r.y < 1.0) {
        vec4 s = texture(rolo, r);
        c = mix(c, s.rgb * vec3(0.84, 0.78, 0.70), s.a);
      }

      c *= 1.0 - 0.28 * smoothstep(0.55, 1.15, length((p - centro) / vista) * 1.55) * smoothstep(0.5, 1.0, t);
      c += (sorte(gl_FragCoord.xy) - 0.5) / 255.0;
      cor = vec4(c, 1.0);
    }`;

  window.Mapa = function (canvas, palco) {
    const gl = canvas.getContext("webgl2", { alpha: false, antialias: true, powerPreference: "high-performance" });
    if (!gl) return null;
    const dir = `assets/${formato}/`;
    const nomes = { papelFim: "fim-papel.webp", tintaFim: "fim-tinta.webp", escrito: "q/756.webp", tela0: "mapa-capa.webp", papel: "papel.webp", tampo: "tampo.webp" };
    const VAZIAS = ["tela1", "tela2", "rolo"];   // o shader ainda as declara
    const texturas = [];
    let programa, u = {}, pronto = false, L = 0, A = 0, proporcao = 16 / 9;

    function compilar(tipo, fonte) {
      const s = gl.createShader(tipo);
      gl.shaderSource(s, fonte);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      return s;
    }

    async function carregar() {
      programa = gl.createProgram();
      gl.attachShader(programa, compilar(gl.VERTEX_SHADER, VERTICE));
      gl.attachShader(programa, compilar(gl.FRAGMENT_SHADER, FRAGMENTO));
      gl.linkProgram(programa);
      if (!gl.getProgramParameter(programa, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(programa));
      gl.useProgram(programa);
      const opcoes = { colorSpaceConversion: "none", premultiplyAlpha: "none" };
      const imagens = await Promise.all(Object.values(nomes).map((n) => blob(dir + n).then((b) => createImageBitmap(b, opcoes))));
      [...Object.keys(nomes), ...VAZIAS].forEach((nome, i) => {
        const img = imagens[i];
        texturas[i] = gl.createTexture();
        gl.activeTexture(gl.TEXTURE0 + i);
        gl.bindTexture(gl.TEXTURE_2D, texturas[i]);
        if (img) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.uniform1i(gl.getUniformLocation(programa, nome), i);
        if (nome === "tela0") proporcao = img.width / img.height;
        if (img) img.close();
      });
      for (const n of ["res", "vista", "quadro", "mapa", "t", "camera", "borda", "alturaRolo", "afasta", "folga"]) {
        u[n] = gl.getUniformLocation(programa, n);
      }
      pronto = true;
    }

    function medir() {
      L = palco.clientWidth;
      A = palco.clientHeight;
      const dpr = Math.min(devicePixelRatio || 1, formato === "m" ? 2 : 1.5);
      canvas.width = Math.round(L * dpr);
      canvas.height = Math.round(A * dpr);
    }

    /* t: mergulho; s: quanto do rolo já se abriu; caixa: onde está o último quadro */
    function desenhar(t, s, caixa) {
      if (!pronto) return;
      gl.useProgram(programa);
      texturas.forEach((tx, i) => {
        gl.activeTexture(gl.TEXTURE0 + i);
        gl.bindTexture(gl.TEXTURE_2D, tx);
      });

      // no celular a barra do navegador cobre o pé do palco
      const visivel = Math.min(A, innerHeight);
      const mh = Math.min(visivel, L / proporcao);
      const mw = mh * proporcao;
      const margem = (visivel - mh) / 2;
      const rolo = L * (formato === "m" ? 220 / 1170 : 300 / 2560);
      const fim = margem * 2 + mh * 3;
      const borda = A + rolo + (fim - A - rolo) * s;
      const frente = A + rolo + (visivel * 0.86 - A - rolo) * limitar(s / 0.08);
      const camera = Math.max(0, borda - frente);

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(u.res, canvas.width, canvas.height);
      gl.uniform2f(u.vista, L, A);
      gl.uniform4f(u.quadro, caixa.x, caixa.y, caixa.w, caixa.h);
      gl.uniform4f(u.mapa, (L - mw) / 2, margem, mw, mh);
      gl.uniform1f(u.t, t);
      gl.uniform1f(u.camera, camera);
      gl.uniform1f(u.borda, borda);
      gl.uniform1f(u.alturaRolo, rolo);
      gl.uniform1f(u.afasta, 1 - 0.08 * limitar(s / 0.1));
      // no fim do rolo a tinta alcança os últimos nomes
      gl.uniform1f(u.folga, 0.16 - 0.45 * limitar((s - 0.85) / 0.15));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    return { carregar, medir, desenhar, gl };
  };
})();
