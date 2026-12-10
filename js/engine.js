/* App shell: top bar, chapter nav, Short path / Full run, routing (#short/hero, #full/4.3), step runner. */
(function () {
  const D = window.GD, B = D.brand, A = window.Acts, S = window.Screens, C = window.Console;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const app = document.getElementById("app");
  const state = { path: "short", i: 0, arch: null, lastAct: null };
  const list = () => A.steps.filter((s) => state.path === "full" || s.short);
  const chap = (id) => A.chapters.find((c) => c.id === id);
  const persona = (id) => D.personas.find((p) => p.id === id);

  /* ---------------------------------------------------------------- theme */
  const saved = (() => { try { return localStorage.getItem("glw-theme"); } catch (e) { return null; } })();
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.theme = saved || (prefersDark ? "dark" : "light");

  /* ---------------------------------------------------------------- shell */
  app.innerHTML = `
    <header class="top">
      <a class="top-logo" data-go="hero" title="Back to start"><img class="lg-c" src="${B.logo}" alt="Glow Brands"/><img class="lg-w" src="${B.logoWhite}" alt="Glow Brands"/></a>
      <div class="top-title"><b>${esc(B.topTitle)}</b><span>${esc(B.topSub)}</span></div>
      <button class="top-intro" data-act="intro" title="Watch the intro video"><i>↑</i>Intro</button>
      <nav class="chapnav" aria-label="Chapters">${A.chapters.filter((c) => c.n).map((c) => `<button data-chap="${c.id}"><span>${c.n}</span><em>${esc(c.title)}</em></button>`).join("")}</nav>
      <button class="top-theme" data-act="theme" title="Toggle light / dark" aria-label="Toggle light or dark mode"><span class="sun">☀</span><span class="moon">☾</span></button>
    </header>
    <div class="sub">
      <div class="sub-l"><div class="sub-k"></div><h1 class="sub-h"></h1></div>
      <div class="sub-r">
        <div class="sub-chips"></div>
        <div class="sub-ctl">
          <div class="seg" role="group" aria-label="Path"><button data-path="short">Short path</button><button data-path="full">Full run</button></div>
          <button class="btn ghost sm" data-act="reset" title="Back to start (R)">Reset</button>
          <button class="btn ghost sm" data-act="back">← Back</button>
          <span class="sub-n"></span>
          <button class="btn primary sm" data-act="next">Next →</button>
        </div>
      </div>
    </div>
    <main class="stage"></main>
    <footer class="foot"><span>${esc(D.meta.footerShort)}</span><em>${esc(D.meta.tagline)}</em><span class="keys">← → step · 1–8 chapter · R reset</span></footer>
    <div class="toast" role="status" aria-live="polite"></div>
    <div class="vg-wrap" hidden></div>`;
  const $ = (s) => app.querySelector(s);
  const stage = $(".stage"), toastEl = $(".toast"), vgWrap = $(".vg-wrap");

  /* ---------------------------------------------------------------- runner */
  let runId = 0, leftFn = null, pulseId = null, waiter = null, handlers = {}, auto = false, screenEl = null;
  function applyPulse() {
    if (!screenEl) return;
    screenEl.querySelectorAll(".pulse").forEach((e) => e.classList.remove("pulse"));
    if (pulseId) { const t = screenEl.querySelector(`[data-tap="${pulseId}"]`); if (t) t.classList.add("pulse"); }
  }
  function toast(msg) {
    toastEl.innerHTML = `<span>✓</span>${esc(msg)}`; toastEl.classList.remove("on"); void toastEl.offsetWidth; toastEl.classList.add("on");
    clearTimeout(toast._t); toast._t = setTimeout(() => toastEl.classList.remove("on"), 5200);
  }
  function makeX(token) {
    const alive = () => token === runId;
    return {
      alive, auto: () => auto,
      left(fn) { leftFn = fn; this.render(); },
      render() { if (!alive() || !screenEl || !leftFn) return; const sc = screenEl.scrollTop; screenEl.innerHTML = leftFn(); screenEl.scrollTop = sc; applyPulse(); },
      tap(id, optional) {
        if (!alive()) return new Promise(() => {});
        pulseId = id; applyPulse();
        return new Promise((res) => {
          waiter = { id, res: () => { if (!alive()) return; pulseId = null; applyPulse(); waiter = null; res(); } };
          if (auto && id === "bnext") setTimeout(() => waiter && waiter.id === "bnext" && waiter.res(), 5200);
        });
      },
      on(evt, fn) { handlers[evt] = fn; },
      toast, done() { $('[data-act="next"]').classList.add("ready"); },
      next() { if (alive()) go(state.i + 1); },
    };
  }

  /* ---------------------------------------------------------------- render a step */
  function go(i, opts = {}) {
    const L = list(); i = Math.max(0, Math.min(L.length - 1, i));
    const prevAct = state.lastAct; state.i = i; const s = L[i]; state.lastAct = s.act;
    runId++; leftFn = null; pulseId = null; waiter = null; handlers = {}; auto = false; S.ST.underneath = false;
    if (!opts.noHash) history.replaceState(null, "", `#${state.path}/${s.id}`);
    const c = chap(s.act);
    // sub header
    $(".sub-k").innerHTML = s.act === "hero" ? "Overview" : s.act === "close" ? "Next steps" : `Chapter ${c.n} · ${esc(c.title)} <span>${esc(c.question)}</span>`;
    $(".sub-h").innerHTML = (s.act !== "hero" && s.act !== "close" ? `<em>${s.id}</em>` : "") + esc(s.title);
    const p = persona(s.persona);
    $(".sub-chips").innerHTML = (p ? `<span class="chip-p" style="--pc:${p.color}">${esc(p.chip)}</span>` : "") + (s.products || []).map((x) => `<span class="chip-t">${esc(x)}</span>`).join("");
    $(".sub-n").textContent = `${i + 1} / ${L.length}`;
    app.querySelectorAll("[data-path]").forEach((b) => b.classList.toggle("on", b.dataset.path === state.path));
    app.querySelectorAll("[data-chap]").forEach((b) => b.classList.toggle("on", b.dataset.chap === s.act));
    $('[data-act="back"]').disabled = i === 0;
    const nx = $('[data-act="next"]'); nx.classList.remove("ready"); nx.disabled = i === L.length - 1;
    document.body.dataset.step = s.id;
    const ctx = { chapters: A.chapters, steps: A.steps, path: state.path, arch: state.arch };
    if (s.full) {
      stage.className = "stage full";
      stage.innerHTML = `<div class="full-in">${s.page(ctx)}</div>`;
      screenEl = null; stage.scrollTop = 0; countUp(); return;
    }
    stage.className = "stage split";
    const f = s.frame;
    stage.innerHTML = `
      <section class="left">
        <div class="dev ${f.device}"><div class="dev-bar"><i style="background:${f.color}"></i><b>${esc(f.label)}</b><span>${esc(f.sub)}</span></div><div class="dev-screen"></div></div>
        <div class="what"><p><b>What's happening</b>${esc(s.desc)}</p><p><b>Why it matters</b>${esc(s.why)}</p></div>
      </section>
      <section class="right"><div class="console"></div></section>`;
    screenEl = stage.querySelector(".dev-screen");
    C.mount(stage.querySelector(".console")); C.reset();
    const vg = A.vignettes[s.act + ":" + s.persona];
    const token = runId; const start = () => { if (token === runId) s.run(makeX(token)); };
    if (vg && prevAct !== s.act && !opts.noVg) showVg(s, c, p, vg, start); else start();
  }

  /* ---------------------------------------------------------------- vignette (persona card) */
  function showVg(s, c, p, vg, cb) {
    const chs = A.chapters.filter((x) => x.n);
    const see = list().filter((x) => x.act === s.act);
    vgWrap.innerHTML = `<div class="vg" role="dialog" aria-label="Chapter introduction" style="--pc:${p.color}">
      <div class="vg-l"><span class="vg-a">${p.initials}</span><b>${esc(p.chip)}</b><small>${esc(p.role)}</small><em>${esc(p.org)}</em></div>
      <div class="vg-r"><div class="vg-k">Chapter ${c.n} · ${esc(c.title)}</div><div class="vg-q-l">The question this chapter answers</div><h2>${esc(vg.q || c.question)}</h2>
        <div class="vg-cols"><div><div class="vg-h">What this means for ${esc(p.chip)}</div><ul>${vg.matters.map((m) => `<li>${esc(m)}</li>`).join("")}</ul></div>
        <div><div class="vg-h">What you'll see</div><ul class="vg-see">${see.map((x) => `<li><span>${x.id}</span>${esc(x.title)}${x.short ? "<i>★</i>" : ""}</li>`).join("")}</ul></div></div></div>
      <div class="vg-f"><span class="vg-dots">${chs.map((x) => `<i class="${x.id === s.act ? "on" : ""}">${x.n}</i>`).join("")}</span><span>Click anywhere to continue</span></div></div>`;
    vgWrap.hidden = false; requestAnimationFrame(() => vgWrap.classList.add("on"));
    const close = () => { vgWrap.classList.remove("on"); vgWrap.hidden = true; vgWrap.onclick = null; document.removeEventListener("keydown", esc2, true); cb(); };
    const esc2 = (e) => { if (e.key === "Escape" || e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopPropagation(); close(); } };
    vgWrap.onclick = close; document.addEventListener("keydown", esc2, true);
  }

  /* ---------------------------------------------------------------- count-up chips */
  function countUp() {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    stage.querySelectorAll("[data-count]").forEach((el) => {
      const v = +el.dataset.count, fmt = el.dataset.fmt; if (reduced || !v) return;
      const t0 = performance.now(), dur = 1400;
      const f = (now) => { const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3), x = v * e;
        el.textContent = k < 1 ? (v >= 1e6 ? (x / 1e6).toFixed(2) + "M" : Math.round(x).toLocaleString()) : fmt; if (k < 1) requestAnimationFrame(f); };
      requestAnimationFrame(f);
    });
  }

  /* ---------------------------------------------------------------- navigation helpers */
  function goId(id) {
    let L = list(), j = L.findIndex((s) => s.id === id);
    if (j < 0) { state.path = "full"; L = list(); j = L.findIndex((s) => s.id === id); }
    go(j < 0 ? 0 : j);
  }
  function setPath(p) {
    const cur = list()[state.i]; state.path = p; const L = list();
    let j = L.findIndex((s) => s.id === cur.id);
    if (cur.id === "hero") j = 1; // choosing a path from the hero starts the tour
    if (j < 0) j = L.findIndex((s, k) => A.steps.indexOf(s) >= A.steps.indexOf(cur));
    go(Math.max(0, j));
  }

  /* ---------------------------------------------------------------- events */
  app.addEventListener("click", (e) => {
    const t = e.target.closest("[data-go],[data-chap],[data-path],[data-act],[data-tap],[data-flip],[data-q],[data-arch]");
    if (!t) return;
    if (t.dataset.tap && waiter && waiter.id === t.dataset.tap) waiter.res();
    if (t.dataset.flip) t.classList.toggle("flip", t.dataset.tap === t.dataset.flip ? true : !t.classList.contains("flip"));
    if (t.dataset.q != null && handlers.q) handlers.q(t.dataset.q);
    if (t.dataset.go) { e.preventDefault(); goId(t.dataset.go); return; }
    if (t.dataset.chap) { const L = list(); let j = L.findIndex((s) => s.act === t.dataset.chap); if (j < 0) { state.path = "full"; j = list().findIndex((s) => s.act === t.dataset.chap); } go(j); return; }
    if (t.dataset.path) { setPath(t.dataset.path); return; }
    if (t.dataset.arch) { state.arch = t.dataset.arch; const s = list()[state.i]; stage.querySelector(".full-in").innerHTML = s.page({ chapters: A.chapters, steps: A.steps, path: state.path, arch: state.arch }); return; }
    const a = t.dataset.act; if (!a) return;
    if (a === "next") go(state.i + 1);
    else if (a === "back") go(state.i - 1);
    else if (a === "reset") { state.arch = null; go(0); }
    else if (a === "theme") { const th = document.documentElement.dataset.theme === "dark" ? "light" : "dark"; document.documentElement.dataset.theme = th; try { localStorage.setItem("glw-theme", th); } catch (er) {} }
    else if (a === "intro") { if (window.Intro) window.Intro.show(); }
    else if (a === "toast") toast(t.dataset.msg);
    else if (a === "underneath") { S.ST.underneath = !S.ST.underneath; const x = screenEl && leftFn; if (x) { screenEl.innerHTML = leftFn(); applyPulse(); } }
    else if (a === "autoplay") { auto = true; t.classList.add("on"); if (waiter && waiter.id === "bnext") waiter.res(); }
    else if (a === "build-restart") go(state.i, { noVg: true });
    else if (a === "copy") { const val = t.dataset.copy; (navigator.clipboard ? navigator.clipboard.writeText(val) : Promise.reject()).then(() => toast("Copied " + val), () => toast(val)); }
    else if (a === "copylink") { const u = location.href.split("#")[0] + "#short/hero"; (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(() => toast("Link copied. Paste it to your analytics team."), () => toast(u)); }
  });
  app.addEventListener("change", (e) => {
    const t = e.target;
    if (t.dataset.act === "brand") { S.ST.brand = t.value; if (screenEl && leftFn) { screenEl.innerHTML = leftFn(); applyPulse(); } }
    if (t.dataset.act === "salon") { S.ST.salon = t.value; if (screenEl && leftFn) { screenEl.innerHTML = leftFn(); applyPulse(); } }
    if (t.dataset.act === "underneath") { S.ST.underneath = t.checked; if (screenEl && leftFn) { screenEl.innerHTML = leftFn(); applyPulse(); } }
  });
  document.addEventListener("keydown", (e) => {
    if (e.target.closest && e.target.closest("input,select,textarea")) return;
    if (document.documentElement.classList.contains("ri-on")) return; // intro video has focus
    if (e.key === "ArrowRight") go(state.i + 1);
    else if (e.key === "ArrowLeft") go(state.i - 1);
    else if (e.key === "r" || e.key === "R") { state.arch = null; go(0); }
    else if (e.key === "0") goId("hero");
    else if (/^[1-8]$/.test(e.key)) { const L = list(); let j = L.findIndex((s) => s.act === e.key); if (j < 0) { state.path = "full"; j = list().findIndex((s) => s.act === e.key); } go(j); }
  });

  /* ---------------------------------------------------------------- boot from hash */
  function fromHash() {
    const m = location.hash.replace(/^#/, "").match(/^(short|full)?\/?(.*)$/);
    if (m && m[1]) state.path = m[1];
    const want = (m && m[2]) || "hero"; const L = list(); let j = L.findIndex((s) => s.id === want);
    if (j < 0 && A.steps.some((s) => s.id === want)) { state.path = "full"; j = list().findIndex((s) => s.id === want); }
    go(j < 0 ? 0 : j, { noHash: !location.hash });
  }
  window.addEventListener("hashchange", () => { const want = location.hash.replace(/^#(short|full)\//, ""); const cur = list()[state.i]; if (!cur || cur.id !== want) fromHash(); });
  window.App = { go, goId, toast, state };
  fromHash();
})();
