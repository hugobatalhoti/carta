/* Do corredor em diante o site é uma página só, em telas emendadas.
   Um gesto desliza até a próxima (ou à anterior), sem cortes nem véus.
   O corredor só libera a passagem depois do [Lumos]. Do corredor para o jornal,
   a descida é refeita ao contrário: escuro, madeira, e a câmera sobe. */
(function () {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const quadros = document.querySelector("#quadros");
  const selecao = document.querySelector("#selecao");
  const resultado = document.querySelector("#resultado");
  const contagem = document.querySelector("#contagem");
  const topo = document.querySelector(".topo");

  let ab = null, preso = false, indice = 0, ocupado = false, yAntes = 0, vez = 0;
  /* a tela do resultado só entra na fila depois que a casa sai */
  const secoes = () => [quadros, selecao, resultado, contagem].filter((s) => s && !s.hidden);
  const topoDe = (e) => Math.round(e.getBoundingClientRect().top + scrollY);

  /* onde cada parada fica na página; a última é o rodapé */
  function alvos() {
    const a = secoes().map((s, i) => (i ? topoDe(s) : Math.round(ab.fim())));
    a.push(document.documentElement.scrollHeight - innerHeight);
    return a;
  }

  function levar(y) {
    ab.lenis.scrollTo(y, { immediate: true, force: true });
    window.ScrollTrigger.update();
    yAntes = y;
  }

  const macio = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
  function deslizar(y, duracao, depois) {
    ocupado = true;
    const minha = ++vez;
    const fim = () => {
      if (minha !== vez) return;
      vez++;
      yAntes = y;
      ocupado = false;
      if (depois) depois();
    };
    ab.lenis.scrollTo(y, { duration: duracao, easing: macio, force: true, lock: true, onComplete: fim });
    setTimeout(fim, duracao * 1000 + 600);       // aba escondida não anima: encerra assim mesmo
  }

  function prender(i) {
    preso = true;
    indice = i;
    quadros.classList.toggle("chegou", i === 0);
  }

  function travar() { ab.lenis.stop(); }
  function soltar() {
    preso = false;
    ab.lenis.start();
    quadros.classList.remove("chegou");
  }

  const cabecalho = (mostrar) => requestAnimationFrame(() => topo.classList.toggle("fora", !mostrar));

  function irAte(i, duracao = 1.1) {
    prender(i);
    deslizar(alvos()[i], duracao, travar);
  }

  /* a descida ao contrário: o corredor se apaga, a madeira reaparece e a câmera sobe */
  function voltarAoJornal() {
    ocupado = true;
    quadros.classList.add("indo-embora");
    setTimeout(() => {
      preso = false;
      quadros.classList.remove("chegou");
      deslizar(ab.ultimaPagina(), 2.4, () => {
        quadros.classList.remove("indo-embora");
        soltar();
        cabecalho(true);
      });
    }, 520);
  }

  function passo(sentido) {
    if (ocupado) return;
    if (sentido > 0) {
      cabecalho(false);
      // no escuro, só se passa depois de acender a varinha
      if (indice === 0 && quadros.classList.contains("apagada")) {
        const b = quadros.querySelector(".acender");
        b.classList.remove("chama");
        void b.offsetWidth;
        b.classList.add("chama");
        return;
      }
      if (indice < alvos().length - 1) irAte(indice + 1);
    } else if (indice === 0) {
      cabecalho(false);
      voltarAoJornal();
    } else {
      cabecalho(true);
      irAte(indice - 1);
    }
  }

  /* chegar a uma seção por um atalho do menu ou por um botão */
  function para(secao) {
    if (!ab || !preso) return false;
    const i = secoes().indexOf(secao);
    if (i < 0) return false;
    irAte(i, 1.1 + Math.abs(i - indice) * 0.25);
    return true;
  }

  /* depois de um atalho do menu ou de um foco pelo teclado: encaixa na seção mais próxima */
  function sincronizar() {
    if (!ab) return;
    if (scrollY < ab.fim() - innerHeight * 0.5) { soltar(); yAntes = scrollY; return; }
    const a = alvos();
    let i = 0;
    a.forEach((y, k) => { if (Math.abs(y - scrollY) < Math.abs(a[i] - scrollY)) i = k; });
    levar(a[i]);
    prender(i);
    travar();
  }
  window.Passos = { sincronizar, para };

  /* ---------- um gesto, um passo ---------- */
  let ultimo = 0, forca = 0, acumulado = 0, gasto = false, ultimoPasso = 0;

  /* telas muito baixas: o conteúdo da seção rola por dentro antes de passar adiante */
  function porDentro(d) {
    const s = secoes()[indice];
    if (!s || s.scrollHeight - s.clientHeight < 4) return false;
    if (d > 0 ? s.scrollTop + s.clientHeight >= s.scrollHeight - 2 : s.scrollTop <= 1) return false;
    s.scrollTop += d;
    return true;
  }

  addEventListener("wheel", (e) => {
    if (!ab || (!preso && !ocupado)) return;
    e.preventDefault();
    const agora = performance.now(), d = e.deltaY * (e.deltaMode === 1 ? 16 : 1), abs = Math.abs(d);
    // gesto novo: houve uma pausa, ou o dedo empurrou de novo o touchpad que ainda deslizava
    if (agora - ultimo > 220 || (abs > forca * 2.2 && abs > 40 && agora - ultimoPasso > 1000)) { acumulado = 0; gasto = false; }
    ultimo = agora;
    forca = abs;
    if (ocupado) { gasto = true; return; }
    if (porDentro(d)) { gasto = true; return; }
    if (gasto) return;
    acumulado += d;
    if (Math.abs(acumulado) >= 24) { gasto = true; ultimoPasso = agora; passo(Math.sign(acumulado)); }
  }, { passive: false, capture: true });

  let toque = null;
  addEventListener("touchstart", (e) => {
    toque = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY, uy: e.touches[0].clientY, t: performance.now(), preso, rolou: false } : null;
  }, { passive: true, capture: true });
  addEventListener("touchmove", (e) => {
    if (!preso && !ocupado) return;
    if (e.cancelable) e.preventDefault();
    if (!toque) return;
    const y = e.touches[0].clientY;
    if (porDentro(toque.uy - y)) toque.rolou = true;
    toque.uy = y;
  }, { passive: false, capture: true });
  addEventListener("touchend", (e) => {
    const g = toque;
    toque = null;
    // o dedo que trouxe a pessoa até aqui não vale como novo gesto
    if (!g || !g.preso || !preso || g.rolou) return;
    const dx = e.changedTouches[0].clientX - g.x, dy = e.changedTouches[0].clientY - g.y;
    if (Math.abs(dy) < 50 || Math.abs(dy) < Math.abs(dx) * 1.2) return;
    // com a varinha acesa, arrastar leva a luz; só um deslize rápido passa de seção
    if (indice === 0 && quadros.classList.contains("com-varinha") && performance.now() - g.t > 320) return;
    passo(dy < 0 ? 1 : -1);
  }, { passive: true, capture: true });

  addEventListener("keydown", (e) => {
    if (!preso || e.target.closest("input, textarea")) return;
    const desce = e.key === "ArrowDown" || e.key === "PageDown" || (e.key === " " && !e.shiftKey && !e.target.closest("button, a"));
    const sobe = e.key === "ArrowUp" || e.key === "PageUp" || (e.key === " " && e.shiftKey && !e.target.closest("button, a"));
    if (!desce && !sobe) return;
    e.preventDefault();
    passo(desce ? 1 : -1);
  });

  addEventListener("abertura-pronta", () => {
    ab = window.abertura;
    addEventListener("scroll", () => {
      if (ocupado) return;
      const y = scrollY, desceu = y > yAntes;
      yAntes = y;
      if (!preso) {
        // chegando ao corredor rolando: para exatamente ali
        if (desceu && y >= ab.fim() - 2) {
          levar(Math.round(ab.fim()));
          prender(0);
          travar();
          gasto = true;
          ultimo = performance.now();
        }
      } else if (Math.abs(y - alvos()[indice]) > 6) sincronizar();
    }, { passive: true });
    // a barra do navegador muda a altura da tela: fica na mesma seção, só reencaixa
    let reencaixe = 0;
    addEventListener("resize", () => {
      if (!preso) return;
      ocupado = true;
      clearTimeout(reencaixe);
      reencaixe = setTimeout(() => { levar(alvos()[indice]); ocupado = false; }, 260);
    });
  });
})();
