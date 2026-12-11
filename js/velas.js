/* Seis velas flutuantes sobre a mesa do chapéu: cada resposta acende uma.
   Tudo é desenhado num único canvas: o corpo das velas, a chama (que treme sozinha),
   a luz que cai no ambiente, o balanço quando o chapéu se irrita e a poeira que cai. */
(function () {
  const secao = document.querySelector("#selecao");
  const palco = secao && secao.querySelector(".palco-chapeu");
  if (!palco) return;
  const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canvas = document.createElement("canvas");
  canvas.className = "velas-quiz";
  canvas.setAttribute("aria-hidden", "true");
  const g = canvas.getContext("2d");
  if (!g) return;
  palco.append(canvas);

  const corpo = new Image();
  corpo.src = "assets/salao/vela.webp";
  const ASPECTO = 4;                         // o sprite tem 1 de largura para 4 de altura
  const PAVIO = 0.135;                       // altura do pavio, em fração do sprite

  /* x, y do centro do topo e altura, tudo em larguras do palco */
  // três à esquerda e três à direita; nenhuma na frente do chapéu (que ocupa o meio e a ponta curva, até x 0,72)
  const LADOS = [
    { x: 0.075, y: 0.20, h: 0.19, fase: 0.0, periodo: 5.1 },
    { x: 0.185, y: 0.045, h: 0.15, fase: 1.7, periodo: 4.3 },
    { x: 0.30, y: -0.035, h: 0.12, fase: 3.1, periodo: 5.6 },
    { x: 0.855, y: 0.03, h: 0.13, fase: 0.8, periodo: 4.7 },
    { x: 0.925, y: 0.17, h: 0.175, fase: 2.4, periodo: 5.3 },
    { x: 0.885, y: 0.335, h: 0.12, fase: 4.0, periodo: 4.1 },
  ];
  // no celular e em telas estreitas segue o desenho de antes (a versão mobile não é tocada nesta rodada)
  const ANTIGAS = [LADOS[0], LADOS[1], LADOS[2],
    { x: 0.80, y: 0.03, h: 0.13, fase: 0.8, periodo: 4.7 }, { x: 0.905, y: 0.17, h: 0.175, fase: 2.4, periodo: 5.3 },
    { x: 0.46, y: -0.045, h: 0.11, fase: 4.0, periodo: 4.1 }];
  const VELAS = (matchMedia("(max-width: 960px), (pointer: coarse)").matches ? ANTIGAS : LADOS).map((v) => ({ ...v, ang: 0, vel: 0, acesa: 0, alvo: 0, desde: 0, semente: Math.random() * 100 }));

  const poeira = [];
  let L = 0, A = 0, W = 0, X0 = 0, dpr = 1, visivel = false, rodando = false, antes = 0, aparecer = 0, aparecendo = 0;

  function medir() {
    L = palco.clientWidth;
    // o canvas passa das bordas do palco: o brilho das velas não pode ser cortado em linha reta
    X0 = L * 0.35;
    W = L + X0 * 2;
    A = palco.clientHeight * 1.15 + L * 0.3;
    dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(A * dpr);
    canvas.style.cssText = `left:${-X0}px;width:${W}px;height:${A}px`;
  }

  /* ruído suave e barato para a chama */
  const onda = (t, s) => Math.sin(t * 7.3 + s) * 0.5 + Math.sin(t * 11.9 + s * 2.1) * 0.3 + Math.sin(t * 3.1 + s * 0.7) * 0.2;

  function chama(x, y, alto, larg, lean, forca, t, s) {
    if (forca <= 0.01) return;
    const f = alto * (0.92 + 0.1 * onda(t, s)) * forca;
    const w = larg * (0.95 + 0.08 * onda(t * 1.3, s + 4)) * (0.55 + 0.45 * forca);
    const ponta = lean + onda(t * 0.8, s + 9) * w * 0.35;
    // brilho largo e quente em volta da chama
    const halo = g.createRadialGradient(x, y - f * 0.45, 0, x, y - f * 0.45, f * 2.6);
    halo.addColorStop(0, `rgba(255, 170, 70, ${0.34 * forca})`);
    halo.addColorStop(1, "rgba(255, 120, 30, 0)");
    g.fillStyle = halo;
    g.fillRect(x - f * 3, y - f * 3.2, f * 6, f * 5.6);
    // as três camadas da chama: laranja, amarela e o miolo quase branco
    [[1, "rgba(255, 112, 22, .0)", "rgba(255, 138, 36, .92)"], [0.74, "rgba(255, 190, 70, .0)", "rgba(255, 214, 110, .96)"], [0.42, "rgba(255, 250, 225, .0)", "rgba(255, 252, 238, 1)"]].forEach(([k, de, para]) => {
      const a = f * k, b = w * k, px = x + ponta * k;
      const grad = g.createLinearGradient(x, y, px, y - a);
      grad.addColorStop(0, "rgba(255, 255, 255, 0)");
      grad.addColorStop(0.08, para);
      grad.addColorStop(0.8, para);
      grad.addColorStop(1, de);
      g.fillStyle = grad;
      g.beginPath();
      g.moveTo(x, y + a * 0.05);
      g.bezierCurveTo(x - b * 1.05, y - a * 0.1, x - b * 0.7, y - a * 0.62, px, y - a);
      g.bezierCurveTo(x + b * 0.7, y - a * 0.62, x + b * 1.05, y - a * 0.1, x, y + a * 0.05);
      g.fill();
    });
    // a base azulada, junto ao pavio
    g.fillStyle = `rgba(90, 130, 255, ${0.35 * forca})`;
    g.beginPath();
    g.ellipse(x, y - f * 0.06, w * 0.34, f * 0.12, 0, 0, Math.PI * 2);
    g.fill();
  }

  function desenhar(agora, dt) {
    g.setTransform(dpr, 0, 0, dpr, X0 * dpr, 0);
    g.clearRect(-X0, 0, W, A);
    g.globalAlpha = aparecer;
    const t = agora / 1000;
    const topo = A - palco.clientHeight;           // o canvas começa acima do palco
    let acesas = 0;
    VELAS.forEach((v, i) => {
      // a vela boia, balança e volta ao prumo
      const fase = t * (Math.PI * 2) / v.periodo + v.fase;
      const sobe = parado ? 0 : Math.sin(fase) * L * 0.007;
      v.vel += (-v.ang * 26 - v.vel * 2.2) * dt;
      v.ang += v.vel * dt;
      const inc = (parado ? 0 : Math.sin(fase * 0.7) * 0.018) + v.ang;
      // acende com um clarão e apaga depressa
      const alvo = v.alvo;
      v.acesa += (alvo - v.acesa) * Math.min(1, dt * (alvo > v.acesa ? 2.6 : 9));
      if (v.acesa < 0.003) v.acesa = 0;
      acesas += v.acesa;
      const h = L * v.h, w = h / ASPECTO;
      const cx = L * v.x, cy = topo + L * v.y + sobe;
      g.save();
      g.translate(cx, cy);
      g.rotate(inc);
      g.globalAlpha = aparecer * (0.5 + 0.5 * v.acesa);
      if (corpo.complete && corpo.naturalWidth) g.drawImage(corpo, -w / 2, 0, w, h);
      g.globalAlpha = aparecer;
      // luz da própria vela sobre o ambiente
      const luz = v.acesa * (0.9 + 0.1 * onda(t, v.semente));
      if (luz > 0.01) {
        g.globalCompositeOperation = "lighter";
        const r = L * 0.3;
        const a = g.createRadialGradient(0, h * PAVIO, 0, 0, h * PAVIO, r);
        a.addColorStop(0, `rgba(255, 176, 84, ${0.22 * luz})`);
        a.addColorStop(0.45, `rgba(255, 140, 50, ${0.07 * luz})`);
        a.addColorStop(1, "rgba(255, 120, 30, 0)");
        g.fillStyle = a;
        g.fillRect(-r, h * PAVIO - r, r * 2, r * 2);
        g.globalCompositeOperation = "source-over";
        // um clarão curto quando a chama nasce
        const nascendo = Math.max(0, 1 - (agora - v.desde) / 700);
        if (nascendo > 0 && alvo) {
          g.fillStyle = `rgba(255, 236, 190, ${0.5 * nascendo})`;
          g.beginPath();
          g.arc(0, h * PAVIO, w * (0.4 + 1.6 * (1 - nascendo)), 0, Math.PI * 2);
          g.fill();
        }
        chama(0, h * PAVIO, h * 0.2, w * 0.36, Math.sin(fase * 1.3) * w * 0.12 - v.vel * w * 0.5, v.acesa, t, v.semente);
      }
      g.restore();
    });
    // poeira que cai no ar morno
    g.globalAlpha = 1;
    for (let k = poeira.length - 1; k >= 0; k--) {
      const p = poeira[k];
      p.vida -= dt;
      if (p.vida <= 0) { poeira.splice(k, 1); continue; }
      p.vx += (Math.sin(t * 2 + p.s) * 14 - p.vx) * dt * 1.4;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 38 * dt;
      p.vy *= 1 - dt * 0.9;
      const a = Math.min(1, p.vida / 0.7) * Math.min(1, (p.total - p.vida) / 0.15) * p.o;
      g.fillStyle = `rgba(${p.c}, ${a})`;
      g.beginPath();
      g.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      g.fill();
    }
    return acesas;
  }

  function quadro(agora) {
    if (!visivel) { rodando = false; return; }
    const dt = Math.min(0.05, (agora - antes) / 1000) || 0.016;
    antes = agora;
    aparecer += ((aparecendo ? 1 : 0) - aparecer) * Math.min(1, dt * 3.2);
    if (aparecer < 0.004 && !aparecendo) aparecer = 0;
    const acesas = desenhar(agora, dt);
    secao.style.setProperty("--velas", (acesas / VELAS.length).toFixed(3));
    const emMovimento = poeira.length || VELAS.some((v) => Math.abs(v.vel) > 0.01 || Math.abs(v.ang) > 0.002 || Math.abs(v.acesa - v.alvo) > 0.004);
    if (aparecer > 0 && (acesas > 0 || emMovimento || aparecendo)) requestAnimationFrame(quadro);
    else if (aparecer > 0 || emMovimento) requestAnimationFrame(quadro);
    else { rodando = false; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, canvas.width, canvas.height); }
  }
  function acordar() {
    if (rodando || !visivel) return;
    rodando = true;
    antes = performance.now();
    requestAnimationFrame(quadro);
  }

  window.Velas = {
    /* mostra ou esconde as seis, apagadas */
    mostrar(sim) { aparecendo = !!sim; if (!sim) VELAS.forEach((v) => { v.alvo = 0; }); acordar(); },
    /* n velas acesas, da primeira à última */
    acender(n) {
      VELAS.forEach((v, i) => {
        const quer = i < n ? 1 : 0;
        if (quer && !v.alvo) v.desde = performance.now();
        v.alvo = quer;
      });
      acordar();
    },
    /* o chapéu se irritou: as velas balançam e as chamas se agitam */
    balancar(forca = 1) {
      if (parado) return;
      VELAS.forEach((v, i) => { v.vel += (i % 2 ? 1 : -1) * (2.4 + Math.random() * 1.6) * forca; });
      acordar();
    },
    poeira(quantas = 24) {
      if (parado) return;
      for (let i = 0; i < quantas; i++) {
        const topo = A - palco.clientHeight;
        const total = 1.6 + Math.random() * 1.8;
        poeira.push({
          x: L * (0.18 + Math.random() * 0.62), y: topo + L * (-0.02 + Math.random() * 0.22),
          vx: (Math.random() - 0.5) * 24, vy: 8 + Math.random() * 30, r: 0.7 + Math.random() * 1.7,
          o: 0.35 + Math.random() * 0.5, c: Math.random() < 0.6 ? "226, 196, 146" : "255, 224, 170", s: Math.random() * 10, vida: total, total,
        });
      }
      acordar();
    },
  };

  new IntersectionObserver(([e]) => { visivel = e.isIntersecting; acordar(); }).observe(palco);
  new ResizeObserver(() => { medir(); acordar(); }).observe(palco);
  corpo.addEventListener("load", acordar);
  medir();
})();
