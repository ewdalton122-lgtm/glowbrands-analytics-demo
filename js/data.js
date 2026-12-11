/* Glow Brands · From Data 360 to Dashboard
   Single source of demo data. All figures are SYNTHETIC SAMPLE DATA shaped like Glow's objects,
   except the business facts marked "public" (glowbrands.com) and Glow-shared program facts (1.28M, 500K goal...).
   No real guest names, emails or phones. Seeded, so numbers are stable across reloads. */
window.GD = (function () {
  /* ---------------------------------------------------------------- seeded RNG (mulberry32) */
  function rng(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const R = rng(20261210);
  const rnd = (a, b) => a + (b - a) * R();
  const ri = (a, b) => Math.floor(rnd(a, b + 1));
  const pick = (arr) => arr[Math.floor(R() * arr.length)];
  const round = (v, d = 0) => { const m = Math.pow(10, d); return Math.round(v * m) / m; };

  /* ---------------------------------------------------------------- meta + brand */
  const meta = {
    title: "You unified the data. Now let it answer back.",
    subtitle:
      "Your Sunlync, ClientHub and online transaction data already flows into Data 360. Tableau Next builds dashboards, metrics and plain-English answers directly on that work: no new pipelines, no exports, no capacity planning.",
    eyebrow: "Glow Brands × Salesforce",
    preparedFor: "Prepared for Glow Brands · December 2026",
    presenter: "Your Salesforce account team",
    disclaimer:
      "Illustrative demo built by Salesforce for Glow Brands. All figures are sample data unless labeled otherwise. Product capabilities and timelines are subject to change; see official Salesforce and Microsoft documentation.",
    footerShort: "Illustrative demo with sample data. Built for Glow Brands by your Salesforce account team.",
    tagline: "Providing a healthier, happier, more confident you.",
    ctaEmail: "jearls@salesforce.com",
    ctaCc: "edalton@salesforce.com,gstephens@salesforce.com",
    ctaSubject: "Glow Brands · Tableau Next working session",
    /* Glow-shared program facts (brief §6); labeled where shown. */
    stats: [
      { v: 1280000, fmt: "1.28M", l: "unified guest profiles", s: "deduped from 3.2M records" },
      { v: 5, fmt: "5", l: "source systems already connected", s: "Sunlync, Fabric, 3 Azure SQL" },
      { v: 0, fmt: "0", l: "new data pipelines to start", s: "Tableau Next reads Data 360 in place" },
    ],
    company: [
      { v: "350+", l: "locations" },
      { v: "2,200+", l: "team members" },
      { v: "1.2M", l: "email-addressable guests" },
      { v: "500K", l: "SMS opt-in goal · stretch 1M" },
      { v: "50%", l: "app adoption goal" },
    ],
  };

  const brand = {
    name: "Glow Brands",
    logo: "assets/brand/glow-logo-color.png",
    logoWhite: "assets/brand/glow-logo-white.png",
    mark: "assets/brand/icon-192.png",
    topTitle: "From Data 360 to Dashboard",
    topSub: "Data 360 · Tableau Next · Teams · Marketing Cloud",
    shortLabel: "~12 min · 10 stops",
    fullLabel: "~25 min · all 15 stops",
    legend:
      "On each screen: left is what your team sees in Tableau Next, Microsoft Teams and Marketing Cloud. Right is Data 360 and Tableau Semantics, doing the work underneath.",
    brands: {
      "Sun Tan City": { short: "STC", color: "#EF6079", chip: "#FFCC00", logo: "assets/brand/sun-tan-city-dark.svg", logoDark: "assets/brand/sun-tan-city.svg" },
      "Wellness City": { short: "WC", color: "#008877", chip: "#6ECA98", logo: "assets/brand/wellness-city.svg", logoDark: "assets/brand/wellness-city-white.svg" },
    },
  };

  /* ---------------------------------------------------------------- your Salesforce team (contact cards) */
  const team = [
    { name: "Justin Earls", title: "Account Executive", role: "Your account executive", email: "jearls@salesforce.com", photo: "assets/team/justin-earls.jpg", initials: "JE" },
    { name: "Eric Dalton", title: "Solutions Engineer", role: "Your solutions engineer", email: "edalton@salesforce.com", photo: "assets/team/eric-dalton.jpg", initials: "ED" },
    { name: "Grant Stephens", title: "RVP, Sales", role: "Your executive sponsor", email: "gstephens@salesforce.com", photo: "assets/team/grant-stephens.jpg", initials: "GS" },
  ];

  /* ---------------------------------------------------------------- personas (roles only) */
  const personas = [
    {
      id: "cmo", initials: "CMO", chip: "CMO", role: "Chief Marketing Officer", org: "Glow Brands · Marketing leadership",
      question: "Am I growing the right way? Is comp coming from real retention, or just new EFT sign-ups?",
      color: "#B8860B", chapters: ["2", "4", "7"],
    },
    {
      id: "vpm", initials: "VPM", chip: "VP Marketing", role: "VP Marketing", org: "Glow Brands · Marketing",
      question: "Are my 10 priority journeys working, and can I act on what I see without a CSV?",
      color: "#EF6079", chapters: ["4", "5", "6"],
    },
    {
      id: "ana", initials: "AN", chip: "Analytics team", role: "Analytics VP, Manager · Sr. Director FP&A", org: "Glow Brands · Analytics + Finance",
      question: "How do we stop rebuilding the same model, and get ahead of the Q&A and Copilot changes?",
      color: "#6B5B95", chapters: ["1", "2", "3", "4", "8"],
    },
    {
      id: "ops", initials: "OPS", chip: "Salon ops", role: "Salon & franchise operations", org: "Sun Tan City · Wellness City",
      question: "What do I do at my salon today, with the equipment my salon actually has?",
      color: "#008877", chapters: ["4", "5"],
    },
    {
      id: "it", initials: "IT", chip: "CTO / IT", role: "CTO · Sr. Director IT Networks & Security", org: "Glow Brands · Technology",
      question: "Is it governed, and does it touch production?",
      color: "#2C2927", chapters: ["4", "7"],
    },
  ];

  /* ---------------------------------------------------------------- Data 360 inventory (brief §4.3) */
  const sources = [
    { id: "master", name: "SF_Master_Clients", kind: "Ingestion API", via: "Daily delta sync from PROD-STCClientHub + Sunlync DB1/DB2", what: "Client master, statuses, membership definitions", unlocks: "Member counts, PIF vs EFT mix, tier movement", icon: "api", rows: "1.28M profiles" },
    { id: "fabric", name: "SalesforceLakehouse", kind: "Microsoft Fabric", via: "Fabric connection (zero copy capable)", what: "Sunlync engagement and transaction data (also what Power BI uses today)", unlocks: "Visits, package and modality usage, salon-level trends", icon: "lake", rows: "Visits · transactions" },
    { id: "online", name: "PROD-STCOnline", kind: "Azure SQL", via: "Azure SQL connection", what: "Online transactions, equipment, promotions, memberships", unlocks: "Online vs in-salon purchase behavior, promo performance", icon: "db", rows: "Online orders" },
    { id: "spot", name: "PROD-SPOT", kind: "Azure SQL", via: "Azure SQL connection", what: "Facility definitions, salon rosters (SPOT # + accounting #)", unlocks: "Salon hierarchy: brand → region → franchise vs corporate → salon", icon: "db", rows: "Salons · rosters" },
    { id: "clienthub", name: "PROD-STCClientHub", kind: "Azure SQL", via: "Feeds SF_Master_Clients", what: "Client information", unlocks: "Unified profile attributes", icon: "db", rows: "Client records" },
    { id: "mc", name: "Marketing Cloud", kind: "Engagement + consent", via: "Native", what: "Email/SMS/push sends, opt-ins and opt-outs", unlocks: "Opt-in growth, channel reach, campaign lift", icon: "mail", rows: "Sends · consent" },
  ];

  /* ---------------------------------------------------------------- the sample guest (brief §4.3) */
  const lauren = {
    name: "Lauren", initials: "L", homeSalon: "Louisville · Middletown", brand: "Sun Tan City",
    membership: "EFT · VIP", since: "Mar 2025 (converted from PIF)", lastVisit: "Nov 28, 2026",
    modalities: ["UV tan · Level 5", "Red light therapy"], lotion: "3 purchases · last Oct 2026",
    optins: [["Email", true], ["SMS", true], ["Push", false]], app: true, visits90: 19, ltv: 1104,
    sources: ["SF_Master_Clients", "SalesforceLakehouse", "PROD-STCOnline", "Marketing Cloud"],
  };

  /* ---------------------------------------------------------------- months */
  const MONTHS = [];
  for (let i = 0; i < 18; i++) {
    const d = new Date(2025, 5 + i, 1);
    MONTHS.push({ i, y: d.getFullYear(), m: d.getMonth(), label: d.toLocaleString("en-US", { month: "short" }) + " " + String(d.getFullYear()).slice(2), key: d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") });
  }
  const SEASON = [0.78, 0.84, 1.18, 1.32, 1.36, 1.28, 1.1, 0.98, 0.9, 0.86, 0.88, 0.96]; // Jan..Dec, peak Mar–Jun

  /* ---------------------------------------------------------------- salons (brief §9.1) */
  const REGIONS = {
    "KY-Louisville": ["Middletown", "St. Matthews", "Highlands", "Jeffersontown", "Fern Creek", "Okolona", "Shively", "Hurstbourne", "Prospect", "Elizabethtown", "Shepherdsville", "La Grange", "Mt. Washington", "Dixie Hwy"],
    "KY-Lexington": ["Hamburg", "Beaumont", "Tates Creek", "Nicholasville", "Georgetown", "Richmond", "Winchester", "Palomar"],
    "OH-Cincinnati": ["Florence", "Kenwood", "West Chester", "Mason", "Fort Thomas", "Hyde Park", "Anderson", "Fairfield", "Colerain", "Erlanger"],
    "IN-Indy": ["Carmel", "Fishers", "Greenwood", "Castleton", "Avon", "Plainfield", "Noblesville", "Broad Ripple", "Zionsville", "Westfield"],
    "TN-Nashville": ["Franklin", "Brentwood", "Hendersonville", "Murfreesboro", "Mt. Juliet", "Gallatin", "Smyrna", "Bellevue", "Spring Hill", "Clarksville"],
    "FL-Tampa": ["Brandon", "Wesley Chapel", "Carrollwood", "Riverview", "Clearwater", "Largo", "Lutz", "Westchase"],
  };
  const CITY = { "KY-Louisville": "Louisville", "KY-Lexington": "Lexington", "OH-Cincinnati": "Cincinnati", "IN-Indy": "Indianapolis", "TN-Nashville": "Nashville", "FL-Tampa": "Tampa" };
  const EQUIP = ["Level 1 UV", "Level 3 UV", "Level 5 UV", "Red Light Therapy", "Spray Booth", "Hydro Massage", "Cryo Wrap"];
  const WC_AT = new Set(["KY-Louisville|Highlands", "KY-Louisville|Prospect", "KY-Lexington|Hamburg", "OH-Cincinnati|Kenwood", "OH-Cincinnati|Mason", "IN-Indy|Carmel", "TN-Nashville|Franklin", "TN-Nashville|Brentwood", "FL-Tampa|Westchase"]);

  const salons = [];
  let n = 0;
  Object.keys(REGIONS).forEach((region) => {
    REGIONS[region].forEach((hood) => {
      n++;
      const wc = WC_AT.has(region + "|" + hood);
      const corporate = region.startsWith("KY-") ? R() < 0.62 : R() < 0.36;
      let equipment;
      if (wc) equipment = ["Level 3 UV", "Red Light Therapy", "Cryo Wrap", "Hydro Massage", "Spray Booth"];
      else {
        equipment = ["Level 1 UV", "Level 3 UV"];
        if (R() < 0.62) equipment.push("Level 5 UV");
        if (R() < 0.48) equipment.push("Red Light Therapy");
        if (R() < 0.72) equipment.push("Spray Booth");
        if (R() < 0.38) equipment.push("Hydro Massage");
      }
      if (region === "KY-Louisville" && hood === "Middletown") equipment = ["Level 1 UV", "Level 3 UV", "Level 5 UV", "Red Light Therapy", "Spray Booth", "Hydro Massage"];
      const code = String(1000000000 + n * 7919 + ri(0, 900)).slice(0, 10);
      salons.push({
        salon_id: "1" + code, brand: wc ? "Wellness City" : "Sun Tan City", ownership: (region === "KY-Louisville" && hood === "Middletown") ? "Corporate" : (corporate ? "Corporate" : "Franchise"),
        region, city: CITY[region], label: (region === "KY-Louisville" ? "Louisville" : CITY[region]) + " · " + hood,
        open_date: (2008 + ri(0, 15)) + "-" + String(ri(1, 12)).padStart(2, "0"), equipment,
      });
    });
  });

  /* ---------------------------------------------------------------- monthly salon metrics (brief §9.2) */
  const salon_month = [];
  const salonState = {};
  salons.forEach((s) => {
    const wc = s.brand === "Wellness City";
    const modalities = s.equipment.length;
    const baseChurn = (s.ownership === "Franchise" ? 0.049 : 0.038) + (6 - Math.min(6, modalities)) * 0.0035 + rnd(-0.004, 0.004);
    let eft = wc ? ri(260, 520) : ri(220, 560);
    const growth = rnd(0.021, 0.03); // ~25–35% YoY
    const pifBase = wc ? ri(18, 34) : ri(40, 90);
    const visitsPer = wc ? rnd(5.2, 6.4) : rnd(4.6, 6.0);
    const spaShare = wc ? rnd(0.42, 0.58) : rnd(0.1, 0.19);
    const price = wc ? rnd(74, 89) : rnd(34, 46);
    salonState[s.salon_id] = { baseChurn, spaShare, price };
    MONTHS.forEach((mo) => {
      const seas = SEASON[mo.m];
      const yearsIn = mo.i / 12;
      // PIF erodes ~38% YoY at peak
      const pif = Math.max(2, Math.round(pifBase * seas * Math.pow(0.62, yearsIn) * rnd(0.9, 1.1)));
      let churn = baseChurn * (seas < 0.9 ? 1.18 : 0.92) * rnd(0.9, 1.12);
      // November 2026: a handful of franchise salons with downtime spike churn (story for Concierge Q1)
      const isLast = mo.i === 17;
      const cancel = Math.round(eft * churn);
      const target = eft * (1 + growth * (seas > 1 ? 1.25 : 0.8));
      let eftNew = Math.max(0, Math.round(target - eft + cancel));
      const active = eft;
      const visits = Math.round((active * visitsPer + pif * 3.2) * seas * rnd(0.95, 1.05));
      const spa = Math.round(visits * spaShare * rnd(0.94, 1.06));
      const lotion = Math.round(visits * (wc ? 0.018 : 0.034) * rnd(0.85, 1.15));
      const dayp = Math.round((wc ? 38 : 26) * seas * rnd(0.8, 1.2));
      salon_month.push({
        salon_id: s.salon_id, month: mo.key, mi: mo.i, eft_active: active, eft_new: eftNew, eft_cancel: cancel, pif_sold: pif, day_passes: dayp,
        visits, spa_visits: spa, lotion_units: lotion,
        revenue_eft: Math.round(active * price), revenue_pif: Math.round(pif * (wc ? 420 : 189)), revenue_retail: Math.round(lotion * 46),
      });
      eft = active + eftNew - cancel;
    });
  });
  // Shape the November story: 6 franchise salons in two regions lose EFT members; 4 had equipment downtime logged.
  const novDrop = salons.filter((s) => s.ownership === "Franchise" && s.region === "OH-Cincinnati").slice(0, 3)
    .concat(salons.filter((s) => s.ownership === "Franchise" && s.region === "IN-Indy").slice(0, 3)).map((s) => s.salon_id);
  const novMore = salons.filter((s) => !novDrop.includes(s.salon_id) && s.brand === "Sun Tan City").sort(() => R() - 0.5).slice(0, 4).map((s) => s.salon_id);
  const downtime = new Set(novDrop.slice(0, 3).concat(novMore.slice(0, 1)));
  salon_month.forEach((r) => {
    if (r.mi !== 17) return;
    if (novDrop.includes(r.salon_id)) { r.eft_cancel = Math.round(r.eft_active * rnd(0.12, 0.17)); r.eft_new = Math.round(r.eft_new * 0.45); }
    else if (novMore.includes(r.salon_id)) { r.eft_cancel = Math.round(r.eft_active * rnd(0.085, 0.105)); r.eft_new = Math.round(r.eft_new * 0.6); }
  });

  /* ---------------------------------------------------------------- guest-level aggregates (brief §9.3) */
  const segments = {
    total_profiles: 1280000, raw_records: 3200000, email_reachable: 1200000,
    sms_optin: { months: ["Jun 26", "Jul 26", "Aug 26", "Sep 26", "Oct 26", "Nov 26"], values: [100000, 118400, 139200, 160900, 186300, 210400], goal: 500000, stretch: 1000000 },
    push_optin: [9100, 12800, 17900, 24200, 31100, 38200],
    app_users_pct: [27, 28, 29, 29, 30, 31], app_goal: 50,
    tanner_only: 0.62, tanner_plus_spa: 0.28, spa_only: 0.10,
    lapsed_6mo_plus: 410000, vip_share_of_members: 0.22,
    tanner_only_4plus_no_spa: 18420,
  };

  /* ---------------------------------------------------------------- journeys (brief §9.4) */
  const journeys = [
    { name: "Preferred Salon", audience: 812000, sends: 214000, conv: 0.061, rev: 182400, trend: "up" },
    { name: "Members by Type (PIF vs EFT)", audience: 486000, sends: 151000, conv: 0.048, rev: 141900, trend: "up" },
    { name: "Non-Member Conversion", audience: 294000, sends: 88200, conv: 0.027, rev: 64300, trend: "flat" },
    { name: "Best Guests / VIP", audience: 106900, sends: 41700, conv: 0.092, rev: 118600, trend: "up" },
    { name: "Equipment by Salon", audience: 377000, sends: 96400, conv: 0.034, rev: 52100, trend: "up" },
    { name: "Lapsed / Winback (6+ mo)", audience: 410000, sends: 122000, conv: 0.036, rev: 87800, trend: "flat" },
    { name: "Product Purchasers (lotion)", audience: 233000, sends: 70100, conv: 0.052, rev: 61400, trend: "up" },
    { name: "Tanner vs Spa", audience: 793000, sends: 118500, conv: 0.022, rev: 47300, trend: "down" },
    { name: "Email-only → SMS", audience: 996000, sends: 203000, conv: 0.017, rev: 21900, trend: "up" },
    { name: "App vs Non-App", audience: 884000, sends: 160400, conv: 0.024, rev: 33600, trend: "flat" },
  ];

  /* ---------------------------------------------------------------- hourly traffic (brief §9.5) */
  const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const HOURS = []; for (let h = 8; h <= 22; h++) HOURS.push(h);
  function heatmap(salon_id) {
    const r = rng(parseInt(salon_id.slice(-6), 10));
    return DAYS.map((d, di) => HOURS.map((h) => {
      let v = 6;
      if (h >= 17 && h <= 20) v += 9; // evenings
      if (h >= 11 && h <= 13) v += 4;
      if (h >= 14 && h <= 16 && di < 5) v -= 3.5; // weekday 2–4pm low
      if (di === 5 && h >= 9 && h <= 12) v += 9; // Saturday mornings
      if (di === 6) v -= 1.5;
      if (h >= 21) v -= 3;
      if (h <= 9 && di < 5) v -= 1;
      return Math.max(0.5, round(v * (0.85 + 0.3 * r()), 1));
    }));
  }

  /* ---------------------------------------------------------------- query helpers */
  const S = {};
  salons.forEach((s) => (S[s.salon_id] = s));
  const inBrand = (sid, b) => !b || b === "All" || S[sid].brand === b;
  function monthly(b) {
    return MONTHS.map((mo) => {
      const rows = salon_month.filter((r) => r.mi === mo.i && inBrand(r.salon_id, b));
      const sum = (k) => rows.reduce((a, r) => a + r[k], 0);
      return { label: mo.label, key: mo.key, eft_active: sum("eft_active"), eft_new: sum("eft_new"), eft_cancel: sum("eft_cancel"), pif_sold: sum("pif_sold"), visits: sum("visits"), spa: sum("spa_visits"), rev_eft: sum("revenue_eft"), rev_pif: sum("revenue_pif"), rev_retail: sum("revenue_retail"), members: rows.length };
    });
  }
  function eftNetBySalon(mi, b) {
    return salon_month.filter((r) => r.mi === mi && inBrand(r.salon_id, b)).map((r) => ({ s: S[r.salon_id], net: r.eft_new - r.eft_cancel, cancel: r.eft_cancel, active: r.eft_active, downtime: mi === 17 && downtime.has(r.salon_id) }));
  }
  function salonRow(sid, mi) { return salon_month.find((r) => r.salon_id === sid && r.mi === mi); }
  function retentionRate(b, mi) {
    const rows = salon_month.filter((r) => r.mi === mi && inBrand(r.salon_id, b));
    const act = rows.reduce((a, r) => a + r.eft_active, 0), can = rows.reduce((a, r) => a + r.eft_cancel, 0);
    return 1 - can / act;
  }
  function cohorts() {
    // EFT join month x months retained (12 cohorts, Dec 2025 … Nov 2026), improving slightly over time
    const out = [];
    for (let c = 0; c < 12; c++) {
      const label = MONTHS[6 + c].label; const row = [];
      let v = 100; const decay = 0.052 - c * 0.0016;
      for (let k = 0; k < 12 - c; k++) { row.push(Math.round(v)); v *= 1 - decay * (k === 0 ? 1.6 : 1) ; }
      out.push({ label, row });
    }
    return out;
  }
  function brandCompare() {
    const nov = 17;
    return Object.keys(brand.brands).map((b) => {
      const rows = salon_month.filter((r) => r.mi === nov && S[r.salon_id].brand === b);
      const members = rows.reduce((a, r) => a + r.eft_active, 0);
      const spa = rows.reduce((a, r) => a + r.spa_visits, 0);
      const spaRev = spa * (b === "Wellness City" ? 11.5 : 12.0);
      return { brand: b, members, spaPerMember: round(spaRev / members, 2), retention: round(retentionRate(b, nov) * 100, 1), salons: rows.length };
    });
  }
  const salonByLabel = (label) => salons.find((s) => s.label === label);

  /* ---------------------------------------------------------------- derived headline numbers */
  const M = monthly("All");
  const nov = M[17], novPrev = M[5];
  const pifPeak25 = M.slice(0, 1)[0].pif_sold, pifPeak26 = M[12].pif_sold; // Jun 25 vs Jun 26
  const headline = {
    mrrEft: nov.rev_eft, mrrEftYoY: (nov.rev_eft / novPrev.rev_eft - 1),
    eftMix: nov.eft_active / (nov.eft_active + 0.8 * M.slice(6, 18).reduce((a, r) => a + r.pif_sold, 0)), // members on EFT vs active PIF (12-mo PIF sold x 0.8 still active)
    pifYoY: pifPeak26 / pifPeak25 - 1,
    eftYoY: M[12].eft_active / M[0].eft_active - 1,
    ltv24: 612,
    retention: retentionRate("All", 17),
  };

  return {
    meta, brand, team, personas, sources, lauren, segments, journeys, salons, salon_month, MONTHS, DAYS, HOURS,
    heatmap, monthly, eftNetBySalon, salonRow, retentionRate, cohorts, brandCompare, salonByLabel, headline,
    downtime, salonState, round, rng,
  };
})();
