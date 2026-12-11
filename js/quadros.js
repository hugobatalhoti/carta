/* O corredor dos retratos. Todos dormem no escuro; a luz da varinha os acorda,
   irritados. No clique, cada um fala. Depois que os quatro falam, mandam seguir. */
(function () {
  const secao = document.querySelector("#quadros");
  if (!secao) return;
  const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // olhos em pixels da pintura: cantos (l, r), alto e baixo da abertura (t, b), íris e raio
  const olho = (l, r, t, b, i, raio) => ({ l, r, t, b, i, raio });
  const GENTE = {
    tito: {
      recorte: [26, 78, 854],
      olhos: [olho([221, 488], [281, 492], 476, 510, [262, 492], 17), olho([384, 490], [459, 490], 473, 506, [432, 490], 19)],
      casa: {
        g: "Grifinória? Ótimo. Vocês sempre se oferecem para ir na frente quando eu quebro alguma coisa.",
        s: "Sonserina! Ensine-me a fazer essa cara de quem não sabe de nada.",
        c: "Corvinal? Que sorte a minha. Posso copiar? Brincadeira. Mais ou menos.",
        l: "Lufa-Lufa! Vocês dividem o lanche. Já somos melhores amigos.",
      },
    },
    ondina: {
      recorte: [157, 143, 652],
      olhos: [olho([404, 383], [432, 386], 376, 392, [418, 384], 6.7), olho([469, 388], [498, 388], 380, 396, [482, 387], 7.4)],
      casa: {
        g: "Grifinória, é? Coragem é muito bonito. Amarrar o sapato antes de correr também.",
        s: "Sonserina. Muito bem. Só não faça planos na minha frente, que eu espalho.",
        c: "Corvinal! Finalmente alguém que sabe que “à beça” leva crase.",
        l: "Lufa-Lufa, que bênção. Venha cá, você tem cara de quem escreve para a avó.",
      },
    },
    calixto: {
      recorte: [78, 91, 757],
      olhos: [olho([427, 458], [480, 457], 442, 468, [445, 455], 12.4), olho([553, 447], [594, 444], 433, 457, [568, 444], 12.4)],
      casa: {
        g: "Grifinória. Já deixei a ala hospitalar avisada, por precaução.",
        s: "Sonserina. Se quiser a patente de algum invento meu, primeiro lemos o contrato juntos.",
        c: "Corvinal! Enfim. Senta aqui que eu tenho quarenta e dois diagramas para mostrar.",
        l: "Lufa-Lufa. Ótimo: preciso de alguém paciente para segurar este parafuso até a primavera.",
      },
    },
    bras: {
      recorte: [91, 130, 718],
      olhos: [olho([342, 386], [382, 390], 375, 394, [364, 385], 10.5), olho([444, 389], [497, 389], 376, 396, [480, 386], 11)],
      casa: {
        g: "Grifinória! Fui um deles. Fugi de um ganso com enorme valentia.",
        s: "Sonserina. Excelente casa. Fica longe das cozinhas, o que é seu único defeito.",
        c: "Corvinal. Então diga: quantas tortas formam um banquete? A resposta é “mais uma”.",
        l: "Lufa-Lufa, ao lado das cozinhas! Traga-me alguma coisa. Qualquer coisa. Duas.",
      },
    },
  };

  const alvo = { x: innerWidth / 2, y: innerHeight / 2, quando: 0 };
  addEventListener("pointermove", (e) => Object.assign(alvo, { x: e.clientX, y: e.clientY, quando: performance.now() }), { passive: true });
  addEventListener("pointerdown", (e) => Object.assign(alvo, { x: e.clientX, y: e.clientY, quando: performance.now() }), { passive: true });

  const FALAS = {
    "tito": {
      "dorme": [
        "Apaga essa luz! Eu estava no melhor do sonho.",
        "Mais cinco minutos. Ou cinco séculos.",
        "Quem é o engraçadinho com a varinha?",
        "Se for o zelador, eu não estou aqui.",
        "Eu estava voando num sonho. Obrigado por me derrubar."
      ],
      "acordado": [
        "Agora já acordei. O que você veio fazer aqui?",
        "Anda de varinha acesa depois do toque de recolher? Gostei.",
        "Conheço um atalho para a cozinha. Cobro em doces.",
        "Não olha assim, que a detenção pega.",
        "Se vir uma inspetora, você não me viu."
      ]
    },
    "ondina": {
      "dorme": [
        "Luz na cara de uma senhora? Que modos!",
        "Abaixe isso imediatamente.",
        "Estou de olhos fechados porque estou pensando. Muito.",
        "Isso são horas? Vou anotar o seu nome.",
        "Apague, antes que eu acorde de verdade."
      ],
      "acordado": [
        "Pronto, acordei. E o que você veio fazer aqui?",
        "Sente direito. Mesmo em pé.",
        "Eu não faço fofoca. Eu mantenho registros.",
        "Seu cabelo estava assim quando saiu da cama?",
        "Pode falar baixo. Eu ouço tudo de qualquer jeito."
      ]
    },
    "calixto": {
      "dorme": [
        "Meus olhos são instrumentos de precisão. Apague.",
        "Hum... não... a engrenagem vai no outro lado...",
        "Quem ligou o sol? Eu não inventei o sol.",
        "Luz demais estraga a invenção. E o sono.",
        "Volte amanhã. Ou no século que vem."
      ],
      "acordado": [
        "Já que me acordou: quer testar uma invenção?",
        "Inventei um despertador que grita. Você fez o serviço dele.",
        "Sabe o que é isto na minha mão? Nem eu.",
        "Toda grande ideia nasce no escuro. Você estragou três.",
        "Fale rápido, tenho um relógio para desmontar."
      ]
    },
    "bras": {
      "dorme": [
        "Quem acendeu isso? Eu estava jantando. Em sonho, mas jantando.",
        "Não leve a torta... deixe a torta...",
        "Apague essa luz e traga um travesseiro.",
        "Estou em jejum de claridade.",
        "Só acordo se for sobremesa."
      ],
      "acordado": [
        "Agora acordei e estou com fome. A culpa é sua.",
        "Você veio até aqui sem trazer nada para comer?",
        "Antigamente os visitantes traziam bolo.",
        "O pintor me emagreceu. Quero que isso conste.",
        "Se for à cozinha, volte pelo mesmo corredor."
      ]
    }
  };
  const ADEUS = "Continua rolando, seu bruxo idiota!";
  const ouvidos = new Set();
  let calaTodos = 0, ultimaFala = -1e9;

  function retrato(botao) {
    const nome = botao.dataset.retrato, g = GENTE[nome];
    const canvas = botao.querySelector("canvas");
    const balao = botao.parentElement.querySelector(".balao");
    const ctx = canvas.getContext("2d");
    const img = new Image();
    const escala = 640 / g.recorte[2];
    // da pintura original para o recorte de 640 x 800
    const P = ([x, y]) => [(x - g.recorte[0]) * escala, (y - g.recorte[1]) * escala];
    let olhos = [], pronto = false, vez = 0, ultima = "";
    let acordado = parado, acordouEm = -1e9, bravoAte = 0, falandoAte = 0;
    let pisca = performance.now() + 1500 + Math.random() * 4000;
    const olhar = { x: 0, y: 0 };

    function preparar() {
      const tira = Object.assign(document.createElement("canvas"), { width: 640, height: 800 });
      const t = tira.getContext("2d", { willReadFrequently: true });
      t.drawImage(img, 0, 0, 640, 800);
      const media = (x, y) => {
        const d = t.getImageData(Math.round(x) - 2, Math.round(y) - 2, 5, 5).data, s = [0, 0, 0];
        for (let i = 0; i < d.length; i += 4) for (let k = 0; k < 3; k++) s[k] += d[i + k] / 25;
        return s;
      };
      const rgb = (s, f = 1) => `rgb(${s.map((v) => Math.round(v * f))})`;
      olhos = g.olhos.map((o, n) => {
        const [lx, ly] = P(o.l), [rx, ry] = P(o.r), [ix, iy] = P(o.i);
        const raio = o.raio * escala, meio = (ly + ry) / 2;
        const alto = 2 * P([0, o.t])[1] - meio, baixo = 2 * P([0, o.b])[1] - meio;
        const lado = Math.ceil(raio * 2.6);
        const iris = Object.assign(document.createElement("canvas"), { width: lado, height: lado });
        const c = iris.getContext("2d");
        c.drawImage(img, (ix - lado / 2) * (img.width / 640), (iy - lado / 2) * (img.height / 800), lado * (img.width / 640), lado * (img.height / 800), 0, 0, lado, lado);
        const m = c.createRadialGradient(lado / 2, lado / 2, raio * 0.8, lado / 2, lado / 2, raio * 1.18);
        m.addColorStop(0, "#000");
        m.addColorStop(1, "transparent");
        c.globalCompositeOperation = "destination-in";
        c.fillStyle = m;
        c.fillRect(0, 0, lado, lado);
        const branco = [rgb(media(Math.max(lx + 3, ix - raio * 1.5), iy + 1)), rgb(media(Math.min(rx - 3, ix + raio * 1.5), iy + 1))];
        // a pele da pálpebra: a mais clara entre a de cima e a de baixo do olho
        const a = media(ix, iy - (iy - alto) * 1.25 - 3), b = media(ix, iy + (baixo - iy) * 1.3 + 3);
        const pele = a[0] + a[1] > (b[0] + b[1]) * 0.9 ? a : b;
        return { lx, ly, rx, ry, ix, iy, raio, alto, baixo, iris, lado, branco, pele: [rgb(pele, 0.76), rgb(pele, 0.98), rgb(pele, 0.86)], dentro: n === 0 ? 1 : -1 };
      });
      pronto = true;
      ultima = "";
    }

    function abertura(o, folga = 0) {
      ctx.beginPath();
      ctx.moveTo(o.lx - folga, o.ly);
      ctx.quadraticCurveTo((o.lx + o.rx) / 2, o.alto - folga * 1.6, o.rx + folga, o.ry);
      ctx.quadraticCurveTo((o.lx + o.rx) / 2, o.baixo + folga * 1.2, o.lx - folga, o.ly);
      ctx.closePath();
    }

    function palpebra(o, fechado) {
      const folga = Math.max(1.5, o.raio * 0.22), meio = (o.ly + o.ry) / 2;
      // a borda desce da sobrancelha até um pouco abaixo do meio do olho
      const borda = o.alto + (meio + (o.baixo - meio) * 0.45 - o.alto) * fechado;
      ctx.save();
      abertura(o, folga);
      ctx.clip();
      if (fechado < 0.97) {
        ctx.beginPath();
        ctx.moveTo(o.lx - folga * 2, o.ly);
        ctx.quadraticCurveTo((o.lx + o.rx) / 2, borda, o.rx + folga * 2, o.ry);
        ctx.lineTo(o.rx + folga * 2, o.alto - 40);
        ctx.lineTo(o.lx - folga * 2, o.alto - 40);
        ctx.clip();
      }
      const gr = ctx.createLinearGradient(0, o.alto - folga, 0, o.baixo + folga);
      gr.addColorStop(0, o.pele[0]);
      gr.addColorStop(0.45, o.pele[1]);
      gr.addColorStop(1, o.pele[2]);
      ctx.fillStyle = gr;
      ctx.fillRect(o.lx - folga * 2, o.alto - folga * 3, o.rx - o.lx + folga * 4, o.baixo - o.alto + folga * 6);
      ctx.restore();
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(o.lx, o.ly);
      ctx.quadraticCurveTo((o.lx + o.rx) / 2, borda, o.rx, o.ry);
      ctx.strokeStyle = "rgba(46,20,9,.85)";
      ctx.lineWidth = Math.max(1.4, o.raio * 0.26);
      ctx.stroke();
    }

    /* sobrancelha de quem foi acordado: uma sombra que desce para o meio */
    function cenho(o, forca) {
      const largo = o.rx - o.lx, cima = o.alto - (o.baixo - o.alto) * 0.75;
      const de = o.dentro > 0 ? o.lx : o.rx, ate = o.dentro > 0 ? o.rx + largo * 0.12 : o.lx - largo * 0.12;
      ctx.save();
      ctx.filter = "blur(2px)";
      ctx.lineCap = "round";
      ctx.strokeStyle = `rgba(60,28,12,${0.55 * forca})`;
      ctx.lineWidth = Math.max(3, o.raio * 0.55);
      ctx.beginPath();
      ctx.moveTo(de, cima - largo * 0.08);
      ctx.quadraticCurveTo((de + ate) / 2, cima, ate, cima + largo * 0.2);
      ctx.stroke();
      ctx.restore();
    }

    function olhosVivos(fechado) {
      for (const o of olhos) {
        const dx = olhar.x * Math.min(o.raio * 0.55, (o.rx - o.lx) * 0.13), dy = olhar.y * o.raio * 0.28;
        const forca = Math.min(1, Math.hypot(dx, dy) / (o.raio * 0.22));
        if (forca > 0.05 && fechado < 0.9) {
          ctx.save();
          abertura(o);
          ctx.clip();
          ctx.globalAlpha = forca;
          const b = ctx.createLinearGradient(o.lx, 0, o.rx, 0);
          b.addColorStop(0.2, o.branco[0]);
          b.addColorStop(0.8, o.branco[1]);
          ctx.fillStyle = b;
          ctx.fillRect(o.lx, o.alto, o.rx - o.lx, o.baixo - o.alto);
          ctx.drawImage(o.iris, o.ix + dx - o.lado / 2, o.iy + dy - o.lado / 2);
          const s = ctx.createLinearGradient(0, (o.alto + o.ly) / 2, 0, o.iy);
          s.addColorStop(0, "rgba(40,18,8,.62)");
          s.addColorStop(1, "rgba(40,18,8,0)");
          ctx.fillStyle = s;
          ctx.fillRect(o.lx, o.alto, o.rx - o.lx, o.baixo - o.alto);
          ctx.restore();
        }
        if (fechado > 0.02) palpebra(o, fechado);
      }
    }

    function desenhar(agora) {
      if (!pronto) return;
      const dentro = (agora - pisca) / 190;           // piscada de 190 ms
      let fechado = dentro > 0 && dentro < 1 ? Math.sin(dentro * Math.PI) : 0;
      if (dentro >= 1) pisca = agora + 2200 + Math.random() * 4800;
      const bravo = acordado && agora < bravoAte ? Math.min(1, (bravoAte - agora) / 600) : 0;
      // ao acordar, as pálpebras sobem de uma vez e param meio cerradas de mau humor
      if (!acordado) fechado = 1;
      else {
        const abre = Math.min(1, (agora - acordouEm) / 320);
        fechado = Math.max(fechado, 1 - abre, bravo * 0.34);
      }
      const r = canvas.getBoundingClientRect();
      let mx = alvo.x, my = alvo.y;
      if (agora - alvo.quando > 4000) {
        const s = Math.floor(agora / 2300) + nome.length;
        mx = r.left + r.width / 2 + Math.sin(s * 91.7) * r.width * 1.6;
        my = r.top + r.height / 3 + Math.sin(s * 47.3) * r.height * 0.4;
      }
      const vx = acordado ? Math.max(-1, Math.min(1, (mx - (r.left + r.width / 2)) / (r.width * 1.2))) : 0;
      const vy = acordado ? Math.max(-1, Math.min(1, (my - (r.top + r.height * 0.36)) / (r.height * 0.9))) : 0;
      olhar.x += (vx - olhar.x) * 0.14;
      olhar.y += (vy - olhar.y) * 0.14;
      // dormindo, a respiração é lenta e funda
      const folego = Math.sin(agora / (acordado ? 760 : 1250) + nome.length);
      const chave = `${fechado.toFixed(2)}|${olhar.x.toFixed(2)}|${olhar.y.toFixed(2)}|${folego.toFixed(2)}|${bravo.toFixed(2)}`;
      if (chave === ultima) return;
      ultima = chave;
      const k = 1.008 + folego * (acordado ? (agora < falandoAte ? 0.011 : 0.006) : 0.009);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.translate(320, 800);
      ctx.scale(1 + (k - 1) * 0.5, k);
      ctx.translate(-320, -800);
      ctx.drawImage(img, 0, 0, 640, 800);
      olhosVivos(fechado);
      if (bravo) olhos.forEach((o) => cenho(o, bravo));
    }

    function dizer(texto, tempo) {
      // todo balão some sozinho
      const dura = Math.min(tempo || Math.max(2400, texto.length * 55), 4200);
      secao.querySelectorAll(".balao.falando").forEach((b) => b !== balao && b.classList.remove("falando"));
      balao.textContent = texto;
      balao.classList.add("falando");
      falandoAte = performance.now() + dura;
      clearTimeout(calaTodos);
      calaTodos = setTimeout(() => balao.classList.remove("falando"), dura);
    }

    let proximaD = 0, proximaA = 0, falouEm = -1e9, sobLuz = false;
    const escuro = () => !secao.classList.contains("acesa");
    function reclamar() {
      const agora = performance.now();
      // um balão por vez: ninguém atropela quem acabou de falar
      if (agora - falouEm < 1200 || agora - ultimaFala < 1400) return;
      falouEm = ultimaFala = agora;
      bravoAte = agora + 4200;
      dizer(FALAS[nome].dorme[proximaD++ % 5], 3200);
    }
    /* a varinha passando por cima: acorda e reclama; ao voltar, reclama de outra coisa */
    function luzSobre(sim) {
      if (sim && !sobLuz && escuro()) { acordar(true); reclamar(); }
      sobLuz = sim;
    }

    function acordar(quieto) {
      if (acordado) return;
      acordado = true;
      acordouEm = performance.now();
      bravoAte = acordouEm + 5200;
      botao.setAttribute("aria-label", botao.getAttribute("aria-label").replace("Toque para ouvir.", "Acordado e irritado. Toque para ouvir."));
      botao.classList.add("sobressalto");
      if (!quieto && escuro()) reclamar();
    }

    botao.addEventListener("click", () => {
      if (escuro()) { acordar(true); falouEm = -1e9; ultimaFala = -1e9; return reclamar(); }
      acordar(true);
      const casa = window.CasaSorteada;
      const falas = casa && g.casa ? [g.casa[casa], ...FALAS[nome].acordado] : FALAS[nome].acordado;
      const texto = falas[vez++ % falas.length];
      dizer(texto);
      ouvidos.add(nome);
      // ouvidos os quatro, o último manda seguir viagem
      if (ouvidos.size === 4 && !secao.dataset.adeus) {
        secao.dataset.adeus = "1";
        setTimeout(() => dizer(ADEUS, 5200), Math.max(2200, texto.length * 65));
      }
    });
    addEventListener("casa", () => { vez = 0; });

    return {
      botao,
      acordar,
      luzSobre,
      get acordado() { return acordado; },
      carregar() {
        img.onload = () => { preparar(); desenhar(performance.now()); };
        img.src = `assets/quadros/${nome}.webp`;
      },
      desenhar,
    };
  }

  const retratos = [...secao.querySelectorAll("[data-retrato]")].map(retrato);
  window.Corredor = { retratos };
  let rodando = false, antes = 0;
  function quadro(agora) {
    if (!rodando) return;
    if (agora - antes > 32) {              // 30 quadros por segundo bastam para um quadro na parede
      antes = agora;
      retratos.forEach((r) => r.desenhar(agora));
    }
    requestAnimationFrame(quadro);
  }
  new IntersectionObserver(([e], o) => {
    if (e.isIntersecting) { o.disconnect(); retratos.forEach((r) => r.carregar()); }
  }, { rootMargin: "250% 0px" }).observe(secao);
  new IntersectionObserver(([e]) => {
    secao.classList.toggle("na-tela", e.isIntersecting);
    const ligar = e.isIntersecting && !parado;
    if (ligar && !rodando) { rodando = true; requestAnimationFrame(quadro); }
    rodando = ligar;
  }).observe(secao);
})();
