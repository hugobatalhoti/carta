/* Introdução automática, capa do site e a cena contínua pelo scroll: carta, mapa e jornal. */
(function () {
  const { formato, reduzir, limitar, trecho, roteiro, Sequencia, Tela, TelaGL } = Carta;
  const suave = (v) => v * v * (3 - 2 * v);
  const raiz = document.documentElement;
  const pc = formato === "d";
  const param = new URLSearchParams(location.search);
  const $ = (s) => document.querySelector(s);
  const barra = $(".espera-barra span");
  const dir = `assets/${formato}/`;
  const nomeQ = (i) => `${dir}q/${String(i).padStart(3, "0")}.webp`;

  const abertura = $(".abertura");
  const palco = abertura.querySelector(".palco");
  const canvas = abertura.querySelector(".tela");
  const canvasMapa = abertura.querySelector(".tela-mapa");
  const video = $(".intro");
  const capa = $(".capa");
  const topo = $(".topo");
  const corredor = $("#quadros");
  const breu = abertura.querySelector(".breu");
  /* o cabeçalho só aparece quando a pessoa rola para cima */
  let yAntes = scrollY, subiu = 0;
  addEventListener("scroll", () => {
    const d = scrollY - yAntes;
    yAntes = scrollY;
    if (!d) return;
    subiu = d < 0 ? subiu - d : 0;
    // só mexe na classe quando ela muda: reaplicar a mesma classe a cada rolagem recalculava o estilo da página inteira
    const escondido = topo.classList.contains("fora");
    if (d > 0 || scrollY < innerHeight * 0.6) { if (!escondido) topo.classList.add("fora"); }
    else if (subiu > 30 && escondido) topo.classList.remove("fora");
  }, { passive: true });
  const marcador = $(".marcador");
  const ASSUNTOS = ["", "A capa", "A estreia", "O elenco"];
  const marcar = (n) => {
    if (marcador.dataset.pagina === String(n)) return;
    marcador.dataset.pagina = n;
    marcador.classList.toggle("visivel", n > 0);
    if (n) marcador.textContent = `Página ${n} de 3 · ${ASSUNTOS[n]}`;
  };

  let lenis = null, emIntro = true, kIntro = 0;

  function fimDaIntro() {
    if (!emIntro) return;
    emIntro = false;
    raiz.classList.add("rolavel");
    video.classList.add("fora");
    video.pause();
    palco.classList.remove("em-intro");
    capa.classList.remove("fora");
    if (lenis && !trancada()) lenis.start();
    else if (lenis) lenis.stop();
    inicioHero = performance.now();
    if (pos3d) pos3d();
    quadros && quadros.liberar && quadros.liberar(4);
  }
  let inicioHero = 0;

  /* rola até um elemento ou posição, com ou sem o Lenis */
  function irPara(alvo) {
    if (lenis) lenis.scrollTo(alvo, { immediate: true, force: true });
    else if (typeof alvo === "number") scrollTo(0, alvo);
    else alvo.scrollIntoView();
  }

  /* flâmulas: as quatro passam pela mesma tinta. Dentro da página, os botões deslizam */
  let aoSaltar = () => {};
  function atalho(seletor, destino) {
    document.querySelectorAll(seletor).forEach((a) => a.addEventListener("click", (ev) => {
      ev.preventDefault();
      fimDaIntro();
      const noTopo = !!a.closest(".topo");
      if (!noTopo) {
        const alvo = destino(a);
        if (typeof alvo !== "number" && window.Passos && window.Passos.para(alvo)) return;
      }
      const saltar = () => new Promise((ok) => {
        // logo depois da introdução a página ainda está destravando
        setTimeout(() => {
          if (lenis) lenis.resize();
          const alvo = destino(a);
          irPara(alvo);
          aoSaltar();
          if (typeof alvo !== "number") alvo.focus({ preventScroll: true });
          ok();
        }, 60);
      });
      if (!window.Portal) return saltar();
      const r = a.getBoundingClientRect();
      window.Portal.ir(ev.clientX || r.left + r.width / 2, ev.clientY || r.bottom, saltar);
    }));
  }
  atalho('a[href="#selecao"]', () => $("#selecao"));
  atalho('a[href="#inicio"]', () => 0);

  /* no toque, as flâmulas primeiro descem; só o segundo toque segue o atalho */
  const menu = $(".topo");
  if (matchMedia("(hover: none), (pointer: coarse)").matches) {
    let recolhe = 0;
    const baixar = () => {
      menu.classList.add("baixado");
      clearTimeout(recolhe);
      recolhe = setTimeout(() => menu.classList.remove("baixado"), 4000);
    };
    menu.addEventListener("click", (ev) => {
      if (menu.classList.contains("baixado")) return;
      ev.preventDefault();
      ev.stopPropagation();
      baixar();
    }, true);
    addEventListener("pointerdown", (ev) => { if (!ev.target.closest(".topo")) menu.classList.remove("baixado"); }, { passive: true });
  }
  atalho('a[href="#contagem"]', () => $("#contagem"));

  /* ---------- movimento reduzido: tudo parado, em sequência ---------- */

  if (reduzir || !window.gsap) {
    raiz.classList.add("parada", "pronta");
    emIntro = false;
    video.removeAttribute("src");
    capa.classList.remove("fora");
    const marco = $("#fim-abertura");
    const figura = (src, alt) => {
      const img = new Image();
      img.src = src;
      img.alt = alt;
      img.loading = "lazy";
      img.className = "quadro-parado";
      marco.parentNode.insertBefore(img, marco);
    };
    marco.parentNode.insertBefore(capa, marco);
    figura(nomeQ(0), "Envelope com lacre de cera sobre a mesa, à luz de velas");
    fetch(dir + "meta.json").then((r) => r.json()).then((m) => {
      figura(dir + "carta-parada.webp", "A carta aberta, em papel timbrado de Hogwarts: Sua carta chegou");
      figura(dir + "mapa-parado.webp", "Mapa desenhado à mão da casa antiga, aberto em abas");
      figura(dir + "frente.webp", "Primeira página do jornal O Correio das Velas: The Boy Who Lies?");
      figura(dir + "verso.webp", "Segunda página do jornal: a série estreia em 25 de dezembro");
      figura(dir + "tres.webp", "Terceira página do jornal: quem é quem no elenco");
    });
    return;
  }

  /* ---------- carga ---------- */

  // mapa, folder e jornal (peças 3D pesadas) só são criados e carregados depois da introdução
  let mapa = null, folder = null, gazeta = null, mapaPronto = false, pos3d = null;
  const dissolver = Dissolver($(".dissolver"), palco, [capa]);
  // onde a carta fica enquanto a interface está na frente
  const hero = { s: 1, dy: 0, cx: 0, cy: 0 };
  let kHero = -1;
  let meta, quadros, tela, marcas, gatilho, ROTEIRO_Q;
  let encAtual = 1, desceAtual = 0;
  const estado = { p: 0 };
  let mostraQ = 0, desenhado = "", chaveCena = "", pronta3d = false, ultimo = 0, temVideo = false;

  // onde cada parte termina, em alturas de tela de scroll
  const PARTE = { capa: 0.6, carta: 3.8, entrada: 3.95, mergulho: 4.7, abre: 6.6, mapa: 9.0 };
  // no computador a carta pede menos giros; o que vem depois dela fica do mesmo tamanho
  if (pc) {
    const carta = Math.max(1.4, Math.min(5, parseFloat(param.get("distancia")) || 2.6)), corte = PARTE.carta - carta;
    for (const n of ["carta", "entrada", "mergulho", "abre", "mapa"]) PARTE[n] -= corte;
  }
  const SAIDA = 0.08;                // um respiro no escuro antes do corredor
  const TOTAL = PARTE.mapa + Jornal.duracao + SAIDA;
  // a página já ocupa a altura final antes de o GSAP prender o palco: nada de baixo parece "perto" e carrega cedo demais
  abertura.style.setProperty("--total", TOTAL.toFixed(3));

  const passo = (v) => { barra.style.transform = `scaleX(${v})`; };

  async function carregar() {
    meta = await fetch(dir + "meta.json").then((r) => r.json());
    marcas = meta.quadros.marcas;
    // no computador, vídeo decodificado pela placa; se não der, os quadros em imagem (abaixo)
    if (pc && param.get("motor") !== "imagens") tela = await Carta.TelaVideo(canvas, palco, meta, dir, 0.88);
    if (tela) {
      canvas.classList.add("gl");
      // nada de baixar os 757 quadros: estes três métodos são tudo o que o resto da página usa
      quadros = { carregar: () => tela.pronta, aoMudar() {}, ir() {}, liberar() {} };
    } else if (formato === "d") { try { tela = TelaGL(canvas, palco, meta.quadros, 0.88); } catch (e) { console.error(e); tela = null; } }
    if (tela && !tela.video) canvas.classList.add("gl");
    if (!quadros) quadros = Sequencia({ nome: nomeQ, total: meta.quadros.total, atras: formato === "m" ? 8 : 10, frente: formato === "m" ? 26 : 36, fora: tela });
    quadros.aoMudar(() => { desenhado = ""; });
    if (!tela || !tela.video) passo(0.15);
    // só o essencial antes de mostrar a hero: o primeiro quadro, a fonte e, se chegar a tempo, o vídeo
    try { await quadros.carregar(1); } catch (e) {
      // o vídeo falhou neste aparelho: recarrega uma vez pelo caminho antigo, de imagens
      if (tela && tela.video) { param.set("motor", "imagens"); location.replace("?" + param); await new Promise(() => {}); }
      throw e;
    }
    passo(0.75);
    quadros.ir(0);
    // o vídeo só começa a baixar depois do essencial, para não disputar a rede com ele
    video.src = `assets/video/intro-${formato}.mp4`;
    const videoPronto = new Promise((ok) => {
      video.addEventListener("canplaythrough", () => ok(true), { once: true });
      video.addEventListener("error", () => ok(false), { once: true });
    });
    await Promise.race([document.fonts.ready, new Promise((ok) => setTimeout(ok, 900))]);
    passo(0.8);
    // o vídeo tem até 2,5 s (contados desde a abertura da página); se não chegar, a hero aparece sem ele
    const restante = Math.max(0, 2200 - performance.now());
    temVideo = await Promise.race([videoPronto, new Promise((ok) => setTimeout(() => ok(false), restante))]);
    passo(0.85);
  }

  /* ---------- a carta chega depois da primeira tela ---------- */
  // o vídeo (cerca de 49 MB) só baixa quando a pessoa tenta rolar ou fica alguns segundos na página;
  // enquanto não está pronto, a rolagem espera e um aviso discreto mostra quanto falta
  let cartaPronta = false, preparando = null, quanto = 0, aviso = null, tentou = false;
  const trancada = () => !!(tela && tela.video) && !cartaPronta;
  function mostrarAviso() {
    if (!aviso) {
      aviso = document.createElement("p");
      aviso.className = "preparando";
      aviso.setAttribute("role", "status");
      document.body.appendChild(aviso);
    }
    aviso.textContent = `Preparando a carta… ${Math.round(quanto * 100)}%`;
    aviso.classList.add("visivel");
  }
  function destrancar() {
    if (cartaPronta) return;
    cartaPronta = true;
    raiz.classList.add("carta-pronta");
    if (aviso) aviso.classList.remove("visivel");
    if (lenis && !emIntro) lenis.start();
  }
  function prepararCarta() {
    if (preparando) return preparando;
    preparando = tela.carregarCarta((v) => { quanto = v * 0.9; if (tentou && !cartaPronta) mostrarAviso(); })
      .then(async () => {
        quanto = 0.95;
        await preparar3d();       // mapa, pasta e jornal montados antes de liberar: nada pesa no meio da rolagem
        destrancar();
      })
      .catch(() => { param.set("motor", "imagens"); location.replace("?" + param); });
    return preparando;
  }
  function esperarParaCarregar() {
    const gestos = ["wheel", "touchmove", "keydown", "pointerdown"];
    let relogio = 0;
    const ja = () => { clearTimeout(relogio); gestos.forEach((t) => removeEventListener(t, ja)); prepararCarta(); };
    gestos.forEach((t) => addEventListener(t, ja, { passive: true }));
    const contar = () => { clearTimeout(relogio); if (!document.hidden) relogio = setTimeout(ja, 4000); };
    document.addEventListener("visibilitychange", contar);
    contar();
    // o aviso só aparece para quem tentou descer antes da hora
    const tentar = (ev) => { if (!cartaPronta && !emIntro && (ev.type !== "wheel" || ev.deltaY > 0)) { tentou = true; mostrarAviso(); } };
    addEventListener("wheel", tentar, { passive: true });
    addEventListener("keydown", tentar);
  }

  /* depois da introdução, em tempo ocioso: cria e carrega mapa, folder e jornal */
  /* o mapa, a pasta e o jornal são pesados (compilar sombreadores, subir texturas): cada etapa só começa
     quando a pessoa para de rolar por um instante, para nunca atrapalhar a abertura nem a carta */
  const quietoDeFato = (minimo = 0) => new Promise((ok) => {
    const t0 = performance.now();
    const olhar = () => {
      const agora = performance.now();
      // o mapa só aparece depois da carta (a partir de 3,95 telas): se a pessoa chegou perto sem parar, não dá mais para esperar
      const apertado = lenis.animatedScroll > innerHeight * (PARTE.carta - 1.1) || agora - t0 > 40000;
      if ((Carta.parada(900) && agora - t0 > minimo) || apertado) ok(); else setTimeout(olhar, 250);
    };
    olhar();
  });
  async function preparar3d() {
    if (mapa) return;
    const quieto = pc ? () => Promise.resolve() : quietoDeFato;
    await quieto(3500);
    mapa = Mapa(canvasMapa, palco);
    folder = mapa && Folder(mapa.gl, palco);
    gazeta = mapa && Jornal(mapa.gl, palco, folder);
    if (!mapa) return;
    try {
      await quieto();
      await mapa.carregar();
      mapaPronto = true; chaveCena = "";
      await quieto();
      await Promise.all([folder.carregar(), gazeta.carregar()]);
      await quieto();
      pronta3d = true; chaveCena = ""; medir(); aquecer();
    } catch (e) { console.error(e); }
  }

  /* um primeiro desenho, ainda escondido, para o jornal não engasgar ao aparecer */
  function aquecer() {
    const e = gazeta.estado(0.7);
    folder.desenhar(1, e.cam);
    gazeta.desenhar(e, 0);
    chaveCena = "";
  }

  /* o corredor sobe para cima da última tela do jornal e se acende por transparência */
  let fusao = "";
  function fundirCorredor() {
    const falta = gatilho.end - lenis.animatedScroll, faixa = innerHeight * 0.1;
    const v = falta <= 0 ? 1 : limitar(1 - falta / faixa);
    const sobe = falta > 0 && falta < faixa ? -falta : 0;
    const chave = v.toFixed(3) + ":" + sobe.toFixed(1);
    if (chave === fusao) return;
    fusao = chave;
    corredor.style.opacity = suave(v).toFixed(3);
    corredor.style.visibility = v > 0 ? "" : "hidden";
    corredor.style.transform = sobe ? `translateY(${sobe}px)` : "";
  }

  /* ---------- enquadramento ---------- */

  function medir() {
    tela.medir();
    if (mapa) {
      mapa.medir();
      folder.medir();
      gazeta.medir();
    }
    acomodarCarta();
    dissolver.esquecer();
    desenhado = chaveCena = "";
    kHero = -1;
    encAtual = 1;
    desceAtual = 0;
  }

  /* a carta ocupa o espaço entre o cabeçalho e o logo, um pouco acima do meio */
  function acomodarCarta() {
    const L = palco.clientWidth, visivel = Math.min(palco.clientHeight, innerHeight);
    const pontos = meta.quadros.envelope.map((c) => tela.ponto(c));
    const xs = pontos.map((p) => p[0]), ys = pontos.map((p) => p[1]);
    const larg = Math.max(...xs) - Math.min(...xs), alt = Math.max(...ys) - Math.min(...ys);
    const cx = (Math.max(...xs) + Math.min(...xs)) / 2, cy = (Math.max(...ys) + Math.min(...ys)) / 2;
    const folga = Math.min(40, Math.max(14, visivel * 0.035));
    const de = topo.offsetTop + topo.offsetHeight + folga;
    const ate = $(".capa-baixo").offsetTop - folga;
    const s = Math.min(1.1, (ate - de) / alt, (L * (formato === "m" ? 0.84 : 0.42)) / larg);
    Object.assign(hero, { s, dy: (de + ate) / 2 - cy, cx, cy, larg: larg * s, alt: alt * s, meio: (de + ate) / 2 });
    const e = palco.style;
    e.setProperty("--env-cx", cx + "px");
    e.setProperty("--env-cy", hero.meio + "px");
    e.setProperty("--env-w", hero.larg + "px");
    e.setProperty("--env-h", hero.alt + "px");
    e.setProperty("--env-base", hero.meio + hero.alt / 2 + "px");
  }

  /* ---------- introdução ---------- */

  /* o vídeo faz o mesmo movimento do quadro parado: os dois terminam sobrepostos */
  function enquadrarVideo(k) {
    video.style.transformOrigin = `${hero.cx}px ${hero.cy}px`;
    video.style.transform = `translateY(${hero.dy * k}px) scale(${1 + (hero.s - 1) * k})`;
    video.style.filter = `saturate(${1 - 0.24 * k})`;
    video.style.setProperty("--beira", (k * 14).toFixed(2) + "%");
  }

  function comecarIntro() {
    scrollTo(0, 0);
    lenis.scrollTo(0, { immediate: true, force: true });
    lenis.stop();
    video.addEventListener("ended", fimDaIntro, { once: true });
    video.addEventListener("error", fimDaIntro, { once: true });
    palco.classList.add("em-intro");
    // quem tenta rolar ou aperta Esc não espera o vídeo
    const pular = () => { video.classList.add("de-vez"); fimDaIntro(); };
    addEventListener("keydown", (ev) => ev.key === "Escape" && pular(), { once: true });
    setTimeout(() => ["wheel", "touchmove", "pointerdown"].forEach((t) => addEventListener(t, () => emIntro && pular(), { once: true, passive: true })), 250);
    const tocar = video.play();
    if (tocar) tocar.catch(fimDaIntro);
    // se o navegador travar o vídeo, a página não pode ficar presa
    setTimeout(fimDaIntro, 7000);
  }

  /* ---------- a cena ---------- */

  function desenharCarta(q, dt) {
    const alvo = roteiro(ROTEIRO_Q, limitar(q / PARTE.carta));
    // aproxima-se do quadro de destino sem saltos
    const falta = alvo - mostraQ;
    mostraQ = tela.video || Math.abs(falta) < 0.03 || Math.abs(falta) > 90 ? alvo : mostraQ + falta * (1 - Math.exp(-dt * 14));
    // da posição da hero para a cena: a mesa clareia e a carta cresce
    let k;
    if (emIntro) {
      const x = trecho(video.currentTime || 0, 0.15, (video.duration || 2.8) - 0.05);
      k = kIntro = x * x * x * (x * (6 * x - 15) + 10);
    } else {
      const entrou = limitar((performance.now() - inicioHero) / 900);
      k = (kIntro + (1 - kIntro) * (1 - Math.pow(1 - entrou, 3))) * (1 - suave(limitar(q / PARTE.capa)));
    }
    if (Math.abs(k - kHero) > 0.001 || (k === 0 && kHero !== 0)) {
      kHero = k;
      encAtual = 1;
      desceAtual = 0;
      palco.style.setProperty("--hero", k.toFixed(3));
      if (tela.saturar) tela.saturar(1 - 0.24 * k);
      tela.enquadrar(1 + (hero.s - 1) * k, hero.dy * k, hero.cx, hero.cy);
      desenhado = "";
      if (emIntro) enquadrarVideo(k);
    }
    const i = Math.floor(mostraQ), resto = mostraQ - i;
    // a folha aberta desce e encolhe o necessário para caber inteira abaixo do menu
    let enc = 1, desce = 0;
    const f = meta.quadros.folha;
    if (!emIntro && f && mostraQ > marcas["122"]) {
      const peso = suave(trecho(mostraQ, marcas["136"], marcas.aberta)) * (1 - suave(trecho(mostraQ, marcas.aberta, marcas.aberta + (marcas.fim - marcas.aberta) * 0.55)));
      if (peso > 0) {
        const alto = tela.ponto(f[0])[1], baixo = tela.ponto(f[3])[1], visivel = Math.min(palco.clientHeight, innerHeight);
        const de = topo.offsetHeight + 6, ate = visivel - 14;
        const s = Math.min(1, (ate - de) / (baixo - alto));
        const cy = palco.clientHeight / 2;
        enc = 1 + (s - 1) * peso;
        desce = ((de + ate) / 2 - (cy + ((alto + baixo) / 2 - cy) * s)) * peso;
      }
    }
    if (k === 0 && (enc !== encAtual || desce !== desceAtual)) {
      encAtual = enc;
      desceAtual = desce;
      tela.enquadrar(enc, desce, palco.clientWidth / 2, palco.clientHeight / 2);
      desenhado = "";
    }
    const chave = mostraQ.toFixed(2);
    if (chave === desenhado) return;
    if (tela.video) {
      tela.pintar(mostraQ);
      window.__atual = mostraQ;
      desenhado = chave;
      return;
    }
    quadros.ir(resto > 0.5 ? i + 1 : i);
    const a = quadros.quadro(i);
    if (!a) return;
    const j = Math.min(i + 1, meta.quadros.total - 1);
    // entre dois quadros prontos, um se dissolve no outro
    const completo = quadros.tem(i) && (resto < 0.02 || quadros.tem(j));
    tela.pintar(a, completo && resto >= 0.02 ? quadros.quadro(j) : null, resto);
    window.__atual = mostraQ;
    desenhado = completo ? chave : "";
  }

  let qv = 0, vel = 0, visto = -1;
  const RIGIDEZ = 11, TETO = 1.1;          // mola sem repique; no máximo 1,1 tela de rolagem por segundo na carta
  function seguir(pedido, dt, tempo) {
    // voltou de outra parte da página, ou saltou por um atalho: sem caminhada
    if (tempo - visto > 0.25) { qv = pedido; vel = 0; }
    visto = tempo;
    if (qv >= PARTE.entrada && pedido >= PARTE.entrada && Math.abs(pedido - qv) < 0.05) { qv = pedido; vel = 0; return qv; }
    const teto = Math.min(qv, pedido) > PARTE.entrada ? 6 : TETO;
    const passos = Math.ceil(dt / 0.008) || 1, h = dt / passos;
    for (let n = 0; n < passos; n++) {
      vel += (RIGIDEZ * RIGIDEZ * (pedido - qv) - 2 * RIGIDEZ * vel) * h;
      vel = limitar(vel, -teto, teto);
      qv += vel * h;
    }
    if (Math.abs(pedido - qv) < 0.0004 && Math.abs(vel) < 0.004) { qv = pedido; vel = 0; }
    return qv;
  }

  function desenharCena(tempo, dt) {
    // a posição do Lenis tem fração de pixel; a do navegador é inteira e faria a cena andar aos degraus
    const alcance = gatilho.end - gatilho.start;
    const pedido = (alcance > 0 ? limitar((lenis.animatedScroll - gatilho.start) / alcance) : estado.p) * TOTAL;
    const q = pc ? seguir(pedido, dt, tempo) : pedido;
    const entrada = trecho(q, PARTE.carta, PARTE.entrada);

    desfazerCapa(q);
    // enquanto a câmera desce para a madeira, tudo vai ficando preto
    const noJornal = q - PARTE.mapa;
    const escuro = suave(trecho(noJornal, Jornal.duracao - Jornal.saida * 0.85, Jornal.duracao - 0.04)).toFixed(3);
    if (breu.style.opacity !== escuro) breu.style.opacity = escuro;
    document.documentElement.classList.toggle("descendo", noJornal > Jornal.duracao - Jornal.saida * 1.05);
    if (entrada < 1) desenharCarta(q, dt);
    else {
      desenhado = "";
      // quem pula direto para cá não pode levar junto a sombra da capa
      if (kHero !== 0 && !emIntro) {
        kHero = 0;
        palco.style.setProperty("--hero", "0");
        if (tela.saturar) tela.saturar(1);
        tela.enquadrar(1, 0, hero.cx, hero.cy);
      }
    }

    if (!mapa || !mapaPronto) return;
    canvasMapa.style.opacity = entrada;
    if (entrada <= 0) {
      marcar(0);
      chaveCena = "";
      gazeta.pararFoto();
      return;
    }
    const t = trecho(q, PARTE.entrada, PARTE.mergulho);
    // as abas abrem num ritmo; os passos, bem mais devagar
    const s = roteiro([[PARTE.mergulho, 0], [PARTE.abre, 0.62], [PARTE.mapa, 1]], Math.max(q, PARTE.mergulho));
    const j = q - PARTE.mapa;
    const folha = j > 0 && pronta3d ? gazeta.estado(j) : null;
    marcar(folha && j < Jornal.duracao - Jornal.saida * 0.6 ? folha.pagina : 0);
    const foto = folha && gazeta.vivo(folha) ? Math.floor(tempo * 12) : 0;
    const chave = t.toFixed(5) + s.toFixed(6) + j.toFixed(5) + ":" + foto;
    if (chave === chaveCena) return;
    chaveCena = chave;
    if (s <= 0 || !pronta3d) mapa.desenhar(t, 0, tela.caixa);
    else if (!folha) folder.desenhar(s);
    else {
      folder.desenhar(1, folha.cam);
      gazeta.desenhar(folha, tempo);
    }
  }

  /* a interface some em tinta */
  function desfazerCapa(q) {
    if (emIntro) return;
    const t = trecho(q, 0.03, PARTE.capa);
    const comTinta = dissolver.desenhar(t);
    const derretendo = comTinta && t > 0 && t < 1;
    capa.classList.toggle("sumida", comTinta && t >= 1);
    capa.classList.toggle("tinta", derretendo);
    // fundos e bordas se apagam logo no começo, sem borrar
    const caixas = limitar(1 - t / 0.28).toFixed(3);
    capa.style.setProperty("--caixa", caixas);
  }

  /* ---------- início ---------- */

  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  history.scrollRestoration = "manual";
  scrollTo(0, 0);

  carregar().then(async () => {
    const q = meta.quadros;
    ROTEIRO_Q = [[0, 0], [0.01, 0], [0.6, marcas.aberta], [1, marcas.fim]];
    tela = tela || Tela(canvas, palco, q, 0.88);
    lenis = new Lenis({ autoRaf: false, lerp: 0.085, syncTouch: true, wheelMultiplier: 0.85 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.lagSmoothing(0);
    medir();
    corredor.style.marginTop = -palco.offsetHeight + "px";

    gatilho = gsap.to(estado, {
      p: 1,
      ease: "none",
      scrollTrigger: {
        trigger: abertura,
        start: "top top",
        end: () => "+=" + innerHeight * TOTAL,
        pin: palco,
        scrub: true,
        invalidateOnRefresh: true,
      },
    }).scrollTrigger;

    gsap.ticker.add((t) => {
      lenis.raf(t * 1000);
      const dt = Math.min(0.1, t - ultimo);
      ultimo = t;
      if (palco.getBoundingClientRect().bottom > 0) desenharCena(t, dt);
      else if (gazeta) gazeta.pararFoto();
      fundirCorredor();
    });
    aoSaltar = () => {
      if (trancada()) { prepararCarta(); destrancar(); }
      visto = -1;
      ScrollTrigger.update();
      const alcance = gatilho.getTween && gatilho.getTween();
      if (alcance) alcance.progress(1);
      if (window.Passos) window.Passos.sincronizar();
    };
    atalho('a[href="#jornal"]', () => gatilho.start + (gatilho.end - gatilho.start) * ((PARTE.mapa + (gazeta ? gazeta.comeco : 0)) / TOTAL));
    if (pc && param.has("auto")) {
      let sozinha = false;
      addEventListener("wheel", (ev) => {
        if (emIntro || trancada()) return;
        const y = lenis.animatedScroll, fimY = gatilho.start + (gatilho.end - gatilho.start) * (PARTE.carta / TOTAL);
        if (ev.deltaY > 0 && !sozinha && y < fimY - 4) {
          sozinha = true;
          lenis.scrollTo(fimY, { duration: 5.5 * (1 - y / fimY) + 0.3, easing: (k) => k, lock: true, onComplete: () => (sozinha = false) });
        } else if (ev.deltaY < 0 && sozinha) {
          sozinha = false;
          lenis.scrollTo(lenis.animatedScroll, { immediate: true, force: true });
        }
      }, { capture: true, passive: true });
    }
    /* primeiro o GSAP solta e mede o palco; só depois os canvas copiam o tamanho certo
       (na ordem contrária a imagem ficava achatada ao voltar para o jornal) */
    let ajuste = 0;
    const reajustar = () => {
      cancelAnimationFrame(ajuste);
      ajuste = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        corredor.style.marginTop = -palco.offsetHeight + "px";
        medir();
      });
    };
    addEventListener("resize", reajustar);
    let medidas = "";
    new ResizeObserver(() => {
      const agora = palco.clientWidth + "x" + palco.clientHeight;
      if (agora !== medidas) { medidas = agora; medir(); }
    }).observe(palco);
    if (pc) {
      // com o vídeo da carta, o que é pesado espera a primeira tela aparecer (ver prepararCarta)
      passo(0.9);
      if (!tela.video) await preparar3d();
      passo(1);
      // um primeiro play escondido e um respiro: o navegador aquece antes de a introdução aparecer
      if (temVideo) {
        await video.play().then(() => new Promise((ok) => setTimeout(ok, 300))).catch(() => {});
        video.pause();
        await new Promise((ok) => { video.addEventListener("seeked", ok, { once: true }); video.currentTime = 0; setTimeout(ok, 500); });
      }
      await new Promise((ok) => {
        let antes = performance.now(), calmos = 0;
        const fim = antes + 2500;
        const olhar = (agora) => {
          calmos = agora - antes < 20 ? calmos + 1 : 0;
          antes = agora;
          if (calmos >= 40 || agora > fim) ok(); else requestAnimationFrame(olhar);
        };
        requestAnimationFrame(olhar);
        setTimeout(ok, 3000);
      });
    }
    raiz.classList.add("pronta");
    const posicao = (q) => gatilho.start + (gatilho.end - gatilho.start) * (q / TOTAL);
    window.abertura = { estado, lenis, total: TOTAL, parte: PARTE, get folder() { return folder; }, fim: () => gatilho.end, ultimaPagina: () => posicao(PARTE.mapa + Jornal.duracao - Jornal.saida - 0.05) };
    dispatchEvent(new Event("abertura-pronta"));
    // a carga pesada começa quando a introdução termina, em tempo ocioso
    pos3d = () => {
      pos3d = null;
      const idle = window.requestIdleCallback || ((f) => setTimeout(f, 200));
      idle(() => { if (tela.video) esperarParaCarregar(); else preparar3d(); // o que é pesado e vem depois (o chapéu) nunca começa com a pessoa no meio da carta
      const livre = () => quietoDeFato(0).then(() => (pc && lenis.animatedScroll < innerHeight * PARTE.entrada ? setTimeout(livre, 1500) : dispatchEvent(new Event("carga-livre"))));
      setTimeout(livre, 20000); }, { timeout: 1500 });
    };
    if (temVideo) comecarIntro();
    else {
      // sem o vídeo a tempo: a hero aparece direto e o arquivo deixa de competir pela rede
      video.removeAttribute("src");
      video.load();
      video.classList.add("fora", "de-vez");
      scrollTo(0, 0);
      lenis.scrollTo(0, { immediate: true, force: true });
      fimDaIntro();
    }
  }).catch((e) => {
    console.error(e);
    $(".espera-texto").textContent = "A coruja se perdeu. Recarregue a página.";
  });
})();
