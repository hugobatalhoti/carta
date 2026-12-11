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
  function Sequencia({ nome, total, atras, frente }) {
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

    function carregar(minimo) {
      if (iniciada) return Promise.resolve();
      iniciada = true;
      const fila = ordem.slice();
      let chegou = 0, avisar;
      const primeiros = new Promise((ok) => { avisar = ok; });
      const operario = async () => {
        while (fila.length) {
          const i = fila.shift();
          try { arquivos[i] = await blob(nome(i)); } catch (e) { console.error(e); continue; }
          if (++chegou === Math.min(minimo || 1, total)) avisar();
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

    function ir(i) {
      if (i !== centro) sentido = i > centro ? 1 : -1;
      centro = i;
      for (const [k, bmp] of prontos) {
        const d = (k - centro) * sentido;
        if (d > frente + 4 || d < -atras - 4) {
          bmp.close();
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

    return { carregar, ir, quadro, tem: (i) => prontos.has(i), aoMudar: (f) => { aoMudar = f; } };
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

  return { formato, reduzir, limitar, trecho, roteiro, blob, Sequencia, Tela };
})();
