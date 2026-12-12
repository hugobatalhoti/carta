/* Passagem entre partes do site (~1 s): a tinta engole a tela em redemoinho a partir
   do clique, a página salta por baixo dela e a tinta se abre do centro no destino. */
window.Portal = (function () {
  const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canvas = document.createElement("canvas");
  canvas.className = "portal";
  canvas.setAttribute("aria-hidden", "true");
  // o contexto 3D e o sombreador (≈0,5 s de espera da GPU) só são criados quando a página está ociosa,
  // ou no primeiro clique, se ele vier antes: nada disso trava a carga nem a introdução
  let gl = null, montado = false;
  const u = {};
  let ocupado = false;

  const VERT = "attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }";
  const FRAG = `
    precision highp float;
    uniform vec2 res, origem;
    uniform float k, abrindo, tempo;
    float sorte(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float ruido(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(sorte(i), sorte(i + vec2(1.0, 0.0)), f.x), mix(sorte(i + vec2(0.0, 1.0)), sorte(i + vec2(1.0, 1.0)), f.x), f.y);
    }
    float fbm(vec2 p) { return 0.55 * ruido(p) + 0.3 * ruido(p * 2.13) + 0.15 * ruido(p * 4.37); }
    void main() {
      vec2 p = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y);
      float menor = min(res.x, res.y);
      vec2 d = (p - origem) / menor;
      float longe = max(max(length(origem), length(res - origem)), max(length(vec2(res.x, 0.0) - origem), length(vec2(0.0, res.y) - origem))) / menor;
      float r = length(d);
      // o redemoinho torce a tinta quanto mais perto do centro
      float a = atan(d.y, d.x) + (1.0 - r / longe) * 2.6 + tempo * 2.2;
      vec2 giro = vec2(cos(a), sin(a)) * r;
      float fios = fbm(giro * 3.2 + tempo * 0.6);
      float borda = r / longe + (fbm(giro * 5.0 - tempo) - 0.5) * 0.42 + (fbm(d * 26.0) - 0.5) * 0.07;
      float frente = k * 1.55 - 0.28;
      float coberto = 1.0 - smoothstep(frente - 0.012, frente + 0.012, borda);
      if (abrindo > 0.5) coberto = 1.0 - coberto;
      float aro = exp(-abs(borda - frente) * 38.0) * step(0.001, k) * step(k, 0.999);
      vec3 cor = vec3(0.028, 0.026, 0.030) + vec3(0.07, 0.055, 0.04) * smoothstep(0.45, 0.85, fios);
      // faíscas arrastadas pelo giro
      vec2 g = giro * 28.0;
      cor += vec3(1.0, 0.82, 0.52) * step(0.985, sorte(floor(g))) * (1.0 - smoothstep(0.05, 0.32, length(fract(g) - 0.5))) * 0.8;
      vec3 ouro = vec3(1.0, 0.78, 0.45);
      float alfa = max(coberto, aro * 0.9);
      cor = mix(cor, ouro, clamp(aro, 0.0, 1.0) * 0.85);
      gl_FragColor = vec4(cor * alfa, alfa);
    }`;

  function montar() {
    if (montado) return;
    montado = true;
    if (parado) return;
    gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl) return;
    const programa = gl.createProgram();
    [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]].forEach(([tipo, fonte]) => {
      const s = gl.createShader(tipo);
      gl.shaderSource(s, fonte);
      gl.compileShader(s);
      gl.attachShader(programa, s);
    });
    gl.linkProgram(programa);
    gl.useProgram(programa);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    ["res", "origem", "k", "abrindo", "tempo"].forEach((n) => (u[n] = gl.getUniformLocation(programa, n)));
    document.body.append(canvas);
  }
  setTimeout(function esperar() {
    if (montado) return;
    if (window.Carta && !window.Carta.parada(900)) return setTimeout(esperar, 500);
    (window.requestIdleCallback || setTimeout)(montar);
  }, 6000);

  const suave = (v) => v * v * (3 - 2 * v);
  function fase(duracao, abrindo, inicio) {
    return new Promise((ok) => {
      const t0 = performance.now();
      const passo = (agora) => {
        const k = Math.min(1, (agora - t0) / duracao);
        gl.uniform1f(u.k, suave(k));
        gl.uniform1f(u.abrindo, abrindo);
        gl.uniform1f(u.tempo, (agora - inicio) / 1000);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        if (k < 1) requestAnimationFrame(passo);
        else ok();
      };
      requestAnimationFrame(passo);
    });
  }
  const quadros = (n) => new Promise((ok) => { const f = () => (n-- > 0 ? requestAnimationFrame(f) : ok()); f(); });

  async function ir(x, y, trocar) {
    montar();
    if (!gl) return trocar();
    if (ocupado) return;
    ocupado = true;
    const dpr = Math.min(devicePixelRatio || 1, 1.25);
    canvas.width = Math.round(innerWidth * dpr);
    canvas.height = Math.round(innerHeight * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(u.res, canvas.width, canvas.height);
    gl.uniform2f(u.origem, x * dpr, y * dpr);
    gl.clear(gl.COLOR_BUFFER_BIT);
    canvas.classList.add("ativo");
    const inicio = performance.now();
    try {
      await fase(430, 0, inicio);
      await trocar();
      await quadros(8); // o destino se desenha por baixo da tinta
      gl.uniform2f(u.origem, canvas.width / 2, canvas.height / 2);
      await fase(480, 1, inicio);
    } finally {
      canvas.classList.remove("ativo");
      ocupado = false;
    }
  }

  return { ir };
})();
