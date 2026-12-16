/* Peças comuns: sequência de quadros pré-renderizados e enquadramento. */
window.Carta = (function () {
  const formato = innerWidth / innerHeight < 0.8 ? "m" : "d";
  const reduzir = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const limitar = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const trecho = (p, a, b) => limitar((p - a) / (b - a));

  function roteiro(pontos, p) {
    for (let k = 1; k < pontos.length; k++) {
      const [pa, qa] = pontos[k - 1], [pb, qb] = pontos[k];
      if (p <= pb) return qa + (qb - qa) * ((p - pa) / (pb - pa));
    }
    return pontos[pontos.length - 1][1];
  }

  const blob = (src) => fetch(src).then((r) => {
    if (!r.ok) throw new Error(src);
    return r.blob();
  });

  /* Baixa tudo aos poucos (primeiro um a cada 8, para o scroll já responder)
     e mantém decodificados só os quadros em volta do atual. */
  /* a pessoa está rolando? (último gesto há menos de 0,7 s). O carregamento em segundo plano espera por ela. */
  let ultimoGesto = -1e9;
  ["wheel", "touchmove", "keydown", "pointerdown"].forEach((t) => addEventListener(t, () => { ultimoGesto = performance.now(); }, { passive: true, capture: true }));
  const rolando = () => performance.now() - ultimoGesto < 700;
  const parada = (ms = 900) => performance.now() - ultimoGesto > ms;
  function Sequencia({ nome, total, atras, frente, fora }) {
    const arquivos = new Array(total);
    const prontos = new Map();
    const pedidos = new Set();
    let centro = 0, sentido = 1, ativos = 0, iniciada = false, aoMudar = () => {};

    const ordem = [];
    const vistos = new Set();
    for (const passo of [8, 4, 2, 1]) {
      for (let i = 0; i < total; i += passo) if (!vistos.has(i)) { vistos.add(i); ordem.push(i); }
    }
    if (!vistos.has(total - 1)) ordem.push(total - 1);

    // quantos quadros baixam ao mesmo tempo: só o primeiro (a hero) com a rede toda, nenhum durante a introdução, 4 depois
    let limite = 1, baixando = 0, fila = [];
    const voando = new Set();

    /* o próximo a baixar: se a pessoa já andou, os que estão logo à frente dela; senão, a ordem geral (de 8 em 8, depois mais fino) */
    function proximoBaixar() {
      if (centro > 0) {
        for (let d = 0; d <= 40; d++) {
          const a = centro + d * sentido, b = centro - d * sentido;
          if (a >= 0 && a < total && !arquivos[a] && !voando.has(a)) return a;
          if (d <= 4 && b >= 0 && b < total && !arquivos[b] && !voando.has(b)) return b;
        }
      }
      while (fila.length) {
        const i = fila.shift();
        if (!arquivos[i] && !voando.has(i)) return i;
      }
      return -1;
    }

    function carregar(minimo) {
      if (iniciada) return Promise.resolve();
      iniciada = true;
      fila = ordem.slice();
      let chegou = 0, avisar;
      const primeiros = new Promise((ok) => { avisar = ok; });
      const operario = async () => {
        for (;;) {
          if (baixando >= limite) { await new Promise((r) => setTimeout(r, 150)); continue; }
          const i = proximoBaixar();
          if (i < 0) return;
          // rolando: só o que a carta vai mostrar logo; o resto espera a pessoa parar
          const d = (i - centro) * sentido;
          if (rolando() && (d > frente || d < -atras)) { await new Promise((r) => setTimeout(r, 250)); continue; }
          voando.add(i);
          baixando++;
          try { arquivos[i] = await blob(nome(i)); } catch (e) { console.error(e); voando.delete(i); baixando--; continue; }
          voando.delete(i);
          baixando--;
          if (++chegou === Math.min(minimo || 1, total)) { avisar(); limite = 0; }
          bombear();
        }
      };
      for (let k = 0; k < 6; k++) operario();
      return primeiros;
    }

    function proximo() {
      for (let d = 0; d <= frente; d++) {
        const a = centro + d * sentido, b = centro - d * sentido;
        if (arquivos[a] && !prontos.has(a) && !pedidos.has(a)) return a;
        if (d <= atras && arquivos[b] && !prontos.has(b) && !pedidos.has(b)) return b;
      }
      return -1;
    }

    function bombear() {
      while (ativos < 4) {
        const i = proximo();
        if (i < 0) return;
        ativos++;
        pedidos.add(i);
        if (fora) {
          // um worker decodifica e guarda o quadro como textura; a página só recebe o aviso
          fora.pedir(i, arquivos[i], (ok) => {
            if (ok) { prontos.set(i, { i }); aoMudar(); }
            pedidos.delete(i);
            ativos--;
            bombear();
          });
          continue;
        }
        createImageBitmap(arquivos[i]).then((bmp) => {
          prontos.set(i, bmp);
          aoMudar();
        }).catch((e) => console.error(e)).finally(() => {
          pedidos.delete(i);
          ativos--;
          bombear();
        });
      }
    }

    const longe = (k) => (k - centro) * sentido;

    function ir(i) {
      if (i !== centro) sentido = i > centro ? 1 : -1;
      centro = i;
      if (fora) fora.janela(centro, sentido, atras, frente);
      for (const [k, bmp] of prontos) {
        const d = longe(k);
        if (d > frente + 4 || d < -atras - 4) {
          if (fora) fora.soltar(k); else bmp.close();
          prontos.delete(k);
        }
      }
      bombear();
    }

    function quadro(i) {
      for (let d = 0; d < total; d++) {
        if (prontos.has(i - d)) return prontos.get(i - d);
        if (prontos.has(i + d)) return prontos.get(i + d);
      }
      return null;
    }

    return { carregar, liberar: (n) => { limite = n; }, ir, quadro, tem: (i) => prontos.has(i), aoMudar: (f) => { aoMudar = f; } };
  }

  /* Canvas que cobre o palco sem esticar além da resolução do quadro.
     visivel = menor fração do quadro que pode sobrar na tela (o resto vira faixa escura). */
  function Tela(canvas, palco, fonte, visivel) {
    const ctx = canvas.getContext("2d", { alpha: false });
    const caixa = { x: 0, y: 0, w: 0, h: 0 };
    let L = 0, A = 0, dpr = 1;

    function medir() {
      L = palco.clientWidth;
      A = palco.clientHeight;
      let k = Math.max(L / fonte.w, A / fonte.h);
      k = formato === "m" ? Math.min(k, L / (fonte.w * visivel)) : Math.min(k, A / (fonte.h * visivel));
      caixa.w = fonte.w * k;
      caixa.h = fonte.h * k;
      caixa.x = (L - caixa.w) / 2;
      caixa.y = (A - caixa.h) / 2;
      dpr = Math.min(devicePixelRatio || 1, 2, Math.max(1, 1 / k));
      canvas.width = Math.round(L * dpr);
      canvas.height = Math.round(A * dpr);
    }

    /* reenquadramento em torno de um ponto da tela: escala e deslocamento vertical */
    const ajuste = { s: 1, dy: 0, cx: 0, cy: 0 };
    function enquadrar(s, dy, cx, cy) {
      Object.assign(ajuste, { s, dy, cx, cy });
    }

    /* segunda, se houver, é o quadro seguinte, na proporção dada */
    function pintar(img, segunda, quanto) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "#0b0b0b";
      ctx.fillRect(0, 0, L, A);
      const { s, dy, cx, cy } = ajuste;
      const x = cx + (caixa.x - cx) * s, y = cy + dy + (caixa.y - cy) * s;
      ctx.drawImage(img, x, y, caixa.w * s, caixa.h * s);
      if (segunda) {
        ctx.globalAlpha = quanto;
        ctx.drawImage(segunda, x, y, caixa.w * s, caixa.h * s);
        ctx.globalAlpha = 1;
      }
      const w = caixa.w * s, h = caixa.h * s, f = Math.min(L, A) * 0.16;
      const fundir = (x0, y0, x1, y1, rx, ry, rw, rh) => {
        const g = ctx.createLinearGradient(x0, y0, x1, y1);
        g.addColorStop(0, "rgba(11,11,11,0)");
        g.addColorStop(1, "rgba(11,11,11,1)");
        ctx.fillStyle = g;
        ctx.fillRect(rx, ry, rw, rh);
      };
      if (y + h < A - 0.5) fundir(0, y + h - f, 0, y + h, 0, y + h - f, L, f + 1);
      if (y > 0.5) fundir(0, y + f, 0, y, 0, y - 1, L, f + 1);
      if (x > 0.5) fundir(x + f, 0, x, 0, x - 1, 0, f + 1, A);
      if (x + w < L - 0.5) fundir(x + w - f, 0, x + w, 0, x + w - f, 0, f + 1, A);
    }

    /* ponto do quadro (0..1) -> pixel do palco */
    const ponto = ([u, v]) => [caixa.x + u * caixa.w, caixa.y + v * caixa.h];

    return { medir, pintar, enquadrar, ponto, caixa, tamanho: () => [L, A] };
  }

  /* A mesma tela, desenhada em WebGL por um worker (só no computador): os quadros ficam como texturas
     na placa de vídeo, decodificados e enviados enquanto a pessoa rola, e cada desenho é uma única
     passada, com a fusão entre dois quadros, o enquadramento e a saturação no shader. */
  function TelaGL(canvas, palco, fonte, visivel) {
    if (typeof Worker === "undefined" || !canvas.transferControlToOffscreen) return null;
    try { if (!new OffscreenCanvas(1, 1).getContext("webgl2")) return null; } catch (e) { return null; }
    const worker = new Worker("js/carta-worker.js");
    const esperando = new Map();
    worker.onmessage = ({ data }) => {
      if (data.t === "fim") {
        const f = esperando.get(data.i);
        esperando.delete(data.i);
        if (data.erro) console.error(data.erro);
        if (f) f(data.ok);
      } else if (data.t === "falhou") console.error("carta:", data.erro);
    };
    const fora = canvas.transferControlToOffscreen();
    worker.postMessage({ t: "iniciar", canvas: fora }, [fora]);

    const caixa = { x: 0, y: 0, w: 0, h: 0 };
    let L = 0, A = 0, dpr = 1, saturacao = 1;

    function medir() {
      L = palco.clientWidth;
      A = palco.clientHeight;
      const k = Math.min(Math.max(L / fonte.w, A / fonte.h), A / (fonte.h * visivel));
      caixa.w = fonte.w * k;
      caixa.h = fonte.h * k;
      caixa.x = (L - caixa.w) / 2;
      caixa.y = (A - caixa.h) / 2;
      dpr = Math.min(devicePixelRatio || 1, 2, Math.max(1, 1 / k));
      worker.postMessage({ t: "tamanho", w: Math.round(L * dpr), h: Math.round(A * dpr) });
    }

    const ajuste = { s: 1, dy: 0, cx: 0, cy: 0 };
    const enquadrar = (s, dy, cx, cy) => Object.assign(ajuste, { s, dy, cx, cy });

    function pintar(img, segunda, quanto) {
      const { s, dy, cx, cy } = ajuste;
      const x = cx + (caixa.x - cx) * s, y = cy + dy + (caixa.y - cy) * s, w = caixa.w * s, h = caixa.h * s;
      worker.postMessage({
        t: "pintar", a: img.i, b: segunda ? segunda.i : -1, quanto,
        caixa: [x * dpr, y * dpr, w * dpr, h * dpr],
        lados: [x > 0.5 ? 1 : 0, y > 0.5 ? 1 : 0, x + w < L - 0.5 ? 1 : 0, y + h < A - 0.5 ? 1 : 0],
        borda: Math.min(L, A) * 0.16 * dpr, cor: saturacao,
      });
    }

    const ponto = ([u0, v0]) => [caixa.x + u0 * caixa.w, caixa.y + v0 * caixa.h];
    return {
      medir, pintar, enquadrar, ponto, caixa, tamanho: () => [L, A],
      saturar: (v) => { saturacao = v; },
      /* o que a Sequencia usa para mandar e tirar quadros do worker */
      pedir: (i, arquivo, feito) => { esperando.set(i, feito); worker.postMessage({ t: "quadro", i, blob: arquivo }); },
      soltar: (i) => worker.postMessage({ t: "soltar", i }),
      janela: (centro, sentido, atras, frente) => worker.postMessage({ t: "janela", centro, sentido, atras, frente }),
    };
  }

  /* No computador: o envelope é um vídeo decodificado pela placa de vídeo, quadro a quadro, e o zoom é
     uma imagem só da folha, ampliada em tempo real. Devolve null se o navegador não der conta
     (aí vale o caminho antigo, de imagens). */
  async function TelaVideo(canvas, palco, meta, dir, visivel) {
    if (typeof VideoDecoder === "undefined" || typeof Worker === "undefined" || !canvas.transferControlToOffscreen) return null;
    const fonte = meta.quadros, aberta = fonte.marcas.aberta;
    let recorte;
    try {
      const [idx, folha] = await Promise.all([dir + "carta.h264.json", dir + "folha.json"].map((a) => fetch(a).then((r) => r.json())));
      if (!(await VideoDecoder.isConfigSupported({ codec: idx.codec })).supported) return null;
      if (!new OffscreenCanvas(1, 1).getContext("webgl2")) return null;
      recorte = folha.recorte;
    } catch (e) { return null; }
    const worker = new Worker("js/carta-video-worker.js");
    const fora = canvas.transferControlToOffscreen();
    // "pronta": dá para mostrar a primeira tela. "carregada": dá para rolar a carta inteira
    let ok, falha, chegou, quebrou, aoProgresso = () => {}, pedido = null;
    const pronta = new Promise((a, b) => { ok = a; falha = b; });
    const carregada = new Promise((a, b) => { chegou = a; quebrou = b; });
    carregada.catch(() => {});
    worker.onmessage = ({ data }) => {
      if (data.t === "pronta") ok();
      else if (data.t === "carregada") chegou();
      else if (data.t === "progresso") aoProgresso(data.v);
      else if (data.t === "falhou") { console.error("carta:", data.erro); const e = new Error(data.erro); falha(e); quebrou(e); }
    };
    function carregarCarta(progresso) {
      aoProgresso = progresso;
      if (!pedido) { pedido = carregada; pronta.then(() => worker.postMessage({ t: "baixar" })); }
      return pedido;
    }
    worker.postMessage({ t: "iniciar", canvas: fora, dir: new URL(dir, location.href).href }, [fora]);

    const caixa = { x: 0, y: 0, w: 0, h: 0 };
    let L = 0, A = 0, dpr = 1, saturacao = 1, ultimoQ = 0;
    function medir() {
      L = palco.clientWidth;
      A = palco.clientHeight;
      const k = Math.min(Math.max(L / fonte.w, A / fonte.h), A / (fonte.h * visivel));
      caixa.w = fonte.w * k;
      caixa.h = fonte.h * k;
      caixa.x = (L - caixa.w) / 2;
      caixa.y = (A - caixa.h) / 2;
      dpr = Math.min(devicePixelRatio || 1, 2, Math.max(1, 1 / k));
      worker.postMessage({ t: "tamanho", w: Math.round(L * dpr), h: Math.round(A * dpr) });
    }
    const ajuste = { s: 1, dy: 0, cx: 0, cy: 0 };
    const enquadrar = (s, dy, cx, cy) => Object.assign(ajuste, { s, dy, cx, cy });

    /* largura da folha no quadro k (fração da tela), com valores entre um quadro e outro */
    const larguraDe = (k) => fonte.folhas[k][1][0] - fonte.folhas[k][0][0];
    function largura(q) {
      const i = Math.floor(q), j = Math.min(i + 1, fonte.marcas.fim);
      return larguraDe(i) + (larguraDe(j) - larguraDe(i)) * (q - i);
    }

    function pintar(q) {
      ultimoQ = q;
      const { s, dy, cx, cy } = ajuste;
      let x = cx + (caixa.x - cx) * s, y = cy + dy + (caixa.y - cy) * s, w = caixa.w * s, h = caixa.h * s;
      // no zoom, o último quadro e a folha crescem juntos em torno do centro, dentro da mesma moldura
      const z = q > aberta ? largura(q) / larguraDe(aberta) : 1;
      const zx = x - w * (z - 1) / 2, zy = y - h * (z - 1) / 2;
      worker.postMessage({
        t: "pintar", quadro: Math.round(Math.min(q, aberta)), recorte,
        alfa: limitar((q - (aberta - 10)) / 10),
        caixa: [zx * dpr, zy * dpr, w * z * dpr, h * z * dpr],
        moldura: [x * dpr, y * dpr, w * dpr, h * dpr],
        lados: [x > 0.5 ? 1 : 0, y > 0.5 ? 1 : 0, x + w < L - 0.5 ? 1 : 0, y + h < A - 0.5 ? 1 : 0],
        borda: Math.min(L, A) * 0.16 * dpr, cor: saturacao,
      });
    }

    const ponto = ([u0, v0]) => [caixa.x + u0 * caixa.w, caixa.y + v0 * caixa.h];
    return {
      video: true, pronta, carregarCarta, medir, pintar, enquadrar, ponto, caixa, tamanho: () => [L, A],
      saturar: (v) => { saturacao = v; },
    };
  }

  return { formato, reduzir, limitar, trecho, roteiro, blob, Sequencia, Tela, TelaGL, TelaVideo, rolando, parada };
})();
