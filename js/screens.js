/* Left pane: "what your people see". Each screen returns HTML for the device frame.
   Elements with data-tap="x" become the pulsing guided-click target when the runner asks for x.
   All UI is illustrative (simulated Tableau Next, Data 360, Microsoft Teams and Marketing Cloud screens). */
window.Screens = (function () {
  const D = window.GD, Ch = window.Charts, esc = Ch.esc, K = Ch.fmtK, $ = Ch.fmt$, P = Ch.pct;
  const ST = { brand: "All", salon: "Louisville · Middletown", underneath: false };
  const brandOpts = () => ["All", "Sun Tan City", "Wellness City"].map((b) => `<option ${ST.brand === b ? "selected" : ""}>${b}</option>`).join("");
  const brandChip = (b) => { const x = D.brand.brands[b]; return x ? `<span class="bchip" style="--bc:${x.color}">${esc(b)}</span>` : ""; };
  const ICON = {
    api: '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h10M4 17h7" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
    lake: '<svg viewBox="0 0 24 24"><path d="M3 15c3-3 6 3 9 0s6 3 9 0M3 10c3-3 6 3 9 0s6 3 9 0" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
    db: '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="6" rx="7" ry="3" stroke="currentColor" stroke-width="2" fill="none"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" stroke="currentColor" stroke-width="2" fill="none"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" stroke-width="2" fill="none"/><path d="M3 7l9 6 9-6" stroke="currentColor" stroke-width="2" fill="none"/></svg>',
    spark: '<svg viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" fill="currentColor"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.2 4L19 7" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    send: '<svg viewBox="0 0 24 24"><path d="M4 12l16-8-6 16-2.5-6.5z" fill="currentColor"/></svg>',
  };

  /* ---------------------------------------------------------------- app chrome */
  const tnHead = (crumb, right = "") => `<div class="app-h tn"><span class="app-mark tn"></span><b>Tableau Next</b><span class="crumb">${crumb}</span><span class="badge-ill">Illustrative UI</span>${right}<span class="ava">AN</span></div>`;
  const d360Head = (crumb) => `<div class="app-h d360"><span class="app-mark d3"></span><b>Data 360</b><span class="crumb">${crumb}</span><span class="badge-ill">Illustrative UI</span><span class="ava">AN</span></div>`;

  /* ================================================================ 2.1 Data 360 inventory */
  function inventory(o = {}) {
    const fl = o.flipped || new Set();
    return `<div class="app">${d360Head("Glow Brands › Data streams")}
      <div class="app-sub"><div><small>Data 360 · Data streams</small><h3>Connected sources</h3><p>Already flowing into Data 360. Tap a card to see what it unlocks in Tableau Next.</p></div><span class="pill ok">6 active · 0 errors</span></div>
      <div class="inv">${D.sources.map((s, i) => `
        <button class="inv-c${fl.has(s.id) ? " flip" : ""}" data-flip="${s.id}" data-tap="${s.id}" style="--i:${i}">
          <span class="inv-in">
            <span class="inv-f"><span class="inv-ic">${ICON[s.icon]}</span><small>${esc(s.kind)}</small><b>${esc(s.name)}</b><span class="inv-via">${esc(s.via)}</span><span class="inv-what">${esc(s.what)}</span><span class="inv-ok">● Active</span></span>
            <span class="inv-b"><small>Unlocks in Tableau Next</small><b>${esc(s.unlocks)}</b><span class="inv-rows">${esc(s.rows)}</span></span>
          </span>
        </button>`).join("")}</div>
      <div class="app-foot"><span>11-digit store code (prefix + 10-digit Sunlync store code) ties every source to the same salon.</span><button class="btn sm" data-tap="profiles">Open unified profiles →</button></div>
    </div>`;
  }

  /* ================================================================ 2.2 Lauren unified profile */
  function profile(o = {}) {
    const L = D.lauren, s = o.stage || 0;
    return `<div class="app">${d360Head("Unified Individual › Lauren (sample)")}
      <div class="prof">
        <div class="prof-l">
          <div class="prof-ava">${L.initials}</div><h3>${L.name}</h3><p class="muted">Sample guest · persona from the May 2026 readout</p>
          ${brandChip(L.brand)}
          <dl><dt>Home salon</dt><dd>${L.homeSalon}</dd><dt>Membership</dt><dd><b class="gold">${L.membership}</b></dd><dt>Member since</dt><dd>${L.since}</dd><dt>Last visit</dt><dd>${L.lastVisit}</dd></dl>
        </div>
        <div class="prof-r">
          <div class="pcard${s >= 1 ? " on" : ""}" data-tap="modalities"><small>Modalities used</small>${L.modalities.map((m) => `<span class="tagx">${m}</span>`).join("")}<span class="muted">${L.visits90} visits in 90 days</span></div>
          <div class="pcard${s >= 1 ? " on" : ""}"><small>Lotion purchases</small><b>${L.lotion}</b></div>
          <div class="pcard${s >= 2 ? " on" : ""}" data-tap="consent"><small>Channel opt-ins</small>${L.optins.map(([c, v]) => `<span class="opt ${v ? "y" : "n"}">${v ? "✓" : "✗"} ${c}</span>`).join("")}<span class="opt y">✓ App user</span></div>
          <div class="pcard${s >= 2 ? " on" : ""}"><small>24-month value (sample)</small><b>$${L.ltv.toLocaleString()}</b></div>
          <div class="pcard wide${s >= 3 ? " on" : ""}"><small>Sources resolved into this profile</small>${L.sources.map((x) => `<span class="src">${x}</span>`).join("")}</div>
        </div>
      </div>
      <div class="cap-note">This profile already exists. Tableau Next just lets everyone see the patterns across <b>1.28M</b> of them.</div>
    </div>`;
  }

  /* ================================================================ 3.1 Build it live */
  const BUILD = [
    { t: "Open a workspace", min: 1, do: "Create a “Guest Retention” workspace in Tableau Next." },
    { t: "Add Data 360 objects", min: 3, do: "Pick the Unified Individual, Membership, Visit and Salon DMOs, all already mapped." },
    { t: "Build the semantic model", min: 10, do: "Use AI-assisted Semantic Model Builder to relate the objects and name the business terms." },
    { t: "Define metrics", min: 6, do: "Create EFT Retention Rate, PIF→EFT Shift, SMS Opt-ins, App Adoption % and Winback Redemption." },
    { t: "Build vizzes", min: 10, do: "Drag and drop four vizzes on the shared model." },
    { t: "Assemble the dashboard", min: 8, do: "Drop vizzes and metrics into Dashboard Builder, add Brand and Franchise/Corporate filters, add a “Send winback offer” action." },
    { t: "Ask and share", min: 2, do: "Ask Concierge a question in plain English, then share the answer to Teams." },
  ];
  const cum = (i) => BUILD.slice(0, i + 1).reduce((a, b) => a + b.min, 0);
  function builder(o = {}) {
    const i = Math.max(0, Math.min(7, o.step || 0)); const done = i >= 7; const cur = BUILD[Math.min(i, 6)];
    const steps = BUILD.map((b, k) => `<li class="${k < i ? "done" : k === i ? "cur" : ""}"><span>${k < i ? "✓" : k + 1}</span><em>${b.t}</em></li>`).join("");
    const under = ST.underneath ? `<div class="under-strip">Reads DMO in place · Tableau Semantics · Data 360 permissions apply · No copy made</div>` : "";
    return `<div class="app build">${tnHead("Glow Brands › Guest Retention")}
      <ol class="bstep">${steps}</ol>
      <div class="bdo">
        <div class="bdo-l">${done ? `<small>Finished</small><b>First governed dashboard: ~40 minutes.</b>` : `<small>Step ${i + 1} of 7 · what you do</small><b>${cur.do}</b>`}</div>
        <div class="bdo-r">
          <label class="tgl"><input type="checkbox" data-act="underneath" ${ST.underneath ? "checked" : ""}/><span></span>Show what's happening underneath</label>
          ${done ? `<button class="btn sm ghost" data-act="build-restart">↺ Replay</button>` : `<button class="btn sm ghost" data-act="autoplay">▶ Auto-play</button><button class="btn sm" data-tap="bnext">${i === 6 ? "Finish" : "Next step"} →</button>`}
        </div>
      </div>
      <div class="bscreen" style="--k:${i}">${under}${buildScreen(i)}</div>
      <div class="bclock" title="Typical time for a trained analyst on clean, mapped Data 360 objects. We'll prove it on your data in the pilot."><span>Illustrative elapsed</span><b>~${i === 0 ? 0 : cum(Math.min(i, 7) - 1)} min</b><i>ⓘ illustrative target</i></div>
    </div>`;
  }
  function buildScreen(i) {
    const M = D.monthly(ST.brand);
    if (i === 0) return `<div class="ws"><div class="ws-new"><small>New workspace</small><b>Guest Retention</b><span>Owner: Analytics team · Shared with Marketing, Finance, Salon ops</span></div>
      <div class="ws-tiles">${["Data", "Semantic Models", "Metrics", "Vizzes", "Dashboards"].map((t, k) => `<div class="ws-t" style="--i:${k}"><b>${t}</b><span>0 assets</span></div>`).join("")}</div></div>`;
    if (i === 1) return `<div class="pick"><div class="pick-h"><b>Add data</b><span>Source: Data 360 · Data space: Default</span><input placeholder="Search data model objects" value="Glow"/></div>
      ${[["Unified Individual", "1.28M rows · identity resolved", 1], ["Membership", "EFT · PIF · tier · status", 1], ["Visit", "modality · salon · hour", 1], ["Salon", "11-digit store code · brand · ownership", 1], ["Consent / Contact Point", "email · SMS · push", 0], ["Product Purchase", "lotion · retail", 0], ["Web Engagement", "not ingested yet", 0]].map(([n, s, c], k) => `<div class="pick-r${c ? " on" : ""}" style="--i:${k}"><span class="cb">${c ? ICON.check : ""}</span><b>${n}</b><span>${s}</span><em>${c ? "Mapped DMO" : ""}</em></div>`).join("")}</div>`;
    if (i === 2) return `<div class="sem"><svg viewBox="0 0 520 250" class="sem-c">
        <path d="M130 70 L260 125 M130 180 L260 125 M390 70 L260 125 M390 180 L260 125" class="sem-l"/>
        ${[["Unified Individual", 30, 45], ["Visit", 30, 155], ["Membership", 290, 45], ["Salon", 290, 155]].map(([n, x, y], k) => `<g class="sem-n" style="--i:${k}" transform="translate(${x},${y})"><rect width="200" height="50" rx="8"/><text x="12" y="22">${n}</text><text x="12" y="39" class="s">DMO · ${k === 0 ? "Individual Id" : k === 3 ? "Store Code (11)" : "Individual Id, Store Code"}</text></g>`).join("")}
        <g transform="translate(205,108)" class="sem-hub"><rect width="110" height="34" rx="17"/><text x="55" y="22" text-anchor="middle">Guest Retention</text></g></svg>
      <div class="sem-side"><div class="ai">${ICON.spark} AI suggestions</div>
        <small>Business terms</small>${["EFT Member", "Lapsed Guest (60+ days)", "Tanner-only", "Home Salon"].map((t, k) => `<span class="sug" style="--i:${k}">${t} <em>✓ added</em></span>`).join("")}
        <small>Calculated fields</small><code>EFT Retention Rate</code><code>Days Since Last Visit</code></div></div>`;
    if (i === 3) {
      const ret = D.monthly(ST.brand).map((m) => 1 - m.eft_cancel / m.eft_active);
      const cards = [
        ["EFT Retention Rate", P(ret[17], 1), "+0.4 pts MoM", ret.slice(-8)],
        ["PIF→EFT Shift", P(D.headline.eftMix), "members on EFT", M.slice(-8).map((m) => m.eft_active)],
        ["SMS Opt-ins", K(D.segments.sms_optin.values[5]), "+13% MoM", D.segments.sms_optin.values],
        ["App Adoption %", D.segments.app_users_pct[5] + "%", "goal 50%", D.segments.app_users_pct],
        ["Winback Redemption", "3.6%", "target 3–4%", [2.9, 3.1, 3.0, 3.3, 3.4, 3.6]],
      ];
      return `<div class="mets">${cards.map(([t, v, s, sp], k) => `<div class="met" style="--i:${k}"><small>${t}</small><b>${v}</b><span>${s}</span>${Ch.spark(sp)}<em>Group by: Salon · Brand · Franchise</em></div>`).join("")}</div>`;
    }
    if (i === 4) {
      const top = D.eftNetBySalon(17, ST.brand).map((x) => ({ s: x.s, r: 1 - x.cancel / x.active })).sort((a, b) => a.r - b.r).slice(0, 6);
      return `<div class="vizg">
        <div class="viz" style="--i:0"><small>EFT retention by salon · lowest 6</small>${Ch.hbar(top.map((x) => ({ label: x.s.label, value: x.r * 100, text: P(x.r, 1) })), { w: 420, rowH: 20, padL: 150 })}</div>
        <div class="viz" style="--i:1"><small>SMS opt-in growth</small>${Ch.line(D.segments.sms_optin.months, [{ values: D.segments.sms_optin.values, cls: "c1", area: true }], { w: 420, h: 150 })}</div>
        <div class="viz" style="--i:2"><small>Tanner → spa conversion</small>${Ch.funnel([{ label: "Tanner-only guests", value: 793600 }, { label: "Tried spa (90 days)", value: 96800 }, { label: "Spa 2+ times", value: 41200 }, { label: "Tanner + Spa member", value: 18900 }], { w: 420 })}</div>
        <div class="viz" style="--i:3"><small>Visits by hour · all salons</small>${Ch.heat(D.DAYS, D.HOURS, D.heatmap(D.salons[0].salon_id), { cw: 18, rh: 13 })}</div></div>`;
    }
    if (i === 5) return dashMini();
    if (i === 6) return `<div class="ask-share"><div class="conc mini"><div class="q">Which 10 salons had the biggest EFT drop last month and why?</div>${q1Answer(true)}</div>
      <div class="slk-prev"><div class="slk-ch"># marketing-insights</div><div class="slk-m"><span class="bot">TN</span><div><b>Tableau Next</b> <small>shared by Analytics</small><p>Biggest EFT drops, Nov 2026: concentrated in franchise salons in two regions; 4 of 10 logged equipment downtime.</p><span class="slk-card">📊 Salon Retention Command Center</span></div></div></div></div>`;
    return `<div class="bdone"><div class="bdone-b">${ICON.check}<div><b>First governed dashboard: ~40 minutes.</b><span>No new pipeline. No capacity to size.</span></div></div>
      <p>Compare: the same report in a separate BI tool usually means extracting, remodeling (DAX), refreshing and re-securing data that Data 360 already governs.</p>${dashMini()}</div>`;
  }
  function dashMini() {
    const net = D.eftNetBySalon(17, ST.brand).sort((a, b) => a.net - b.net).slice(0, 5);
    const M = D.monthly(ST.brand);
    return `<div class="dmini"><div class="dmini-h"><b>Salon Retention Command Center</b><span class="flt">Brand: ${ST.brand}</span><span class="flt">Franchise + Corporate</span><button class="btn xs gold" data-act="toast" data-msg="Winback offer queued for 1,284 lapsed EFT guests (sample) via Salesforce Flow">Send winback offer</button></div>
      <div class="dmini-k"><div><small>EFT active</small><b>${K(M[17].eft_active)}</b></div><div><small>EFT net change</small><b>${(M[17].eft_new - M[17].eft_cancel > 0 ? "+" : "") + K(M[17].eft_new - M[17].eft_cancel)}</b></div><div><small>Retention</small><b>${P(1 - M[17].eft_cancel / M[17].eft_active, 1)}</b></div><div><small>At risk (30d)</small><b>${K(Math.round(M[17].eft_active * 0.061))}</b></div></div>
      <div class="dmini-c">${Ch.hbar(net.map((x) => ({ label: x.s.label, value: x.net, text: String(x.net), cls: "neg" })), { w: 380, rowH: 19, padL: 150 })}${Ch.line(M.map((m) => m.label), [{ values: M.map((m) => m.eft_active), cls: "c1", area: true }], { w: 340, h: 120 })}</div></div>`;
  }

  /* ================================================================ 4.x persona dashboards */
  const kpi = (l, v, s, cls = "") => `<div class="kpi ${cls}"><small>${l}</small><b>${v}</b>${s ? `<span>${s}</span>` : ""}</div>`;
  const dashHead = (title, extra = "") => `<div class="dh"><b>${title}</b><label class="flt">Brand <select data-act="brand">${brandOpts()}</select></label>${extra}</div>`;
  const bubble = (q) => `<div class="qbub" data-tap="ask"><span>${ICON.spark}</span>“${esc(q)}”</div>`;

  function dashCMO(o = {}) {
    const M = D.monthly(ST.brand); const n = M[17], p = M[5];
    const mix = ST.brand === "All" ? D.headline.eftMix : n.eft_active / (n.eft_active + 0.8 * M.slice(6).reduce((a, r) => a + r.pif_sold, 0));
    return `<div class="app">${tnHead("Dashboards › Growth Quality")}
      ${dashHead("Am I growing the right way?")}
      <div class="kpis">${kpi("Monthly recurring revenue (EFT)", $(n.rev_eft), "▲ " + P(n.rev_eft / p.rev_eft - 1) + " YoY", "up")}${kpi("Members on EFT vs PIF", P(mix), "EFT share of active members")}${kpi("Guest LTV (24-mo)", "$" + (ST.brand === "Wellness City" ? 1148 : ST.brand === "Sun Tan City" ? 571 : 612), "sample")}</div>
      <div class="dgrid">
        <div class="card big" data-tap="chart"><small>EFT vs PIF revenue · 18 months</small>${Ch.stacked(M.map((m) => m.label), [{ values: M.map((m) => m.rev_eft), cls: "c1" }, { values: M.map((m) => m.rev_pif), cls: "c2" }], { annotate: { i: 12, text: "PIF down ~38% YoY; EFT more than offsets it" } })}<div class="lgd"><span class="c1">EFT</span><span class="c2">PIF</span></div></div>
        <div class="card"><small>True retention · EFT join month × months retained (%)</small>${Ch.cohort(D.cohorts().slice(0, 8).map((r) => ({ label: r.label, row: r.row.slice(0, 8) })), { cw: 32 })}</div>
      </div>
      <div class="dfoot">${bubble("Is comp growth coming from retention or just new EFT sign-ups?")}<p>Comp is up while PIF is down. This view separates real retention from the mix shift.</p></div>
    </div>`;
  }
  function dashVPM(o = {}) {
    const S = D.segments; const sms = S.sms_optin.values[5];
    return `<div class="app">${tnHead("Dashboards › Priority Journey Scorecard")}
      ${dashHead("Are my 10 priority journeys working?")}
      <div class="kpis">
        <div class="kpi"><small>SMS opt-ins</small><b>${K(sms)}</b><div class="prog"><i style="width:${(sms / S.sms_optin.goal) * 100}%"></i><em style="left:50%">500K goal</em></div><span>stretch 1M</span></div>
        <div class="kpi"><small>App adoption</small><b>${S.app_users_pct[5]}%</b><div class="prog"><i style="width:${(S.app_users_pct[5] / 50) * 100}%"></i></div><span>goal 50%</span></div>
        <div class="kpi"><small>Winback redemption</small><b>3.6%</b><span>target 3–4% ✓</span></div></div>
      <div class="dgrid one">
        <div class="card big tbl"><small>Journey scorecard · last 30 days (sample)</small><table><thead><tr><th>Segment</th><th>Audience</th><th>Sends</th><th>Conv.</th><th>Revenue influenced</th><th>Trend</th></tr></thead><tbody>
          ${D.journeys.map((j) => `<tr><td>${j.name}</td><td>${K(j.audience)}</td><td>${K(j.sends)}</td><td>${P(j.conv, 1)}</td><td>${$(j.rev)}</td><td class="tr ${j.trend}">${j.trend === "up" ? "▲" : j.trend === "down" ? "▼" : "▬"}</td></tr>`).join("")}</tbody></table></div>
        <div class="card"><small>SMS opt-in growth vs 500K goal</small>${Ch.line(S.sms_optin.months, [{ values: S.sms_optin.values, cls: "c1", area: true }], { goal: 500000, goalLabel: "500K goal", markers: [{ i: 1, n: 1 }, { i: 3, n: 2 }, { i: 4, n: 3 }], w: 420, h: 190 })}<div class="mk"><span>1</span>In-salon UTM signage <span>2</span>Lead-gen ads <span>3</span>Email opt-in refresh</div></div>
      </div>
      <div class="dfoot"><button class="btn gold" data-tap="push" data-act="toast" data-msg="“SMS-ready” segment (64,210 guests, sample) pushed to Marketing Cloud · journey Email-only → SMS">Push “SMS-ready” segment to Marketing Cloud</button><p>Same Data 360 segments, no CSV in between.</p></div>
    </div>`;
  }
  function dashANA(o = {}) {
    const r = P(D.retentionRate(ST.brand, 17), 1);
    return `<div class="app">${tnHead("Semantic Models › Guest Retention")}
      ${dashHead("Stop rebuilding the same model")}
      <div class="kpis">${kpi("Semantic models", "1 shared", "vs a model per report")}${kpi("Certified metrics", "12", "owned by Analytics")}${kpi("Dashboards built this week", "3", "on the same model")}</div>
      <div class="card big"><small>One definition of EFT Retention, used by three dashboards</small>
        <div class="onedef"><div class="def"><code>EFT Retention Rate</code><span>= 1 − EFT cancels ÷ EFT active, by month · certified</span></div>
        <div class="def-use">${["Salon Retention Command Center · Marketing", "Membership P&amp;L · Finance", "Salon Daily · Salon ops"].map((t, k) => `<div class="use" style="--i:${k}"><small>${t}</small><b>${r}</b><em>Nov 2026</em></div>`).join("")}</div></div></div>
      <div class="lin-strip" data-tap="lineage">${["Sunlync", "Fabric", "Data 360 DMO", "Semantic Model", "Metric", "Dashboard"].map((t, k) => `<span style="--i:${k}">${t}</span>`).join("<i>→</i>")}</div>
      <div class="dfoot"><p>Define “Lapsed Guest” once. Marketing, finance and salon ops all use the same number, and the same Data 360 permissions protect it.</p></div>
    </div>`;
  }
  function dashOPS(o = {}) {
    const s = D.salonByLabel(ST.salon) || D.salons[0]; const row = D.salonRow(s.salon_id, 17);
    const hm = D.heatmap(s.salon_id); const today = Math.round(hm[1].reduce((a, b) => a + b, 0) * 1.6);
    const opts = ["Louisville · Middletown", "Louisville · Highlands", "Lexington · Hamburg", "Cincinnati · Kenwood", "Indianapolis · Carmel", "Nashville · Franklin", "Tampa · Brandon"].map((l) => `<option ${l === ST.salon ? "selected" : ""}>${l}</option>`).join("");
    const usage = s.equipment.map((e, k) => ({ e, u: Math.round(38 + ((parseInt(s.salon_id.slice(-3), 10) * (k + 3)) % 47)) }));
    return `<div class="app">${tnHead("Dashboards › Salon Daily")}
      <div class="dh"><b>What do I do at my salon today?</b><label class="flt hl">Salon <select data-act="salon">${opts}</select></label><span class="flt">${brandChip(s.brand)} ${s.ownership}</span></div>
      <div class="kpis">${kpi("Active EFT members", K(row.eft_active), "Nov 2026")}${kpi("At risk · 30 / 60 / 90 days", [0.034, 0.052, 0.071].map((f) => Math.round(row.eft_active * f)).join(" / "), "no visit in window")}${kpi("Today's projected visits", String(today), "Tuesday")}</div>
      <div class="dgrid">
        <div class="card big"><small>Visits by hour · low-traffic windows highlighted</small>${Ch.heat(D.DAYS, D.HOURS, hm, { low: (ri, ci, v, f) => f < 0.22 && ri < 5 })}</div>
        <div class="card"><small>Equipment at this salon</small><ul class="eq">${usage.map((x) => `<li><span>${x.e}</span><i style="--w:${x.u}%"></i><b>${x.u}%</b></li>`).join("")}</ul><p class="muted">Market the equipment each salon actually has.</p></div>
      </div>
      <div class="dfoot"><button class="btn gold" data-tap="slow" data-act="toast" data-msg="Capacity offer scheduled: $5 off Tue–Thu 2–4pm at ${esc(s.label)} · free for VIPs · via Flow + Marketing Cloud">Send $5 off when we're slow</button><button class="btn ghost" data-act="toast" data-msg="SMS drafted to ${K(Math.round(row.eft_active * 0.46))} opted-in members at ${esc(s.label)}: “The new red light bed is here.”">Text members about the new red light bed</button></div>
    </div>`;
  }
  function dashIT(o = {}) {
    return `<div class="app">${tnHead("Admin › Data access")}
      <div class="dh"><b>Is it governed, and does it touch production?</b></div>
      <div class="kpis">${kpi("Copies of data created", "0", "reads in place", "ok")}${kpi("Queries hitting live Azure SQL", "0", "reads go to Fabric Delta / curated views", "ok")}${kpi("Permission model", "Data 360 + sharing", "same as your CRM data")}</div>
      <div class="card big"><small>Data flow</small><div class="flowmini">${["Sunlync · Azure SQL", "Fabric OneLake<br><em>curated Delta</em>", "Data 360<br><em>zero copy federation</em>", "Tableau Semantics", "Tableau Next · Concierge"].map((t, k) => `<span style="--i:${k}">${t}</span>`).join("<i>→</i>")}</div></div>
      <div class="dfoot"><p>Tableau Next reads Data 360 objects where they are. Zero copy federation from OneLake into Data 360 is generally available, so heavy analysis hits curated Fabric tables, not your production databases.</p><span class="badge-open">Open by design: Tableau Next MCP lets your preferred AI assistant query the same governed semantics.</span></div>
    </div>`;
  }

  /* ================================================================ 5.x Concierge */
  const QS = [
    "Which 10 salons lost the most EFT members last month?",
    "How many tanner-only guests visited 4+ times in 60 days but never tried spa?",
    "What's our SMS opt-in pace vs. the 500K goal?",
    "Which salons are slowest Tuesday afternoons?",
    "Do app users retain better than non-app users?",
    "Compare Wellness City to Sun Tan City on spa revenue per member.",
  ];
  function q1Answer(compact) {
    const top = D.eftNetBySalon(17).sort((a, b) => a.net - b.net).slice(0, 10);
    const fr = top.filter((x) => x.s.ownership === "Franchise"); const regs = new Set(fr.map((x) => x.s.region)); const dt = top.filter((x) => x.downtime).length;
    const frTop = top.slice(0, 7).filter((x) => x.s.ownership === "Franchise");
    const sum = `Net EFT loss is concentrated in ${frTop.length} franchise salons in ${new Set(frTop.map((x) => x.s.region.split("-")[1])).size} regions (${[...new Set(frTop.map((x) => x.s.city))].join(" and ")}); ${dt} of the 10 had equipment downtime logged.`;
    return `<div class="ans"><p>${sum}</p>${Ch.hbar(top.slice(0, compact ? 6 : 10).map((x) => ({ label: x.s.label, value: x.net, text: x.net + (x.downtime ? "  · downtime logged" : ""), cls: "neg" })), { w: 460, rowH: compact ? 18 : 21, padL: 160 })}</div>`;
  }
  function answer(i) {
    const S = D.segments;
    if (i === 0) return { body: q1Answer(false), how: [["Semantic model", "Guest Retention"], ["Metric", "EFT Net Change"], ["Filter", "Month = Nov 2026"], ["Group by", "Salon"], ["Joined", "Equipment downtime log (Visit + Salon)"]] };
    if (i === 1) return { body: `<div class="ans"><div class="big-n">${S.tanner_only_4plus_no_spa.toLocaleString()}</div><p>Tanner-only guests with 4+ visits in the last 60 days and no spa visit, ever.</p>${Ch.vbar([{ label: "Sun Tan City", values: [{ v: 17260, text: "17,260", cls: "stc" }] }, { label: "Wellness City", values: [{ v: 1160, text: "1,160", cls: "wc" }] }], { w: 360, h: 150 })}<button class="btn sm gold" data-act="toast" data-msg="Segment “Spa trial” (18,420 guests, sample) created in Data 360 · ready for Marketing Cloud">Create “Spa trial” segment</button></div>`, how: [["Semantic model", "Guest Retention"], ["Business term", "Tanner-only"], ["Field", "Visit Count (60d) ≥ 4"], ["Filter", "Spa Visits (lifetime) = 0"], ["Group by", "Brand"]] };
    if (i === 2) {
      const v = S.sms_optin.values; const perWeek = Math.round((v[5] - v[4]) / 4.35); const need = Math.round((S.sms_optin.goal - v[5]) / 30);
      return { body: `<div class="ans"><p>${K(v[5])} SMS opt-ins today, up ${K(v[5] - v[0])} since June. At the current pace (~${K(perWeek)}/week), you'd reach 500K in about ${Math.ceil((S.sms_optin.goal - v[5]) / perWeek)} weeks. To hit it by June 30, 2027, you need ~${K(need)}/week.</p>${Ch.line(S.sms_optin.months, [{ values: v, cls: "c1", area: true }], { goal: 500000, goalLabel: "500K goal", w: 460, h: 170 })}</div>`, how: [["Semantic model", "Guest Retention"], ["Metric", "SMS Opt-ins (cumulative)"], ["Source", "Consent · Marketing Cloud"], ["Filter", "Jun–Nov 2026"]] };
    }
    if (i === 3) {
      const rows = D.salons.map((s) => { const h = D.heatmap(s.salon_id)[1]; return { s, v: (h[6] + h[7] + h[8]) / 3 }; }).sort((a, b) => a.v - b.v).slice(0, 6);
      return { body: `<div class="ans"><p>Tuesday 2–4pm is the slowest window network-wide. These salons are lowest (avg visits per hour, last 8 Tuesdays).</p>${Ch.hbar(rows.map((r) => ({ label: r.s.label, value: r.v, text: r.v.toFixed(1) })), { w: 460, rowH: 21, padL: 160 })}<button class="btn sm gold" data-act="toast" data-msg="Capacity offer scheduled for 6 salons, Tue 2–4pm · VIPs free">Schedule capacity offer</button></div>`, how: [["Semantic model", "Guest Retention"], ["Metric", "Visits per hour"], ["Filter", "Day = Tuesday · Hour 14–16"], ["Group by", "Salon"]] };
    }
    if (i === 4) {
      const app = [100, 94, 90, 87, 84, 82, 80, 78, 76, 75, 73, 72, 71], non = [100, 90, 83, 78, 74, 70, 67, 64, 61, 59, 57, 55, 53];
      return { body: `<div class="ans"><p>App users retain longer at every month mark (sample): 71% are still EFT members after 12 months, vs 53% for non-app users.</p>${Ch.line(app.map((_, k) => "M" + k), [{ values: app, cls: "c1", label: "App users" }, { values: non, cls: "c2", label: "Non-app" }], { min: 40, max: 100, w: 460, h: 180, yfmt: (v) => Math.round(v) + "%" })}</div>`, how: [["Semantic model", "Guest Retention"], ["Metric", "EFT Retention (cohort)"], ["Field", "App User (Y/N)"], ["Group by", "Months since join"]] };
    }
    const bc = D.brandCompare();
    return { body: `<div class="ans"><p>Wellness City earns about ${(bc[1].spaPerMember / bc[0].spaPerMember).toFixed(1)}× more spa revenue per member than Sun Tan City (Nov 2026, sample), with ${bc[1].retention}% vs ${bc[0].retention}% monthly EFT retention.</p>${Ch.vbar([{ label: "Sun Tan City", values: [{ v: bc[0].spaPerMember, text: "$" + bc[0].spaPerMember.toFixed(2), cls: "stc" }] }, { label: "Wellness City", values: [{ v: bc[1].spaPerMember, text: "$" + bc[1].spaPerMember.toFixed(2), cls: "wc" }] }], { w: 360, h: 160 })}</div>`, how: [["Semantic model", "Guest Retention"], ["Metric", "Spa Revenue per Member"], ["Filter", "Month = Nov 2026"], ["Group by", "Brand"]] };
  }
  function concierge(o = {}) {
    const q = o.q, ph = o.phase || "idle";
    let thread = "";
    if (q != null) {
      thread += `<div class="cm u"><span>${esc(o.typed != null ? o.typed : QS[q])}</span></div>`;
      if (ph === "think") thread += `<div class="cm a"><div class="shim"><i></i><i></i><i></i></div><small>Reading Guest Retention semantics…</small></div>`;
      if (ph === "done") { const a = answer(q); thread += `<div class="cm a">${a.body}<details class="how" ${o.expanded ? "open" : ""}><summary data-tap="how">How I got this</summary><dl>${a.how.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl></details></div>`; }
    } else thread = `<div class="cm a intro"><b>Concierge</b><p>Ask it like you'd ask your best analyst. Every answer comes from the Guest Retention semantic model, so everyone gets the same number.</p></div>`;
    return `<div class="app">${tnHead("Concierge")}
      <div class="conc"><div class="thread">${thread}</div>
        <div class="chips">${QS.map((t, k) => `<button class="chip${q === k ? " on" : ""}" data-q="${k}" data-tap="q${k}">${esc(t)}</button>`).join("")}</div>
        <div class="cin"><span>Ask about guests, salons, memberships…</span>${ICON.send}</div>
        <p class="cnote">Answers come from your governed semantic model, so everyone gets the same number. No per-question capacity to size.</p></div>
    </div>`;
  }

  /* ================================================================ 6.1 Microsoft Teams loop */
  function slack(o = {}) {
    const s = o.stage || 0;
    const loop = ["See", "Ask", "Act"].map((t, k) => `<span class="${s > k ? "done" : s === k ? "cur" : ""}">${k + 1} · ${t}</span>`).join("");
    const rail = [["Activity", "A"], ["Chat", "C"], ["Teams", "T", 1], ["Calendar", "Ca"], ["Apps", "+"]].map(([l, i, on]) => `<span class="${on ? "on" : ""}"><i>${i}</i>${l}</span>`).join("");
    const tb = `<span class="bot tb">${ICON.chart || "TN"}</span>`;
    return `<div class="app slk tms">
      <div class="tms-rail">${rail}</div>
      <div class="slk-side"><b>Marketing</b><span class="on">Insights</span><span>Salon Ops</span><span>Analytics</span><span>Leadership</span><small>Apps</small><span>Tableau</span></div>
      <div class="slk-main"><div class="slk-top"><span class="tms-h">Insights</span><span class="tms-tabs"><u class="on">Posts</u><u>Tableau Next</u></span><span class="badge-ill">Illustrative UI</span><span class="loop">${loop}</span></div>
        <div class="slk-feed">
          ${s >= 2 ? "" : `<div class="tms-post"><div class="slk-m">${tb}<div><b>Tableau</b> <small>Mon 8:00 AM · weekly metrics digest</small>
            ${s === 0 ? `<div class="digest"><div><small>SMS opt-ins this week</small><b>+5.9K</b><em>210.4K total</em></div><div><small>Top EFT growth</small><b>Louisville</b><em>Middletown salon</em></div><div><small>At-risk segment</small><b>EFT · no visit 30d</b><em>2,190 guests</em></div></div>
            <button class="btn xs ghost">Open in Tableau Next</button>` : `<p class="tms-mini">SMS opt-ins +5.9K · at-risk EFT segment 2,190 guests</p>`}</div></div></div>`}
          <div class="tms-post alert"><div class="slk-m alert">${tb}<div><b>Tableau</b> <small>Mon 9:12 AM · metric alert</small><p>⚠ <b>EFT churn at 12 salons up 2.1 pts WoW</b> · mostly franchise salons in Cincinnati and Indianapolis.</p></div></div>
            ${s >= 1 ? `<div class="slk-th"><div class="slk-m"><span class="ava sm">VP</span><div><b>VP Marketing</b> <small>9:14 AM</small><p>Why?</p></div></div>
            <div class="slk-m"><span class="bot ag">TA</span><div><b>Tableau Agent</b> <small>9:14 AM · grounded in Guest Retention</small><p>4 of the 12 logged UV-bed downtime this month, and those guests' visits fell 31% before they cancelled. 1,284 lapsed EFT guests are reachable by SMS.</p>${s === 1 ? `<button class="btn xs gold" data-tap="act">Run winback action (Salesforce Flow)</button>` : ""}</div></div></div>` : ""}
            <div class="tms-reply">${s === 0 ? `<button class="btn xs" data-tap="why">Reply: “Why?”</button>` : `<span>Reply</span>`}</div></div>
          ${s >= 2 ? `<div class="slk-ok">${ICON.check} <div><b>Winback segment activated</b><span>1,284 guests → Marketing Cloud journey “Lapsed / Winback” · consent respected · no CSV</span></div></div>` : ""}
        </div>
        <div class="slk-in">Start a post in Insights</div></div>
    </div>`;
  }

  return { ST, inventory, profile, builder, BUILD, cum, dashCMO, dashVPM, dashANA, dashOPS, dashIT, concierge, QS, answer, slack };
})();
