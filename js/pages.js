/* Full-width pages: hero, why now, architecture, side by side, next steps. */
window.Pages = (function () {
  const D = window.GD, B = D.brand, Ch = window.Charts, esc = Ch.esc, K = Ch.fmtK;

  const SOURCES = [
    ["Microsoft Fabric Community · Power BI Q&A retirement reminder (Sep 10, 2026)", "https://community.fabric.microsoft.com/blog/fbc_pbiupdatesblog/power-bi-qa-retirement-reminder-february-2027-timeline-update/5365841"],
    ["Microsoft Learn · What's new in Power BI, November 2026", "https://learn.microsoft.com/en-us/power-bi/fundamentals/whats-new"],
    ["Microsoft Learn · Power BI Premium to Fabric migration overview", "https://learn.microsoft.com/en-us/power-bi/support/premium-migration-overview"],
    ["Tableau Next product page", "https://www.tableau.com/products/tableau-next"],
    ["Tableau Next overview (Help)", "https://help.tableau.com/current/tableau-next/en-us/tableau_next_overview.htm"],
    ["Salesforce · Zero Copy File Federation with Microsoft Fabric OneLake", "https://www.salesforce.com/blog/activate-microsoft-fabric-onelake-data-salesforce-data-360-zero-copy/"],
  ];
  const link = (s) => `<a href="${s[1]}" target="_blank" rel="noopener">${esc(s[0])}</a>`;

  /* ---------------------------------------------------------------- hero */
  function hero(ctx) {
    const M = D.monthly("All");
    const ret = M.map((m) => 1 - m.eft_cancel / m.eft_active);
    const regions = ["KY-Louisville", "KY-Lexington", "OH-Cincinnati", "IN-Indy", "TN-Nashville", "FL-Tampa"].map((r) => {
      const ss = D.salons.filter((s) => s.region === r); const rows = D.eftNetBySalon(17).filter((x) => x.s.region === r);
      const rr = 1 - rows.reduce((a, x) => a + x.cancel, 0) / rows.reduce((a, x) => a + x.active, 0);
      return { r: r.split("-")[1], st: r.split("-")[0], n: ss.length, rr };
    });
    const people = D.personas.map((p) => `<div class="pc" style="--pc:${p.color}"><span class="pc-a">${p.initials}</span><div><b>${esc(p.chip)}</b><small>${esc(p.role)}</small><em>${esc(p.org)}</em></div><p><span>The question</span>${esc(p.question)}</p></div>`).join("");
    const chapters = ctx.chapters.filter((c) => c.n);
    const journey = `<div class="jm" style="--cols:${chapters.length}">
      <div class="jm-h"><span></span>${chapters.map((c) => `<a class="jm-c" data-go="${c.id}"><b>${c.n}</b><small>${esc(c.title)}</small></a>`).join("")}</div>
      ${D.personas.map((p) => `<div class="jm-r"><span class="jm-p" style="--pc:${p.color}"><i>${p.initials}</i>${esc(p.chip)}</span>${chapters.map((c) => {
        const st = ctx.steps.filter((s) => s.act === c.id && (s.persona === p.id));
        return `<span class="jm-cell">${st.map((s) => `<a class="jm-s${s.short ? " star" : ""}" data-go="${s.id}" style="--pc:${p.color}">${esc(s.pill || s.title)}</a>`).join("")}</span>`;
      }).join("")}</div>`).join("")}</div>`;
    return `<div class="hero">
      <section class="hz">
        <div class="hz-bg" aria-hidden="true"><i class="sun"></i><i class="ray r1"></i><i class="ray r2"></i></div>
        <div class="hz-l">
          <img class="hz-logo" src="${B.logoWhite}" alt="Glow Brands"/>
          <div class="eyebrow">${esc(D.meta.eyebrow)} · From Data 360 to Dashboard</div>
          <h1>You unified the data.<br><span>Now let it answer back.</span></h1>
          <p class="lede">${esc(D.meta.subtitle)}</p>
          <div class="hz-cta">
            <button class="btn gold lg" data-path="short">★ Short path <small>${esc(B.shortLabel)}</small></button>
            <button class="btn ghost-l lg" data-path="full">Full run <small>${esc(B.fullLabel)}</small></button>
          </div>
          <div class="hz-links"><a data-go="3.1">▶ Watch a dashboard get built</a><a data-go="7.1">See the architecture →</a></div>
        </div>
        <div class="hz-r" aria-hidden="true">
          <div class="stack">
            <div class="sc s1"><small>EFT retention · monthly</small><b>${Ch.pct(ret[17], 1)}</b>${Ch.line(M.map((m) => m.label), [{ values: ret.map((v) => v * 100), cls: "c1", area: true }], { w: 300, h: 110, min: 90, max: 96, yfmt: (v) => v.toFixed(0) + "%" })}</div>
            <div class="sc s2"><small>Salons by region · EFT retention</small><div class="tilemap">${regions.map((x) => `<span style="--f:${((x.rr - 0.9) / 0.05).toFixed(2)}"><b>${x.st}</b>${x.r}<em>${Ch.pct(x.rr, 1)}</em></span>`).join("")}</div></div>
            <div class="sc s3"><small>SMS opt-ins vs 500K goal</small>${Ch.gauge(D.segments.sms_optin.values[5], 500000, { text: K(D.segments.sms_optin.values[5]) })}</div>
            <div class="bub">“Which salons lost the most EFT members last month?”</div>
          </div>
        </div>
      </section>
      <section class="proof">${D.meta.stats.map((s, i) => `<div class="pr"><b data-count="${s.v}" data-fmt="${s.fmt}">${s.fmt}</b><span>${esc(s.l)}</span><small>${esc(s.s)}</small></div>`).join("")}
        <div class="pr brands"><img src="${B.brands["Sun Tan City"].logo}" alt="Sun Tan City"/><img src="${B.brands["Wellness City"].logo}" alt="Wellness City"/><small>Data and dashboards in this demo cover Sun Tan City and Wellness City</small></div></section>
      <section class="photos" aria-hidden="true"><img src="assets/img/stc-suite.jpg" alt=""/><img src="assets/img/wc-panel.jpg" alt=""/><img src="assets/img/stc-guest.jpg" alt=""/><img src="assets/img/wc-cryo.jpg" alt=""/><img src="assets/img/wc-redlight-face.jpg" alt=""/></section>
      <section class="cast"><h4>Meet the people in the story</h4><div class="pcs">${people}</div></section>
      <div class="legend-bar">${esc(B.legend)}</div>
      <section class="journey"><h4>The demo journey <span>★ = Short path · click any stop to jump in</span></h4>${journey}</section>
    </div>`;
  }

  /* ---------------------------------------------------------------- why now (brief v2 §4.2) */
  const TL = [
    { d: "Mar 2024", t: "Microsoft announces Power BI Premium (P SKU) retirement; capacity moves to Fabric F SKUs" },
    { d: "Apr 2025", t: "Power BI Pro goes from $10 to $14 per user per month; Premium Per User goes from $20 to $24" },
    { d: "Dec 2025", t: "Microsoft announces Power BI Q&A deprecation" },
    { d: "Sep 2026", t: "Q&A retirement moved to Feb 2027; Copilot opened to F2+ capacities" },
    { d: "Nov 2026 · Ignite", t: "Standalone Power BI Copilot retirement announced; “Copilot in Power BI and Fabric” (powered by Fabric IQ) is the replacement, still in preview", next: 1 },
    { d: "End of Jan 2027", t: "Standalone Power BI Copilot (web, Teams, mobile) and app-scoped Copilot end", next: 1 },
    { d: "Feb 2027", t: "Q&A stops working; Q&A visuals show errors", next: 1 },
  ];
  function whyNow() {
    return `<div class="page why">
      <div class="pg-k">Chapter 1 · Why now · The clock is ticking on Q&amp;A</div>
      <h2>Power BI is becoming part of Fabric. Its AI is moving into Microsoft Copilot.</h2>
      <p class="lede">Over the last two years Microsoft has changed how it packages and sells Power BI. Power BI Premium capacity is being retired and replaced by Microsoft Fabric capacity, billed through Azure. Now Power BI's built-in AI is changing too. The standalone Power BI Copilot and Q&amp;A are both being retired in early 2027. Their replacement, Microsoft Copilot grounded in “Fabric IQ,” needs paid Fabric capacity and draws down usage. Your team will redo its natural-language analytics in Q1 either way. It's a natural moment to decide where your business definitions should live.</p>
      <div class="tl7">
        <div class="tl7-band"><span>Next 90 days</span></div>
        <div class="tl7-line"></div>
        ${TL.map((n, i) => `<div class="tn${n.next ? " next" : ""}" style="--i:${i}"><i></i><b>${esc(n.d)}</b><p>${esc(n.t)}</p></div>`).join("")}
      </div>
      <div class="why-grid">
        <div class="callout"><h4>What changes for your team</h4><ul>
          <li>Natural-language Q&amp;A was included with Power BI licenses. Its replacement needs paid Fabric capacity (F2 or higher).</li>
          <li>Usage draws down capacity, so heavy question days cost more. Microsoft is also introducing usage-based “Copilot Credits.”</li>
          <li>The “ask your data” experience moves out of Power BI and into Microsoft Copilot, so Q&amp;A visuals and Copilot setups get rebuilt.</li>
          <li>Microsoft's direction makes Fabric IQ, built on Power BI semantic models, the place where AI learns your business definitions. Your guest profiles, consent and segments already live in Data 360.</li></ul></div>
        <div class="why-side"><div class="quote">“We are in a weird transition. The metrics are currently not working.”<span>Glow Brands leadership, May 2026 workshop</span></div>
          <div class="decide"><small>The decision</small><b>Where should your business definitions live?</b><p>Next to the unified guest, consent and segments you already built in Data 360, or rebuilt again in another model.</p><button class="btn gold" data-go="2.1">See what you already built →</button></div></div>
      </div>
      <div class="srcs"><span>Sources:</span>${SOURCES.slice(0, 3).map(link).join(" · ")}</div>
    </div>`;
  }

  /* ---------------------------------------------------------------- architecture */
  function arch(state, transition) {
    const today = state === "today";
    const box = (id, x, y, w, h, l, s, cls = "") => `<g class="ab ${cls}" data-ab="${id}" transform="translate(${x},${y})"><rect width="${w}" height="${h}" rx="9"/><text x="${w / 2}" y="${s ? h / 2 - 2 : h / 2 + 5}" text-anchor="middle" class="l">${l}</text>${s ? `<text x="${w / 2}" y="${h / 2 + 15}" text-anchor="middle" class="s">${s}</text>` : ""}</g>`;
    const ln = (d, cls = "") => `<path class="al ${cls}" d="${d}"/>`;
    let svg;
    if (today) {
      svg = `${box("s1", 20, 40, 180, 44, "Sunlync DB1 / DB2", "POS", "src")}${box("s2", 20, 100, 180, 44, "PROD-STCOnline", "Azure SQL", "src")}${box("s3", 20, 160, 180, 44, "PROD-SPOT", "Azure SQL", "src")}${box("s4", 20, 220, 180, 44, "PROD-STCClientHub", "Azure SQL", "src")}
        ${box("fab", 280, 110, 220, 74, "Microsoft Fabric / OneLake", "SalesforceLakehouse", "fab")}
        ${box("pbi", 590, 90, 220, 60, "Power BI reports", "own semantic models (DAX)", "pbi")}
        ${box("d360", 590, 230, 220, 60, "Data 360", "unified guest profile", "d360")}
        ${box("mc", 880, 230, 200, 60, "Marketing Cloud", "journeys", "mc")}
        ${box("ing", 280, 310, 220, 44, "SF_Master_Clients", "Ingestion API · daily", "ing")}
        ${ln("M200 62 C240 62 240 147 280 147")}${ln("M200 122 C240 122 240 147 280 147")}${ln("M200 182 C240 182 240 147 280 147")}${ln("M200 242 C240 242 240 147 280 147")}
        ${ln("M500 140 C545 140 545 120 590 120")}${ln("M500 160 C545 160 545 250 590 250")}${ln("M810 260 L880 260")}${ln("M200 242 C240 242 240 332 280 332")}${ln("M500 332 C545 332 545 272 590 272")}
        <g class="aco warn" transform="translate(590,14)"><rect width="370" height="46" rx="8"/><text x="12" y="19">Two places define the business.</text><text x="12" y="36" class="s">Power BI models live apart from Data 360's unified profile.</text></g>
        <g class="aco red" transform="translate(840,103)"><rect width="200" height="34" rx="17"/><text x="100" y="22" text-anchor="middle">Q&amp;A retiring Feb 2027</text></g>`;
    } else {
      svg = `${box("s1", 20, 30, 190, 50, "Sunlync / Azure SQL", "", "src")}
        ${box("fab", 20, 120, 190, 60, "Fabric OneLake", "curated Delta tables", "fab")}
        ${box("d360", 350, 100, 390, 100, "Data 360", "Unified Individual · Membership · Visit · Salon DMOs · Consent", "d360 big")}
        ${box("sem", 385, 240, 320, 56, "Tableau Semantics", "one shared semantic model", "sem")}
        ${box("dash", 40, 350, 230, 56, "Tableau Next dashboards", "", "exp")}${box("conc", 300, 350, 200, 56, "Concierge Q&amp;A", "", "exp")}${box("slk", 530, 350, 200, 56, "Teams + Flows", "", "exp")}${box("mcs", 760, 350, 260, 56, "Marketing Cloud segments", "", "exp")}
        ${box("pbi", 860, 120, 220, 60, "Power BI (optional)", "keeps running in transition", "pbi" + (transition ? " hl" : " soft"))}
        ${ln("M115 80 L115 120")}${ln("M210 150 L350 150", "zc")}<text x="280" y="138" text-anchor="middle" class="alt">zero copy</text><text x="280" y="172" text-anchor="middle" class="alt">federation (GA)</text>
        ${ln("M545 200 L545 240")}${ln("M455 296 C455 325 155 325 155 350")}${ln("M525 296 L400 350")}${ln("M565 296 L630 350")}${ln("M645 296 C645 325 890 325 890 350")}
        ${ln("M740 150 L860 150", "share" + (transition ? " hl" : ""))}<text x="800" y="138" text-anchor="middle" class="alt">OneLake sharing</text><text x="800" y="172" text-anchor="middle" class="alt">(preview)</text>
        <g class="aco ok" transform="translate(810,8)"><rect width="270" height="86" rx="8"/><text x="12" y="20">✓ Reads in place: no copy.</text><text x="12" y="40">✓ One definition of every metric.</text><text x="12" y="60">✓ Same permissions as Data 360.</text><text x="12" y="80">✓ Power BI can keep running.</text></g>`;
    }
    return `<div class="page arch">
      <div class="pg-k">Chapter 7 · The layer underneath</div>
      <div class="arch-h"><h2>${transition ? "No rip-and-replace. Power BI keeps running while you move." : "Same Fabric lakehouse. Analytics where the unified guest lives."}</h2>
        <div class="seg big"><button data-arch="today" class="${today ? "on" : ""}">Today</button><button data-arch="next" class="${today ? "" : "on"}">With Tableau Next</button></div></div>
      <p class="lede">${today ? "Today, Power BI models live apart from Data 360's unified profile, so two places define the business. Toggle to see the same systems with Tableau Next on Data 360." : transition ? "Keep Fabric as your lakehouse. Data 360 → OneLake sharing (preview) keeps Power BI fed during the transition, so reports don't break while teams move to the shared semantic model." : "Keep Fabric as your lakehouse. Zero copy federation brings curated Delta tables into Data 360, and one shared semantic model powers dashboards, Concierge, Teams, Flows and Marketing Cloud."}</p>
      <div class="arch-c"><svg viewBox="0 0 1100 420" class="arch-svg ${today ? "today" : "next"}">${svg}</svg></div>
      ${transition ? `<div class="trans"><div><b>Weeks 1–2</b><span>Pilot on existing Data 360: two dashboards, Concierge on.</span></div><div><b>Q1</b><span>Shared semantic model becomes the source of truth for EFT retention and journeys.</span></div><div><b>Ongoing</b><span>Power BI reports that still matter keep reading OneLake. Retire them on your schedule.</span></div></div>` : ""}
    </div>`;
  }

  /* ---------------------------------------------------------------- side by side (brief §4.9 + v2) */
  const CMP = [
    ["Where the data model lives", "Power BI semantic models (DAX), separate from Data 360", "Tableau Semantics, built into Data 360"],
    ["Natural-language questions", "Q&A retires Feb 2027; standalone Copilot ends Jan 2027; replacement is Microsoft Copilot + Fabric IQ (preview) on paid capacity (F2+)", "Concierge, grounded in your semantic model, with “how I got this” transparency"],
    ["Cost behavior for AI questions", "Draws down Fabric capacity; more questions use more capacity; usage-based Copilot Credits being introduced", "Predictable; confirm packaging with your Salesforce team"],
    ["Where the “AI business context” lives", "Fabric IQ: Power BI semantic models + OneLake", "Tableau Semantics in Data 360, next to the unified guest, consent and segments", "hl"],
    ["Unified guest profile", "Rebuilt or imported per model", "Native: the Data 360 Unified Individual"],
    ["Taking action", "Mostly outside the report", "Dashboard actions via Salesforce Flow; Microsoft Teams; Marketing Cloud segments"],
    ["Governance", "Power BI workspace permissions", "Data 360 and Salesforce permissions, same as your CRM data"],
    ["Works with your Microsoft stack", "Native", "Zero copy from OneLake (GA); Data 360 → OneLake sharing (preview)"],
    ["Open to AI assistants", "Fabric IQ MCP Server; ChatGPT and Claude connectors (preview)", "Tableau Next MCP (query governed semantics from tools like Claude)"],
  ];
  function compare() {
    return `<div class="page cmp">
      <div class="pg-k">Chapter 8 · Side by side</div>
      <h2>Different starting points. One is already where your guest data lives.</h2>
      <p class="lede">A fair look at both. Power BI can keep running during a transition; the question is where your business definitions and AI context should live.</p>
      <div class="cmp-t"><table><thead><tr><th></th><th>Power BI <small>(after Feb 2027)</small></th><th class="tn">Tableau Next on Data 360</th></tr></thead>
        <tbody>${CMP.map((r, i) => `<tr class="${r[3] || ""}" style="--i:${i}"><th>${esc(r[0])}${r[3] ? ' <span class="new">Key decision</span>' : ""}</th><td>${esc(r[1])}</td><td class="tn">${esc(r[2])}</td></tr>`).join("")}</tbody></table></div>
      <p class="fn">Based on public Microsoft documentation as of Nov 2026 and Salesforce documentation as of Nov 2026. Features evolve; confirm details for your environment.</p>
    </div>`;
  }

  /* ---------------------------------------------------------------- next steps (brief §4.10) */
  function close(ctx) {
    const full = ctx.path === "full";
    const seen = ctx.steps.filter((s) => s.act !== "hero" && s.act !== "close" && (full || s.short));
    const mail = `mailto:${D.meta.ctaEmail}?cc=${D.meta.ctaCc}&subject=${encodeURIComponent(D.meta.ctaSubject)}`;
    return `<div class="page close">
      <div class="pg-k">Next steps · ${full ? "Full run recap" : "Short path recap"} · ${seen.length} stops</div>
      <div class="close-q">“We are not a stagnant or fearful org. We will try anything.”<span>Glow Brands leadership, May 2026 workshop</span></div>
      <h2>Let's prove it on your data, not ours.</h2>
      <p class="lede">A two-week path to your first live dashboards, on the Data 360 work you've already done.</p>
      <div class="pilot">${[
        ["Days 1–2", "Connect", "Enable Tableau Next on your existing Data 360. Confirm the DMOs already mapped (SF_Master_Clients → Individual, Contact Point Email/Phone, membership statuses)."],
        ["Days 3–5", "Model", "Build one shared semantic model: guest, membership, visit, salon. Agree on definitions of EFT Retention, Lapsed Guest and Tanner-only."],
        ["Days 6–8", "Build", "Ship two dashboards: Salon Retention Command Center and Priority Journey Scorecard. Turn on Concierge."],
        ["Days 9–10", "Share and decide", "Teams digests to marketing, a side-by-side with the Power BI equivalent, and a cost comparison before your Microsoft renewal."],
      ].map((c, i) => `<div class="pl" style="--i:${i}"><small>${c[0]}</small><b>${c[1]}</b><p>${c[2]}</p></div>`).join("")}</div>
      <div class="close-grid">
        <div class="succ"><h4>Success criteria</h4>${["First dashboard in under a day", "One shared EFT retention definition", "5 business questions answered in plain English", "0 new pipelines"].map((t) => `<label><span>✓</span>${t}</label>`).join("")}</div>
        <div class="recap"><h4>What you saw</h4><ul>${seen.map((s) => `<li><a data-go="${s.id}"><span>${s.id}</span>${esc(s.title)}</a></li>`).join("")}</ul></div>
        <div class="cta"><img src="${B.logo}" alt="Glow Brands" class="cta-logo"/><a class="btn gold lg" href="${mail}">Book a 30-minute working session</a><button class="btn ghost lg" data-act="copylink">Send this to my analytics team</button><small>Copies a link to this site</small><button class="btn ghost sm" data-go="team">Meet your Salesforce team →</button></div>
      </div>
      <div class="srcs"><span>Sources:</span>${SOURCES.map(link).join(" · ")}</div>
      <p class="fn">${esc(D.meta.disclaimer)}</p>
    </div>`;
  }

  /* ---------------------------------------------------------------- your Salesforce team */
  function team() {
    const mailAll = `mailto:${D.team.map((p) => p.email).join(",")}?subject=${encodeURIComponent(D.meta.ctaSubject)}`;
    const card = (p, i) => `<div class="tm" style="--i:${i}">
        <div class="tm-ph"><img src="${p.photo}" alt="${esc(p.name)}" onerror="this.remove()"/><span>${esc(p.initials)}</span></div>
        <small>${esc(p.role)}</small><h3>${esc(p.name)}</h3><p class="tm-t">${esc(p.title)} · Salesforce</p>
        <a class="tm-mail" href="mailto:${p.email}?subject=${encodeURIComponent(D.meta.ctaSubject)}">${esc(p.email)}</a>
        <div class="tm-act"><a class="btn gold" href="mailto:${p.email}?subject=${encodeURIComponent(D.meta.ctaSubject)}">Email ${esc(p.name.split(" ")[0])}</a><button class="btn ghost" data-act="copy" data-copy="${p.email}">Copy email</button></div>
      </div>`;
    return `<div class="page teampg">
      <div class="pg-k">Next steps · Your Salesforce team</div>
      <h2>The people behind this demo.</h2>
      <p class="lede">Questions about anything you saw, or ready to map your two-week pilot? Reach out directly.</p>
      <div class="tm-grid">${D.team.map(card).join("")}</div>
      <div class="tm-cta"><img src="${B.logo}" alt="Glow Brands" class="tm-logo"/><div><b>Let's prove it on your data, not ours.</b><span>A 30-minute working session to scope the two-week pilot.</span></div><a class="btn gold lg" href="${mailAll}">Book a working session</a><button class="btn ghost" data-go="hero">← Back to start</button></div>
      <p class="fn">${esc(D.meta.disclaimer)}</p>
    </div>`;
  }

  return { hero, whyNow, arch, compare, close, team, SOURCES };
})();
