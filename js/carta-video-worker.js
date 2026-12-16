/* A carta no computador, em segundo plano.
   Do lacre até a folha aberta: os quadros vêm de um vídeo decodificado pela placa de vídeo (WebCodecs),
   guardando em textura os que estão em volta do atual. O zoom final não usa quadros: é uma imagem só
   da folha, em alta resolução, ampliada em tempo real por cima do último quadro (nada se mistura). */
let gl = null, canvas = null, u = {};
let total = 0;
const pistas = [];                              // [prévia leve, alta qualidade]: a leve chega em segundos e dá o movimento; a outra afina a imagem
const texturas = new Map(), livres = [];        // quadro -> { t: textura, nivel: 0 leve | 1 alta }
let MAXIMO = 64, FRENTE = 40, ATRAS = 10;      // no celular, menos texturas guardadas (memória de vídeo)
let semFolha = false;
let liberarAlta = null;
const podeAlta = new Promise((ok) => { liberarAlta = ok; });   // a versão de alta qualidade espera o mapa e o jornal ficarem prontos (ou 150 s)
let alvo = 0, sentido = 1, pedido = null, agendado = false, pintado = -1, avisou = false, dir = "";
let folhaTex = null, folhaOk = false;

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
    // onde o quadro não cobre a tela, a mesa continua (espelhada nas laterais, esticada em cima e embaixo): nada escurece
    vec2 espelho = vec2(1.0 - abs(mod(uv.x, 2.0) - 1.0), clamp(uv.y, 0.0, 1.0));
    vec3 c = textureLod(quadro, espelho, 0.0).rgb;
    vec2 f = (uv - recorte.xy) / (recorte.zw - recorte.xy);
    vec3 papel = texture(folha, f).rgb;          // fora do if: o mipmap precisa das derivadas em todo pixel
    // só o papel: a folga em volta, renderizada junto, fica de fora (ali vale o quadro de baixo)
    vec2 m = min(f, 1.0 - f) - vec2(0.0162, 0.0122);
    c = mix(c, papel, alfa * smoothstep(0.0, 0.002, min(m.x, m.y)));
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

/* baixa o vídeo direto para o buffer final; a cada pedaço, quem decodifica pode seguir adiante */
async function baixar(url, buffer, aoChegar) {
  const r = await fetch(url);
  if (!r.ok || !r.body) throw new Error(url);
  const leitor = r.body.getReader();
  let n = 0;
  for (;;) {
    const { done, value } = await leitor.read();
    if (done) break;
    buffer.set(value, n);
    n += value.length;
    aoChegar(n);
  }
  if (n < buffer.length) throw new Error("vídeo incompleto");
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
  texturas.set(0, { t: t0, nivel: 1 });
  total = 1;
  parado.close();
  // a folha ainda não chegou: um ponto no lugar (no quadro 0 ela nem aparece)
  gl.activeTexture(gl.TEXTURE1);
  folhaTex = textura(gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
  dir = m.dir;
  if (m.celular) { MAXIMO = 40; FRENTE = 26; ATRAS = 8; }
  postMessage({ t: "pronta" });
  if (pedido) agendar();
}

/* o vídeo do envelope e a folha do zoom: só quando a pessoa vai usar. O vídeo chega em pedaços e
   cada quadro é decodificado assim que seus bytes chegam. Primeiro vem uma versão leve (movimento inteiro em poucos
   segundos), depois a de alta qualidade, que troca os quadros por cima; a folha vem por último */
function criarPista(nivel, arquivo) {
  return { nivel, arquivo, dados: null, indice: null, chaves: null, total: 0, dec: null, proximo: -1, fim: -1, naFila: 0, descarregando: false, recebido: 0, tam: 0, disp: 0, completo: false };
}

function atualizar(p, n) {
  p.recebido = n;
  // quadros inteiros que já chegaram
  while (p.disp < p.total && p.indice.inicio[p.disp + 1] <= p.recebido) p.disp++;
  postMessage({ t: "progresso", nivel: p.nivel, v: p.recebido / p.tam, quadros: p.disp });
  abastecer(p);
}

async function carregarFolha() {
  const imagem = await fetch(dir + "folha.webp").then((r) => r.blob()).then((b) => createImageBitmap(b, { colorSpaceConversion: "none", premultiplyAlpha: "none" }));
  // a folha: mipmaps e filtro anisotrópico deixam o texto nítido em qualquer tamanho
  gl.activeTexture(gl.TEXTURE1);
  gl.deleteTexture(folhaTex);
  folhaTex = textura(gl.LINEAR_MIPMAP_LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, imagem);
  gl.generateMipmap(gl.TEXTURE_2D);
  const aniso = gl.getExtension("EXT_texture_filter_anisotropic");
  if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT));
  imagem.close();
  folhaOk = true;
  if (pedido) agendar();
}

async function prepararPista(p) {
  const idx = await (await fetch(dir + p.arquivo + ".json")).json();
  p.indice = idx; p.total = idx.inicio.length - 1; p.chaves = new Set(idx.chave);
  p.tam = idx.inicio[idx.inicio.length - 1];
  p.dados = new Uint8Array(p.tam);
  p.dec = new VideoDecoder({ output: (f) => chegou(f, p), error: (e) => postMessage({ t: "falhou", erro: String(e) }) });
  p.dec.configure({ codec: idx.codec, hardwareAcceleration: "no-preference", optimizeForLatency: true });
  if (p.nivel === 1) { total = p.total; semFolha = !!idx.semFolha; }
  return idx;
}

