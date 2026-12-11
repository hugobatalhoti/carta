/* A carta, em segundo plano: decodifica os quadros, guarda cada um como textura na placa de vídeo
   e pinta o canvas. Nada disso passa pela página principal, que fica livre para rolar. */
let gl = null, canvas = null, u = {};
let janela = { centro: 0, sentido: 1, atras: 10, frente: 36 };
const texturas = new Map(), livres = [];
let pendente = null, agendado = false;

const VERT = "#version 300 es\nvoid main() { vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }";
const FRAG = `#version 300 es
  precision highp float;
  uniform sampler2D a, b;
  uniform vec2 res;
  uniform vec4 caixa, lados;
  uniform float quanto, borda, cor;
  out vec4 saida;
  void main() {
    vec2 p = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y);
    vec2 uv = (p - caixa.xy) / caixa.zw;
    vec3 fundo = vec3(11.0 / 255.0);
    if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) { saida = vec4(fundo, 1.0); return; }
    vec3 c = texture(a, uv).rgb;
    if (quanto > 0.0) c = mix(c, texture(b, uv).rgb, quanto);
    c = mix(vec3(dot(c, vec3(0.213, 0.715, 0.072))), c, cor);
    // onde a borda do quadro aparece na tela, ela se apaga no escuro
    float e = 1.0;
    e *= mix(1.0, clamp((p.x - caixa.x) / borda, 0.0, 1.0), lados.x);
    e *= mix(1.0, clamp((p.y - caixa.y) / borda, 0.0, 1.0), lados.y);
    e *= mix(1.0, clamp((caixa.x + caixa.z - p.x) / borda, 0.0, 1.0), lados.z);
    e *= mix(1.0, clamp((caixa.y + caixa.w - p.y) / borda, 0.0, 1.0), lados.w);
    saida = vec4(mix(fundo, c, e), 1.0);
  }`;

function compilar(tipo, texto) {
  const s = gl.createShader(tipo);
  gl.shaderSource(s, texto);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
  return s;
}

function iniciar(c) {
  canvas = c;
  gl = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: "high-performance" });
  if (!gl) throw new Error("sem WebGL2 no worker");
  const prog = gl.createProgram();
  gl.attachShader(prog, compilar(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compilar(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
  gl.useProgram(prog);
  gl.uniform1i(gl.getUniformLocation(prog, "a"), 0);
  gl.uniform1i(gl.getUniformLocation(prog, "b"), 1);
  for (const n of ["res", "caixa", "lados", "quanto", "borda", "cor"]) u[n] = gl.getUniformLocation(prog, n);
  gl.bindVertexArray(gl.createVertexArray());
}

async function quadro(i, blob) {
  const bmp = await createImageBitmap(blob, { colorSpaceConversion: "none", premultiplyAlpha: "none" });
  const d = (i - janela.centro) * janela.sentido;
  if (d > janela.frente + 4 || d < -janela.atras - 4) {
    bmp.close();
    return postMessage({ t: "fim", i, ok: false });
  }
  let t = livres.pop();
  if (!t) {
    t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, bmp.width, bmp.height);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, bmp);
  bmp.close();
  texturas.set(i, t);
  postMessage({ t: "fim", i, ok: true });
}

function pintar(m) {
  const ta = texturas.get(m.a);
  if (!ta || !canvas.width) return;
  const tb = m.b >= 0 ? texturas.get(m.b) : null;
  gl.viewport(0, 0, canvas.width, canvas.height);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, ta);
  gl.activeTexture(gl.TEXTURE1);
  gl.bindTexture(gl.TEXTURE_2D, tb || ta);
  gl.uniform2f(u.res, canvas.width, canvas.height);
  gl.uniform4fv(u.caixa, m.caixa);
  gl.uniform4fv(u.lados, m.lados);
  gl.uniform1f(u.quanto, tb ? m.quanto : 0);
  gl.uniform1f(u.borda, m.borda);
  gl.uniform1f(u.cor, m.cor);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}

function agendar() {
  if (agendado) return;
  agendado = true;
  const rodar = () => { agendado = false; if (pendente) { const m = pendente; pendente = null; pintar(m); } };
  if (self.requestAnimationFrame) self.requestAnimationFrame(rodar); else setTimeout(rodar, 0);
}

onmessage = (e) => {
  const m = e.data;
  try {
    if (m.t === "iniciar") iniciar(m.canvas);
    else if (m.t === "tamanho") { canvas.width = m.w; canvas.height = m.h; }
    else if (m.t === "janela") janela = m;
    else if (m.t === "quadro") quadro(m.i, m.blob).catch((x) => { postMessage({ t: "fim", i: m.i, ok: false, erro: String(x) }); });
    else if (m.t === "soltar") { const t = texturas.get(m.i); if (t) { texturas.delete(m.i); livres.push(t); } }
    else if (m.t === "pintar") { pendente = m; agendar(); }
  } catch (x) { postMessage({ t: "falhou", erro: String(x && x.message || x) }); }
};
