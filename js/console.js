/* "What's happening underneath": the right-hand console.
   Data sources -> Data 360 -> Tableau Semantics -> Tableau Next / Microsoft Teams / Flow / Marketing Cloud.
   Everything is driven by the step runner through this API; every async call checks the run token. */
window.Console = (function () {
  const B = window.GD.brand;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const REDUCED = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------------- graph model (1000 x 470 viewBox) */
  const T = 22;
  const nd = (id, label, sub, x, y, w, h, kind) => ({ id, label, sub, x, y: y + T, w, h: h || 40, kind });
  const NODES = [
    nd("sunlync", "Sunlync POS", "DB1 / DB2 · visits, sales", 8, 30, 150, 40, "src"),
    nd("clienthub", "PROD-STCClientHub", "Azure SQL · clients", 8, 92, 150, 40, "src"),
    nd("online", "PROD-STCOnline", "Azure SQL · online", 8, 154, 150, 40, "src"),
    nd("spot", "PROD-SPOT", "Azure SQL · salons", 8, 216, 150, 40, "src"),
    nd("mcsrc", "Marketing Cloud", "sends · opt-ins", 8, 278, 150, 40, "src"),

    nd("ingest", "SF_Master_Clients", "Ingestion API · daily delta", 186, 52, 170, 44, "ing"),
    nd("fabric", "Fabric OneLake", "SalesforceLakehouse · zero copy", 186, 118, 170, 44, "ing"),
    nd("azconn", "Azure SQL connection", "STCOnline · SPOT", 186, 184, 170, 44, "ing"),
    nd("mcnative", "Engagement + consent", "native connector", 186, 268, 170, 40, "ing"),

    nd("ind", "Unified Individual", "1.28M guests", 392, 30, 170, 40, "dmo"),
    nd("mem", "Membership", "EFT · PIF · tier", 392, 86, 170, 40, "dmo"),
    nd("visit", "Visit", "modality · salon · hour", 392, 142, 170, 40, "dmo"),
    nd("salon", "Salon", "11-digit store code", 392, 198, 170, 40, "dmo"),
    nd("consent", "Consent", "email · SMS · push", 392, 268, 170, 40, "dmo"),

    nd("sem", "Guest Retention", "Tableau Semantics · model", 598, 70, 168, 46, "sem"),
    nd("metrics", "Certified metrics", "EFT Retention · Opt-ins", 598, 150, 168, 44, "sem"),
    nd("agent", "Concierge", "grounded in semantics", 598, 232, 168, 44, "sem"),

    nd("dash", "Tableau Next", "dashboards · vizzes", 806, 30, 186, 42, "exp"),
    nd("ask", "Ask your data", "plain-English answers", 806, 92, 186, 42, "exp"),
    nd("slack", "Microsoft Teams", "Marketing › Insights", 806, 154, 186, 42, "exp"),
    nd("flow", "Salesforce Flow", "dashboard actions", 806, 216, 186, 42, "exp"),
    nd("mc", "Marketing Cloud", "journeys · segments", 806, 278, 186, 42, "exp"),

    nd("gov", "Data 360 permissions + sharing · reads in place · no copies made", "", 392, 352, 600, 34, "gov"),
  ];
  const GROUPS = [
    { label: "Glow systems", x: 2, y: 4 + T, w: 162, h: 322 },
    { label: "Already connected", x: 180, y: 4 + T, w: 182, h: 322 },
    { label: "Data 360 · unified guest", x: 386, y: 4 + T, w: 182, h: 322, cls: "d360" },
    { label: "Tableau Semantics", x: 592, y: 4 + T, w: 180, h: 322, cls: "semg" },
    { label: "Where your team works", x: 800, y: 4 + T, w: 198, h: 322 },
  ];
  const EDGES = [
    ["sunlync", "ingest"], ["clienthub", "ingest"], ["sunlync", "fabric"], ["online", "azconn"], ["spot", "azconn"], ["mcsrc", "mcnative"],
    ["ingest", "ind"], ["ingest", "mem"], ["fabric", "visit"], ["azconn", "salon"], ["azconn", "mem"], ["mcnative", "consent"],
    ["ind", "sem"], ["mem", "sem"], ["visit", "sem"], ["salon", "sem"], ["consent", "agent"],
    ["sem", "metrics"], ["metrics", "dash"], ["metrics", "agent"], ["agent", "ask"], ["dash", "slack"], ["dash", "flow"], ["flow", "mc"], ["consent", "mc"], ["agent", "slack"],
  ];
  const N = {}; NODES.forEach((n) => (N[n.id] = n));
  function edgePath(a, b) {
    const A = N[a], Bn = N[b];
    if (A.x === Bn.x) { // same column: vertical
      const x = A.x + A.w / 2, y1 = A.y + A.h, y2 = Bn.y;
      return `M${x} ${y1} L${x} ${y2}`;
    }
    const x1 = A.x + A.w, y1 = A.y + A.h / 2, x2 = Bn.x, y2 = Bn.y + Bn.h / 2, mx = (x1 + x2) / 2;
    return `M${x1} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`;
  }

  /* ---------------------------------------------------------------- DOM */
  let root, els = {}, view = "exec", clockTimer = 0, clockMin = 0;
  function mount(el) {
    root = el;
    root.innerHTML = `
      <div class="cs-head">
        <img class="cs-logo" src="${B.logoWhite}" alt=""/>
        <span class="cs-title">What's happening underneath</span>
        <span class="cs-timer" hidden><i></i><b>0</b><small>min elapsed (illustrative)</small></span>
        <div class="cs-seg" role="group" aria-label="Detail level"><button data-view="exec" class="on">Business view</button><button data-view="eng">Analyst view</button></div>
      </div>
      <div class="cs-cap"><span class="cs-dot"></span><span class="cs-cap-t"></span></div>
      <div class="cs-log"><span class="cs-n">01</span><span class="cs-log-t"></span><span class="cs-caret"></span></div>
      <div class="cs-tabs" role="tablist"><button data-tab="flow" class="on">Flow</button><button data-tab="lineage">Lineage</button><button data-tab="gov">Governance</button></div>
      <div class="cs-body">
        <div class="cs-pane on" data-pane="flow"><svg class="cs-graph" viewBox="0 0 1000 420" preserveAspectRatio="xMidYMid meet"></svg><div class="cs-extra"></div></div>
        <div class="cs-pane" data-pane="lineage"><div class="cs-lin"></div></div>
        <div class="cs-pane" data-pane="gov"><div class="cs-govp"></div></div>
      </div>
      <div class="cs-legend"><span class="lg lg-a">Glow systems</span><span class="lg lg-b">Data 360</span><span class="lg lg-c">Tableau Semantics</span><span class="lg lg-d">Where your team works</span></div>
      <div class="cs-clock"></div>`;
    els = {
      cap: root.querySelector(".cs-cap-t"), log: root.querySelector(".cs-log-t"), n: root.querySelector(".cs-n"), svg: root.querySelector(".cs-graph"),
      extra: root.querySelector(".cs-extra"), lin: root.querySelector(".cs-lin"), gov: root.querySelector(".cs-govp"), clock: root.querySelector(".cs-clock"),
      timer: root.querySelector(".cs-timer"), timerB: root.querySelector(".cs-timer b"),
    };
    root.querySelectorAll("[data-view]").forEach((b) => b.addEventListener("click", () => {
      view = b.dataset.view; root.querySelectorAll("[data-view]").forEach((x) => x.classList.toggle("on", x === b));
      if (els.log.dataset.eng) els.log.textContent = view === "eng" ? els.log.dataset.eng : els.log.dataset.exec;
    }));
    root.querySelectorAll("[data-tab]").forEach((b) => b.addEventListener("click", () => tab(b.dataset.tab)));
    drawGraph();
    govPane();
  }
  function tab(name) {
    if (!root) return;
    root.querySelectorAll("[data-tab]").forEach((x) => x.classList.toggle("on", x.dataset.tab === name));
    root.querySelectorAll("[data-pane]").forEach((x) => x.classList.toggle("on", x.dataset.pane === name));
  }

  function drawGraph() {
    const g = GROUPS.map((x) => `<g class="cs-grp ${x.cls || ""}"><rect x="${x.x}" y="${x.y}" width="${x.w}" height="${x.h}" rx="10"/><text x="${x.x + 10}" y="${x.y - 7}">${esc(x.label)}</text></g>`).join("");
    const e = EDGES.map(([a, b]) => `<path class="cs-edge" data-e="${a}>${b}" d="${edgePath(a, b)}"/>`).join("");
    const n = NODES.map((x) => `<g class="cs-node k-${x.kind}" data-n="${x.id}" transform="translate(${x.x},${x.y})">
        <rect width="${x.w}" height="${x.h}" rx="7"/>
        <text class="l" x="${x.kind === "gov" ? x.w / 2 : 10}" y="${x.sub ? 17 : x.h / 2 + 4}" ${x.kind === "gov" ? 'text-anchor="middle"' : ""}>${esc(x.label)}</text>
        ${x.sub ? `<text class="s" x="10" y="${x.h - 10}">${esc(x.sub)}</text>` : ""}
      </g>`).join("");
    els.svg.innerHTML = `<defs><filter id="glw" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>${g}<g class="cs-edges">${e}</g><g class="cs-nodes">${n}</g><g class="cs-tags"></g><g class="cs-pk"></g>`;
  }

  /* focus: list of node ids that are relevant; others dim */
  function focus(ids) {
    if (!els.svg) return;
    const set = ids && ids.length ? new Set(ids) : null;
    els.svg.querySelectorAll(".cs-node").forEach((g) => g.classList.toggle("dim", !!set && !set.has(g.dataset.n)));
    els.svg.querySelectorAll(".cs-edge").forEach((p) => { const [a, b] = p.dataset.e.split(">"); p.classList.toggle("dim", !!set && !(set.has(a) && set.has(b))); });
  }
  function reset() {
    if (!root) return;
    stopTimer(); els.timer.hidden = true;
    els.cap.textContent = ""; els.log.textContent = ""; delete els.log.dataset.eng; els.n.textContent = "01";
    els.extra.innerHTML = ""; els.extra.classList.remove("on"); els.lin.innerHTML = `<div class="cs-empty">Lineage appears as the step runs.</div>`; els.clock.innerHTML = ""; els.clock.classList.remove("on");
    els.svg.querySelectorAll(".cs-node").forEach((g) => g.classList.remove("on", "hot", "dim", "err"));
    els.svg.querySelectorAll(".cs-edge").forEach((p) => p.classList.remove("on", "dim"));
    els.svg.querySelector(".cs-tags").innerHTML = ""; els.svg.querySelector(".cs-pk").innerHTML = "";
    tab("flow"); logCount = 0;
  }
  function caption(t) { if (els.cap) { els.cap.textContent = t || ""; els.cap.parentElement.classList.remove("flash"); void els.cap.offsetWidth; els.cap.parentElement.classList.add("flash"); } }

  let logCount = 0;
  async function narrate(eng, exec, alive) {
    if (!els.log) return;
    logCount++; els.n.textContent = String(logCount).padStart(2, "0");
    els.log.dataset.eng = eng || ""; els.log.dataset.exec = exec || eng || "";
    const txt = view === "eng" ? els.log.dataset.eng : els.log.dataset.exec;
    if (REDUCED()) { els.log.textContent = txt; return; }
    els.log.textContent = "";
    for (let i = 0; i < txt.length; i += 2) {
      if (alive && !alive()) return;
      els.log.textContent = txt.slice(0, i + 2);
      await sleep(12);
    }
  }

  /* Animate a packet along a node path: ids [a,b,c] -> edges a>b, b>c (reverse allowed) */
  async function packet(ids, alive, o = {}) {
    if (!els.svg) return;
    const pk = els.svg.querySelector(".cs-pk");
    for (let i = 0; i < ids.length; i++) {
      const nEl = els.svg.querySelector(`[data-n="${ids[i]}"]`); if (nEl) { nEl.classList.add("on", "hot"); setTimeout(() => nEl.classList.remove("hot"), 900); }
      if (i === ids.length - 1) break;
      let p = els.svg.querySelector(`[data-e="${ids[i]}>${ids[i + 1]}"]`), rev = false;
      if (!p) { p = els.svg.querySelector(`[data-e="${ids[i + 1]}>${ids[i]}"]`); rev = true; }
      if (!p) continue;
      p.classList.add("on");
      if (REDUCED()) continue;
      const len = p.getTotalLength(); const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      dot.setAttribute("r", "5"); dot.setAttribute("class", "cs-dotp" + (o.kind ? " " + o.kind : "")); dot.setAttribute("filter", "url(#glw)"); pk.appendChild(dot);
      const dur = o.speed || 520; const t0 = performance.now();
      await new Promise((res) => {
        function f(now) {
          if (alive && !alive()) { dot.remove(); return res(); }
          const k = Math.min(1, (now - t0) / dur); const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
          const pt = p.getPointAtLength((rev ? 1 - e : e) * len); dot.setAttribute("cx", pt.x); dot.setAttribute("cy", pt.y);
          if (k < 1) requestAnimationFrame(f); else { dot.remove(); res(); }
        }
        requestAnimationFrame(f);
      });
    }
  }
  function light(ids) { if (!els.svg) return; ids.forEach((id) => { const n = els.svg.querySelector(`[data-n="${id}"]`); if (n) n.classList.add("on"); }); }

  function tag(id, text, kind = "ok") {
    if (!els.svg) return;
    const n = N[id]; if (!n) return;
    const g = els.svg.querySelector(".cs-tags");
    g.querySelectorAll(`[data-t="${id}"]`).forEach((x) => x.remove());
    const w = Math.min(260, 14 + text.length * 6.1);
    const x = Math.min(1000 - w - 2, Math.max(2, n.x + n.w / 2 - w / 2)), y = n.y - 24;
    g.insertAdjacentHTML("beforeend", `<g class="cs-tag ${kind}" data-t="${id}" transform="translate(${x},${y})"><rect width="${w}" height="20" rx="10"/><text x="${w / 2}" y="14" text-anchor="middle">${esc(text)}</text></g>`);
  }

  function extra(html) { if (!els.extra) return; els.extra.innerHTML = html; els.extra.classList.toggle("on", !!html); }
  function lineage(title, rows) {
    if (!els.lin) return;
    els.lin.innerHTML = `<div class="lin-h">${esc(title)}</div><div class="lin-flow">${rows.map((r, i) => `<div class="lin-cell" style="--i:${i}"><div class="lin-k">${esc(r[0])}</div><div class="lin-v">${esc(r[1])}</div><div class="lin-s">${esc(r[2] || "")}</div></div>${i < rows.length - 1 ? '<div class="lin-arrow">→</div>' : ""}`).join("")}</div>`;
    const t = root.querySelector('[data-tab="lineage"]'); t.classList.add("ping"); setTimeout(() => t.classList.remove("ping"), 1600);
  }
  function govPane() {
    els.gov.innerHTML = `<div class="gv-grid">
      <div class="gv"><b>0</b><span>copies of guest data created for analytics</span></div>
      <div class="gv"><b>0</b><span>queries against live Azure SQL; reads hit curated Fabric tables</span></div>
      <div class="gv"><b>1</b><span>permission model: Data 360 + Salesforce sharing, same as your CRM data</span></div>
      <div class="gv"><b>1</b><span>shared definition of every certified metric</span></div></div>
      <ul class="gv-list"><li>Tableau Next reads Data 360 objects where they are.</li><li>Consent and contact points travel with the guest, so segments respect opt-ins.</li><li>Every Concierge answer shows the model, metrics, fields and filters it used.</li></ul>`;
  }
  function clock(items) {
    if (!els.clock) return;
    els.clock.innerHTML = items.map((c, i) => `<div class="ck ${c.state || ""}" style="--i:${i}"><b>${esc(c.v)}</b><span>${esc(c.l)}</span>${c.s ? `<small>${esc(c.s)}</small>` : ""}</div>`).join("");
    els.clock.classList.add("on");
  }

  /* Build-it-live elapsed timer (illustrative minutes). */
  function startTimer(fromMin, toMin, ms) {
    if (!els.timer) return; els.timer.hidden = false; stopTimer();
    const t0 = performance.now(); clockMin = fromMin;
    const tick = () => { const k = Math.min(1, (performance.now() - t0) / ms); clockMin = fromMin + (toMin - fromMin) * k; els.timerB.textContent = "~" + Math.round(clockMin); if (k < 1) clockTimer = requestAnimationFrame(tick); };
    tick();
  }
  function setTimer(min) { if (!els.timer) return; els.timer.hidden = false; stopTimer(); clockMin = min; els.timerB.textContent = "~" + Math.round(min); }
  function stopTimer() { cancelAnimationFrame(clockTimer); }

  return { mount, reset, focus, caption, narrate, packet, light, tag, extra, lineage, clock, tab, startTimer, setTimer, stopTimer, sleep };
})();
