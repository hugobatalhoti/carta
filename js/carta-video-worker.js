/* A carta no computador, em segundo plano.
   Do lacre até a folha aberta: os quadros vêm de um vídeo decodificado pela placa de vídeo (WebCodecs),
   guardando em textura os que estão em volta do atual. O zoom final não usa quadros: é uma imagem só
   da folha, em alta resolução, ampliada em tempo real por cima do último quadro (nada se mistura). */
let gl = null, canvas = null, u = {};
let dados = null, indice = null, chaves = null, total = 0;
let decodificador = null, proximo = -1, naFila = 0, descarregando = false;
const texturas = new Map(), livres = [];
const MAXIMO = 64, FRENTE = 40, ATRAS = 10;
let alvo = 0, sentido = 1, pedido = null, agendado = false, pintado = -1, avisou = false, dir = "";
let folhaTex = null;

const VERT = "#version 300 es\nvoid main() { vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }";
const FRAG = `#version 300 es
  precision highp float;
  uniform sampler2D quadro, folha;
  uniform vec2 res;
  uniform vec4 caixa, moldura, lados, recorte;
  uniform float borda, cor, alfa;
  out vec4 saida;
  void main() {
    vec2 p = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y);
    vec2 uv = (p - caixa.xy) / caixa.zw;
    vec3 fundo = vec3(11.0 / 255.0);
    vec3 c = uv.x >= 0.0 && uv.y >= 0.0 && uv.x <= 1.0 && uv.y <= 1.0 ? textureLod(quadro, uv, 0.0).rgb : fundo;
    vec2 f = (uv - recorte.xy) / (recorte.zw - recorte.xy);
    vec3 papel = texture(folha, f).rgb;          // fora do if: o mipmap precisa das derivadas em todo pixel
    // só o papel: a folga em volta, renderizada junto, fica de fora (ali vale o quadro de baixo)
    vec2 m = min(f, 1.0 - f) - vec2(0.0162, 0.0122);
    c = mix(c, papel, alfa * smoothstep(0.0, 0.002, min(m.x, m.y)));
    // a moldura é a do quadro sem o zoom: fora dela é escuro, e a borda se apaga como sempre
    vec2 r = p - moldura.xy, s = moldura.xy + moldura.zw - p;
    float e = step(0.0, min(min(r.x, r.y), min(s.x, s.y)));
    e *= mix(1.0, clamp(r.x / borda, 0.0, 1.0), lados.x);
    e *= mix(1.0, clamp(r.y / borda, 0.0, 1.0), lados.y);
    e *= mix(1.0, clamp(s.x / borda, 0.0, 1.0), lados.z);
    e *= mix(1.0, clamp(s.y / borda, 0.0, 1.0), lados.w);
    c = mix(fundo, c, e);
    c = mix(vec3(dot(c, vec3(0.213, 0.715, 0.072))), c, cor);
    saida = vec4(c, 1.0);
  }`;

function compilar(tipo, texto) {
  const s = gl.createShader(tipo);
  gl.shaderSource(s, texto);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
  return s;
}

function textura(filtro) {
  const t = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filtro);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return t;
}

async function baixar(url, esperado) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(url);
  const tamanho = esperado || +r.headers.get("content-length") || 0;    // o índice sabe o tamanho do vídeo
  if (!tamanho || !r.body) return new Uint8Array(await r.arrayBuffer());
  const leitor = r.body.getReader(), partes = [];
  let n = 0, avisado = 0;
  for (;;) {
    const { done, value } = await leitor.read();
    if (done) break;
    partes.push(value);
    n += value.length;
    const v = Math.min(1, n / tamanho);
    if (v - avisado > 0.02) { avisado = v; postMessage({ t: "progresso", v }); }
  }
  const tudo = new Uint8Array(n);
  let o = 0;
  for (const p of partes) { tudo.set(p, o); o += p.length; }
  return tudo;
}

