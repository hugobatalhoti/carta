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
    { x: 0.30, y: 0.07, h: 0.12, fase: 3.1, periodo: 5.6 },
    { x: 0.855, y: 0.03, h: 0.13, fase: 0.8, periodo: 4.7 },
    { x: 0.925, y: 0.17, h: 0.175, fase: 2.4, periodo: 5.3 },
    { x: 0.885, y: 0.335, h: 0.12, fase: 4.0, periodo: 4.1 },
  ];
  // no celular e em telas estreitas segue o desenho de antes (a versão mobile não é tocada nesta rodada)
  const ANTIGAS = [LADOS[0], LADOS[1], LADOS[2],
    { x: 0.80, y: 0.03, h: 0.13, fase: 0.8, periodo: 4.7 }, { x: 0.905, y: 0.17, h: 0.175, fase: 2.4, periodo: 5.3 },
    { x: 0.46, y: -0.045, h: 0.11, fase: 4.0, periodo: 4.1 }];
  const VELAS = (matchMedia("(max-width: 960px), (pointer: coarse)").matches ? ANTIGAS : LADOS).map((v) => ({ ...v, ang: 0, vel: 0, acesa: 0, chama: 0, brasa: 0, fumaca: false, alvo: 0, desde: 0, semente: Math.random() * 100 }));

  const poeira = [];
  let L = 0, A = 0, W = 0, X0 = 0, dpr = 1, visivel = false, rodando = false, antes = 0, aparecer = 0, aparecendo = 1;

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

  /* ruído de verdade (valor suave, não senoide): irregular, sem repetir um ritmo */
  const hash = (n, s) => { const q = Math.sin(n * 127.1 + s * 311.7) * 43758.5453; return q - Math.floor(q); };
  function ruido1(x, s) {
    const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f);
    return (hash(i, s) * (1 - u) + hash(i + 1, s) * u) * 2 - 1;
  }
  const ruido = (t, s) => ruido1(t * 2.3, s) * 0.5 + ruido1(t * 5.9 + 10, s) * 0.3 + ruido1(t * 13.1 + 20, s) * 0.2;
  const limitar = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);

  const fumacas = [];

  /* a chama: gota com ponta fina, base azulada junto ao pavio, miolo claro, halo; tamanho, ponta e brilho vacilam por ruído */
  function chama(x, y, alto, larg, lean, forca, t, s) {
    if (forca <= 0.01) return;
    // de vez em quando ela "respira" fundo e quase some, como numa corrente de ar
    const vacilo = 0.9 + 0.16 * ruido(t * 0.9, s) - 0.16 * Math.max(0, -ruido1(t * 1.1, s + 50) - 0.45) * 2.2;
    const f = alto * vacilo * forca;
    const w = larg * (0.92 + 0.12 * ruido(t * 1.1, s + 4)) * (0.5 + 0.5 * forca);
    const ponta = lean + ruido(t * 0.7, s + 9) * w * 0.9 * forca;
    // brilho em volta da chama (suave, sem borda)
    const cy = y - f * 0.5;
    const halo = g.createRadialGradient(x, cy, 0, x, cy, f * 2.6);
    const br = (0.3 + 0.06 * ruido(t * 1.4, s + 2)) * Math.min(1, forca * 1.2);
    halo.addColorStop(0, `rgba(255, 176, 80, ${br})`);
    halo.addColorStop(0.35, `rgba(255, 140, 50, ${br * 0.38})`);
    halo.addColorStop(1, "rgba(255, 110, 30, 0)");
    g.fillStyle = halo;
    g.fillRect(x - f * 3, y - f * 3.2, f * 6, f * 5.6);
    const gota = (k, mais) => {
      const a = f * k, b = w * k * (mais || 1), px = x + ponta * k, base = y + f * 0.02 * k;
      g.beginPath();
      g.moveTo(px, base - a);
      g.bezierCurveTo(x + b * 0.2 + ponta * k * 0.3, base - a * 0.74, x + b * 1.05, base - a * 0.4, x + b * 0.92, base - a * 0.13);
      g.bezierCurveTo(x + b * 0.82, base + a * 0.08, x + b * 0.4, base + a * 0.15, x, base + a * 0.15);
      g.bezierCurveTo(x - b * 0.4, base + a * 0.15, x - b * 0.82, base + a * 0.08, x - b * 0.92, base - a * 0.13);
      g.bezierCurveTo(x - b * 1.05, base - a * 0.4, x - b * 0.2 + ponta * k * 0.3, base - a * 0.74, px, base - a);
      g.closePath();
      return [base, a];
    };
    // 1) corpo laranja, transparente na ponta
    let [base, a] = gota(1);
    let gr = g.createLinearGradient(0, base + a * 0.15, 0, base - a);
    gr.addColorStop(0, "rgba(255, 120, 30, 0.95)");
    gr.addColorStop(0.45, "rgba(255, 150, 40, 0.9)");
    gr.addColorStop(1, "rgba(255, 110, 20, 0.0)");
    g.fillStyle = gr; g.fill();
    // 2) camada amarela
    [base, a] = gota(0.72, 0.8);
    gr = g.createLinearGradient(0, base + a * 0.15, 0, base - a);
    gr.addColorStop(0, "rgba(255, 205, 90, 1)");
    gr.addColorStop(0.6, "rgba(255, 222, 130, 0.9)");
    gr.addColorStop(1, "rgba(255, 200, 80, 0.0)");
    g.fillStyle = gr; g.fill();
    // 3) núcleo claro, mais baixo
    [base, a] = gota(0.4, 0.62);
    gr = g.createLinearGradient(0, base + a * 0.15, 0, base - a);
    gr.addColorStop(0, "rgba(255, 252, 235, 1)");
    gr.addColorStop(0.7, "rgba(255, 246, 210, 0.85)");
    gr.addColorStop(1, "rgba(255, 238, 190, 0.0)");
    g.fillStyle = gr; g.fill();
    // 4) a base azulada, colada ao pavio
    const az = g.createRadialGradient(x, y - f * 0.03, 0, x, y - f * 0.03, w * 0.55);
    az.addColorStop(0, `rgba(110, 150, 255, ${0.5 * forca})`);
    az.addColorStop(1, "rgba(110, 150, 255, 0)");
    g.fillStyle = az;
    g.fillRect(x - w, y - f * 0.2 - w, w * 2, w * 2);
  }

  /* o brilho de brasa no pavio: só um ponto quente com halo macio (nunca um círculo de borda dura) */
  function brasa(x, y, r, k, t, s) {
    if (k <= 0.01) return;
    const piscar = 0.8 + 0.2 * ruido(t * 3, s);
    const gr = g.createRadialGradient(x, y, 0, x, y, r * 2.6);
    gr.addColorStop(0, `rgba(255, 225, 160, ${0.95 * k * piscar})`);
    gr.addColorStop(0.18, `rgba(255, 140, 50, ${0.75 * k * piscar})`);
    gr.addColorStop(0.55, `rgba(230, 70, 20, ${0.22 * k})`);
    gr.addColorStop(1, "rgba(200, 50, 10, 0)");
    g.fillStyle = gr;
    g.fillRect(x - r * 3, y - r * 3, r * 6, r * 6);
  }

  /* fio de fumaça: uma linha fina que sobe, ondula por ruído e some */
  function fumaca(agora) {
    g.save();
    g.lineCap = "round";
    for (let k = fumacas.length - 1; k >= 0; k--) {
      const m = fumacas[k], idade = (agora - m.nasceu) / 1000;
      if (idade > m.vida) { fumacas.splice(k, 1); continue; }
      const cresce = Math.min(1, idade / 1.4), alto = L * 0.17 * (1 - Math.pow(1 - cresce, 2)), fade = Math.pow(1 - idade / m.vida, 1.4);
      const passos = 16;
      let px = m.x, py = m.y;
      for (let i = 1; i <= passos; i++) {
        const u = i / passos, y = m.y - alto * u;
        const x = m.x + (ruido1(u * 2.2 + idade * 0.55, m.s) * 0.9 + ruido1(u * 5 + idade * 0.9, m.s + 3) * 0.3) * L * 0.022 * (0.3 + u);
        g.strokeStyle = `rgba(205, 205, 212, ${0.2 * fade * (1 - u * 0.85) * Math.min(1, u * 6)})`;
        g.lineWidth = Math.max(0.6, L * 0.0016 * (1 + u * 1.6));
        g.beginPath(); g.moveTo(px, py); g.lineTo(x, y); g.stroke();
        px = x; py = y;
      }
    }
    g.restore();
  }

  function desenhar(agora, dt) {
    g.setTransform(dpr, 0, 0, dpr, X0 * dpr, 0);
    g.clearRect(-X0, 0, W, A);
    g.globalAlpha = aparecer;
    const t = agora / 1000;
    const topo = A - palco.clientHeight;           // o canvas começa acima do palco
    let acesas = 0;
    VELAS.forEach((v) => {
      // a vela boia, balança e volta ao prumo
      const fase = t * (Math.PI * 2) / v.periodo + v.fase;
      const sobe = parado ? 0 : Math.sin(fase) * L * 0.007;
      v.vel += (-v.ang * 26 - v.vel * 2.2) * dt;
      v.ang += v.vel * dt;
      const inc = (parado ? 0 : Math.sin(fase * 0.7) * 0.018) + v.ang;
      /* a ignição, em três tempos: brasa no pavio (0 a 0,35 s), a chama nasce pequena na ponta e cresce
         com vacilo (até 1,6 s); ao apagar, a chama míngua rápido, fica uma brasa e sobe fumaça */
      if (v.alvo) {
        const ms = agora - v.desde, u = limitar((ms - 350) / 1300);
        v.chama = parado ? 1 : (1 - Math.pow(1 - u, 3)) + 0.09 * Math.sin(u * Math.PI) * (1 - u) + (u > 0 && u < 1 ? 0.05 * ruido1(ms * 0.02, v.semente) : 0);
        v.brasa = ms < 350 ? (ms / 350) * 0.95 : Math.max(0, 0.95 * (1 - (ms - 350) / 1100));
      } else {
        v.chama = Math.max(0, v.chama - dt * 4.5);
        v.brasa = Math.max(0, v.brasa - dt * 0.6);
      }
      v.acesa = limitar(v.chama, 0, 1);
      if (v.chama < 0.003) v.chama = 0;
      acesas += v.acesa;
      const h = L * v.h, w = h / ASPECTO;
      const cx = L * v.x, cy = topo + L * v.y + sobe;
      const sen = Math.sin(inc), cos = Math.cos(inc), pav = h * PAVIO;
      if (v.fumaca) {
        // posição do pavio no canvas, para a fumaça nascer dele
        fumacas.push({ x: cx - sen * pav, y: cy + cos * pav, nasceu: agora, vida: 2.6 + Math.random() * 0.8, s: Math.random() * 100 });
        v.fumaca = false;
      }
      g.save();
      g.translate(cx, cy);
      g.rotate(inc);
      g.globalAlpha = aparecer * (0.5 + 0.5 * v.acesa);
      if (corpo.complete && corpo.naturalWidth) g.drawImage(corpo, -w / 2, 0, w, h);
      g.globalAlpha = aparecer;
      // luz da própria vela sobre o ambiente: se espalha com a chama e cintila com ela
      const luz = v.acesa * (0.84 + 0.16 * ruido(t * 1.3, v.semente)) + v.brasa * 0.12;
      if (luz > 0.01) {
        g.globalCompositeOperation = "lighter";
        const r = L * 0.3 * (0.55 + 0.45 * v.acesa);
        const a = g.createRadialGradient(0, pav, 0, 0, pav, r);
        a.addColorStop(0, `rgba(255, 176, 84, ${0.22 * luz})`);
        a.addColorStop(0.45, `rgba(255, 140, 50, ${0.07 * luz})`);
        a.addColorStop(1, "rgba(255, 120, 30, 0)");
        g.fillStyle = a;
        g.fillRect(-r, pav - r, r * 2, r * 2);
        g.globalCompositeOperation = "source-over";
      }
      if (v.brasa > 0.01) brasa(0, pav, w * 0.5, v.brasa, t, v.semente);
      if (v.chama > 0.01) chama(0, pav, h * 0.2, w * 0.36, Math.sin(fase * 1.3) * w * 0.05 - v.vel * w * 0.5, v.acesa, t, v.semente);
      g.restore();
    });
    fumaca(agora);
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
    const emMovimento = poeira.length || fumacas.length || VELAS.some((v) => Math.abs(v.vel) > 0.01 || Math.abs(v.ang) > 0.002 || Math.abs(v.acesa - v.alvo) > 0.004 || v.brasa > 0.01 || (v.alvo && v.chama < 1));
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
    mostrar(sim) { aparecendo = sim ? 1 : 0; if (!sim) VELAS.forEach((v) => { v.alvo = 0; }); acordar(); },
    /* n velas acesas, da primeira à última */
    acender(n) {
      VELAS.forEach((v, i) => {
        const quer = i < n ? 1 : 0;
        if (quer && !v.alvo) v.desde = performance.now();
        if (!quer && v.alvo && v.chama > 0.25 && !parado) { v.fumaca = true; v.brasa = 0.7; }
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
      quantas = Math.min(quantas, Math.max(0, 90 - poeira.length));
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
