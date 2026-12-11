/* Os portões e a contagem até a estreia: 25/12/2026, às 5h de Brasília.
   Para ver os dois estados no computador (só em localhost):
   ?portoes=abertos ou ?portoes=fechados */
(function () {
  const secao = document.querySelector("#contagem");
  if (!secao) return;
  const ESTREIA = Date.parse("2026-12-25T05:00:00-03:00");
  const local = ["localhost", "127.0.0.1"].includes(location.hostname);
  const previa = local ? new URLSearchParams(location.search).get("portoes") : null;
  const dir = `assets/portoes/${window.Carta ? Carta.formato : "d"}/`;
  const cena = secao.querySelector(".cena-portoes");
  const campos = {};
  secao.querySelectorAll("[data-tempo]").forEach((e) => (campos[e.dataset.tempo] = e));
  let relogio = 0, aberto = false;

  /* a cena só é baixada quando a pessoa está chegando perto */
  async function montar() {
    cena.querySelectorAll("[data-camada]").forEach((img) => (img.src = dir + img.dataset.camada + ".webp"));
    const m = await fetch(dir + "meta.json").then((r) => r.json()).catch(() => null);
    if (!m) return;
    const [[x0, y0], [x1, y1]] = m.placa;
    const pct = (v) => (v * 100).toFixed(3) + "%";
    cena.style.setProperty("--proporcao", m.w / m.h);
    cena.style.setProperty("--px", pct(x0));
    cena.style.setProperty("--py", pct(y0));
    cena.style.setProperty("--pw", pct(x1 - x0));
    cena.style.setProperty("--ph", pct(y1 - y0));
    cena.style.setProperty("--eixo-e", pct(m.dobradica.esquerda));
    cena.style.setProperty("--eixo-d", pct(m.dobradica.direita));
    secao.classList.add("montada");
  }

  function abertura() {
    aberto = true;
    clearInterval(relogio);
    secao.classList.add("aberto");
    secao.querySelector("h2").textContent = "Os portões se abriram";
    secao.querySelector(".relogio").hidden = true;
    pedir();
  }

  function contar() {
    const falta = Math.max(0, Math.floor((ESTREIA - Date.now()) / 1000));
    const valores = { dias: Math.floor(falta / 86400), horas: Math.floor(falta / 3600) % 24, minutos: Math.floor(falta / 60) % 60, segundos: falta % 60 };
    Object.entries(valores).forEach(([k, v]) => (campos[k].textContent = String(v).padStart(2, "0")));
    if (!falta && !previa) abertura();
  }

  /* depois da estreia o scroll abre as folhas */
  const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const suave = (v) => v * v * (3 - 2 * v);
  let pedido = 0;
  function abrir() {
    pedido = 0;
    const r = secao.getBoundingClientRect();
    const k = parado ? 1 : Math.max(0, Math.min(1, (innerHeight * 0.6 - r.top) / (innerHeight * 0.6)));
    secao.style.setProperty("--abre", aberto ? suave(k).toFixed(4) : "0");
  }
  function pedir() { pedido = pedido || requestAnimationFrame(abrir); }

  new IntersectionObserver(([e], o) => {
    if (e.isIntersecting) { o.disconnect(); montar(); }
  }, { rootMargin: "200% 0px" }).observe(secao);
  // a névoa só se move enquanto a cena está na tela
  new IntersectionObserver(([e]) => secao.classList.toggle("na-tela", e.isIntersecting)).observe(secao);

  contar();
  relogio = setInterval(contar, 1000);
  if (previa === "abertos") abertura();
  addEventListener("scroll", pedir, { passive: true });
  addEventListener("resize", pedir);
  abrir();
})();
