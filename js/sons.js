/* Efeitos sonoros. Desligados por padrão: o áudio só nasce depois do clique em [Ativar som].
   Cada momento do site tem um som próprio (veja CATALOGO). Os que se repetem (rolagem, passos, cliques,
   páginas, falas do chapéu) têm de 3 a 5 variações, sorteadas sem repetir a anterior, com pequena
   variação de tom e de volume. Os volumes são baixos; só lacre, Lumos, casa e portões são um pouco mais fortes.
   No toque (celular) o módulo fica quieto: nada é criado, para não interferir na versão mobile. */
(function () {
  const raiz = document.documentElement;
  const toque = matchMedia("(hover: none), (pointer: coarse)").matches;
  const nada = { ativo: false, tocar() {}, parar() {}, expressao() {}, ligar() {} };
  if (toque || !(window.AudioContext || window.webkitAudioContext)) { window.Sons = nada; return; }

  const DIR = "assets/sons/";
  /* vol: volume base (0 a 1) · tom: variação de velocidade (±) · jit: variação de volume (±)
     min: intervalo mínimo entre dois disparos (ms) · arq: variações (nomes dos mp3) */
  const n = (base, k) => Array.from({ length: k }, (_, i) => `${base}-${i + 1}`);
  const CATALOGO = {
    // introdução, carta e lacre
    ligar:            { arq: ["ligar"], vol: 0.22 },
    "carta-levanta":  { arq: ["carta-levanta"], vol: 0.2, min: 600 },
    lacre:            { arq: ["lacre"], vol: 0.5, tom: 0.04 },
    "papel-abre":     { arq: ["papel-abre"], vol: 0.2, min: 600 },
    "carta-aberta":   { arq: ["carta-aberta"], vol: 0.18, min: 800 },
    // mapa, pegadas e jornal
    "mapa-abre":      { arq: ["mapa-abre"], vol: 0.2, min: 1500 },
    "mapa-aba":       { arq: ["mapa-aba"], vol: 0.17, min: 1500 },
    passo:            { arq: n("passo", 6), vol: 0.17, tom: 0.1, jit: 0.25, min: 110 },
    "jornal-entra":   { arq: ["jornal-entra"], vol: 0.18, min: 1500 },
    pagina:           { arq: n("pagina", 3), vol: 0.2, tom: 0.06, jit: 0.15, min: 350 },
    // Lumos, varinha e quadros
    lumos:            { arq: ["lumos"], vol: 0.46, tom: 0.02 },
    nox:              { arq: ["nox"], vol: 0.2 },
    varinha:          { arq: ["varinha"], vol: 0.2, min: 900 },
    "corredor-acende": { arq: ["corredor-acende"], vol: 0.2, min: 1500 },
    acorda:           { arq: n("acorda", 3), vol: 0.17, tom: 0.05, jit: 0.2, min: 500 },
    // o chapéu
    "chapeu-fala":    { arq: n("chapeu-fala", 4), vol: 0.17, tom: 0.1, jit: 0.2, min: 500 },
    "chapeu-anuncio": { arq: ["chapeu-anuncio"], vol: 0.24 },
    "chapeu-feliz":   { arq: ["chapeu-feliz"], vol: 0.16, min: 1500 },
    "chapeu-surpreso": { arq: ["chapeu-surpreso"], vol: 0.16, min: 1800 },
    "chapeu-pensando": { arq: ["chapeu-pensando"], vol: 0.13, min: 1800 },
    "chapeu-desconfiado": { arq: ["chapeu-desconfiado"], vol: 0.14, min: 1800 },
    "chapeu-curioso": { arq: ["chapeu-curioso"], vol: 0.13, min: 1800 },
    "chapeu-decisao": { arq: ["chapeu-decisao"], vol: 0.2 },
    "chapeu-irritado": { arq: n("chapeu-irritado", 3), vol: 0.22, tom: 0.05, min: 900 },
    // quiz e revelação
    resposta:         { arq: n("resposta", 5), vol: 0.17, tom: 0.03, jit: 0.1, min: 250 },
    suspense:         { arq: ["suspense"], vol: 0.14 },
    revelacao:        { arq: ["revelacao"], vol: 0.4 },
    // bandeira, portões e contagem
    bandeira:         { arq: n("bandeira", 3), vol: 0.15, tom: 0.06, jit: 0.2, min: 900 },
    portoes:          { arq: ["portoes"], vol: 0.42, min: 8000 },
    tic:              { arq: n("tic", 4), vol: 0.1, tom: 0.03, jit: 0.15, min: 700 },
    // pequenos gestos da página
    rolar:            { arq: n("rolar", 5), vol: 0.1, tom: 0.08, jit: 0.25, min: 900 },
    clique:           { arq: n("clique", 4), vol: 0.13, tom: 0.1, jit: 0.2, min: 120 },
  };
  /* expressão do chapéu → som (as que não estão aqui ficam em silêncio) */
  const EXPRESSAO = {
    anuncio: "chapeu-anuncio", feliz: "chapeu-feliz", surpreso: "chapeu-surpreso", pensando: "chapeu-pensando",
    desconfiado: "chapeu-desconfiado", curioso: "chapeu-curioso", decisao: "chapeu-decisao",
  };

  let ctx = null, mestre = null, ativo = false, carregando = null, especial = -1e9;
  const buffers = new Map(), ultimo = new Map(), quando = new Map(), vivos = new Map();
  const arquivos = [...new Set(Object.values(CATALOGO).flatMap((c) => c.arq))];

  async function carregar() {
    if (carregando) return carregando;
    carregando = Promise.all(arquivos.map(async (a) => {
      try {
        const r = await fetch(DIR + a + ".mp3");
        if (!r.ok) return;
        buffers.set(a, await ctx.decodeAudioData(await r.arrayBuffer()));
      } catch (e) { /* um som a menos não derruba os outros */ }
    }));
    return carregando;
  }

  function sortear(nome, lista) {
    if (lista.length === 1) return lista[0];
    let i;
    do i = Math.floor(Math.random() * lista.length); while (lista[i] === ultimo.get(nome));
    ultimo.set(nome, lista[i]);
    return lista[i];
  }

  /* opc.vol: multiplica o volume (0 a 1) · opc.atraso: ms · devolve um controle para parar com fade */
  function tocar(nome, opc = {}) {
    if (!ativo || !ctx || ctx.state !== "running") return null;
    const c = CATALOGO[nome];
    if (!c) return null;
    const agora = performance.now();
    if (c.min && agora - (quando.get(nome) || -1e9) < c.min) return null;
    // a rolagem só sopra quando nenhum som mais importante acabou de tocar
    if (nome === "rolar" && agora - especial < 1500) return null;
    if (nome !== "rolar" && nome !== "clique" && nome !== "tic") especial = agora;
    const buf = buffers.get(sortear(nome, c.arq));
    if (!buf) return null;
    quando.set(nome, agora);
    const fonte = ctx.createBufferSource(), ganho = ctx.createGain();
    fonte.buffer = buf;
    fonte.playbackRate.value = 1 + (Math.random() * 2 - 1) * (c.tom || 0);
    const v = (c.vol || 0.2) * (opc.vol == null ? 1 : opc.vol) * (1 + (Math.random() * 2 - 1) * (c.jit || 0));
    const t0 = ctx.currentTime + (opc.atraso || 0) / 1000;
    ganho.gain.setValueAtTime(v, t0);
    fonte.connect(ganho).connect(mestre);
    fonte.start(t0);
    const controle = {
      parar(fade = 0.8) {
        const t = ctx.currentTime;
        ganho.gain.cancelScheduledValues(t);
        ganho.gain.setValueAtTime(ganho.gain.value, t);
        ganho.gain.linearRampToValueAtTime(0.0001, t + fade);
        try { fonte.stop(t + fade + 0.05); } catch (e) { /* já terminou */ }
      },
    };
    vivos.set(nome, controle);
    fonte.onended = () => { if (vivos.get(nome) === controle) vivos.delete(nome); fonte.disconnect(); ganho.disconnect(); };
    return controle;
  }
  const parar = (nome, fade) => { const c = vivos.get(nome); if (c) { c.parar(fade); vivos.delete(nome); } };

  /* ---------- o botão ---------- */
  const botao = document.createElement("button");
  botao.type = "button";
  botao.className = "som-botao";
  botao.setAttribute("aria-pressed", "false");
  botao.hidden = true;
  const rotulo = (sim) => { botao.textContent = sim ? "Desativar som" : "Ativar som"; botao.setAttribute("aria-pressed", String(sim)); };
  rotulo(false);
  document.body.append(botao);
  const mostrar = () => { botao.hidden = false; };
  if (raiz.classList.contains("pronta")) mostrar(); else addEventListener("abertura-pronta", mostrar, { once: true });

  async function ligar(sim) {
    if (sim === ativo) return;
    if (sim) {
      if (!ctx) {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        // um limitador suave protege os ouvidos se vários sons coincidirem
        const lim = ctx.createDynamicsCompressor();
        lim.threshold.value = -14; lim.ratio.value = 6; lim.attack.value = 0.003; lim.release.value = 0.25;
        mestre = ctx.createGain();
        mestre.gain.value = 0.9;
        mestre.connect(lim).connect(ctx.destination);
      }
      try { await ctx.resume(); } catch (e) { return; }
      ativo = true;
      rotulo(true);
      await carregar();
      tocar("ligar");
    } else {
      ativo = false;
      rotulo(false);
      vivos.forEach((c) => c.parar(0.2));
      vivos.clear();
    }
    window.Sons.ativo = ativo;
  }
  botao.addEventListener("click", () => ligar(!ativo));

  /* ---------- gatilhos por observação (nenhum módulo do site precisa saber que há som) ---------- */
  const por = (nome, opc) => () => tocar(nome, opc);

  // a carta: levanta, o lacre se rompe, o papel se abre (por quadro da sequência, só para a frente)
  const QUADROS = [[100, "carta-levanta"], [114, "lacre"], [132, "papel-abre"], [644, "carta-aberta"]];
  let qAntes = null, parte = null, passosAntes = 0, sAntes = 0;
  const pontosS = () => { const p = window.abertura && window.abertura.parte; return p ? [[p.mergulho, 0], [p.abre, 0.62], [p.mapa, 1]] : null; };
  function interpolar(pts, x) {
    if (x <= pts[0][0]) return pts[0][1];
    for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) return pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * ((x - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0]));
    return pts[pts.length - 1][1];
  }
  let qAnt = null;
  function vigiar() {
    requestAnimationFrame(vigiar);
    if (!ativo || document.hidden) { qAntes = null; qAnt = null; return; }
    // quadros da carta
    const f = window.__atual;
    if (typeof f === "number") {
      if (qAntes !== null && f > qAntes && f - qAntes < 40) QUADROS.forEach(([k, nome]) => { if (qAntes < k && f >= k) tocar(nome); });
      qAntes = f;
    }
    // mapa e pegadas
    const ab = window.abertura;
    if (!ab || !ab.estado) return;
    const q = ab.estado.p * ab.total, P = ab.parte, pts = pontosS();
    if (qAnt !== null && q > qAnt && q - qAnt < 0.8) {
      if (qAnt < P.mergulho && q >= P.mergulho) tocar("mapa-abre");
      if (qAnt < P.abre && q >= P.abre) tocar("mapa-aba");
    }
    qAnt = q;
    const s = interpolar(pts, Math.max(q, P.mergulho));
    const anda = Math.max(0, Math.min(1, (s - 0.64) / 0.33));
    const lista = ab.folder && ab.folder.passos ? ab.folder.passos() : null;
    if (lista) {
      let feitos = 0;
      while (feitos < lista.length && lista[feitos].i <= anda) feitos++;
      // são 150 pegadas: um som a cada seis (um pé e outro), só para a frente e sem saltos
      const grupo = Math.floor(feitos / 6);
      if (grupo > passosAntes && grupo - passosAntes <= 2 && s >= sAntes) tocar("passo");
      passosAntes = grupo;
      sAntes = s;
    }
  }
  requestAnimationFrame(vigiar);

  // jornal: a página que o marcador mostra
  const marcador = document.querySelector(".marcador");
  if (marcador) new MutationObserver(() => {
    const p = Number(marcador.dataset.pagina || 0);
    if (p && !parte) tocar("jornal-entra"); else if (p) tocar("pagina");
    parte = p || null;
  }).observe(marcador, { attributes: true, attributeFilter: ["data-pagina"] });

  // Lumos e Nox
  let lumos = raiz.classList.contains("com-lumos");
  new MutationObserver(() => {
    const agora = raiz.classList.contains("com-lumos");
    if (agora !== lumos) { lumos = agora; tocar(agora ? "lumos" : "nox"); }
  }).observe(raiz, { attributes: true, attributeFilter: ["class"] });

  // corredor: a varinha surge, a luz volta, os retratos acordam
  const quadros = document.querySelector("#quadros");
  if (quadros) {
    const vistos = new WeakSet();
    new MutationObserver((ms) => {
      for (const m of ms) {
        const el = m.target, c = el.classList;
        if (el === quadros) {
          if (c.contains("com-varinha") && !vistos.has(el)) { vistos.add(el); tocar("varinha"); }
          if (!c.contains("com-varinha")) vistos.delete(el);
          if (c.contains("acesa") && !el.dataset.somAcesa) { el.dataset.somAcesa = "1"; tocar("corredor-acende"); }
        } else if (c.contains("sobressalto") && !vistos.has(el)) { vistos.add(el); tocar("acorda"); }
      }
    }).observe(quadros, { attributes: true, attributeFilter: ["class"], subtree: true });
  }

  // portões e contagem
  const contagem = document.querySelector("#contagem");
  if (contagem) {
    let aberto = contagem.classList.contains("aberto");
    new MutationObserver(() => { aberto = contagem.classList.contains("aberto"); }).observe(contagem, { attributes: true, attributeFilter: ["class"] });
    // depois da estreia, é o scroll que abre as folhas: o som sai quando elas começam a se mexer
    let abreAntes = 0;
    const portoes = () => {
      requestAnimationFrame(portoes);
      if (!ativo || !aberto) { abreAntes = 0; return; }
      const k = parseFloat(contagem.style.getPropertyValue("--abre")) || 0;
      if (abreAntes < 0.03 && k >= 0.03) tocar("portoes");
      abreAntes = k;
    };
    requestAnimationFrame(portoes);
    const seg = contagem.querySelector('[data-tempo="segundos"]');
    if (seg) new MutationObserver(() => {
      // só tiquetaqueia quando a contagem está de fato na tela
      const r = contagem.getBoundingClientRect();
      if (!aberto && r.top < innerHeight * 0.6 && r.bottom > innerHeight * 0.4) tocar("tic");
    }).observe(seg, { childList: true, characterData: true, subtree: true });
  }

  // rolagem: no máximo um sopro de pano por intervalo, e só depois de uma boa distância
  let yUltimo = scrollY, tRolar = 0;
  addEventListener("scroll", () => {
    if (!ativo) { yUltimo = scrollY; return; }
    const agora = performance.now();
    if (Math.abs(scrollY - yUltimo) > innerHeight * 0.6 && agora - tRolar > 1400) {
      tRolar = agora;
      yUltimo = scrollY;
      tocar("rolar");
    }
  }, { passive: true });

  // cliques em botões e atalhos (as alternativas do quiz têm o seu próprio som)
  addEventListener("pointerdown", (e) => {
    if (!ativo || e.button) return;
    const alvo = e.target.closest && e.target.closest("a, button, [role=button]");
    if (alvo && !alvo.matches(".som-botao, .opcao")) tocar("clique");
  }, true);

  window.Sons = {
    ativo, tocar, parar, ligar,
    expressao(nome) { const s = EXPRESSAO[nome]; if (s) tocar(s); },
  };
})();
