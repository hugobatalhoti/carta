/* Painel de depuração. Só abre com "?perf" na URL (ex.: .../carta/?perf). Desligado por padrão.
   Mostra FPS, tempo de quadro, percentil 99, quadros longos (acima de 25 ms), tarefas longas e memória. */
(function () {
  const quadros = [];          // [instante, duração] dos últimos quadros
  let longos = 0, longosTotal = 0, tarefas = 0, tarefaMax = 0, tarefaTotal = 0, ultimo = performance.now(), pior = 0;
  const caixa = document.createElement("pre");
  caixa.setAttribute("aria-hidden", "true");
  caixa.style.cssText = "position:fixed;left:8px;top:8px;z-index:2147483647;margin:0;padding:8px 10px;font:12px/1.45 ui-monospace,Consolas,monospace;color:#d8ffd0;background:rgba(0,0,0,.78);border:1px solid rgba(160,255,150,.35);border-radius:6px;pointer-events:none;white-space:pre;min-width:19em";
  document.documentElement.append(caixa);

  const pct = (v, p) => { if (!v.length) return 0; const o = v.slice().sort((a, b) => a - b); return o[Math.min(o.length - 1, Math.floor(o.length * p))]; };

  function quadro(agora) {
    const d = agora - ultimo; ultimo = agora;
    quadros.push([agora, d]);
    if (d > 25) { longos++; longosTotal++; }
    while (quadros.length && agora - quadros[0][0] > 5000) { const q = quadros.shift(); if (q[1] > 25) longos--; }
    requestAnimationFrame(quadro);
  }
  requestAnimationFrame(quadro);

  try {
    new PerformanceObserver((lista) => { lista.getEntries().forEach((e) => { tarefas++; tarefaTotal += e.duration; tarefaMax = Math.max(tarefaMax, e.duration); }); }).observe({ entryTypes: ["longtask"] });
  } catch (e) { /* sem suporte */ }

  function resumo() {
    const dur = quadros.map((q) => q[1]), n = quadros.length;
    const ult1 = quadros.filter((q) => performance.now() - q[0] < 1000).length;
    pior = dur.length ? Math.max(...dur) : 0;
    const mem = performance.memory ? (performance.memory.usedJSHeapSize / 1048576).toFixed(0) + " MB" : "n/d";
    return { fps: ult1, medio: n ? (dur.reduce((a, b) => a + b, 0) / n).toFixed(1) : "0", p99: pct(dur, 0.99).toFixed(1), pior: pior.toFixed(0), longos5s: longos, longosTotal, tarefas, tarefaMax: tarefaMax.toFixed(0), tarefaTotal: tarefaTotal.toFixed(0), mem, y: Math.round(scrollY), tela: innerWidth + "x" + innerHeight + " @" + (devicePixelRatio || 1) };
  }
  window.__perf = { resumo, zerar() { longosTotal = 0; tarefas = 0; tarefaMax = 0; tarefaTotal = 0; } };

  setInterval(() => {
    const r = resumo();
    caixa.textContent =
      "FPS            " + r.fps + "\n" +
      "quadro (médio) " + r.medio + " ms\n" +
      "quadro p99     " + r.p99 + " ms\n" +
      "pior (5 s)     " + r.pior + " ms\n" +
      "quadros >25 ms " + r.longos5s + " (5 s) / " + r.longosTotal + " (total)\n" +
      "tarefas longas " + r.tarefas + " | máx " + r.tarefaMax + " ms | soma " + r.tarefaTotal + " ms\n" +
      "memória JS     " + r.mem + "\n" +
      "scroll         " + r.y + " px | " + r.tela;
  }, 500);
})();
