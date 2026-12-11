/* Intro video: a full-screen floor above the demo. Shown on first visit (no hash) or with ?intro.
   The top-bar Intro button brings it back. Captions are drawn from the VTT track so they match the brand. */
(function () {
  const B = window.GD.brand;
  const V = "glw016";
  const Q = location.search;
  const FORCE = /[?&]intro\b/.test(Q);
  const SKIP = !document.documentElement.classList.contains("ri-boot");
  const FALLBACK_CH = [{ t: 0, label: "Why Tableau Next" }, { t: 76.3, label: "How to use this site" }];
  const ICON = {
    play: '<svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>',
    pause: '<svg viewBox="0 0 24 24"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/></svg>',
    sound: '<svg viewBox="0 0 24 24"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    muted: '<svg viewBox="0 0 24 24"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M16 9.5l5 5M21 9.5l-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    cc: '<svg viewBox="0 0 24 24"><rect x="3" y="5.5" width="18" height="13" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M10.5 10.2a2.2 2.2 0 1 0 0 3.6M17 10.2a2.2 2.2 0 1 0 0 3.6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    right: '<svg viewBox="0 0 24 24"><path d="M4 12h15M12.5 5.5L19 12l-6.5 6.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    down: '<svg viewBox="0 0 24 24"><path d="M12 4v15M5.5 12.5L12 19l6.5-6.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  };
  const fmt = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;

  const el = document.createElement("section");
  el.className = "ri"; el.id = "intro"; el.setAttribute("aria-label", "Intro video");
  el.innerHTML = `
    <div class="ri-glow" aria-hidden="true"></div>
    <header class="ri-top"><img src="${B.logoWhite}" alt="Glow Brands"/><div><b>${B.topTitle}</b><span>${B.topSub}</span></div></header>
    <div class="ri-body"><div class="ri-main">
    <div class="ri-stage"><div class="ri-frame">
      <video class="ri-video" playsinline preload="${SKIP && !FORCE ? "none" : "auto"}" poster="assets/video/poster.jpg?v=${V}">
        <source src="assets/video/intro.mp4?v=${V}" type="video/mp4"/>
        <track kind="captions" srclang="en" label="English" src="assets/video/intro.en.vtt?v=${V}" default/>
        <track kind="chapters" srclang="en" label="Chapters" src="assets/video/chapters.vtt?v=${V}"/>
      </video>
      <button class="ri-sound" type="button" hidden>${ICON.sound}<span>Tap for sound</span></button>
      <div class="ri-cap"><span></span></div>
      <div class="ri-miss" hidden><b>The intro video is on its way.</b><span>Jump straight into the demo below.</span></div>
    </div></div>
    <div class="ri-bar">
      <div class="ri-ctl">
        <button class="ri-b" data-ri="play" type="button" aria-label="Play">${ICON.play}</button>
        <button class="ri-b" data-ri="mute" type="button" aria-label="Mute">${ICON.sound}</button>
        <button class="ri-b on" data-ri="cc" type="button" aria-label="Captions" aria-pressed="true">${ICON.cc}</button>
      </div>
      <div class="ri-chapters"></div>
      <span class="ri-time">0:00</span>
    </div>
    </div>
    <button class="ri-rail" type="button" aria-label="Enter the demo"><span class="ri-fill"></span><span class="ri-rail-t"><small>Next</small><b>Enter the demo</b><em>Choose the short path or the full run</em></span><span class="ri-arrow">${ICON.right}</span></button></div>`;
  document.body.appendChild(el);

  const q = (s) => el.querySelector(s);
  const video = q(".ri-video"), capText = q(".ri-cap span"), cap = q(".ri-cap"), pill = q(".ri-sound"), rail = q(".ri-rail"), fill = q(".ri-fill");
  const bPlay = q('[data-ri="play"]'), bMute = q('[data-ri="mute"]'), bCc = q('[data-ri="cc"]'), chEl = q(".ri-chapters"), timeEl = q(".ri-time");
  let ccOn = true, chapters = FALLBACK_CH.slice(), open = false;
  const dur = () => (isFinite(video.duration) && video.duration > 0 ? video.duration : 195);

  function renderChapters() {
    chEl.innerHTML = chapters.map((c, i) => `<button type="button" data-t="${c.t}" style="--w:${(((chapters[i + 1] ? chapters[i + 1].t : dur()) - c.t) / dur()) * 100}%"><i><u></u></i><span>${c.label}</span></button>`).join("");
  }
  function tick() {
    const t = video.currentTime || 0, d = dur();
    timeEl.textContent = `${fmt(t)} / ${fmt(d)}`;
    chEl.querySelectorAll("button").forEach((b, i) => {
      const s = chapters[i].t, e = chapters[i + 1] ? chapters[i + 1].t : d;
      b.querySelector("u").style.width = Math.max(0, Math.min(1, (t - s) / (e - s))) * 100 + "%"; b.classList.toggle("on", t >= s && t < e);
    });
    rail.style.setProperty("--p", (t / d) * 100 + "%");
  }
  function setPlayIcon() { bPlay.innerHTML = video.paused ? ICON.play : ICON.pause; bPlay.setAttribute("aria-label", video.paused ? "Play" : "Pause"); }
  function setMuteIcon() { bMute.innerHTML = video.muted ? ICON.muted : ICON.sound; pill.hidden = !video.muted || video.paused; }

  // captions from the VTT track
  const capTrack = video.textTracks && video.textTracks[0];
  function bindCaptions() {
    const tr = [...video.textTracks].find((x) => x.kind === "captions"); if (!tr) return;
    tr.mode = "hidden";
    tr.addEventListener("cuechange", () => { const c = tr.activeCues && tr.activeCues[0]; capText.textContent = c ? c.text : ""; cap.classList.toggle("on", !!c && ccOn); });
    const ch = [...video.textTracks].find((x) => x.kind === "chapters");
    if (ch) { ch.mode = "hidden"; const load = () => { if (ch.cues && ch.cues.length) { chapters = [...ch.cues].map((c) => ({ t: c.startTime, label: c.text })); renderChapters(); } }; setTimeout(load, 400); video.addEventListener("loadedmetadata", load); }
  }
  bindCaptions();
  renderChapters();

  function show() {
    rail.classList.remove("pulse-r");
    open = true; document.documentElement.classList.add("ri-on"); el.classList.add("on"); el.classList.remove("up");
    if (video.preload === "none") { video.preload = "auto"; video.load(); }
    video.muted = true; const p = video.play(); if (p && p.catch) p.catch(() => {}); setPlayIcon(); setMuteIcon();
  }
  function hide() {
    open = false; el.classList.add("up"); document.documentElement.classList.remove("ri-on", "ri-boot");
    video.pause(); setTimeout(() => { if (!open) el.classList.remove("on"); }, 900);
    if (!location.hash) history.replaceState(null, "", "#short/hero");
  }
  video.addEventListener("timeupdate", tick); video.addEventListener("loadedmetadata", () => { renderChapters(); tick(); });
  video.addEventListener("play", () => { setPlayIcon(); setMuteIcon(); }); video.addEventListener("pause", () => { setPlayIcon(); setMuteIcon(); });
  video.addEventListener("ended", () => { rail.classList.add("pulse-r"); setTimeout(() => { if (open && video.ended) hide(); }, 1500); });
  video.addEventListener("error", () => q(".ri-miss").hidden = false, true);
  video.querySelector("source").addEventListener("error", () => { q(".ri-miss").hidden = false; });
  bPlay.addEventListener("click", () => (video.paused ? video.play() : video.pause()));
  bMute.addEventListener("click", () => { video.muted = !video.muted; setMuteIcon(); });
  pill.addEventListener("click", () => { video.muted = false; if (video.currentTime < 1.5) video.currentTime = 0; setMuteIcon(); });
  video.addEventListener("click", () => { if (video.muted) { video.muted = false; setMuteIcon(); } else video.paused ? video.play() : video.pause(); });
  bCc.addEventListener("click", () => { ccOn = !ccOn; bCc.classList.toggle("on", ccOn); bCc.setAttribute("aria-pressed", ccOn); cap.classList.toggle("on", ccOn && !!capText.textContent); });
  chEl.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { video.currentTime = +b.dataset.t; video.play(); } });
  rail.addEventListener("click", hide);
  document.addEventListener("keydown", (e) => {
    if (!open) return;
    if (e.key === "Escape") { e.preventDefault(); hide(); }
    else if (e.key === " ") { e.preventDefault(); video.paused ? video.play() : video.pause(); }
  }, true);

  window.Intro = { show, hide };
  if (document.documentElement.classList.contains("ri-boot")) setTimeout(show, 300);
})();
