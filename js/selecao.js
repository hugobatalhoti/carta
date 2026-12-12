/* A seleção: nome, seis perguntas que dependem das respostas, resultado e
   lembranças para guardar. Nada sai do aparelho. */
(function () {
  const secao = document.querySelector("#selecao");
  if (!secao) return;
  const quadro = secao.querySelector(".chapeu-quadro");
  const SITE = /(github\.io$|^hugobatalhoti\.com\.br$)/.test(location.hostname) ? (location.host + location.pathname).replace(/\/(index\.html)?$/, "") : "carta.hugobatalhoti.com.br";
  let nome = "", respostas = [], aviso;

  const criar = (tag, atributos = {}, ...filhos) => {
    const e = document.createElement(tag);
    Object.entries(atributos).forEach(([k, v]) => (k.startsWith("on") ? e.addEventListener(k.slice(2), v) : e.setAttribute(k, v)));
    e.append(...filhos);
    return e;
  };
  const icone = (n) => {
    const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("class", "icone");
    s.setAttribute("viewBox", "0 0 24 24");
    s.setAttribute("aria-hidden", "true");
    s.innerHTML = `<use href="#i-${n}"/>`;
    return s;
  };
  const botao = (texto, acao, classe = "acao", ic) => criar("button", { type: "button", class: classe, onclick: acao }, ...(ic ? [icone(ic), texto] : [texto]));
  const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* faíscas que saltam das bordas de um botão */
  function faiscas(alvo, quantas, alcance) {
    if (parado) return;
    const larg = alvo.offsetWidth, alt = alvo.offsetHeight;
    for (let i = 0; i < quantas; i++) {
      const f = criar("i", { class: "faisca", "aria-hidden": "true" });
      const a = (i / quantas) * Math.PI * 2 + Math.random() * 0.5;
      const x = larg / 2 + Math.cos(a) * larg * 0.46, y = alt / 2 + Math.sin(a) * alt * 0.46;
      const d = alcance * (0.35 + Math.random() * 0.65), t = 0.5 + Math.random();
      f.style.left = x + "px";
      f.style.top = y + "px";
      alvo.append(f);
      f.animate([
        { transform: `translate(-50%,-50%) scale(${t})`, opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d + 14}px)) scale(0)`, opacity: 0 },
      ], { duration: 520 + Math.random() * 420, easing: "cubic-bezier(.16,1,.3,1)", fill: "forwards" }).onfinish = () => f.remove();
    }
  }
  /* brilho contínuo: nascem e morrem devagar nas bordas enquanto o botão existir */
  function cintilar(alvo) {
    if (parado) return;
    let jaEsteve = false;
    const relogio = setInterval(() => {
      if (!alvo.isConnected) { if (jaEsteve) clearInterval(relogio); return; }
      jaEsteve = true;
      const r = alvo.getBoundingClientRect();
      if (document.hidden || r.bottom < 0 || r.top > innerHeight) return;
      const f = criar("i", { class: "faisca", "aria-hidden": "true" });
      const a = Math.random() * Math.PI * 2;
      const x = alvo.offsetWidth * (0.5 + Math.cos(a) * 0.48), y = alvo.offsetHeight * (0.5 + Math.sin(a) * 0.5);
      const dx = Math.cos(a) * (10 + Math.random() * 34), dy = Math.sin(a) * (10 + Math.random() * 28) - 8;
      const t = 0.45 + Math.random() * 0.8;
      f.style.left = x + "px";
      f.style.top = y + "px";
      alvo.append(f);
      f.animate([
        { transform: "translate(-50%,-50%) scale(0)", opacity: 0 },
        { transform: `translate(calc(-50% + ${dx * 0.4}px), calc(-50% + ${dy * 0.4}px)) scale(${t})`, opacity: 0.95, offset: 0.4 },
        { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0)`, opacity: 0 },
      ], { duration: 1500 + Math.random() * 1100, easing: "ease-in-out", fill: "both" }).onfinish = () => f.remove();
    }, 110);
  }
  const velas = (acao, ...a) => window.Velas && window.Velas[acao](...a);

  const pontos = () => respostas.reduce((t, r) => (t[r.casa]++, t), { g: 0, s: 0, c: 0, l: 0 });

  function lider() {
    const t = pontos(), maior = Math.max(...Object.values(t));
    // no empate, pesa a escolha mais recente
    for (let i = respostas.length - 1; i >= 0; i--) if (t[respostas[i].casa] === maior) return respostas[i].casa;
    return "g";
  }

  function proxima() {
    const n = respostas.length;
    if (n < PERGUNTAS.comuns.length) return PERGUNTAS.comuns[n];
    if (n < 6) {
      const usadas = new Set(respostas.map((r) => r.pergunta));
      const dela = PERGUNTAS[lider()].find((q) => !usadas.has(q.texto));
      return dela || Object.values(PERGUNTAS).flat().find((q) => q.texto && !usadas.has(q.texto));
    }
    const t = pontos(), maior = Math.max(...Object.values(t));
    const empatadas = Object.keys(t).filter((c) => t[c] === maior);
    if (n === 6 && empatadas.length > 1) {
      return { ...PERGUNTAS.desempate, opcoes: PERGUNTAS.desempate.opcoes.filter(([c]) => empatadas.includes(c)) };
    }
    return null;
  }

  function mostrar(...filhos) {
    quadro.replaceChildren(...filhos);
    const foco = quadro.querySelector("[data-foco]");
    if (foco) foco.focus({ preventScroll: true });
  }

  /* o chapéu: reage com o rosto e "fala" o que aparece escrito */
  const chapeu = (acao, ...args) => window.Chapeu && window.Chapeu[acao](...args);
  // uma reação diferente para cada resposta
  const REACOES = ["curioso", "ironico", "surpreso", "desconfiado", "feliz", "resmungo", "pensando"];
  const FALAS = {
    nome: ["Muito bem, {nome}. Vamos ver o que há aí dentro.", "{nome}. Já ouvi nomes piores. Poucos.", "Hum, {nome}. Segure firme, sua cabeça é apertada.", "{nome}, é? Promete não pensar bobagem enquanto eu olho.", "Anotado, {nome}. Não que eu saiba escrever."],
    resposta: ["Interessante. Ou preocupante.", "Ah, é? Quem diria.", "Hum. Isso explica o cabelo.", "Resposta corajosa. Ou distraída.", "Já vi gente pensar mais antes disso.", "Anotado. Contra você, talvez.", "Continue, está ficando divertido."],
    voltar: ["Mudou de ideia? Eu vi a primeira resposta.", "Voltando atrás. Muito corajoso.", "Pode trocar. Eu finjo que não ouvi.", "Indecisão também diz muito sobre alguém.", "Vá lá, mais uma chance. Só mais uma."],
    pensando: ["Difícil. Muito difícil. Deixe-me ver…", "Calma. Estou revirando as suas gavetas.", "Hum. Há talento aqui. Escondido, mas há.", "Onde eu coloco você, onde eu coloco…", "Silêncio na cabeça, por favor. Estou trabalhando."],
    refazer: ["De novo? Eu não erro, sabia?", "Não gostou? Reclame com a sua cabeça.", "Outra vez. Vou cobrar hora extra.", "Quer mudar de casa pela janela? Está bem.", "Segunda opinião do mesmo chapéu. Genial."],
    // a escalada de quando alguém cutuca o chapéu: reclama, fica bravo, a mesa vibra, o tapa, o aviso
    reclamar: ["Ei! Sou um chapéu, não um botão de elevador.", "Cuidado. Este couro é mais velho que a sua família inteira.", "Foi um toque ou um espirro com o dedo?", "Ah, claro, bata no chapéu. É assim que se trata a sabedoria?", "Um chapéu sábio ignora cutucadas. Eu não sou tão sábio assim.", "Pois não? Estou ocupado sendo antigo."],
    bravo: ["Chega de cutucar! Já li mentes mais educadas que a sua.", "Isso está me irritando. E eu aguento séculos de cabeças.", "Tenho prazo e reputação. Você está estragando os dois.", "Se eu tivesse braços, esta conversa já teria acabado.", "Quanta energia! Guarde um pouco para as suas respostas."],
    vibrando: ["Está sentindo a mesa tremer? Sou eu, perdendo a paciência.", "Estou vibrando de raiva. Literalmente. Olhe a mesa.", "As velas estão assustadas. Eu também estaria no lugar delas.", "Mais um pouco e eu rolo daqui só para fugir de você."],
    tapa: ["Toma! Isso é por todos os toques.", "PLAF! Agora fique quieto.", "Pronto. Você levou um tapa de chapéu. É raro. Guarde de lembrança."],
    aviso: ["Mais um toque e eu te levo de volta ao início."],
    eavisei: ["Eu avisei."],
  };
  const ultima = {};
  // sorteia sem repetir a anterior do mesmo tipo
  function sortear(tipo) {
    const lista = FALAS[tipo];
    let i = 0;
    // com uma frase só não há o que sortear (antes, aqui, o laço nunca terminava e a aba congelava)
    if (lista.length > 1) { i = Math.floor(Math.random() * (lista.length - 1)); if (i >= ultima[tipo]) i++; }
    ultima[tipo] = i;
    return lista[i].replace("{nome}", nome);
  }
  const balao = secao.querySelector(".chapeu-susto");
  let some, troca;
  /* o balão sai e volta com suavidade quando a fala muda */
  function balaoDiz(frase) {
    clearTimeout(troca);
    const por = () => {
      balao.textContent = frase;
      balao.classList.add("falando");
    };
    if (!balao.classList.contains("falando")) return por();
    balao.classList.remove("falando");
    troca = setTimeout(por, parado ? 0 : 230);
  }
  function dizer(tipo, expressao) {
    if (secao.classList.contains("suspense")) return "";
    const frase = sortear(tipo);
    balaoDiz(frase);
    if (expressao) chapeu("reagir", expressao, 2200);
    chapeu("falar", frase);
    clearTimeout(some);
    some = setTimeout(() => balao.classList.remove("falando"), Math.max(2600, frase.length * 62));
    return frase;
  }
  const calar = () => { clearTimeout(some); clearTimeout(troca); balao.classList.remove("falando"); };
  /* a escalada: 1-2 reclama · 3-4 bravo · 5-6 a mesa vibra · 7 o tapa · 8 o aviso · 9 volta ao início.
     A cada toque caem floquinhos de poeira; as velas balançam */
  let toques = 0, esfria, indo = false;
  /* as animações de tremor e vibração ficam guardadas: a nova cancela a anterior, nunca se acumulam */
  let tremores = [];
  const guardar = (anims) => { tremores = tremores.filter((a) => a.playState === "running"); tremores.push(...anims); };
  const limparTremores = () => { tremores.forEach((a) => a.cancel()); tremores = []; };
  function tremer(forca) {
    if (parado) return;
    limparTremores();
    const alvos = palco.querySelectorAll(".mesa, .chapeu-3d, .chapeu");
    const a = 3 + forca * 7;
    const passos = [0, -1, 0.9, -0.7, 0.6, -0.4, 0.25, -0.12, 0].map((k, i, l) => ({ transform: `translate(${(k * a).toFixed(2)}px, ${(Math.abs(k) * a * 0.35 * (i % 2 ? -1 : 1)).toFixed(2)}px) rotate(${(k * forca * 0.35).toFixed(3)}deg)`, offset: i / (l.length - 1) }));
    guardar([...alvos].map((e) => e.animate(passos, { duration: 560 + forca * 340, easing: "ease-out" })));
  }
  function dito(tipo, expressao, ms) {
    const frase = sortear(tipo);
    balaoDiz(frase);
    chapeu("reagir", expressao, ms || 2600);
    chapeu("falar", frase);
    clearTimeout(some);
    some = setTimeout(() => balao.classList.remove("falando"), Math.max(2800, frase.length * 66));
    return frase;
  }
  /* a mesa e o chapéu vibram rápido, de raiva */
  function vibrar(ms, a) {
    if (parado) return;
    limparTremores();
    guardar([...palco.querySelectorAll(".mesa, .chapeu-3d, .chapeu")].map((e) => e.animate(
      [{ transform: `translate(${a}px, 0)` }, { transform: `translate(${-a}px, ${a * 0.4}px)` }],
      { duration: 52, iterations: Math.min(40, Math.round(ms / 52)), easing: "linear" })));
  }
  /* o tapa: a tela inteira da seleção leva o tranco */
  function tapa() {
    if (parado) return;
    const marca = criar("i", { "aria-hidden": "true" });
    Object.assign(marca.style, { position: "absolute", inset: "0", zIndex: "30", pointerEvents: "none", background: "radial-gradient(circle at 50% 55%, rgba(255,240,210,.55), rgba(255,230,190,.12) 60%, transparent)" });
    secao.append(marca);
    marca.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, easing: "ease-out" }).onfinish = () => marca.remove();
    secao.animate([0, -1, 0.85, -0.7, 0.55, -0.4, 0.25, -0.12, 0].map((k, i, l) => ({ transform: `translate(${(k * 22).toFixed(1)}px, ${(-Math.abs(k) * 8).toFixed(1)}px) rotate(${(k * 0.7).toFixed(2)}deg)`, offset: i / (l.length - 1) })), { duration: 640, easing: "ease-out" });
  }
  /* o desfecho: a página volta ao início, na hero, com a carta fechada (a transição de tinta do menu) */
  function reiniciar() {
    if (indo) return;
    indo = true;
    toques = 0;
    dito("eavisei", "decisao", 1400);
    clearTimeout(esfria);
    limparTremores();
    // desmonte completo: a tinta cobre a tela e a página é recarregada do zero (nada do estado antigo sobra:
    // animações, ouvintes, texturas e contextos 3D são todos descartados pelo navegador)
    setTimeout(() => {
      const recarregar = () => { try { history.scrollRestoration = "manual"; } catch (e) {} scrollTo(0, 0); location.reload(); return new Promise(() => {}); };
      if (window.Portal) window.Portal.ir(innerWidth / 2, innerHeight * 0.55, recarregar); else recarregar();
    }, 1100);
  }
  let ultimoToque = 0;
  function cutucar() {
    if (secao.classList.contains("suspense") || indo) return;
    // toques muito seguidos (menos de 260 ms) contam como um só
    const agora = performance.now();
    if (agora - ultimoToque < 260) return;
    ultimoToque = agora;
    toques++;
    clearTimeout(esfria);
    esfria = setTimeout(() => { toques = 0; }, 6000);
    // a cada toque, floquinhos de poeira (mais, conforme a raiva cresce)
    velas("poeira", toques < 3 ? 6 : Math.min(34, 10 + toques * 3));
    if (toques <= 2) { velas("balancar", 0.25); return dito("reclamar", "resmungo", 2200); }
    if (toques <= 4) { dito("bravo", "bravo"); tremer(0.4 + (toques - 3) * 0.2); return velas("balancar", 0.7); }
    if (toques <= 6) { dito("vibrando", "bravo", 3000); vibrar(1500 + (toques - 5) * 600, 2.2 + (toques - 5) * 1.2); return velas("balancar", 1); }
    if (toques === 7) { dito("tapa", "anuncio", 2400); tapa(); velas("balancar", 1.6); return velas("poeira", 40); }
    if (toques === 8) { vibrar(900, 2); return dito("aviso", "decisao", 3200); }
    reiniciar();
  }
  chapeu("cutucado", cutucar);

  const tela = document.querySelector("#resultado");
  const palco = secao.querySelector(".palco-chapeu");
  let relogios = [], zoom = null, zoom2 = null, sorteada = null;
  const depois = (ms, fn) => relogios.push(setTimeout(fn, ms));
  function irAte(alvo) {
    if (window.Passos && window.Passos.para(alvo)) return;
    if (window.abertura) window.abertura.lenis.scrollTo(alvo, { force: true, duration: parado ? 0 : 1.1 });
    else alvo.scrollIntoView({ behavior: parado ? "auto" : "smooth" });
  }
  function aliviar() {
    relogios.forEach(clearTimeout);
    relogios = [];
    secao.classList.remove("suspense", "decidido");
    if (zoom) { zoom.cancel(); zoom = null; }
    if (zoom2) { zoom2.cancel(); zoom2 = null; }
  }

  function comecar(deNovo) {
    respostas = [];
    sorteada = null;
    aliviar();
    secao.classList.remove("perguntando");
    secao.removeAttribute("data-casa");
    velas("acender", 0);
    velas("mostrar", true);
    if (!tela.hidden) {
      // sai da tela do resultado antes de recolhê-la
      irAte(secao);
      setTimeout(() => {
        tela.hidden = true;
        const velho = tela.querySelector(".estandarte .bandeira");
        if (velho && velho.descartar) velho.descartar();
        tela.querySelector(".estandarte").replaceChildren();
        if (window.abertura) window.abertura.lenis.resize();
      }, 1500);
    }
    if (deNovo === true) dizer("refazer", "ironico"); else calar();
    const campo = criar("input", { type: "text", id: "nome-bruxo", maxlength: "24", autocomplete: "off", placeholder: "Seu nome" });
    campo.value = nome;
    campo.addEventListener("focus", () => chapeu("reagir", "ouvindo", 60000));
    campo.addEventListener("blur", () => chapeu("reagir", "neutro"));
    campo.addEventListener("input", () => { chapeu("reagir", campo.value.length > 12 ? "surpreso" : "ouvindo", 60000); chapeu("olhar"); });
    const botaoMagico = criar("button", { type: "submit", class: "magico" }, criar("span", { class: "magico-miolo" }, icone("chapeu"), "Colocar o chapéu"));
    cintilar(botaoMagico);
    // o giro da borda só roda enquanto o botão está na tela
    if ("IntersectionObserver" in window) new IntersectionObserver(([e]) => botaoMagico.classList.toggle("vivo", e.isIntersecting)).observe(botaoMagico);
    else botaoMagico.classList.add("vivo");
    const form = criar("form", { class: "chapeu-form" },
      criar("label", { for: "nome-bruxo" }, "Como devo chamar você?"),
      campo,
      botaoMagico);
    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      nome = campo.value.trim();
      if (!nome) { campo.focus(); return; }
      chapeu("reagir", "feliz", 1400);
      dizer("nome");
      if (parado) return perguntar(true);
      if (botaoMagico.classList.contains("lancado")) return;
      botaoMagico.classList.add("lancado");
      secao.classList.add("pensando");
      faiscas(botaoMagico, 42, 150);
      setTimeout(() => { secao.classList.remove("pensando"); perguntar(true); }, 720);
    });
    mostrar(criar("p", { class: "fala" }, "“Hum. Mais uma cabeça. Preciso de um nome.”"), form,
      criar("p", { class: "nota" }, "Seu nome fica só neste aparelho. Nada é enviado nem guardado."));
  }

  function perguntar(focar) {
    const q = proxima();
    if (!q) return revelar();
    const n = respostas.length + 1;
    secao.classList.add("perguntando");
    const titulo = criar("h3", { tabindex: "-1" }, q.texto);
    if (focar) titulo.setAttribute("data-foco", "");
    // a ordem das alternativas muda, para a posição não entregar a casa
    const opcoes = q.opcoes.map((o) => [Math.random(), o]).sort((a, b) => a[0] - b[0]).map(([, [casa, texto]]) =>
      criar("button", { type: "button", class: "opcao", onclick: () => {
        respostas.push({ pergunta: q.texto, resposta: texto, casa });
        dizer("resposta", REACOES[(respostas.length - 1) % REACOES.length]);
        perguntar(true);
      } }, texto));
    velas("mostrar", true);
    velas("acender", Math.min(6, respostas.length));
    const partes = [criar("p", { class: "conta so-leitor" }, n > 6 ? "Uma última pergunta" : `Pergunta ${n} de 6`), titulo, criar("div", { class: "opcoes" }, ...opcoes)];
    if (respostas.length) partes.push(botao("Voltar", () => { respostas.pop(); dizer("voltar", "desconfiado"); perguntar(true); }, "acao leve", "voltar"));
    mostrar(...partes);
  }

  function resultado() {
    const t = pontos(), maior = Math.max(...Object.values(t));
    const empatadas = Object.keys(t).filter((c) => t[c] === maior);
    return empatadas.length === 1 ? empatadas[0] : lider();
  }

  /* a casa que ficou em segundo lugar, para o chapéu hesitar entre as duas */
  function rival(c) {
    const t = pontos();
    const outras = Object.keys(t).filter((k) => k !== c).sort((a, b) => t[b] - t[a]);
    return CASAS[outras[0]].nome;
  }
  const sorte = (lista) => lista[Math.floor(Math.random() * lista.length)];

  function fala(frase, expressao, ms) {
    clearTimeout(some);
    balaoDiz(frase);
    chapeu("reagir", expressao, ms);
    if (frase !== "…") chapeu("falar", frase);
  }

  function roteiro(c) {
    const escolha = respostas[respostas.length - 1].resposta.replace(/[.!?]$/, "");
    const outra = rival(c);
    return [
      [200, `“${escolha}.” Foi essa a sua escolha.`, "curioso"],
      [3400, sorte(["Hum. Deixe-me pensar…", "Calma. Isso muda as coisas.", "Interessante. Preciso pensar."]), "pensando"],
      [6000, sorte([`Em ${outra} você iria longe…`, `${outra} ficaria feliz em receber você…`, `Há um bom pedaço de ${outra} aí dentro…`]), "desconfiado"],
      [9000, sorte(["Não. Espere. Há outra coisa aqui.", "Mas não. Olhe só o que estava escondido.", "Só que há algo mais forte do que isso."]), "surpreso"],
      [11800, "…", "pensando"],
      [13400, sorte(["Está decidido.", "Agora eu sei.", "Não há mais dúvida."]), "decisao"],
    ];
  }

  /* o zoom lento é a câmera: ela anda até o chapéu e o deixa no centro da tela.
     Tudo o que está na cena (mesa, velas, parede) acompanha, cada um com a sua profundidade */
  function aproximar(duracao) {
    const s = secao.getBoundingClientRect();
    const estreito = innerWidth < 960;
    const chapeu3d = palco.querySelector(".chapeu-3d, .chapeu"), r = palco.getBoundingClientRect(), h = chapeu3d.getBoundingClientRect();
    // o rosto do chapéu, em fração do quadrado do modelo
    const px = h.left + h.width * 0.47, py = h.top + h.width * 0.55;
    const alvoX = s.left + s.width / 2, alvoY = s.top + s.height * (estreito ? 0.46 : 0.5);
    const ampliar = estreito ? 1.45 : 1.3;
    const mover = (k) => ({ dx: (alvoX - px) * k, dy: (alvoY - py) * k });
    palco.style.transformOrigin = `${px - r.left}px ${py - r.top}px`;
    const q = (k, esc) => { const m = mover(k); return { transform: `translate(${m.dx}px, ${m.dy}px) scale(${esc})` }; };
    zoom = palco.animate([{ ...q(0, 1), offset: 0 }, { ...q(0.1, 1.01), offset: 0.1, easing: "linear" }, { ...q(1, ampliar), offset: 1 }], { duration: duracao, easing: "cubic-bezier(.4,0,.35,1)", fill: "forwards" });
    // a parede está mais longe: só cresce um pouco, sem sair do lugar (senão as bordas dela apareceriam)
    const parede = secao.querySelector(".parede-salao");
    if (parede) {
      parede.style.transformOrigin = `${px - s.left}px ${py - s.top}px`;
      zoom2 = parede.animate([{ transform: "none" }, { transform: `scale(${1 + (ampliar - 1) * 0.35})` }], { duration: duracao, easing: "cubic-bezier(.4,0,.35,1)", fill: "forwards" });
    }
  }

  function revelar() {
    const c = resultado(), casa = CASAS[c];
    sorteada = c;
    calar();
    montarResultado(c);
    const final = parado ? 2400 : 15200;
    secao.classList.add("suspense");
    secao.classList.remove("perguntando");
    velas("acender", 6);
    secao.scrollTop = 0;
    mostrar(criar("p", { class: "so-leitor-vivo", role: "status", tabindex: "-1", "data-foco": "" }, "O chapéu está pensando."));
    const falas = roteiro(c);
    if (parado) {
      depois(0, () => fala(falas[0][1], falas[0][2], 2400));
    } else {
      aproximar(final + 1200);
      falas.forEach(([quando, frase, expressao]) => depois(quando, () => fala(frase, expressao, 3000)));
    }
    depois(final, () => {
      secao.classList.add("decidido");
      window.CasaSorteada = c;
      dispatchEvent(new CustomEvent("casa", { detail: c }));
      secao.dataset.casa = c;
      fala(casa.nome.toUpperCase() + "!", "anuncio", 1500);
    });
    depois(final + (parado ? 900 : 2100), () => {
      const aqui = Math.abs(secao.getBoundingClientRect().top) < innerHeight * 0.4;
      tela.hidden = false;
      if (window.abertura) window.abertura.lenis.resize();
      if (aqui) irAte(tela);
      tela.querySelector(".bandeira").desenrolar(parado ? 0 : 750);
    });
    depois(final + (parado ? 1600 : 3800), () => {
      calar();
      aliviar();
      secao.classList.add("perguntando");
      quadro.replaceChildren(
        criar("p", { class: "fala" }, "“Já decidi: " + casa.nome + ". E eu não volto atrás.”"),
        criar("div", { class: "acoes" }, botao("Ver a bandeira", () => irAte(tela), "acao principal"), botao("Fazer de novo", () => comecar(true), "acao leve")));
    });
  }

  function montarResultado(c) {
    const casa = CASAS[c];
    tela.dataset.casa = c;
    tela.querySelector(".de-quem").textContent = nome + ", sua casa é";
    tela.querySelector("h2").textContent = casa.nome;
    // uma frase por linha; palavras curtas ficam coladas à seguinte e a última palavra de cada frase gruda na anterior (nada solto no fim da linha)
    tela.querySelector(".texto-casa").replaceChildren(...casa.texto.split(/(?<=[.!?])\s+/).map((f) => criar("span", { class: "frase" }, f.replace(/(^| )(\S{1,3}) /g, "$1$2\u00A0").replace(/ (\S+)$/, "\u00A0$1"))));
    const velho = tela.querySelector(".estandarte .bandeira");
    if (velho && velho.descartar) velho.descartar();
    tela.querySelector(".estandarte").replaceChildren(Bandeira.criar(c, "Estandarte da casa " + casa.nome));
    aviso = criar("p", { class: "nota", role: "status" });
    tela.querySelector(".lembrancas").replaceChildren(
      botao("Compartilhar nos stories", () => compartilhar(c), "acao principal", "compartilhar"),
      botao("Salvar imagem", () => salvarImagem(c)),
      botao("Baixar PDF", () => baixarPDF(c)),
      botao("Copiar link", copiar),
      aviso,
      botao("Fazer de novo", () => comecar(true), "acao leve"));
  }

  /* velas flutuando em volta do estandarte: x%, y%, altura em px, brilho, desfoque */
  [[4, 8, 150, 1, 0], [12, 58, 92, .7, 1.4], [19, 20, 70, .55, 2.2], [27, 70, 125, .95, 0], [31, 4, 82, .65, 1.6], [36, 44, 58, .5, 2.6],
   [62, 40, 60, .5, 2.6], [66, 6, 96, .75, 1.2], [72, 72, 130, 1, 0], [80, 18, 66, .55, 2.2], [88, 55, 100, .7, 1.4], [94, 9, 155, 1, 0], [7, 80, 64, .55, 2], [91, 80, 70, .55, 2]]
    .forEach(([x, y, h, b, d], i) => {
      const v = criar("span", { class: "vela" }, criar("img", { src: "assets/salao/vela.webp", alt: "", width: "180", height: "720", loading: "lazy" }), criar("i"));
      v.style.cssText = `--x:${x}%;--y:${y}%;--h:${h}px;--b:${b};--d:${d}px;--t:${3.2 + (i % 5) * 0.55}s;--atraso:${-i * 0.73}s`;
      tela.querySelector(".velas").append(v);
    });

  /* ---------- lembranças ---------- */

  const carregarImg = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });

  function linhas(g, texto, largura) {
    const saida = [""];
    texto.split(" ").forEach((p) => {
      const t = (saida[saida.length - 1] + " " + p).trim();
      if (g.measureText(t).width > largura && saida[saida.length - 1]) saida.push(p);
      else saida[saida.length - 1] = t;
    });
    return saida;
  }

  const letra = (peso, tam) => `${peso} ${tam}px \"Geist\", system-ui, sans-serif`;
  const prontas = () => Promise.all([400, 600].map((p) => document.fonts.load(letra(p, 40))));

  /* Stories: nada nos 250 px de cima, nos 340 px de baixo nem a menos de 75 px das laterais.
     Entre o texto e o endereço fica um espaço livre para o adesivo de link. */
  async function cartao(c) {
    await prontas();
    const casa = CASAS[c];
    const tela = criar("canvas", { width: "1080", height: "1920" });
    const g = tela.getContext("2d");
    const [logo, bandeira] = await Promise.all([carregarImg("assets/logo.avif"), Bandeira.arte(c)]);
    g.fillStyle = "#0b0b0b";
    g.fillRect(0, 0, 1080, 1920);
    const luz = g.createRadialGradient(540, 700, 40, 540, 700, 760);
    luz.addColorStop(0, "rgba(211,173,119,.26)");
    luz.addColorStop(1, "rgba(211,173,119,0)");
    g.fillStyle = luz;
    g.fillRect(0, 0, 1080, 1920);
    g.textAlign = "center";
    g.textBaseline = "alphabetic";
    // só o título do arquivo; a linha de cima ("HBO Original") fica de fora
    if (logo) g.drawImage(logo, 0, 190, logo.naturalWidth, logo.naturalHeight - 190, 345, 256, 390, (390 * (logo.naturalHeight - 190)) / logo.naturalWidth);
    g.fillStyle = "#a9a9a9";
    g.font = letra(400, 24);
    g.fillText("Projeto de fã", 540, 446);
    g.save(); g.shadowColor = "rgba(0,0,0,.7)"; g.shadowBlur = 40; g.shadowOffsetY = 20; g.drawImage(bandeira, 372, 478, 336, 720); g.restore();
    g.fillStyle = "#fff";
    g.font = letra(400, 40);
    g.fillText(`${nome}, sua casa é`, 540, 1254, 930);
    g.font = letra(600, 104);
    g.fillStyle = { g: "#e0726a", s: "#6fbf93", c: "#8fb0ea", l: "#e2b540" }[c];
    g.fillText(casa.nome, 540, 1356, 930);
    g.fillStyle = "#c9c9c9";
    g.font = letra(400, 30);
    linhas(g, casa.texto, 800).forEach((l, i) => g.fillText(l, 540, 1414 + i * 40));
    g.fillStyle = "#fff";
    g.font = letra(600, 34);
    g.fillText(SITE, 540, 1566);
    return tela;
  }

  const emBlob = (tela, tipo, q) => new Promise((ok) => tela.toBlob(ok, tipo, q));
  function baixar(blob, arquivo) {
    const a = criar("a", { href: URL.createObjectURL(blob), download: arquivo });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }
  const arquivo = (c, ext) => `sua-casa-${CASAS[c].nome.toLowerCase().normalize("NFD").replace(/[^a-z]/g, "")}.${ext}`;

  async function salvarImagem(c) {
    baixar(await emBlob(await cartao(c), "image/png"), arquivo(c, "png"));
    aviso.textContent = "Imagem salva.";
  }

  async function compartilhar(c) {
    // o endereço vai para a área de transferência enquanto o toque ainda vale
    const copiado = navigator.clipboard ? navigator.clipboard.writeText("https://" + SITE).then(() => true, () => false) : Promise.resolve(false);
    const blob = await emBlob(await cartao(c), "image/png");
    const dados = { files: [new File([blob], arquivo(c, "png"), { type: "image/png" })], title: "Sua carta chegou" };
    aviso.textContent = (await copiado)
      ? "Link copiado. No story, abra as figurinhas, toque em Link e cole."
      : `No story, abra as figurinhas, toque em Link e digite ${SITE}.`;
    if (navigator.canShare && navigator.canShare(dados)) {
      try { await navigator.share(dados); return; } catch (e) { if (e.name === "AbortError") return; }
    }
    baixar(blob, arquivo(c, "png"));
    aviso.textContent = "Imagem salva. " + aviso.textContent;
  }

  async function copiar() {
    try {
      await navigator.clipboard.writeText("https://" + SITE);
      aviso.textContent = "Link copiado.";
    } catch (e) {
      aviso.textContent = "Copie este endereço: https://" + SITE;
    }
  }

  /* PDF de uma página: a folha é desenhada e embrulhada num PDF mínimo */
  async function baixarPDF(c) {
    await prontas();
    const casa = CASAS[c];
    const W = 1240, H = 1754, M = 120;
    const tela = criar("canvas", { width: String(W), height: String(H) });
    const g = tela.getContext("2d");
    g.fillStyle = "#fff";
    g.fillRect(0, 0, W, H);
    g.fillStyle = casa.cor;
    g.fillRect(0, 0, W, 18);
    g.drawImage(await Bandeira.arte(c), (W - 220) / 2, 48, 220, 471);
    g.textAlign = "center";
    g.fillStyle = "#555";
    g.font = letra(400, 30);
    g.fillText(`${nome}, sua casa é`, W / 2, 562, W - M * 2);
    g.fillStyle = "#111";
    g.font = letra(600, 76);
    g.fillText(casa.nome, W / 2, 644);
    g.textAlign = "left";
    g.font = letra(400, 27);
    g.fillStyle = "#333";
    let y = 712;
    linhas(g, casa.texto, W - M * 2).forEach((l) => { g.fillText(l, M, y); y += 38; });
    g.fillStyle = "#ddd";
    g.fillRect(M, y, W - M * 2, 2);
    y += 50;
    respostas.forEach((r, i) => {
      g.fillStyle = "#111";
      g.font = letra(600, 23);
      linhas(g, `${i + 1}. ${r.pergunta}`, W - M * 2).forEach((l) => { g.fillText(l, M, y); y += 31; });
      g.fillStyle = "#555";
      g.font = letra(400, 23);
      linhas(g, r.resposta, W - M * 2).forEach((l) => { g.fillText(l, M, y); y += 31; });
      y += 14;
    });
    g.font = letra(400, 26);
    g.fillStyle = "#555";
    g.fillText(SITE, M, H - 90);

    const jpg = new Uint8Array(await (await emBlob(tela, "image/jpeg", 0.92)).arrayBuffer());
    const texto = new TextEncoder();
    const partes = [], posicoes = [];
    let tam = 0;
    const por = (x) => { const b = typeof x === "string" ? texto.encode(x) : x; partes.push(b); tam += b.length; };
    const objeto = (n, corpo, dados) => {
      posicoes[n] = tam;
      por(`${n} 0 obj\n${corpo}\n`);
      if (dados) { por("stream\n"); por(dados); por("\nendstream\n"); }
      por("endobj\n");
    };
    const desenho = "q 595 0 0 842 0 0 cm /I Do Q";
    por("%PDF-1.4\n");
    objeto(1, "<< /Type /Catalog /Pages 2 0 R >>");
    objeto(2, "<< /Type /Pages /Kids [3 0 R] /Count 1 >>");
    objeto(3, "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /I 4 0 R >> >> /Contents 5 0 R >>");
    objeto(4, `<< /Type /XObject /Subtype /Image /Width ${W} /Height ${H} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpg.length} >>`, jpg);
    objeto(5, `<< /Length ${desenho.length} >>`, desenho);
    const xref = tam;
    por(`xref\n0 6\n0000000000 65535 f \n${[1, 2, 3, 4, 5].map((n) => String(posicoes[n]).padStart(10, "0") + " 00000 n \n").join("")}trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
    baixar(new Blob(partes, { type: "application/pdf" }), arquivo(c, "pdf"));
    aviso.textContent = "PDF salvo.";
  }

  comecar();
})();
