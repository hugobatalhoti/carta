/* O jornal aberto sobre a mesma mesa do mapa: a câmera desce até ele,
   o scroll passeia pelos blocos e a folha da capa vira para a esquerda.
   Unidades: as mesmas do mapa. */
(function () {
  const { formato, blob, limitar } = Carta;
  const suave = (v) => v * v * (3 - 2 * v);
  const mistura = (a, b, k) => a + (b - a) * k;
  const COLUNAS = 40;

  // no celular a página é estreita e comprida: uma coluna, na largura da tela
  const PW = formato === "m" ? 650 : 1300, PH = formato === "m" ? 2600 : 1950;
  const LARG = 1.3, ALT = LARG * PH / PW;        // uma página
  const K = LARG / PW;                            // unidades por pixel da página
  const TOPO = formato === "m" ? -1.85 : -1.55;   // abaixo do mapa
  const LOMBADA = -LARG / 2;                      // a capa fica centrada no x = 0
  const Z_CAPA = 0.024;

  const VERT = `#version 300 es
    uniform vec3 olho, cima, frente;
    uniform vec2 lente, tam;
    uniform vec3 canto;                   // canto de cima, junto à lombada
    uniform float theta, curva, giro;
    out vec2 uv;
    out vec3 mundo, normal;
    void main() {
      uv = vec2(float(gl_VertexID / 2) / ${COLUNAS}.0, float(gl_VertexID & 1));
      float a = theta - curva * uv.x;
      float x, z;
      if (abs(curva) < 0.001) { x = uv.x * cos(theta); z = uv.x * sin(theta); }
      else { x = (sin(theta) - sin(a)) / curva; z = (cos(a) - cos(theta)) / curva; }
      vec2 p = vec2(x * tam.x, -uv.y * tam.y);
      mat2 g = mat2(cos(giro), sin(giro), -sin(giro), cos(giro));
      mundo = canto + vec3(g * p, z * tam.x);
      normal = vec3(-sin(a), 0.0, cos(a));
      vec3 r = mundo - olho;
      float w = dot(r, frente);
      gl_Position = vec4(r.x * lente.x, dot(r, cima) * lente.y, w * ((40.0 + 0.1) / (40.0 - 0.1)) - 2.0 * 40.0 * 0.1 / (40.0 - 0.1), w);
    }`;

  const FRAG = `#version 300 es
    precision highp float;
    uniform sampler2D pagina, costas, foto;
    uniform int tipo;                     // 0 folha, 1 sombra
    uniform vec3 olho;
    uniform vec2 res, tam;
    uniform vec4 janela;                  // onde a foto entra na página (x, y, w, h)
    uniform float comFoto, propFoto, zoom, brilho, escuro, alfa;
    const float K = ${(LARG / PW).toFixed(8)};
    in vec2 uv;
    in vec3 mundo, normal;
    out vec4 cor;

    float sorte(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

    // p em pixels da página: ponto de retícula a 45 graus, misturado ao tom para os rostos não sumirem
    vec3 impressa(float v, vec2 p, float semente) {
      float cinza = clamp((v - 0.5) * 1.18 + 0.54, 0.0, 1.0);
      vec2 g = fract(vec2(p.x + p.y, p.x - p.y) * 0.7071 / 5.0) - 0.5;
      float raio = sqrt((1.0 - cinza) / 3.14159);
      float ponto = 1.0 - smoothstep(raio - 0.14, raio + 0.14, length(g));
      cinza = mix(cinza, 1.0 - ponto, 0.5) + (sorte(floor(p / 1.5) + semente) - 0.5) * 0.08;
      return mix(vec3(0.180, 0.118, 0.071), vec3(0.839, 0.749, 0.580), clamp(cinza, 0.0, 1.0));
    }

    void main() {
      vec2 q = gl_FragCoord.xy / res - 0.5;
      float vinheta = 1.0 - 0.28 * smoothstep(0.55, 1.15, length(q) * 1.55);
      if (tipo == 2) {
        float prop = tam.x / tam.y;
        vec2 e = propFoto > prop ? vec2(prop / propFoto, 1.0) : vec2(1.0, propFoto / prop);
        vec3 v = texture(foto, (uv - 0.5) * e + 0.5).rgb;
        cor = vec4(impressa(dot(v, vec3(0.30, 0.59, 0.11)), uv * tam / K, brilho) * vec3(0.97, 0.93, 0.87) * 1.02 * vinheta, 1.0);
        return;
      }
      if (tipo == 1) {
        vec2 m = min(uv, 1.0 - uv) * tam;
        cor = vec4(0.03, 0.015, 0.005, alfa * smoothstep(0.0, 0.07, m.x) * smoothstep(0.0, 0.07, m.y));
        return;
      }
      vec3 n = normal;
      bool daFrente = dot(olho - mundo, n) > 0.0;
      vec2 t = daFrente ? uv : vec2(1.0 - uv.x, uv.y);
      vec4 c = daFrente ? texture(pagina, t) : texture(costas, t);
      if (c.a < 0.5) discard;
      if (!daFrente) n = -n;
      if (daFrente && comFoto > 0.5) {
        vec2 f = (t - janela.xy) / janela.zw;
        if (f.x > 0.0 && f.x < 1.0 && f.y > 0.0 && f.y < 1.0) {
          // enquadra como "cover" e dá o tom de foto velha
          float propJanela = janela.z * tam.x / (janela.w * tam.y);
          vec2 e = propFoto > propJanela ? vec2(propJanela / propFoto, 1.0) : vec2(1.0, propFoto / propJanela);
          vec3 v = texture(foto, (f - 0.5) * e / zoom + 0.5).rgb;
          c.rgb = impressa(dot(v, vec3(0.30, 0.59, 0.11)) + brilho, t * tam / K, brilho);
        }
      }
      // sombra do vinco, junto à lombada
      float vinco = 1.0 - 0.30 * (1.0 - smoothstep(0.0, 0.09, uv.x));
      float luz = 0.50 + 0.54 * max(0.0, dot(n, normalize(vec3(-0.36, 0.42, 0.83))));
      cor = vec4(c.rgb * vec3(0.97, 0.93, 0.87) * luz * vinco * escuro * vinheta, 1.0);
    }`;

  /* A câmera chega uma vez à página e dali em diante só se desloca, sempre
     na mesma aproximação: desce a capa, passa ao topo da esquerda, desce,
     sobe ao topo da direita e desce. */
  const alto = (x) => ({ x, ler: 0 });          // topo da folha na largura da tela
  const pe = (x) => ({ x, ler: 1 });            // fim da folha
  const PASSO = formato === "m"
    ? { chega: 0.65, para: 0.05, anda: 0.3, vira: 0.55, desce: 0.8 }
    : { chega: 0.65, para: 0.05, anda: 0.3, vira: 0.55, desce: 0.52 };

  // linha do tempo, em alturas de tela de scroll
  const trechos = [];
  let fim = PASSO.chega;
  const junta = (tipo, dur, de, para, pagina) => { trechos.push({ tipo, ini: fim, fim: fim + dur, de, para, pagina }); fim += dur; };
  junta("para", PASSO.para, alto(0), alto(0), 1);
  junta("desce", PASSO.desce, alto(0), pe(0), 1);
  const viraIni = fim;
  junta("vira", PASSO.vira, pe(0), alto(-PW), 2);
  const viraFim = fim;
  junta("para", PASSO.para, alto(-PW), alto(-PW), 2);
  junta("desce", PASSO.desce, alto(-PW), pe(-PW), 2);
  junta("anda", PASSO.anda, pe(-PW), alto(0), 3);
  junta("desce", PASSO.desce, alto(0), pe(0), 3);
  junta("para", PASSO.para, pe(0), pe(0), 3);
  // por fim a câmera passa da folha e segue para a madeira
  const SAI = 1.0;
  junta("sai", SAI, pe(0), { x: 0, ler: 2.15 }, 3);

  // o que já existe na pasta de mídias: { nome: "arquivo.ext" }
  const EXTENSOES = ["mp4", "webm", "jpg", "jpeg", "png", "webp"];
  async function procurarMidias(ids) {
    const dir = "midias-jornal/", achadas = {};
    const lista = await fetch(dir + "lista.json", { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)).catch(() => null);
    if (lista) {
      for (const id of ids) {
        const nome = EXTENSOES.map((e) => id + "." + e).find((n) => lista.includes(n));
        if (nome) achadas[id] = dir + nome;
      }
      return achadas;
    }
    await Promise.all(ids.map(async (id) => {
      for (const e of EXTENSOES) {
        if (await fetch(dir + id + "." + e, { method: "HEAD" }).then((r) => r.ok).catch(() => false)) { achadas[id] = dir + id + "." + e; return; }
      }
    }));
    return achadas;
  }
  const ehVideo = (url) => /\.(mp4|webm)$/.test(url);
  function abrirVideo(url) {
    const v = document.createElement("video");
    v.muted = v.loop = v.playsInline = true;
    v.preload = "auto";
    return new Promise((ok) => { v.onloadeddata = () => ok(v); v.onerror = () => ok(null); v.src = url; v.load(); });
  }
  // foto como impressão em preto e branco no papel
  function imprimir(fonte, fw, fh, w, h, largPagina) {
    const c = Object.assign(document.createElement("canvas"), { width: w, height: h });
    const g = c.getContext("2d", { willReadFrequently: true });
    const k = Math.max(w / fw, h / fh);
    g.imageSmoothingQuality = "high";
    g.drawImage(fonte, (w - fw * k) / 2, (h - fh * k) / 2, fw * k, fh * k);
    const img = g.getImageData(0, 0, w, h), d = img.data;
    const celula = (5 * w) / largPagina;
    const q = Math.SQRT1_2;
    for (let i = 0; i < d.length; i += 4) {
      const x = (i / 4) % w, y = Math.floor(i / 4 / w);
      let v = (d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11) / 255;
      v = Math.min(1, Math.max(0, (v - 0.5) * 1.18 + 0.54));
      const a = (((x + y) * q) / celula) % 1, b = (((((x - y) * q) / celula) % 1) + 1) % 1;
      const raio = Math.sqrt((1 - v) / Math.PI), longe = Math.hypot(a - 0.5, b - 0.5);
      const k = Math.min(1, Math.max(0, (longe - raio + 0.14) / 0.28));
      const cinza = Math.min(1, Math.max(0, (v + k * k * (3 - 2 * k)) / 2 + (Math.random() - 0.5) * 0.08));
      d[i] = 46 + cinza * 168; d[i + 1] = 30 + cinza * 161; d[i + 2] = 18 + cinza * 130; d[i + 3] = 255;
    }
    return img;
  }

  // cartazes bruxos para os quadrados sem foto (o nome e o ator já estão impressos ao lado)
  const CARTAZES = [["Bruxo", "desaparecido"], ["Procura-se"], ["Foto confiscada", "pelo Ministério"], ["Trouxa", "desaparecido"]];
  function cartaz(w, h, n) {
    const c = Object.assign(document.createElement("canvas"), { width: w, height: h });
    const g = c.getContext("2d");
    const tinta = "#3a2616", linhas = CARTAZES[n % CARTAZES.length], m = Math.min(w, h);
    g.fillStyle = "#c4ab7d";
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < (w * h) / 55; i++) {          // grão do papel barato
      g.fillStyle = Math.random() < 0.5 ? "rgba(70,45,20,.13)" : "rgba(255,240,205,.14)";
      g.fillRect(Math.random() * w, Math.random() * h, 1.6, 1.6);
    }
    g.strokeStyle = tinta;
    g.lineWidth = Math.max(2, m * 0.02);
    g.strokeRect(m * 0.035, m * 0.035, w - m * 0.07, h - m * 0.07);
    g.lineWidth = Math.max(1, m * 0.006);
    g.strokeRect(m * 0.07, m * 0.07, w - m * 0.14, h - m * 0.14);
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillStyle = tinta;
    // o título ocupa a largura toda
    let corpo = Math.min(h * 0.13, w * 0.2);
    g.font = `${corpo}px "Fell SC", serif`;
    const maior = Math.max(...linhas.map((l) => g.measureText(l).width));
    if (maior > w * 0.8) corpo *= (w * 0.8) / maior;
    g.font = `${corpo}px "Fell SC", serif`;
    linhas.forEach((l, i) => g.fillText(l, w / 2, h * 0.16 + i * corpo * 1.05));
    // o vulto de quem sumiu
    const topoV = h * 0.16 + linhas.length * corpo * 1.05, fundo = h * 0.86, alto = fundo - topoV, r = Math.min(alto * 0.22, w * 0.17), cy = topoV + alto * 0.3;
    g.fillStyle = "rgba(58,38,22,.82)";
    g.beginPath();
    g.moveTo(w / 2 - r * 2.3, fundo);
    g.quadraticCurveTo(w / 2 - r * 2, cy + r * 1.3, w / 2 - r * 0.55, cy + r * 0.85);
    g.arc(w / 2, cy, r, Math.PI * 0.68, Math.PI * 2.32);
    g.quadraticCurveTo(w / 2 + r * 2, cy + r * 1.3, w / 2 + r * 2.3, fundo);
    g.fill();
    g.fillStyle = "#c4ab7d";
    g.font = `${r * 1.35}px "Fell SC", serif`;
    g.fillText("?", w / 2, cy + r * 0.05);
    g.fillStyle = tinta;
    g.font = `${Math.max(9, Math.min(h * 0.055, w * 0.075))}px "Fell SC", serif`;
    g.fillText("Avise o Ministério", w / 2, h * 0.915);
    return c;
  }

  window.Jornal = function (gl, palco, folder) {
    const dir = `assets/${formato}/`;
    let programa, meta, tex = {}, L = 0, A = 0, video = null, imagem = null, propFoto = 16 / 9;
    const u = {};

    function compilar(tipo, fonte) {
      const s = gl.createShader(tipo);
      gl.shaderSource(s, fonte);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      return s;
    }

    function textura(img, mip) {
      const t = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, t);
      if (img) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
      if (mip) gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      const an = mip && gl.getExtension("EXT_texture_filter_anisotropic");
      if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 8);
      return t;
    }

    let midias = {};
    const animadas = [];                  // quadrados com vídeo

    /* a foto da primeira página: a mídia "capa-manchete", se houver; senão, uma imagem do próprio site */
    async function carregarFoto() {
      const url = midias["capa-manchete"];
      if (url && ehVideo(url)) {
        const v = await abrirVideo(url);
        if (v) {
          video = v;
          propFoto = v.videoWidth / v.videoHeight;
          tex.foto = textura(null, false);
          return;
        }
      }
      imagem = await blob(url && !ehVideo(url) ? url : dir + "foto.webp").then((b) => createImageBitmap(b));
      propFoto = imagem.width / imagem.height;
      tex.foto = textura(imagem, true);
    }

    /* troca cada quadrado vazio pela foto ou pelo vídeo que estiver na pasta */
    async function colar(tamanhos) {
      const mudou = new Set(), semFoto = [];
      await document.fonts.load('20px "Fell SC"').catch(() => {});
      const por = (slot, fonte) => {
        const [W, H] = tamanhos[slot.pagina], [x, y] = slot.r;
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, tex[slot.pagina]);
        gl.texSubImage2D(gl.TEXTURE_2D, 0, Math.round(x * W), Math.round(y * H), gl.RGBA, gl.UNSIGNED_BYTE, fonte);
        mudou.add(slot.pagina);
      };
      for (const slot of meta.slots) {
        const url = midias[slot.id];
        const [W, H] = tamanhos[slot.pagina], w = Math.floor(slot.r[2] * W), h = Math.floor(slot.r[3] * H);
        if (!url) {
          if (!semFoto.includes(slot.id)) semFoto.push(slot.id);
          por(slot, cartaz(w, h, semFoto.indexOf(slot.id)));
          continue;
        }
        try {
          let fonte, fw, fh;
          if (ehVideo(url)) {
            fonte = await abrirVideo(url);
            if (!fonte) continue;
            fw = fonte.videoWidth; fh = fonte.videoHeight;
            animadas.push({ ...slot, video: fonte, prop: fw / fh, tex: textura(null, false), vez: -1 });
          } else {
            fonte = await blob(url).then((b) => createImageBitmap(b));
            fw = fonte.width; fh = fonte.height;
          }
          por(slot, imprimir(fonte, fw, fh, w, h, w * PW / W));
        } catch (e) { console.warn("mídia do jornal:", slot.id, e); por(slot, cartaz(w, h, 1)); }
      }
      for (const nome of mudou) {
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, tex[nome]);
        gl.generateMipmap(gl.TEXTURE_2D);
      }
    }

    async function carregar() {
      meta = await fetch(dir + "gazeta.json").then((r) => r.json());
      midias = await procurarMidias(["capa-manchete", ...new Set(meta.slots.map((x) => x.id))]);
      const opcoes = { colorSpaceConversion: "none", premultiplyAlpha: "none" };
      const nomes = ["frente", "verso", "tres"], tamanhos = {};
      const imgs = await Promise.all(nomes.map((n) => blob(dir + n + ".webp").then((b) => createImageBitmap(b, opcoes))));
      imgs.forEach((img, i) => { tex[nomes[i]] = textura(img, true); tamanhos[nomes[i]] = [img.width, img.height]; img.close(); });
      await carregarFoto();
      await colar(tamanhos);
      programa = gl.createProgram();
      gl.attachShader(programa, compilar(gl.VERTEX_SHADER, VERT));
      gl.attachShader(programa, compilar(gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(programa);
      if (!gl.getProgramParameter(programa, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(programa));
      for (const n of ["olho", "cima", "frente", "lente", "tam", "canto", "theta", "curva", "giro", "pagina", "costas", "foto",
        "tipo", "res", "janela", "comFoto", "propFoto", "zoom", "brilho", "escuro", "alfa"]) {
        u[n] = gl.getUniformLocation(programa, n);
      }
    }

    /* o quadrado está dentro do que a câmera mostra? */
    function aVista(slot, alvo) {
      const x = (slot.pagina === "verso" ? LOMBADA - LARG : LOMBADA) + (slot.r[0] + slot.r[2] / 2) * LARG;
      const y = TOPO - (slot.r[1] + slot.r[3] / 2) * ALT;
      const meiaAltura = alvo.D / 4.8, meiaLargura = meiaAltura * L / A;
      return Math.abs(x - alvo.tx) < meiaLargura + 0.15 && Math.abs(y - alvo.ty) < meiaAltura + 0.15;
    }

    /* os vídeos entram por cima da folha parada, só os que aparecem */
    function animar(e, tempo) {
      for (const m of animadas) {
        const deitada = m.pagina === "tres" ? e.theta > 0.01 : e.theta > Math.PI - 0.02;
        const ativo = deitada && aVista(m, e.alvo);
        if (!ativo) { if (!m.video.paused) m.video.pause(); continue; }
        if (m.video.paused) m.video.play().catch(() => {});
        if (m.video.readyState < 2) continue;
        gl.activeTexture(gl.TEXTURE2);
        gl.bindTexture(gl.TEXTURE_2D, m.tex);
        const vez = Math.floor(tempo * 15);
        if (vez !== m.vez) { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, m.video); m.vez = vez; }
        const base = m.pagina === "verso" ? LOMBADA - LARG : LOMBADA;
        gl.uniform1i(u.tipo, 2);
        gl.uniform3f(u.canto, base + m.r[0] * LARG, TOPO - m.r[1] * ALT, m.pagina === "verso" ? 0.0072 : 0.0200);
        gl.uniform2f(u.tam, m.r[2] * LARG, m.r[3] * ALT);
        gl.uniform1f(u.theta, 0);
        gl.uniform1f(u.curva, 0);
        gl.uniform1f(u.giro, 0);
        gl.uniform1f(u.propFoto, m.prop);
        gl.uniform1f(u.brilho, vez % 7);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, (COLUNAS + 1) * 2);
      }
    }

    function medir() {
      L = palco.clientWidth;
      A = palco.clientHeight;
    }

    /* a folha na largura da tela (celular) ou do grid do site (computador) */
    function enquadrar(r) {
      const visivel = Math.min(A, innerHeight), F = A * 2.4;
      const raiz = parseFloat(getComputedStyle(document.documentElement).fontSize);
      const grid = formato === "m" ? L : Math.min(L - 2 * Math.min(64, Math.max(20, L * 0.05)), 86 * raiz);
      const porPixel = LARG / grid, topo = formato === "m" ? 64 : 92, base = formato === "m" ? 20 : 60;
      const janela = (visivel - topo - base) * porPixel;
      const meio = TOPO - mistura(janela / 2, ALT - janela / 2, r.ler);
      let ty = meio + ((topo - base) / 2) * porPixel;
      // a mesa termina em -9: em telas estreitas a câmera para antes de passar da borda
      if (r.ler > 1) ty = Math.max(ty, -8.95 + (visivel / 2) * porPixel);
      return { tx: LOMBADA + (r.x + PW / 2) * K, ty, D: F * porPixel, incl: 0 };
    }
    const entre = (a, b, k) => ({
      tx: mistura(a.tx, b.tx, k),
      ty: mistura(a.ty, b.ty, k),
      D: Math.exp(mistura(Math.log(a.D), Math.log(b.D), k)),
      incl: mistura(a.incl, b.incl, k),
    });

    /* câmera para j (alturas de tela desde o fim das pegadas) e ângulo da capa */
    function estado(j) {
      let q;
      if (j < PASSO.chega) {
        // um movimento só, do fim do mapa até a capa
        const k = limitar(j / PASSO.chega);
        const e = k * k * k * (k * (6 * k - 15) + 10);
        q = entre(folder.final(), enquadrar(alto(0)), e);
      } else {
        const t = trechos.find((x) => j < x.fim) || trechos[trechos.length - 1];
        const linear = limitar((j - t.ini) / (t.fim - t.ini));
        // descendo a folha, o ritmo é o do dedo, com só um amaciado nas pontas
        const k = t.tipo === "desce" ? mistura(linear, suave(linear), 0.35) : suave(linear);
        q = entre(enquadrar(t.de), enquadrar(t.para), k);
      }
      const theta = Math.PI * suave(limitar((j - viraIni) / (viraFim - viraIni)));
      const agora = trechos.find((x) => j < x.fim) || trechos[trechos.length - 1];
      const pagina = j < PASSO.chega * 0.9 ? 0 : agora.tipo === "vira" ? (theta < Math.PI / 2 ? 1 : 2) : agora.pagina;
      return { cam: folder.montarCamera(q.tx, q.ty, q.D, q.incl), theta, alvo: q, pagina };
    }

    function folha(cam, x, y, z, pagina, costas, opcoes = {}) {
      const { theta = 0, curva = 0, giro = 0, escuro = 1, comFoto = 0 } = opcoes;
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex[pagina]);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, tex[costas]);
      gl.uniform1i(u.tipo, 0);
      gl.uniform3f(u.canto, x, y, z);
      gl.uniform2f(u.tam, LARG, ALT);
      gl.uniform1f(u.theta, theta);
      gl.uniform1f(u.curva, curva);
      gl.uniform1f(u.giro, giro);
      gl.uniform1f(u.escuro, escuro);
      gl.uniform1f(u.comFoto, comFoto);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, (COLUNAS + 1) * 2);
    }
    function sombra(x, y, w, h, z, alfa) {
      gl.uniform1i(u.tipo, 1);
      gl.uniform3f(u.canto, x, y, z);
      gl.uniform2f(u.tam, w, h);
      gl.uniform1f(u.theta, 0);
      gl.uniform1f(u.curva, 0);
      gl.uniform1f(u.giro, 0);
      gl.uniform1f(u.alfa, alfa);
      gl.depthMask(false);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, (COLUNAS + 1) * 2);
      gl.depthMask(true);
    }

    /* desenha sobre a mesa já pintada pelo mapa (mesma câmera, mesma profundidade) */
    function desenhar(e, tempo) {
      if (!programa) return;
      const cam = e.cam;
      gl.useProgram(programa);
      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, tex.foto);
      if (video && video.readyState >= 2) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video);
      gl.uniform1i(u.pagina, 0);
      gl.uniform1i(u.costas, 1);
      gl.uniform1i(u.foto, 2);
      gl.uniform3fv(u.olho, cam.olho);
      gl.uniform3fv(u.cima, cam.cima);
      gl.uniform3fv(u.frente, cam.frente);
      gl.uniform2fv(u.lente, cam.lente);
      gl.uniform2f(u.res, gl.canvas.width, gl.canvas.height);
      const j = meta.foto;
      gl.uniform4f(u.janela, j[0], j[1], j[2], j[3]);
      gl.uniform1f(u.propFoto, propFoto);
      // cara de GIF: 12 passos por segundo, vaivém curto
      const passo = Math.floor(tempo * 12);
      const vaivem = Math.abs(((passo / 48) % 2) - 1);
      gl.uniform1f(u.zoom, video ? 1 : 1.04 + 0.09 * suave(vaivem));
      gl.uniform1f(u.brilho, video ? 0 : (Math.sin(passo * 2.7) + Math.sin(passo * 1.3)) * 0.016);

      gl.enable(gl.DEPTH_TEST);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      const direita = LOMBADA;
      // sombra da pilha na mesa
      sombra(direita - 0.02, TOPO - 0.01, LARG + 0.09, ALT + 0.08, 0.001, 0.55);
      // folhas empilhadas: só as beiradas aparecem
      for (const [i, dx, dy, giro] of [[0, 0.036, -0.030, -0.008], [1, 0.027, -0.022, 0.006], [2, 0.019, -0.016, -0.004], [3, 0.011, -0.009, 0.003]]) {
        folha(cam, direita + dx, TOPO + dy, 0.003 + i * 0.004, "tres", "tres", { giro, escuro: 0.70 + i * 0.05 });
      }
      const t = e.theta;
      const sob = Math.sin(t);
      // página três, no alto da pilha
      folha(cam, direita, TOPO, 0.019, "tres", "tres", { escuro: t < Math.PI * 0.5 ? 1 - 0.4 * sob : 1 });
      if (sob > 0.001) {
        // sombra que a folha leva consigo
        const alcance = Math.cos(t);
        sombra(alcance >= 0 ? direita : direita + alcance * LARG, TOPO, Math.abs(alcance) * LARG + 0.08, ALT, 0.021, 0.42 * sob);
      }
      folha(cam, direita, TOPO, mistura(Z_CAPA, 0.006, suave(limitar((t - 2.2) / 0.94))), "frente", "verso",
        { theta: Math.min(t, Math.PI - 0.0005), curva: Math.min(t * 0.7, sob * 0.95), comFoto: 1 });

      gl.disable(gl.BLEND);
      if (animadas.length) animar(e, tempo);
      gl.disable(gl.DEPTH_TEST);
    }

    /* a foto está na tela? então a cena precisa continuar se mexendo */
    function vivo(e) {
      if (!meta) return false;
      const naTela = e.theta < Math.PI * 0.5 && e.alvo.ty < TOPO + 1.2 && e.alvo.ty > TOPO - ALT * 1.1;
      if (video) {
        if (naTela && video.paused) video.play().catch(() => {});
        else if (!naTela && !video.paused) video.pause();
      }
      const quadrados = animadas.some((m) => aVista(m, e.alvo));
      if (!quadrados) animadas.forEach((m) => m.video.paused || m.video.pause());
      return naTela || quadrados;
    }

    // instante em que a capa está parada de frente
    const comeco = PASSO.chega + PASSO.para * 0.5;
    return { carregar, medir, estado, desenhar, vivo, pararFoto: () => { if (video) video.pause(); animadas.forEach((m) => m.video.pause()); }, duracao: fim, comeco };
  };
  window.Jornal.duracao = fim;
  window.Jornal.saida = SAI;
})();
