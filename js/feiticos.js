/* Digitar "lumos" apaga a luz e acende a ponta de uma varinha que segue o cursor.
   "nox" encerra. No celular, os botões do rodapé fazem o mesmo. */
(function () {
  const raiz = document.documentElement;
  const breu = document.querySelector(".lumos");
  const botoes = document.querySelector(".feiticos");
  if (!breu || !botoes) return;
  const aviso = botoes.querySelector("[role=status]");
  let aceso = false, x = innerWidth / 2, y = innerHeight / 2, pedido = 0, digitado = "";

  function pintar() {
    pedido = 0;
    breu.style.setProperty("--x", x + "px");
    breu.style.setProperty("--y", y + "px");
  }
  function mover(e) {
    x = e.clientX;
    y = e.clientY;
    if (aceso) pedido = pedido || requestAnimationFrame(pintar);
  }
  function acender(sim) {
    if (sim === aceso) return;
    aceso = sim;
    if (sim) pintar();
    raiz.classList.toggle("com-lumos", sim);
    botoes.querySelectorAll("[data-feitico]").forEach((b) => b.setAttribute("aria-pressed", String((b.dataset.feitico === "lumos") === sim)));
    aviso.textContent = sim ? "Lumos. A página escureceu e a varinha acompanha o cursor." : "Nox.";
  }

  // os botões só aparecem depois da capa, para não disputar com o convite a rolar
  const rolou = () => raiz.classList.toggle("rolou", scrollY > innerHeight * 0.5);
  addEventListener("scroll", rolou, { passive: true });
  rolou();

  addEventListener("pointermove", mover, { passive: true });
  addEventListener("pointerdown", mover, { passive: true });
  // no toque, o dedo continua levando a luz mesmo enquanto a página rola
  addEventListener("touchmove", (e) => mover(e.touches[0]), { passive: true });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") return acender(false);
    if (e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1 || e.target.closest("input, textarea, [contenteditable]")) return;
    digitado = (digitado + e.key.toLowerCase()).slice(-5);
    if (digitado.endsWith("lumos")) acender(true);
    else if (digitado.endsWith("nox")) acender(false);
  });
  botoes.addEventListener("click", (e) => {
    const b = e.target.closest("[data-feitico]");
    if (!b) return;
    // no toque (ou pelo teclado) a luz começa no meio da tela, e não em cima do botão
    if ((!e.clientX && !e.clientY) || matchMedia("(pointer: coarse)").matches) { x = innerWidth / 2; y = innerHeight / 2; } else mover(e);
    acender(b.dataset.feitico === "lumos");
  });
})();
