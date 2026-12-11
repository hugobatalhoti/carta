/* A noite atrás dos portões, desenhada ao vivo em dois canvas:
   .ceu-vivo  estrelas, lua e, de vez em quando, um bruxo ou uns pássaros (atrás do castelo)
   .noite     janelas que acendem e apagam */
(function () {
  const secao = document.querySelector("#contagem");
  if (!secao || !window.Carta) return;
  const cena = secao.querySelector(".cena-portoes");
  const atras = cena.querySelector(".ceu-vivo"), frente = cena.querySelector(".noite");
  const ca = atras.getContext("2d"), cf = frente.getContext("2d");
  const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const estreito = Carta.formato === "m";
  const base = "assets/portoes/", dir = base + Carta.formato + "/";
  const LUA = estreito ? { x: 0.33, y: 0.17, d: 0.125 } : { x: 0.108, y: 0.19, d: 0.062 };
  // onde fica o chão do castelo na cena, para a névoa
  const BAIXO = estreito ? 0.74 : 0.72;

  let L = 0, A = 0, dpr = 1, rodando = false, pronto = false, imagens = null, janelas = [], estrelas = [];
  let voo = null, proximo, vezes = 0, trocar = 0, antes = 0;
  const rnd = (a, b) => a + Math.random() * (b - a);

  /* cada quadro é reduzido antes, para a borda não serrilhar, e recebe o azul da distância */
  function preparar(folha, colunas, linhas, largura) {
    if (!folha) return null;
    const lado = Math.round(folha.width / colunas), alto = Math.round(folha.height / linhas);
    let atual = folha, w = lado;
    while (w > largura * 2) {
      const c = Object.assign(document.createElement("canvas"), { width: atual.width >> 1, height: atual.height >> 1 });
      const g = c.getContext("2d");
      g.imageSmoothingQuality = "high";
      g.drawImage(atual, 0, 0, c.width, c.height);
      atual = c;
      w /= 2;
    }
    const k = Math.min(1, largura / lado);
    const c = Object.assign(document.createElement("canvas"), { width: Math.round(lado * k) * colunas, height: Math.round(alto * k) * linhas });
    const g = c.getContext("2d");
    g.imageSmoothingQuality = "high";
    g.drawImage(atual, 0, 0, c.width, c.height);
    g.globalCompositeOperation = "source-atop";
    g.fillStyle = "rgba(38,62,108,.14)";
    g.fillRect(0, 0, c.width, c.height);
    // o luar bate por cima
    const luar = g.createLinearGradient(0, 0, 0, c.height / linhas);
    luar.addColorStop(0, "rgba(190,214,255,.3)");
    luar.addColorStop(0.7, "rgba(190,214,255,0)");
    g.fillStyle = luar;
    for (let i = 0; i < linhas; i++) { g.save(); g.translate(0, (c.height / linhas) * i); g.fillRect(0, 0, c.width, c.height / linhas); g.restore(); }
    g.fillStyle = "rgba(0,0,0,0)";
    g.fillRect(0, 0, c.width, c.height);
    return c;
  }
  const abrir = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });

  async function carregar() {
    const [lua, luzes, bruxo, ave, lista] = await Promise.all([
      abrir(base + "lua.webp"), abrir(dir + "janelas.webp"), abrir(base + "voo/bruxo.webp"), abrir(base + "voo/ave.webp"),
      fetch(dir + "janelas.json").then((r) => r.json()).catch(() => []),
    ]);
    const escala = Math.min(devicePixelRatio || 1, 1.5);
    const larg = cena.clientWidth || innerWidth;
    imagens = {
      lua, luzes,
      bruxo: { img: preparar(bruxo, 4, 4, (estreito ? 0.13 : 0.062) * larg * escala), colunas: 4, linhas: 4, fps: 13 },
      ave: { img: preparar(ave, 4, 4, (estreito ? 0.028 : 0.012) * larg * escala), colunas: 4, linhas: 4, fps: 18 },
    };
    janelas = lista.map((r) => ({ r, alvo: Math.random() < 0.72 ? 1 : 0, luz: 0, fase: rnd(0, 6.3) }));
    janelas.forEach((j) => (j.luz = j.alvo));
    estrelas = Array.from({ length: estreito ? 190 : 330 }, () => ({ x: Math.random(), y: Math.pow(Math.random(), 1.25) * 0.62, r: Math.pow(Math.random(), 3) * 1.25 + 0.35, f: rnd(0, 6.3), v: rnd(0.35, 1.5), a: rnd(0.25, 0.9) }));
    pronto = true;
    medir();
    desenhar(performance.now());
  }

  function medir() {
    L = cena.clientWidth;
    A = cena.clientHeight;
    dpr = Math.min(devicePixelRatio || 1, 1.5);
    [atras, frente].forEach((c) => {
      c.width = Math.round(L * dpr);
      c.height = Math.round(A * dpr);
    });
  }

  /* ---------- quem cruza o céu: um acontecimento por vez, longe e pequeno ---------- */
  function lancar(t, tipo) {
    const sentido = Math.random() < 0.5 ? 1 : -1;
    // o castelo cobre o meio da cena: quem passa por ali some atrás das torres
    if (tipo === "bruxo") {
      voo = { tipo, ini: t, dur: rnd(15, 19), sentido, y: rnd(0.13, 0.19), larg: estreito ? 0.13 : 0.062, bando: [{ dx: 0, dy: 0, atraso: 0, fase: 0 }] };
    } else {
      const n = 3 + Math.floor(Math.random() * 3);
      voo = { tipo, ini: t, dur: rnd(17, 22), sentido, y: rnd(0.12, 0.26), larg: estreito ? 0.028 : 0.012,
        bando: Array.from({ length: n }, (_, i) => ({ dx: rnd(-0.006, 0.006), dy: rnd(-0.03, 0.03), atraso: i * rnd(0.35, 0.7), fase: rnd(0, 6) })) };
    }
  }

  function voar(t) {
    if (proximo === undefined) proximo = t + 6;
    if (!voo && t >= proximo) lancar(t, vezes++ % 2 ? "ave" : "bruxo");
    if (!voo) return;
    const f = imagens[voo.tipo];
    const fim = voo.dur + voo.bando[voo.bando.length - 1].atraso;
    if (!f.img || t > voo.ini + fim) {
      voo = null;
      proximo = t + rnd(30, 45);
      return;
    }
    const w = f.img.width / f.colunas, h = f.img.height / f.linhas, n = f.colunas * f.linhas;
    const corte = Math.max(0, A - secao.clientHeight);
    for (const a of voo.bando) {
      const k = (t - voo.ini - a.atraso) / voo.dur;
      if (k < 0 || k > 1) continue;
      const i = Math.floor((t * f.fps + a.fase * 3) % n);
      // entra por um lado, contorna as torres (sumindo atrás delas) e sai pelo outro
      const meio = Math.sin(Math.PI * k);
      const px = voo.sentido > 0 ? -0.05 + k * 1.1 : 1.05 - k * 1.1;
      const curva = voo.tipo === "bruxo" ? meio * 0.05 + Math.sin(k * Math.PI * 3) * 0.055 : Math.sin(k * 7 + a.fase) * 0.012;
      const x = (px + a.dx) * L, y = Math.max(corte + A * 0.06, (voo.y + curva + a.dy) * A);
      // mais longe no meio do caminho: menor
      const dw = voo.larg * L * (voo.tipo === "bruxo" ? 1 - 0.35 * meio : 1), dh = (dw * h) / w;
      ca.save();
      ca.translate(x, y);
      ca.scale(voo.sentido, 1);
      ca.rotate(voo.tipo === "bruxo" ? Math.cos(Math.PI * k) * 0.18 : 0);
      ca.globalAlpha = 0.92;
      ca.drawImage(f.img, (i % f.colunas) * w, Math.floor(i / f.colunas) * h, w, h, -dw / 2, -dh / 2, dw, dh);
      ca.restore();
    }
  }

  /* ---------- um quadro ---------- */
  function desenhar(agora) {
    if (!pronto) return;
    const t = agora / 1000, dt = Math.min(0.1, t - antes);
    antes = t;
    ca.setTransform(dpr, 0, 0, dpr, 0, 0);
    ca.clearRect(0, 0, L, A);
    ca.fillStyle = "#dfe8ff";
    // o céu gira bem devagar em volta de um ponto acima da cena
    const giro = parado ? 0 : t * 0.0011;
    const cx = L * 0.6, cy = -A * 0.4;
    for (const e of estrelas) {
      const dx = e.x * L * 1.1 - L * 0.05 - cx, dy = e.y * A - cy;
      const x = cx + dx * Math.cos(giro % 0.12) - dy * Math.sin(giro % 0.12);
      const y = cy + dx * Math.sin(giro % 0.12) + dy * Math.cos(giro % 0.12);
      ca.globalAlpha = e.a * (parado ? 1 : 0.72 + 0.28 * Math.sin(t * e.v * 2 + e.f));
      ca.fillRect(x, y, e.r, e.r);
    }
    ca.globalAlpha = 1;
    if (imagens.lua) {
      // a cena é cortada em cima em telas largas: a lua desce o quanto for preciso
      const corte = Math.max(0, A - secao.clientHeight);
      const d = LUA.d * L, x = LUA.x * L, y = Math.max(LUA.y * A, corte + d * 1.5);
      const pulso = parado ? 1 : 1 + Math.sin(t * 0.7) * 0.015;
      ca.globalCompositeOperation = "lighter";
      for (const [de, ate, cor, a] of [[0.46, 0.72, "205,216,236", 0.14], [0.44, 1.5, "160,184,224", 0.09], [0.4, 3.2, "110,140,200", 0.05]]) {
        const halo = ca.createRadialGradient(x, y, d * de, x, y, d * ate * pulso);
        halo.addColorStop(0, `rgba(${cor},${a})`);
        halo.addColorStop(0.45, `rgba(${cor},${a * 0.32})`);
        halo.addColorStop(1, `rgba(${cor},0)`);
        ca.fillStyle = halo;
        ca.fillRect(x - d * ate * 1.1, y - d * ate * 1.1, d * ate * 2.2, d * ate * 2.2);
      }
      ca.globalCompositeOperation = "source-over";
      // exposta para a noite: dá para ver as crateras, sem estourar
      ca.filter = "brightness(.76) contrast(1.12)";
      ca.drawImage(imagens.lua, x - d / 2, y - d / 2, d, d);
      ca.filter = "none";
      const marca = Math.round(x) + "," + Math.round(y);
      if (cena.dataset.lua !== marca) {
        cena.dataset.lua = marca;
        cena.style.setProperty("--lua-x", ((x / L) * 100).toFixed(2) + "%");
        cena.style.setProperty("--lua-y", ((y / A) * 100).toFixed(2) + "%");
      }
    }

    if (!parado) voar(t);

    cf.setTransform(dpr, 0, 0, dpr, 0, 0);
    cf.clearRect(0, 0, L, A);
    if (imagens.luzes && janelas.length) {
      if (!parado && t > trocar) {
        const j = janelas[Math.floor(Math.random() * janelas.length)];
        j.alvo = j.alvo ? 0 : 1;
        trocar = t + rnd(0.25, 1.1);
      }
      const W = imagens.luzes.width, H = imagens.luzes.height;
      for (const j of janelas) {
        j.luz += (j.alvo - j.luz) * Math.min(1, dt * 5);
        if (j.luz < 0.02) continue;
        const [x, y, w, h] = j.r;
        cf.globalAlpha = j.luz * (parado ? 1 : 0.86 + 0.14 * Math.sin(t * 5 + j.fase) * Math.sin(t * 2.3 + j.fase * 2));
        cf.drawImage(imagens.luzes, x * W, y * H, w * W, h * H, x * L, y * A, w * L, h * A);
      }
      cf.globalAlpha = 1;
    }
  }

  function quadro(agora) {
    if (!rodando) return;
    desenhar(agora);
    requestAnimationFrame(quadro);
  }

  new IntersectionObserver(([e], o) => {
    if (e.isIntersecting) { o.disconnect(); carregar(); }
  }, { rootMargin: "200% 0px" }).observe(secao);
  // no celular, os botões flutuantes não podem cobrir os botões do fim da página
  new IntersectionObserver(([e]) => document.documentElement.classList.toggle("na-contagem", e.isIntersecting), { threshold: 0.35 }).observe(secao);
  new IntersectionObserver(([e]) => {
    const ligar = e.isIntersecting && !parado;
    if (ligar && !rodando) { rodando = true; requestAnimationFrame(quadro); }
    rodando = ligar;
  }).observe(secao);
  // a cena muda de formato quando as medidas dos portões chegam: os canvas acompanham
  new ResizeObserver(() => { if (pronto) { medir(); desenhar(performance.now()); } }).observe(cena);
})();