async function baixarCarta() {
  const leve = criarPista(0, "carta-leve.h264"), alta = criarPista(1, "carta.h264");
  // os dois índices pedem juntos; se a versão leve não existir, só a de alta qualidade vale
  const [ok0] = await Promise.all([prepararPista(leve).then(() => true, () => false), prepararPista(alta)]);
  const lista = ok0 ? [leve, alta] : [alta];
  pistas.push(...lista);
  const trazer = (p) => baixar(dir + p.arquivo, p.dados, (n) => atualizar(p, n)).then(() => {
    p.completo = true;
    postMessage({ t: "progresso", nivel: p.nivel, v: 1, quadros: p.total });
    if (p.nivel === 0) postMessage({ t: "leve-completa" });
  });
  // ordem de necessidade, uma de cada vez: a leve (movimento inteiro), a folha do zoom e só então a de alta qualidade,
  // que apenas afina a imagem e espera o mapa terminar de montar
  const folha = () => (semFolha ? null : carregarFolha());
  setTimeout(liberarAlta, 150000);
  let corrente;
  if (ok0) corrente = trazer(leve).then(folha).then(() => podeAlta).then(() => trazer(alta));
  else corrente = trazer(alta).then(folha);
  corrente
    .then(() => postMessage({ t: "completa" }))
    .catch((x) => postMessage({ t: "falhou", erro: String(x && x.message || x) }));
}

/* quanto vale guardar o quadro k agora: menor é mais importante */
function distancia(k) {
  const d = (k - alvo) * sentido;
  return d >= 0 ? d : -d * (FRENTE / ATRAS);
}

const precisa = (k, p) => { const x = texturas.get(k); return !x || x.nivel < p.nivel; };

function chegou(f, p) {
  const k = f.timestamp;
  p.naFila--;
  if (precisa(k, p) && distancia(k) <= FRENTE + 4) {
    let e = texturas.get(k);
    gl.activeTexture(gl.TEXTURE0);
    if (e) gl.bindTexture(gl.TEXTURE_2D, e.t);       // a de alta qualidade troca a leve no mesmo lugar
    else {
      let t = livres.pop();
      if (!t && texturas.size >= MAXIMO) {
        let pior = -1, quanto = -1;
        for (const i of texturas.keys()) { const d = distancia(i); if (d > quanto) { quanto = d; pior = i; } }
        t = texturas.get(pior).t;
        texturas.delete(pior);
      }
      if (!t) t = textura(gl.LINEAR); else gl.bindTexture(gl.TEXTURE_2D, t);
      e = { t, nivel: p.nivel };
    }
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, f);
    e.nivel = p.nivel;
    texturas.set(k, e);
    if (pedido && (pintado !== alvo || k === alvo)) agendar();
  }
  f.close();
  if (!avisou && texturas.size >= Math.min(24, total)) { avisou = true; postMessage({ t: "carregada" }); }
  abastecer(p);
}

/* o quadro mais urgente que falta: o atual, depois os que vêm no sentido do giro, depois os de trás */
function falta(p) {
  for (let d = 0; d <= FRENTE; d++) {
    const k = alvo + d * sentido;
    if (k >= 0 && k < p.disp && precisa(k, p)) return k;
  }
  for (let d = 1; d <= ATRAS; d++) {
    const k = alvo - d * sentido;
    if (k >= 0 && k < p.disp && precisa(k, p)) return k;
  }
  return -1;
}

const chaveDe = (p, k) => { while (k > 0 && !p.chaves.has(k)) k--; return k; };

function abastecer(p) {
  if (!p) { pistas.forEach(abastecer); return; }
  if (!p.dec || p.dec.state !== "configured" || p.descarregando) return;
  while (p.naFila < 10) {
    if (p.proximo < 0 || p.proximo > p.fim || p.proximo >= p.total) {
      const k = falta(p);
      if (k < 0) break;
      // em fila não é preciso recomeçar do quadro-chave: o decodificador já está ali
      if (!(p.proximo >= 0 && k >= p.proximo && k - p.proximo < 8)) {
        if (p.naFila > 0) break;
        p.proximo = chaveDe(p, k);
      }
      p.fim = Math.min(p.total - 1, k + 7);
    }
    if (p.proximo >= p.disp) break;      // o resto do vídeo ainda não chegou
    const k = p.proximo++;
    p.dec.decode(new EncodedVideoChunk({ type: p.chaves.has(k) ? "key" : "delta", timestamp: k, data: p.dados.subarray(p.indice.inicio[k], p.indice.inicio[k + 1]) }));
    p.naFila++;
  }
  // nada mais a enviar: pede os quadros que o decodificador ainda segura
  if (p.naFila > 0 && (p.proximo >= p.total || (p.proximo > p.fim && falta(p) < 0) || (p.proximo >= p.disp && precisa(alvo, p)))) {
    p.descarregando = true;
    p.dec.flush().then(() => { p.descarregando = false; p.naFila = 0; p.proximo = -1; abastecer(p); }, () => { p.descarregando = false; });
  }
}

function pintar() {
  const m = pedido;
  if (!m || !canvas.width) return;
  let e = texturas.get(alvo), k = alvo;
  for (let d = 1; !e && d < total; d++) {          // ainda não chegou: o mais próximo, sem mistura
    if (texturas.has(alvo - d * sentido)) k = alvo - d * sentido; else if (texturas.has(alvo + d * sentido)) k = alvo + d * sentido; else continue;
    e = texturas.get(k);
  }
  if (!e) return;
  const t = e.t;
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
  gl.uniform1f(u.alfa, folhaOk ? m.alfa : 0);       // sem a folha, o último quadro segue sozinho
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
  else if (m.t === "alta") liberarAlta();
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
