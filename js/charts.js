/* Tiny SVG chart kit for the Tableau Next mock screens. Pure functions returning SVG strings.
   Colors come from CSS custom properties so light/dark mode just works. */
window.Charts = (function () {
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fmtK = (v) => (Math.abs(v) >= 1e6 ? (v / 1e6).toFixed(v >= 1e7 ? 0 : 2).replace(/\.?0+$/, "") + "M" : Math.abs(v) >= 1e3 ? (v / 1e3).toFixed(v >= 1e5 ? 0 : 1).replace(/\.0$/, "") + "K" : String(Math.round(v)));
  const fmt$ = (v) => "$" + fmtK(v);
  const pct = (v, d = 0) => (v * 100).toFixed(d) + "%";
  const nice = (max) => { const p = Math.pow(10, Math.floor(Math.log10(max || 1))); const m = max / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p; };

  /* Horizontal ranked bars. items: [{label, value, note, hl}] */
  function hbar(items, o = {}) {
    const W = o.w || 520, rowH = o.rowH || 24, padL = o.padL || 170, H = items.length * rowH + 8;
    const max = Math.max(...items.map((d) => Math.abs(d.value))) || 1;
    const rows = items.map((d, i) => {
      const w = ((Math.abs(d.value) / max) * (W - padL - 60));
      const y = i * rowH + 4;
      return `<g class="ch-row${d.hl ? " hl" : ""}" style="--i:${i}">
        <text x="${padL - 8}" y="${y + rowH / 2 + 4}" text-anchor="end" class="ch-lbl">${esc(d.label)}</text>
        <rect x="${padL}" y="${y + 4}" width="${w.toFixed(1)}" height="${rowH - 9}" rx="3" class="ch-bar ${d.cls || (d.value < 0 ? "neg" : "")}"/>
        <text x="${padL + w + 6}" y="${y + rowH / 2 + 4}" class="ch-val">${esc(d.text != null ? d.text : d.value)}</text>
        ${d.note ? `<text x="${W - 2}" y="${y + rowH / 2 + 4}" text-anchor="end" class="ch-note">${esc(d.note)}</text>` : ""}
      </g>`;
    }).join("");
    return `<svg class="ch ch-hbar" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMinYMin meet">${rows}</svg>`;
  }

  /* Vertical grouped bars (e.g., brand compare). groups: [{label, values:[{v, cls, text}]}] */
  function vbar(groups, o = {}) {
    const W = o.w || 420, H = o.h || 200, padB = 34, padT = 24;
    const max = nice(Math.max(...groups.flatMap((g) => g.values.map((v) => v.v))));
    const gw = W / groups.length, bw = Math.min(56, (gw - 30) / groups[0].values.length);
    const bars = groups.map((g, gi) => g.values.map((v, vi) => {
      const h = (v.v / max) * (H - padB - padT); const x = gi * gw + gw / 2 - (g.values.length * bw) / 2 + vi * bw + 3; const y = H - padB - h;
      return `<rect x="${x}" y="${y}" width="${bw - 6}" height="${h}" rx="4" class="ch-bar grow ${v.cls || ""}" style="--i:${gi}"/>
              <text x="${x + (bw - 6) / 2}" y="${y - 6}" text-anchor="middle" class="ch-val">${esc(v.text || v.v)}</text>`;
    }).join("") + `<text x="${gi * gw + gw / 2}" y="${H - 12}" text-anchor="middle" class="ch-lbl">${esc(g.label)}</text>`).join("");
    return `<svg class="ch ch-vbar" viewBox="0 0 ${W} ${H}"><line x1="0" x2="${W}" y1="${H - padB}" y2="${H - padB}" class="ch-axis"/>${bars}</svg>`;
  }

  /* Line chart, optional goal band and markers. series: [{values:[], cls, label}] labels: [] */
  function line(labels, series, o = {}) {
    const W = o.w || 520, H = o.h || 200, padL = 44, padR = 16, padT = 16, padB = 26;
    const all = series.flatMap((s) => s.values).concat(o.goal ? [o.goal] : []);
    const max = o.max || nice(Math.max(...all) * 1.05), min = o.min != null ? o.min : 0;
    const X = (i) => padL + (i * (W - padL - padR)) / Math.max(1, labels.length - 1);
    const Y = (v) => H - padB - ((v - min) / (max - min)) * (H - padT - padB);
    const grid = [0, 0.5, 1].map((f) => { const v = min + (max - min) * f; return `<line x1="${padL}" x2="${W - padR}" y1="${Y(v)}" y2="${Y(v)}" class="ch-grid"/><text x="${padL - 6}" y="${Y(v) + 4}" text-anchor="end" class="ch-ax">${o.yfmt ? o.yfmt(v) : fmtK(v)}</text>`; }).join("");
    const goal = o.goal ? `<rect x="${padL}" y="${Y(o.goal) - 5}" width="${W - padL - padR}" height="10" class="ch-goalband"/><line x1="${padL}" x2="${W - padR}" y1="${Y(o.goal)}" y2="${Y(o.goal)}" class="ch-goal"/><text x="${W - padR}" y="${Y(o.goal) - 8}" text-anchor="end" class="ch-goaltxt">${esc(o.goalLabel || "Goal")}</text>` : "";
    const paths = series.map((s, si) => {
      const d = s.values.map((v, i) => (i ? "L" : "M") + X(i).toFixed(1) + " " + Y(v).toFixed(1)).join(" ");
      const area = s.area ? `<path d="${d} L${X(s.values.length - 1)} ${Y(min)} L${X(0)} ${Y(min)} Z" class="ch-area ${s.cls || ""}"/>` : "";
      const end = s.values.length - 1;
      return `${area}<path d="${d}" class="ch-line draw ${s.cls || ""}" pathLength="1"/><circle cx="${X(end)}" cy="${Y(s.values[end])}" r="4" class="ch-dot ${s.cls || ""}"/>${s.label ? `<text x="${X(end) - 6}" y="${Y(s.values[end]) - 9}" text-anchor="end" class="ch-sl ${s.cls || ""}">${esc(s.label)}</text>` : ""}`;
    }).join("");
    const marks = (o.markers || []).map((m) => `<g class="ch-mark"><line x1="${X(m.i)}" x2="${X(m.i)}" y1="${padT}" y2="${H - padB}"/><circle cx="${X(m.i)}" cy="${padT + 4}" r="7"/><text x="${X(m.i)}" y="${padT + 8}" text-anchor="middle">${m.n}</text></g>`).join("");
    const xl = labels.map((l, i) => (labels.length <= 8 || i % Math.ceil(labels.length / 6) === 0 || i === labels.length - 1) ? `<text x="${X(i)}" y="${H - 8}" text-anchor="middle" class="ch-ax">${esc(l)}</text>` : "").join("");
    return `<svg class="ch ch-linechart" viewBox="0 0 ${W} ${H}">${grid}${goal}${marks}${paths}${xl}</svg>`;
  }

  /* Stacked area: layers bottom→top [{values, cls, label}] */
  function stacked(labels, layers, o = {}) {
    const W = o.w || 560, H = o.h || 210, padL = 48, padR = 12, padT = 14, padB = 26;
    const tot = labels.map((_, i) => layers.reduce((a, l) => a + l.values[i], 0));
    const max = nice(Math.max(...tot));
    const X = (i) => padL + (i * (W - padL - padR)) / (labels.length - 1);
    const Y = (v) => H - padB - (v / max) * (H - padT - padB);
    let base = labels.map(() => 0);
    const paths = layers.map((l) => {
      const top = base.map((b, i) => b + l.values[i]);
      const d = top.map((v, i) => (i ? "L" : "M") + X(i).toFixed(1) + " " + Y(v).toFixed(1)).join(" ") + " " + base.map((v, i) => "L" + X(base.length - 1 - i).toFixed(1) + " " + Y(base[base.length - 1 - i]).toFixed(1)).join(" ") + " Z";
      base = top; return `<path d="${d}" class="ch-stack ${l.cls}"/>`;
    }).join("");
    const grid = [0, 0.5, 1].map((f) => `<line x1="${padL}" x2="${W - padR}" y1="${Y(max * f)}" y2="${Y(max * f)}" class="ch-grid"/><text x="${padL - 6}" y="${Y(max * f) + 4}" text-anchor="end" class="ch-ax">${fmt$(max * f)}</text>`).join("");
    const xl = labels.map((l, i) => (i % 3 === 0 || i === labels.length - 1) ? `<text x="${X(i)}" y="${H - 8}" text-anchor="middle" class="ch-ax">${esc(l)}</text>` : "").join("");
    const aw = o.annotate ? o.annotate.text.length * 6.1 + 18 : 0, ax = o.annotate ? Math.max(padL, Math.min(X(o.annotate.i) - aw / 2, W - aw - 2)) : 0;
    const ann = o.annotate ? `<g class="ch-ann"><line x1="${X(o.annotate.i)}" x2="${X(o.annotate.i)}" y1="${padT + 24}" y2="${H - padB}"/><rect x="${ax}" y="${padT - 6}" width="${aw}" height="24" rx="5"/><text x="${ax + 9}" y="${padT + 10}">${esc(o.annotate.text)}</text></g>` : "";
    return `<svg class="ch ch-stacked" viewBox="0 0 ${W} ${H}">${grid}${paths}${xl}${ann}</svg>`;
  }

  /* Heatmap: rows (days) x cols (hours) values; highlight low windows */
  function heat(rows, cols, data, o = {}) {
    const cw = o.cw || 26, rh = o.rh || 20, padL = 36, padT = 18, W = padL + cols.length * cw + 4, H = padT + rows.length * rh + 4;
    const max = Math.max(...data.flat()), min = Math.min(...data.flat());
    const cells = data.map((r, ri) => r.map((v, ci) => {
      const f = (v - min) / (max - min);
      const low = o.low && o.low(ri, ci, v, f);
      return `<rect x="${padL + ci * cw}" y="${padT + ri * rh}" width="${cw - 2}" height="${rh - 2}" rx="3" class="ch-cell${low ? " low" : ""}" style="--f:${f.toFixed(2)}"><title>${rows[ri]} ${cols[ci]}:00 · ${v}</title></rect>`;
    }).join("")).join("");
    const rl = rows.map((r, i) => `<text x="${padL - 6}" y="${padT + i * rh + rh / 2 + 3}" text-anchor="end" class="ch-ax">${r}</text>`).join("");
    const cl = cols.map((c, i) => (i % 2 === 0 ? `<text x="${padL + i * cw + cw / 2 - 1}" y="${padT - 6}" text-anchor="middle" class="ch-ax">${c > 12 ? c - 12 + "p" : c === 12 ? "12p" : c + "a"}</text>` : "")).join("");
    return `<svg class="ch ch-heat" viewBox="0 0 ${W} ${H}">${rl}${cl}${cells}</svg>`;
  }

  /* Funnel: steps [{label, value}] */
  function funnel(steps, o = {}) {
    const W = o.w || 420, rh = 34, H = steps.length * (rh + 6);
    const max = steps[0].value;
    return `<svg class="ch ch-funnel" viewBox="0 0 ${W} ${H}">${steps.map((s, i) => {
      const w = Math.max(70, (s.value / max) * (W - 150)); const x = (W - 150 - w) / 2; const y = i * (rh + 6);
      return `<rect x="${x}" y="${y}" width="${w}" height="${rh}" rx="5" class="ch-fun" style="--i:${i}"/><text x="${x + w / 2}" y="${y + rh / 2 + 4}" text-anchor="middle" class="ch-funv">${esc(s.text || fmtK(s.value))}</text><text x="${W - 140}" y="${y + rh / 2 + 4}" class="ch-lbl">${esc(s.label)}</text>`;
    }).join("")}</svg>`;
  }

  /* Cohort grid: [{label,row:[pct...]}] */
  function cohort(rows, o = {}) {
    const cw = o.cw || 30, rh = 17, padL = 50, padT = 18, n = rows[0].row.length;
    const W = padL + n * cw + 4, H = padT + rows.length * rh + 2;
    const cells = rows.map((r, ri) => r.row.map((v, ci) => `<rect x="${padL + ci * cw}" y="${padT + ri * rh}" width="${cw - 2}" height="${rh - 2}" rx="2" class="ch-coh" style="--f:${((v - 40) / 60).toFixed(2)}"/><text x="${padL + ci * cw + cw / 2 - 1}" y="${padT + ri * rh + 11}" text-anchor="middle" class="ch-cohv">${v}</text>`).join("")).join("");
    const rl = rows.map((r, i) => `<text x="${padL - 6}" y="${padT + i * rh + 11}" text-anchor="end" class="ch-ax">${r.label}</text>`).join("");
    const cl = rows[0].row.map((_, i) => `<text x="${padL + i * cw + cw / 2}" y="${padT - 6}" text-anchor="middle" class="ch-ax">M${i}</text>`).join("");
    return `<svg class="ch ch-cohort" viewBox="0 0 ${W} ${H}">${rl}${cl}${cells}</svg>`;
  }

  function spark(values, o = {}) {
    const W = o.w || 90, H = o.h || 26; const max = Math.max(...values), min = Math.min(...values);
    const d = values.map((v, i) => (i ? "L" : "M") + ((i * W) / (values.length - 1)).toFixed(1) + " " + (H - 3 - ((v - min) / ((max - min) || 1)) * (H - 6)).toFixed(1)).join(" ");
    return `<svg class="ch ch-spark ${o.cls || ""}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><path d="${d}"/></svg>`;
  }

  function gauge(value, goal, o = {}) {
    const f = Math.min(1, value / goal); const r = 46, c = Math.PI * r;
    return `<svg class="ch ch-gauge" viewBox="0 0 120 70"><path d="M14 62 A46 46 0 0 1 106 62" class="ch-gtrack"/><path d="M14 62 A46 46 0 0 1 106 62" class="ch-gfill" style="stroke-dasharray:${(c * f).toFixed(1)} ${c.toFixed(1)}"/><text x="60" y="56" text-anchor="middle" class="ch-gval">${esc(o.text || pct(f))}</text></svg>`;
  }

  return { hbar, vbar, line, stacked, heat, funnel, cohort, spark, gauge, fmtK, fmt$, pct, esc };
})();
