/* Cabeçalho, logo e textos se desfazem como a tinta da carta: a mesma ondulação
   e o mesmo escorrer do mergulho para o mapa, na cor de cada elemento. */
window.Dissolver = function (canvas, palco, elementos) {
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
  const folha = document.createElement("canvas");
  const g = folha.getContext("2d");
  let programa = null, tex = null, u = {}, pronta = false, L = 0, A = 0, limpo = true;

  const VERT = "attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }";
  const FRAG = `
    precision highp float;
    uniform sampler2D img;
    uniform vec2 res, vista;
    uniform float t;

    float sorte(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float ruido(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(sorte(i), sorte(i + vec2(1.0, 0.0)), f.x), mix(sorte(i + vec2(0.0, 1.0)), sorte(i + vec2(1.0, 1.0)), f.x), f.y);
    }
    float fbm(vec2 p) { return 0.55 * ruido(p) + 0.3 * ruido(p * 2.13) + 0.15 * ruido(p * 4.37); }

    void main() {
      vec2 p = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y) / res * vista;
      vec2 centro = vista * 0.5;
      float menor = min(vista.x, vista.y);
      vec2 q = p / menor;
      // a escrita se solta, incha e escorre do centro para fora
      vec2 rumo = (p - centro) / menor;
      vec2 onda = vec2(fbm(q * 5.0 + t), fbm(q * 5.0 + 19.1 - t)) - 0.5;
      vec2 f = p - (rumo * t * t * 0.34 + onda * t * 0.22) * menor;
      // desfia: o traço se parte em fios antes de sumir
      f += (vec2(fbm(q * 38.0), fbm(q * 38.0 + 7.3)) - 0.5) * t * menor * 0.028;
      vec4 c = texture2D(img, f / vista);
      float e = 0.006 * t * t * menor;
      for (int k = 0; k < 8; k++) {
        float a = float(k) * 0.785398;
        vec4 v = texture2D(img, (f + vec2(cos(a), sin(a)) * e) / vista) * 0.8;
        if (v.a > c.a) c = v;
      }
      // cada ponto some no seu momento
      float resta = smoothstep(-0.12, 0.12, fbm(q * 7.0 + 3.1) - (t * 1.9 - 0.45));
      cor(c * resta * (1.0 - smoothstep(0.42, 0.9, t)));
    }`.replace("void main() {", "void cor(vec4 v) { gl_FragColor = v; }\n    void main() {");

  function compilar(tipo, fonte) {
    const s = gl.createShader(tipo);
    gl.shaderSource(s, fonte);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  }

  if (gl) {
    programa = gl.createProgram();
    gl.attachShader(programa, compilar(gl.VERTEX_SHADER, VERT));
    gl.attachShader(programa, compilar(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(programa);
    gl.useProgram(programa);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    ["res", "vista", "t"].forEach((n) => (u[n] = gl.getUniformLocation(programa, n)));
    tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]
      .forEach(([a, b]) => gl.texParameteri(gl.TEXTURE_2D, a, b));
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  }

  /* ---------- a "foto" dos elementos, desenhada a partir do próprio DOM ---------- */

  /* só traços viram tinta (os fundos apenas se apagam); e tinta nunca é escura */
  const tinta = (cor) => {
    const [r, v, a] = cor.match(/[\d.]+/g).map(Number);
    return r + v + a < 240 ? "#fff" : cor;
  };

  function icone(svg, base) {
    const r = svg.getBoundingClientRect();
    const simbolo = document.querySelector(svg.querySelector("use").getAttribute("href"));
    if (!r.width || !simbolo) return;
    const s = getComputedStyle(svg);
    g.save();
    // nos medalhões o ícone tem respiro em volta: só o desenho vira tinta
    const folga = parseFloat(s.paddingLeft) || 0;
    g.translate(r.left - base.left + folga, r.top - base.top + folga);
    g.scale((r.width - 2 * folga) / 24, (r.height - 2 * folga) / 24);
    g.strokeStyle = tinta(s.color);
    g.lineWidth = parseFloat(s.strokeWidth) || 1.75;
    g.lineCap = g.lineJoin = "round";
    for (const forma of simbolo.children) {
      if (forma.tagName === "path") g.stroke(new Path2D(forma.getAttribute("d")));
      else if (forma.tagName === "circle") {
        g.beginPath();
        g.arc(forma.cx.baseVal.value, forma.cy.baseVal.value, forma.r.baseVal.value, 0, 7);
        g.stroke();
      }
    }
    g.restore();
  }

  /* palavra por palavra, onde o navegador a colocou: preserva quebras e kerning */
  function textos(el, base) {
    const andar = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const faixa = document.createRange();
    for (let no = andar.nextNode(); no; no = andar.nextNode()) {
      const s = getComputedStyle(no.parentElement);
      if (s.clipPath !== "none") continue; // rótulos só para leitores de tela
      g.font = `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
      g.letterSpacing = s.letterSpacing === "normal" ? "0px" : s.letterSpacing;
      g.fillStyle = tinta(s.color);
      g.textBaseline = "middle";
      for (const m of no.data.matchAll(/\S+/g)) {
        faixa.setStart(no, m.index);
        faixa.setEnd(no, m.index + m[0].length);
        const r = faixa.getBoundingClientRect();
        if (r.width > 1) g.fillText(m[0], r.left - base.left, r.top - base.top + r.height / 2);
      }
    }
  }

  function fotografar() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    L = palco.clientWidth;
    A = palco.clientHeight;
    folha.width = canvas.width = Math.round(L * dpr);
    folha.height = canvas.height = Math.round(A * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const base = palco.getBoundingClientRect();
    // se a tinta já estava correndo (a janela mudou), lê as cores originais
    const emTinta = elementos.filter((e) => e.classList.contains("tinta"));
    emTinta.forEach((e) => e.classList.remove("tinta"));
    elementos.forEach((raiz) => {
      raiz.querySelectorAll("svg.icone").forEach((s) => icone(s, base));
      raiz.querySelectorAll("img[data-corte]").forEach((img) => {
        const r = img.parentElement.getBoundingClientRect();
        const corte = Number(img.dataset.corte);
        g.drawImage(img, 0, corte, img.naturalWidth, img.naturalHeight - corte, r.left - base.left, r.top - base.top, r.width, r.height);
      });
      textos(raiz, base);
    });
    emTinta.forEach((e) => e.classList.add("tinta"));
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, folha);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(u.res, canvas.width, canvas.height);
    gl.uniform2f(u.vista, L, A);
    pronta = true;
  }

  function desenhar(t) {
    if (!programa) return false;
    if (t <= 0 || t >= 1) {
      if (!limpo) {
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        limpo = true;
      }
      return true;
    }
    if (!pronta) fotografar();
    gl.uniform1f(u.t, t);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    limpo = false;
    return true;
  }

  return { desenhar, esquecer: () => (pronta = false) };
};