async function iniciar(m) {
  canvas = m.canvas;
  gl = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: "high-performance" });
  if (!gl) throw new Error("sem WebGL2 no worker");
  const prog = gl.createProgram();
  gl.attachShader(prog, compilar(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compilar(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
  gl.useProgram(prog);
  gl.uniform1i(gl.getUniformLocation(prog, "quadro"), 0);
  gl.uniform1i(gl.getUniformLocation(prog, "folha"), 1);
  for (const n of ["res", "caixa", "moldura", "lados", "recorte", "borda", "cor", "alfa"]) u[n] = gl.getUniformLocation(prog, n);
  gl.bindVertexArray(gl.createVertexArray());

  // a primeira tela só precisa do quadro do envelope fechado (cerca de 0,2 MB)
  const parado = await createImageBitmap(await (await fetch(m.dir + "q/000.webp")).blob(), { colorSpaceConversion: "none", premultiplyAlpha: "none" });
  gl.activeTexture(gl.TEXTURE0);
  const t0 = textura(gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, parado);
  texturas.set(0, t0);
  total = 1;
  parado.close();
  // a folha ainda não chegou: um ponto no lugar (no quadro 0 ela nem aparece)
  gl.activeTexture(gl.TEXTURE1);
  folhaTex = textura(gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
  dir = m.dir;
  postMessage({ t: "pronta" });
  if (pedido) agendar();
}

/* o vídeo do envelope e a folha do zoom: só quando a pessoa vai usar */
async function baixarCarta() {
  const idx = await (await fetch(dir + "carta.h264.json")).json();
  const [video, imagem] = await Promise.all([
    baixar(dir + "carta.h264", idx.inicio[idx.inicio.length - 1]),
    fetch(dir + "folha.webp").then((r) => r.blob()).then((b) => createImageBitmap(b, { colorSpaceConversion: "none", premultiplyAlpha: "none" })),
  ]);
  dados = video; indice = idx; total = idx.inicio.length - 1; chaves = new Set(idx.chave);

  // a folha: mipmaps e filtro anisotrópico deixam o texto nítido em qualquer tamanho
  gl.activeTexture(gl.TEXTURE1);
  gl.deleteTexture(folhaTex);
  folhaTex = textura(gl.LINEAR_MIPMAP_LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, imagem);
  gl.generateMipmap(gl.TEXTURE_2D);
  const aniso = gl.getExtension("EXT_texture_filter_anisotropic");
  if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT));
  imagem.close();

  decodificador = new VideoDecoder({ output: chegou, error: (e) => postMessage({ t: "falhou", erro: String(e) }) });
  decodificador.configure({ codec: indice.codec, hardwareAcceleration: "no-preference", optimizeForLatency: true });
  abastecer();
}

/* quanto vale guardar o quadro k agora: menor é mais importante */
function distancia(k) {
  const d = (k - alvo) * sentido;
  return d >= 0 ? d : -d * (FRENTE / ATRAS);
}

function chegou(f) {
  const k = f.timestamp;
  naFila--;
  if (!texturas.has(k) && distancia(k) <= FRENTE + 4) {
    let t = livres.pop();
    if (!t && texturas.size >= MAXIMO) {
      let pior = -1, quanto = -1;
      for (const i of texturas.keys()) { const d = distancia(i); if (d > quanto) { quanto = d; pior = i; } }
      t = texturas.get(pior);
      texturas.delete(pior);
    }
    gl.activeTexture(gl.TEXTURE0);
    if (!t) t = textura(gl.LINEAR); else gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, f);
    texturas.set(k, t);
    if (pedido && pintado !== alvo) agendar();
  }
  f.close();
  if (!avisou && texturas.size >= Math.min(24, total)) { avisou = true; postMessage({ t: "carregada" }); }
  abastecer();
}

/* o quadro mais urgente que falta: o atual, depois os que vêm no sentido do giro, depois os de trás */
function falta() {
  for (let d = 0; d <= FRENTE; d++) {
    const k = alvo + d * sentido;
    if (k >= 0 && k < total && !texturas.has(k)) return k;
  }
  for (let d = 1; d <= ATRAS; d++) {
    const k = alvo - d * sentido;
    if (k >= 0 && k < total && !texturas.has(k)) return k;
  }
  return -1;
}

const chaveDe = (k) => { while (k > 0 && !chaves.has(k)) k--; return k; };
let fim = -1;     // até onde a corrida atual de decodificação vai

function abastecer() {
  if (!decodificador || decodificador.state !== "configured" || descarregando) return;
  while (naFila < 10) {
    if (proximo < 0 || proximo > fim || proximo >= total) {
      const k = falta();
      if (k < 0) break;
      // em fila não é preciso recomeçar do quadro-chave: o decodificador já está ali
      if (!(proximo >= 0 && k >= proximo && k - proximo < 8)) {
        if (naFila > 0) break;
        proximo = chaveDe(k);
      }
      fim = Math.min(total - 1, k + 7);
    }
    const k = proximo++;
    decodificador.decode(new EncodedVideoChunk({ type: chaves.has(k) ? "key" : "delta", timestamp: k, data: dados.subarray(indice.inicio[k], indice.inicio[k + 1]) }));
    naFila++;
  }
  // nada mais a enviar: pede os quadros que o decodificador ainda segura
  if (naFila > 0 && (proximo >= total || (proximo > fim && falta() < 0))) {
    descarregando = true;
    decodificador.flush().then(() => { descarregando = false; naFila = 0; proximo = -1; abastecer(); }, () => { descarregando = false; });
  }
}

function pintar() {
  const m = pedido;
  if (!m || !canvas.width) return;
  let t = texturas.get(alvo), k = alvo;
  for (let d = 1; !t && d < total; d++) {          // ainda não chegou: o mais próximo, sem mistura
    if (texturas.has(alvo - d * sentido)) k = alvo - d * sentido; else if (texturas.has(alvo + d * sentido)) k = alvo + d * sentido; else continue;
    t = texturas.get(k);
  }
  if (!t) return;
  pintado = k;
  gl.viewport(0, 0, canvas.width, canvas.height);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.activeTexture(gl.TEXTURE1);
  gl.bindTexture(gl.TEXTURE_2D, folhaTex);
  gl.uniform2f(u.res, canvas.width, canvas.height);
  gl.uniform4fv(u.caixa, m.caixa);
  gl.uniform4fv(u.moldura, m.moldura);
  gl.uniform4fv(u.lados, m.lados);
  gl.uniform4fv(u.recorte, m.recorte);
  gl.uniform1f(u.borda, m.borda);
  gl.uniform1f(u.cor, m.cor);
  gl.uniform1f(u.alfa, m.alfa);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}

function agendar() {
  if (agendado) return;
  agendado = true;
  requestAnimationFrame(() => { agendado = false; pintar(); });
}

onmessage = (e) => {
  const m = e.data;
  if (m.t === "iniciar") iniciar(m).catch((x) => postMessage({ t: "falhou", erro: String(x && x.message || x) }));
  else if (m.t === "baixar") baixarCarta().catch((x) => postMessage({ t: "falhou", erro: String(x && x.message || x) }));
  else if (m.t === "tamanho") { canvas.width = m.w; canvas.height = m.h; if (pedido) agendar(); }
  else if (m.t === "pintar") {
    pedido = m;
    const k = Math.max(0, Math.min(total - 1, m.quadro));
    if (k !== alvo) { sentido = k > alvo ? 1 : -1; alvo = k; }
    abastecer();
    agendar();
  }
};
