/* Storyboard: chapters and steps. short:true marks Short path stops.
   Each split step has run(x): x.left(fn) sets the left screen, x.tap(id) waits for the guided click,
   x.what(desc, why) updates the bottom card, x.alive() is false once the user navigates away. */
window.Acts = (function () {
  const D = window.GD, S = window.Screens, C = window.Console, P = window.Pages, Ch = window.Charts;

  const chapters = [
    { id: "hero", n: "", title: "Overview", question: "" },
    { id: "1", n: "1", title: "Why now", question: "Why decide where your analytics live now?" },
    { id: "2", n: "2", title: "Foundation", question: "What have we already built in Data 360?" },
    { id: "3", n: "3", title: "Build it live", question: "How fast can a Data 360 object become a shared dashboard?" },
    { id: "4", n: "4", title: "Your people", question: "What does each team see, and do?" },
    { id: "5", n: "5", title: "Ask your data", question: "Can anyone ask a question and trust the answer?" },
    { id: "6", n: "6", title: "Act on it", question: "Can an insight become a campaign without a CSV?" },
    { id: "7", n: "7", title: "Underneath", question: "Where does it run, and what happens to Fabric and Power BI?" },
    { id: "8", n: "8", title: "Side by side", question: "How do the two compare, fairly?" },
    { id: "close", n: "", title: "Next steps", question: "" },
  ];

  /* Persona cards on chapter entry, keyed "chapter:persona". */
  const vignettes = {
    "2:ana": { q: "What have we already built in Data 360?", matters: ["Five Glow systems already flow into Data 360, no new pipeline needed", "1.28M unified guests, deduped from 3.2M records", "One 11-digit store code ties every source to the same salon"] },
    "2:cmo": { q: "Do we really have one view of the guest?", matters: ["Membership, visits, modalities and opt-ins on one profile", "The same profile powers analytics and Marketing Cloud", "No one rebuilds “the guest” in a report model"] },
    "3:ana": { matters: ["From Data 360 objects to a shared dashboard in about 40 minutes (illustrative target)", "Business terms defined once: EFT Member, Lapsed Guest, Tanner-only, Home Salon", "No extract, no DAX remodel, no capacity to size"] },
    "4:cmo": { q: "Am I growing the right way?", matters: ["“The comp is growing but PIFs are dropping. Are all of the people actually retaining? We need true retention metrics.”", "EFT vs PIF revenue in one view", "True retention by join cohort, not just sign-ups"] },
    "4:vpm": { matters: ["10 priority journeys on one scorecard", "SMS opt-ins tracked against the 500K goal", "Push a segment to Marketing Cloud from the dashboard"] },
    "4:ana": { matters: ["One shared semantic model instead of a model per report", "Certified metrics everyone reuses", "Lineage from Sunlync to the dashboard"] },
    "4:ops": { matters: ["My salon's members at risk, today", "Slow windows I can fill with an offer", "Market the equipment my salon actually has"] },
    "4:it": { matters: ["0 copies of guest data for analytics", "No queries against production Azure SQL", "Same permissions as Data 360 and Salesforce"] },
    "5:vpm": { matters: ["Plain-English questions, answered from governed semantics", "Every answer shows how it was computed", "Answers turn into segments and offers"] },
    "5:ana": { q: "Can we trust a plain-English answer?", matters: ["“How I got this”: model, metrics, fields and filters", "The same number in every dashboard and every answer", "No per-question capacity to size"] },
    "6:vpm": { matters: ["Insights arrive in the Teams channel where marketing already works", "Ask “why?” in the thread", "Activate a winback segment to Marketing Cloud, no CSV"] },
  };

  const frames = {
    d360: { label: "Analytics team · Data 360", sub: "Glow Brands · Data streams", device: "laptop", color: "#6B5B95" },
    prof: { label: "Marketing · Data 360", sub: "Unified Individual (sample guest)", device: "laptop", color: "#B8860B" },
    build: { label: "Analytics team · Tableau Next", sub: "Workspace: Guest Retention", device: "laptop", color: "#6B5B95" },
    cmo: { label: "CMO · Tableau Next", sub: "Growth Quality dashboard", device: "laptop", color: "#B8860B" },
    vpm: { label: "VP Marketing · Tableau Next", sub: "Priority Journey Scorecard", device: "laptop", color: "#EF6079" },
    ana: { label: "Analytics team · Tableau Next", sub: "Semantic model: Guest Retention", device: "laptop", color: "#6B5B95" },
    ops: { label: "Salon ops · Tableau Next", sub: "Salon Daily · works on a tablet", device: "laptop", color: "#008877" },
    it: { label: "CTO / IT · Tableau Next", sub: "Admin · Data access", device: "laptop", color: "#2C2927" },
    conc: { label: "Anyone · Concierge in Tableau Next", sub: "Grounded in the Guest Retention model", device: "laptop", color: "#EF6079" },
    slack: { label: "VP Marketing · Microsoft Teams", sub: "Marketing › Insights", device: "laptop", color: "#EF6079" },
  };

  /* small helpers */
  const N = (x, eng, exec) => C.narrate(eng, exec, x.alive);
  async function finish(x, clock, done) { if (!x.alive()) return; C.clock(clock); C.caption(done); x.done(); }

  /* ================================================================ steps */
  const steps = [
    { id: "hero", act: "hero", layout: "full", short: true, title: "You unified the data. Now let it answer back.", page: (ctx) => P.hero(ctx) },
    { id: "1.1", act: "1", layout: "full", short: true, persona: "ana", pill: "Q&A + Copilot change", title: "Power BI is becoming part of Fabric", page: () => P.whyNow(), products: ["Power BI", "Fabric", "Microsoft Copilot"] },

    /* ---------- Chapter 2: Foundation */
    {
      id: "2.1", act: "2", short: true, persona: "ana", pill: "Sources already connected", title: "Six sources already flow into Data 360", frame: frames.d360, products: ["Data 360", "Zero copy", "Ingestion API"],
      desc: "Over the past year Glow's team connected the systems that run the business into Data 360. Tableau Next reads Data 360 objects natively, so everything here is ready to analyze.",
      why: "The hard part is done. Your first dashboards are hours away, not a new data project.",
      async run(x) {
        const fl = new Set();
        x.left(() => S.inventory({ flipped: fl }));
        C.focus(["sunlync", "clienthub", "online", "spot", "mcsrc", "ingest", "fabric", "azconn", "mcnative", "ind", "mem", "visit", "salon", "consent", "gov"]);
        await N(x, "data-360 · data streams · 6 active · last refresh 06:10 ET · 0 errors", "Six Glow sources are already connected to Data 360");
        C.caption("Tap SalesforceLakehouse to see what Sunlync data already unlocks.");
        await x.tap("fabric"); fl.add("fabric"); x.render();
        await C.packet(["sunlync", "fabric", "visit"], x.alive); C.tag("fabric", "zero copy capable");
        await N(x, "fabric · SalesforceLakehouse → DMO Visit · modality, salon, hour · also feeds Power BI today", "Sunlync visits and transactions reach Data 360 through Fabric");
        C.caption("Now tap SF_Master_Clients, the client master Code IT built.");
        await x.tap("master"); fl.add("master"); x.render();
        await C.packet(["clienthub", "ingest", "ind"], x.alive); C.tag("ind", "1.28M unified guests", "new");
        await N(x, "ingestion-api · SF_Master_Clients · daily delta · identity resolution 3.2M → 1.28M", "One unified guest per person, refreshed daily");
        C.caption("Tap PROD-SPOT: it gives every salon one ID.");
        await x.tap("spot"); fl.add("spot"); x.render();
        await C.packet(["spot", "azconn", "salon"], x.alive); C.tag("salon", "11-digit store code");
        await N(x, "azure-sql · PROD-SPOT → DMO Salon · prefix + 10-digit Sunlync store code · brand → region → ownership", "Brand, region, franchise vs corporate, salon: one hierarchy");
        C.lineage("What's ready to analyze", [["Sources", "Sunlync · ClientHub · STCOnline · SPOT · Marketing Cloud", "already connected"], ["Data 360", "Individual · Membership · Visit · Salon · Consent", "mapped DMOs"], ["Tableau Next", "Reads in place", "no copy, no pipeline"]]);
        C.caption("Tap “Open unified profiles” to meet one of the 1.28M guests, or press Next.");
        await finish(x, [{ l: "Sources connected", v: "6" }, { l: "Unified guests", v: "1.28M", s: "from 3.2M records" }, { l: "New pipelines", v: "0", state: "ok" }, { l: "Ready for Tableau Next", v: "Yes", state: "ok" }], "Everything Tableau Next needs is already in Data 360.");
        await x.tap("profiles", true); x.next();
      },
    },
    {
      id: "2.2", act: "2", short: false, persona: "cmo", pill: "Lauren, 1 of 1.28M", title: "One guest, one profile: meet Lauren", frame: frames.prof, products: ["Data 360", "Identity resolution", "Consent"],
      desc: "Lauren is a sample guest: an EFT · VIP member at Louisville · Middletown who uses UV tanning and red light therapy, buys lotion, and is opted in to email and SMS.",
      why: "This profile already exists. Tableau Next just lets everyone see the patterns across 1.28M of them.",
      async run(x) {
        let st = 0; x.left(() => S.profile({ stage: st }));
        C.focus(["ingest", "fabric", "azconn", "mcnative", "ind", "mem", "visit", "salon", "consent", "gov"]);
        await C.packet(["ingest", "ind"], x.alive); C.tag("ind", "Lauren · 4 sources resolved", "new");
        await N(x, "unified-individual · match rules: email + phone + Sunlync client id · 3.2M → 1.28M", "Four sources resolve into one guest");
        C.caption("Tap Modalities used: visits come from Sunlync, through Fabric.");
        await x.tap("modalities"); st = 1; x.render();
        await C.packet(["fabric", "visit", "ind"], x.alive); C.tag("visit", "19 visits · 90 days");
        await N(x, "dmo Visit · modality = UV L5, RLT · home salon 11000008222", "Visits and modalities, by salon");
        C.caption("Tap Channel opt-ins: consent travels with the guest.");
        await x.tap("consent"); st = 2; x.render();
        await C.packet(["mcnative", "consent", "ind"], x.alive); C.tag("consent", "email ✓ · SMS ✓ · push ✗");
        await N(x, "dmo Consent · contact point email/phone · marketing cloud native", "Opt-ins from Marketing Cloud are part of the profile");
        st = 3; x.render();
        await finish(x, [{ l: "Records before dedupe", v: "3.2M" }, { l: "Unified guests", v: "1.28M", state: "ok" }, { l: "Sources in Lauren's profile", v: "4" }, { l: "Consent respected", v: "Always", state: "ok" }], "One guest, one profile, ready for every dashboard.");
      },
    },

    /* ---------- Chapter 3: Build it live */
    {
      id: "3.1", act: "3", short: true, persona: "ana", pill: "Object → dashboard in ~40 min", title: "From a Data 360 object to a shared dashboard", frame: frames.build, products: ["Tableau Next", "Tableau Semantics", "Concierge", "Microsoft Teams"],
      desc: "Same data, same semantics, no exports. Each step is something your analyst does in Tableau Next. Press Next step, or Auto-play the whole build in about a minute.",
      why: "First governed dashboard: ~40 minutes (illustrative target). No new pipeline. No capacity to size.",
      async run(x) {
        let k = 0; x.left(() => S.builder({ step: k }));
        C.focus(["ind", "mem", "visit", "salon", "sem", "metrics", "agent", "dash", "ask", "slack", "flow", "gov"]);
        C.setTimer(0);
        const beats = [
          { path: ["dash"], tag: ["dash", "workspace: Guest Retention"], eng: "tableau-next · workspace.create · Guest Retention · shared with Marketing, Finance, Salon ops", exec: "A workspace for the team" },
          { path: ["ind", "mem", "visit", "salon"], light: 1, tag: ["mem", "4 DMOs · read in place"], eng: "data-objects.add · Unified Individual, Membership, Visit, Salon · type DMO · no copy", exec: "Four mapped Data 360 objects, read in place" },
          { multi: [["ind", "sem"], ["mem", "sem"], ["visit", "sem"], ["salon", "sem"]], tag: ["sem", "4 terms · 2 calc fields"], eng: "semantic-model.build · relationships auto-suggested · terms: EFT Member, Lapsed Guest (60+ days), Tanner-only, Home Salon", exec: "Business terms defined once, in Tableau Semantics" },
          { path: ["sem", "metrics"], tag: ["metrics", "5 certified metrics"], eng: "metrics.create · EFT Retention Rate, PIF→EFT Shift, SMS Opt-ins, App Adoption %, Winback Redemption", exec: "Metrics everyone reuses" },
          { path: ["metrics", "dash"], tag: ["dash", "4 vizzes"], eng: "viz.create × 4 · bar, line, funnel, heatmap · on semantic model Guest Retention", exec: "Four vizzes on the shared model" },
          { path: ["dash", "flow"], tag: ["flow", "Send winback offer"], eng: "dashboard.assemble · filters Brand, Ownership · action → Flow Send_Winback_Offer", exec: "A dashboard that can take action" },
          { path: ["metrics", "agent", "ask"], then: ["agent", "slack"], tag: ["slack", "shared to Teams · Insights"], eng: "concierge.ask · model Guest Retention · metric EFT Net Change · share → Microsoft Teams", exec: "Ask in plain English, then share to Teams" },
        ];
        for (k = 0; k < 7; k++) {
          x.render();
          C.caption(k === 0 ? "Press Next step (or Auto-play) to start the clock." : "Step " + (k + 1) + ": " + S.BUILD[k].t + ".");
          await x.tap("bnext");
          if (!x.alive()) return;
          const b = beats[k]; const from = k === 0 ? 0 : S.cum(k - 1);
          C.startTimer(from, S.cum(k), x.auto() ? 1200 : 1600);
          if (b.light) C.light(b.path); else if (b.multi) await Promise.all(b.multi.map((p) => C.packet(p, x.alive))); else await C.packet(b.path, x.alive);
          if (b.then) await C.packet(b.then, x.alive);
          C.tag(b.tag[0], b.tag[1], k === 6 ? "new" : "ok");
          await N(x, b.eng, b.exec);
        }
        k = 7; x.render(); C.setTimer(40);
        C.lineage("Built in this session", [["Data 360 DMOs", "Individual · Membership · Visit · Salon", "read in place"], ["Tableau Semantics", "Guest Retention", "4 terms · 2 calc fields"], ["Metrics", "5 certified", "reusable"], ["Dashboard", "Salon Retention Command Center", "Flow action"], ["Shared", "Teams · Marketing › Insights", "Concierge answer"]]);
        await finish(x, [{ l: "First governed dashboard", v: "~40 min", s: "illustrative target", state: "ok" }, { l: "New pipelines", v: "0", state: "ok" }, { l: "Copies made", v: "0", state: "ok" }, { l: "Capacity to size", v: "None", state: "ok" }], "First governed dashboard: ~40 minutes. No new pipeline. No capacity to size.");
      },
    },

    /* ---------- Chapter 4: What your people see */
    {
      id: "4.1", act: "4", short: true, persona: "cmo", pill: "True retention", title: "CMO: am I growing the right way?", frame: frames.cmo, products: ["Tableau Next", "Certified metrics"],
      desc: "EFT vs PIF revenue for 18 months, and true retention by EFT join month. Use the Brand filter to compare Sun Tan City and Wellness City.",
      why: "Comp is up while PIF is down. This view separates real retention from the mix shift.",
      async run(x) {
        x.left(() => S.dashCMO());
        C.focus(["mem", "visit", "salon", "sem", "metrics", "agent", "dash", "ask", "gov"]);
        await N(x, "dashboard Growth Quality · metrics: EFT MRR, EFT member share, LTV 24-mo · model Guest Retention", "The CMO's view, on the shared model");
        C.caption("Tap the EFT vs PIF chart: both series come from the same Membership object.");
        await x.tap("chart");
        await C.packet(["mem", "sem", "metrics", "dash"], x.alive); C.tag("metrics", "EFT vs PIF · certified");
        await N(x, "metric Revenue by Membership Type · grain month · PIF YoY −38% · EFT active YoY +36% (sample)", "PIF down about 38%; EFT more than offsets it");
        C.caption("Now tap the question bubble to ask it in plain English.");
        await x.tap("ask");
        await C.packet(["sem", "agent", "ask"], x.alive); C.tag("ask", "answered from semantics", "new");
        x.toast("Concierge: Mostly retention. Comp growth this year is about 70% from members retained longer and 30% from new EFT sign-ups (sample).");
        await N(x, "concierge · decompose comp growth → retention vs new EFT · cohort metric EFT Retention (cohort)", "Comp growth decomposed into retention vs new sign-ups");
        await finish(x, [{ l: "EFT revenue YoY", v: "+" + Ch.pct(D.headline.mrrEftYoY), state: "ok" }, { l: "PIF sold YoY (peak)", v: Ch.pct(D.headline.pifYoY) }, { l: "Members on EFT", v: Ch.pct(D.headline.eftMix) }, { l: "Monthly EFT retention", v: Ch.pct(D.headline.retention, 1) }], "True retention, not just sign-ups.");
      },
    },
    {
      id: "4.2", act: "4", short: true, persona: "vpm", pill: "10 journeys + opt-ins", title: "VP Marketing: are my 10 journeys working?", frame: frames.vpm, products: ["Tableau Next", "Marketing Cloud", "Data 360 segments"],
      desc: "All ten priority segments on one scorecard, SMS opt-ins against the 500K goal, and app adoption against 50%.",
      why: "When a journey needs a push, the segment goes straight to Marketing Cloud from the dashboard.",
      async run(x) {
        x.left(() => S.dashVPM());
        C.focus(["consent", "ind", "mem", "sem", "metrics", "dash", "flow", "mc", "gov"]);
        await N(x, "dashboard Priority Journey Scorecard · 10 segments · metrics: audience, sends, conversion, revenue influenced", "Ten journeys, one scorecard");
        await C.packet(["consent", "sem", "metrics", "dash"], x.alive); C.tag("metrics", "SMS opt-ins 210.4K");
        C.caption("Tap “Push SMS-ready segment to Marketing Cloud”.");
        await x.tap("push");
        await C.packet(["dash", "flow", "mc"], x.alive); C.tag("mc", "segment → journey", "new");
        await N(x, "segment SMS_Ready · email-only + opted-in SMS-capable · 64,210 (sample) → Marketing Cloud journey Email-only → SMS", "The same Data 360 segment goes to Marketing Cloud");
        await finish(x, [{ l: "SMS opt-ins", v: "210.4K", s: "goal 500K" }, { l: "App adoption", v: "31%", s: "goal 50%" }, { l: "Winback redemption", v: "3.6%", s: "target 3–4%", state: "ok" }, { l: "CSV exports", v: "0", state: "ok" }], "See the journey, push the segment.");
      },
    },
    {
      id: "4.3", act: "4", short: false, persona: "ana", pill: "One shared model", title: "Analytics team: stop rebuilding the same model", frame: frames.ana, products: ["Tableau Semantics", "Certified metrics", "Lineage"],
      desc: "One definition of EFT Retention powers Marketing's command center, Finance's membership P&L and the salon daily view.",
      why: "Define it once. Everyone gets the same number, protected by the same Data 360 permissions.",
      async run(x) {
        x.left(() => S.dashANA());
        C.focus(["sunlync", "fabric", "visit", "mem", "sem", "metrics", "dash", "gov"]);
        await N(x, "semantic-model Guest Retention · certified metrics 12 · consumers: 3 dashboards, Concierge", "One shared model, many dashboards");
        C.caption("Tap the lineage strip to trace EFT Retention back to Sunlync.");
        await x.tap("lineage");
        await C.packet(["sunlync", "fabric", "visit", "sem", "metrics", "dash"], x.alive, { speed: 420 }); C.tag("sem", "1 definition");
        C.lineage("EFT Retention Rate · lineage", [["Sunlync", "DB1 / DB2", "POS"], ["Fabric", "SalesforceLakehouse", "curated Delta"], ["Data 360", "Membership + Visit DMOs", "zero copy"], ["Semantic model", "Guest Retention", "certified"], ["Metric", "EFT Retention Rate", "1 − cancels ÷ active"], ["Dashboards", "3 consumers", "same number"]]);
        C.tab("lineage");
        await N(x, "lineage · EFT_Retention_Rate ← Membership.status, Visit.date ← Fabric Delta ← Sunlync", "Every number traces back to the source");
        await finish(x, [{ l: "Semantic models", v: "1 shared" }, { l: "Certified metrics", v: "12" }, { l: "Definitions of EFT Retention", v: "1", state: "ok" }, { l: "Single points of knowledge", v: "Fewer", s: "the model documents itself" }], "Define “Lapsed Guest” once. Everyone uses it.");
      },
    },
    {
      id: "4.4", act: "4", short: true, persona: "ops", pill: "My salon today", title: "Salon ops: what do I do at my salon today?", frame: frames.ops, products: ["Tableau Next", "Salesforce Flow", "Marketing Cloud"],
      desc: "Pick a salon. The numbers, the slow windows and the equipment list all change. Tuesday through Thursday 2–4pm is the quiet spot to fill.",
      why: "Market the equipment each salon actually has, and fill slow hours with an offer (free for VIPs).",
      async run(x) {
        x.left(() => S.dashOPS());
        C.focus(["visit", "salon", "mem", "sem", "metrics", "dash", "flow", "mc", "gov"]);
        await N(x, "dashboard Salon Daily · filter Salon = Louisville · Middletown · row-level by salon", "One salon, today");
        await C.packet(["visit", "sem", "metrics", "dash"], x.alive); C.tag("visit", "visits by hour");
        C.caption("Try the Salon filter, then tap “Send $5 off when we're slow”.");
        await x.tap("slow");
        await C.packet(["dash", "flow", "mc"], x.alive); C.tag("flow", "capacity offer · VIPs free", "new");
        await N(x, "flow Capacity_Offer · trigger: projected visits < threshold · audience: home salon members · VIP = free", "A slow-hours offer, from the dashboard");
        await finish(x, [{ l: "Slow window", v: "Tue–Thu 2–4pm" }, { l: "Offer", v: "$5 off", s: "free for VIPs" }, { l: "Equipment-aware", v: "Yes", state: "ok" }, { l: "Exports", v: "0", state: "ok" }], "Fill the quiet hours with the right offer.");
      },
    },
    {
      id: "4.5", act: "4", short: false, persona: "it", pill: "Governed, no prod hit", title: "CTO / IT: governed, and off production", frame: frames.it, products: ["Data 360", "Zero copy", "Permissions"],
      desc: "Tableau Next reads Data 360 objects where they are. Heavy analysis hits curated Fabric tables, not your production Azure SQL databases.",
      why: "Zero copies, zero production queries, and the same permission model as your CRM data.",
      async run(x) {
        x.left(() => S.dashIT());
        C.focus(["sunlync", "online", "spot", "fabric", "azconn", "visit", "salon", "sem", "dash", "gov"]);
        await N(x, "access · query path: Tableau Next → Data 360 (zero copy) → Fabric Delta · live Azure SQL queries: 0", "Reads go to curated Fabric tables");
        await C.packet(["sunlync", "fabric", "visit", "sem", "dash"], x.alive); C.tag("fabric", "curated Delta · not prod");
        C.tag("gov", "same permissions as Data 360", "new");
        C.tab("gov");
        await N(x, "permissions · Data 360 data space + Salesforce sharing · inherited by semantic model and dashboards", "One permission model");
        await finish(x, [{ l: "Copies created", v: "0", state: "ok" }, { l: "Live Azure SQL queries", v: "0", state: "ok" }, { l: "Permission models", v: "1" }, { l: "Open by design", v: "MCP" }], "Governed, and off production.");
      },
    },

    /* ---------- Chapter 5: Ask your data */
    {
      id: "5.1", act: "5", short: true, persona: "vpm", pill: "Ask Concierge", title: "Ask it like you'd ask your best analyst", frame: frames.conc, products: ["Concierge", "Tableau Semantics"],
      desc: "Pick a question. Concierge answers from the Guest Retention semantic model with a short summary, a chart, and the exact fields and filters it used.",
      why: "Everyone gets the same number, and every answer can be traced.",
      async run(x) {
        const st = { q: null, phase: "idle", typed: null, expanded: false };
        x.left(() => S.concierge(st));
        C.focus(["ind", "mem", "visit", "salon", "consent", "sem", "metrics", "agent", "ask", "gov"]);
        await N(x, "concierge · grounded in semantic model Guest Retention · 12 certified metrics · Data 360 permissions apply", "Concierge reads the shared model, not a copy");
        let busy = false;
        const ask = async (k) => {
          if (busy || !x.alive()) return; busy = true;
          st.q = k; st.phase = "type"; st.expanded = false;
          const full = S.QS[k];
          for (let i = 0; i <= full.length; i += 3) { if (!x.alive()) return; st.typed = full.slice(0, i); x.render(); await C.sleep(16); }
          st.typed = null; st.phase = "think"; x.render();
          C.packet(["sem", "metrics", "agent"], x.alive);
          await N(x, "concierge.plan · " + S.answer(k).how.map((h) => h[1]).join(" · "), "Reading the semantic model");
          await C.sleep(500); if (!x.alive()) return;
          st.phase = "done"; x.render(); await C.packet(["agent", "ask"], x.alive); C.tag("ask", "answer + how I got this", "new");
          busy = false;
        };
        x.on("q", (k) => ask(+k));
        C.caption("Tap the first question.");
        await x.tap("q0"); await ask(0);
        C.caption("Open “How I got this”, or try any other question.");
        await finish(x, [{ l: "Questions ready", v: "6" }, { l: "Source of every answer", v: "Guest Retention", s: "semantic model" }, { l: "Traceable", v: "Always", state: "ok" }, { l: "Capacity to size", v: "None", state: "ok" }], "Ask anything. Trace every answer.");
      },
    },
    {
      id: "5.2", act: "5", short: false, persona: "ana", pill: "How I got this", title: "Trace the answer: Wellness City vs Sun Tan City", frame: frames.conc, products: ["Concierge", "Tableau Semantics", "Brand Compare"],
      desc: "Spa revenue per member, by brand, with the exact model, metric and filters behind the number.",
      why: "Transparency turns a chat answer into a number finance will sign off on.",
      async run(x) {
        const st = { q: 5, phase: "done", expanded: false };
        x.left(() => S.concierge(st));
        C.focus(["visit", "salon", "mem", "sem", "metrics", "agent", "ask", "gov"]);
        x.on("q", (k) => { st.q = +k; st.expanded = false; x.render(); });
        await C.packet(["visit", "sem", "metrics", "agent", "ask"], x.alive); C.tag("ask", "Brand Compare");
        await N(x, "concierge · metric Spa Revenue per Member · filter Month = Nov 2026 · group Brand", "Answered from the shared model");
        C.caption("Tap “How I got this”.");
        await x.tap("how"); st.expanded = true; x.render();
        C.lineage("How I got this", [["Semantic model", "Guest Retention", "certified"], ["Metric", "Spa Revenue per Member", "spa visits × spa price ÷ EFT active"], ["Filter", "Month = Nov 2026", ""], ["Group by", "Brand", "Sun Tan City · Wellness City"]]);
        C.tab("lineage");
        await N(x, "trace · fields Visit.modality, Membership.status, Salon.brand · permissions: analyst data space", "Fields, filters and grouping, shown every time");
        await finish(x, [{ l: "Same number as dashboards", v: "Yes", state: "ok" }, { l: "Fields shown", v: "All" }, { l: "Exports", v: "0", state: "ok" }, { l: "Brands compared", v: "2" }], "An answer you can trace.");
      },
    },

    /* ---------- Chapter 6: Act on it */
    {
      id: "6.1", act: "6", short: true, persona: "vpm", pill: "See · Ask · Act in Teams", title: "Don't just see it. Act on it, in the same place.", frame: frames.slack, products: ["Microsoft Teams", "Tableau Next", "Flow", "Marketing Cloud"],
      desc: "Tableau Next shares live metrics and dashboards into Microsoft Teams, where anyone can ask Tableau Agent a follow-up. Dashboards can trigger Salesforce Flows, and the same Data 360 segments power Marketing Cloud journeys.",
      why: "An insight becomes a campaign without a CSV in between.",
      async run(x) {
        let st = 0; x.left(() => S.slack({ stage: st }));
        C.focus(["metrics", "dash", "agent", "slack", "flow", "mc", "consent", "gov"]);
        await C.packet(["metrics", "dash", "slack"], x.alive); C.tag("slack", "metric alert");
        await N(x, "alert · metric EFT Churn Rate · 12 salons +2.1 pts WoW · posted to Teams · Marketing › Insights", "See: the alert lands where marketing works");
        C.caption("Ask: reply “Why?” in the thread.");
        await x.tap("why"); st = 1; x.render();
        await C.packet(["slack", "agent", "metrics"], x.alive); C.tag("agent", "grounded answer", "new");
        await N(x, "agent · drivers: equipment downtime (4 salons), visit decline −31% pre-cancel · reachable 1,284", "Ask: Tableau Agent answers in the thread");
        C.caption("Act: run the winback action.");
        await x.tap("act"); st = 2; x.render();
        await C.packet(["slack", "flow", "mc"], x.alive); C.packet(["consent", "mc"], x.alive); C.tag("mc", "winback journey · 1,284", "new");
        x.toast("Winback segment activated: 1,284 guests → Marketing Cloud “Lapsed / Winback” journey (sample).");
        await N(x, "flow Activate_Segment · Data 360 segment Lapsed_EFT_30d → Marketing Cloud journey · consent filter applied", "Act: the segment goes to Marketing Cloud");
        await finish(x, [{ l: "See", v: "Teams alert" }, { l: "Ask", v: "In thread" }, { l: "Act", v: "Winback live", state: "ok" }, { l: "CSVs", v: "0", state: "ok" }], "See it, ask why, act, in one place.");
      },
    },

    /* ---------- Chapter 7–8 and close: full pages */
    { id: "7.1", act: "7", layout: "full", short: true, persona: "it", pill: "Today ↔ Tableau Next", title: "The layer underneath", page: (ctx) => P.arch(ctx.arch || "today", false), products: ["Data 360", "Fabric", "Tableau Semantics"] },
    { id: "7.2", act: "7", layout: "full", short: false, persona: "cmo", pill: "No rip-and-replace", title: "No rip-and-replace: Power BI keeps running", page: (ctx) => P.arch(ctx.arch || "next", true), products: ["OneLake sharing", "Power BI"] },
    { id: "8.1", act: "8", layout: "full", short: true, persona: "ana", pill: "Fair comparison", title: "Power BI and Tableau Next, side by side", page: () => P.compare() },
    { id: "close", act: "close", layout: "full", short: true, title: "Let's prove it on your data, not ours", page: (ctx) => P.close(ctx) },
    { id: "team", act: "close", layout: "full", short: true, title: "Your Salesforce team", page: () => P.team() },
  ];
  steps.forEach((s) => { if (s.layout !== "full") s.run = s.run; else s.full = true; });

  return { chapters, steps, vignettes };
})();
