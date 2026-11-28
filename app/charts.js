// Hearth & Ledger — charts drawn as inline SVG, so the site needs no library
// and no network: a spending donut and a six-month income/spending bar chart.

function polar(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}

function arcPath(cx, cy, rOuter, rInner, startAngle, endAngle) {
  const [x1, y1] = polar(cx, cy, rOuter, startAngle);
  const [x2, y2] = polar(cx, cy, rOuter, endAngle);
  const [x3, y3] = polar(cx, cy, rInner, endAngle);
  const [x4, y4] = polar(cx, cy, rInner, startAngle);
  const large = endAngle - startAngle > 180 ? 1 : 0;
  return `M ${x1} ${y1} A ${rOuter} ${rOuter} 0 ${large} 1 ${x2} ${y2} L ${x3} ${y3} A ${rInner} ${rInner} 0 ${large} 0 ${x4} ${y4} Z`;
}

// rows: [{label, color, value}] — renders a donut with a legend beside it.
export function donutChart(rows, centerLabel, centerValue) {
  const total = rows.reduce((s, r) => s + r.value, 0);
  if (total <= 0) return '<p class="muted">Nothing spent yet this month.</p>';
  // Percentages by largest remainder, so the legend always adds up to 100.
  const rawPcts = rows.map((r) => (r.value / total) * 100);
  const pcts = rawPcts.map((v) => Math.floor(v));
  let rest = 100 - pcts.reduce((s, v) => s + v, 0);
  for (const [, i] of rawPcts.map((v, i) => [v - Math.floor(v), i]).sort((a, b) => b[0] - a[0])) {
    if (rest <= 0) break;
    pcts[i] += 1;
    rest -= 1;
  }
  let angle = 0;
  const slices = rows
    .map((r, i) => {
      const sweep = (r.value / total) * 360;
      const path = arcPath(90, 90, 84, 52, angle + 0.6, angle + sweep - 0.6);
      angle += sweep;
      return `<path d="${path}" fill="${r.color}"><title>${r.label}: ${pcts[i]}%</title></path>`;
    })
    .join('');
  const legend = rows
    .map(
      (r, i) =>
        `<li><span class="dot" style="background:${r.color}"></span>${r.label}<strong>${pcts[i]}%</strong></li>`,
    )
    .join('');
  return `<div class="donut-wrap"><svg viewBox="0 0 180 180" class="donut" role="img" aria-label="Spending by category">${slices}<text x="90" y="86" class="donut-center-top">${centerLabel}</text><text x="90" y="108" class="donut-center">${centerValue}</text></svg><ul class="legend">${legend}</ul></div>`;
}

// Twelve months of spending, this year against last year: a solid bar for
// 2026 beside a pale bar for the same month in 2025. December 2026 has no
// solid bar yet — the pale one stands there as the month to beat.
export function yearTrendBars(trend) {
  const max = 4400;
  const width = 760;
  const height = 210;
  const base = 172;
  const group = width / trend.length;
  const bars = trend
    .map((m, i) => {
      const x = i * group + 8;
      const lastH = Math.round((m.lastYear / max) * 140);
      const last = `<rect x="${x}" y="${base - lastH}" width="19" height="${lastH}" rx="3" fill="#cbbfa5"><title>${m.label} 2025 spent $${m.lastYear.toLocaleString()}</title></rect>`;
      const cur =
        m.thisYear == null
          ? `<text x="${x + 20}" y="${base - 8}" class="bar-note" text-anchor="middle">to come</text>`
          : `<rect x="${x + 22}" y="${base - Math.round((m.thisYear / max) * 140)}" width="19" height="${Math.round((m.thisYear / max) * 140)}" rx="3" fill="#b4552d"><title>${m.label} 2026 spent $${m.thisYear.toLocaleString()}</title></rect>`;
      return `${last}${cur}<text x="${x + 20}" y="${base + 20}" class="bar-label">${m.label}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${width} ${height}" class="bars" role="img" aria-label="Monthly spending in 2026 against the same months in 2025">${bars}<line x1="0" y1="${base}" x2="${width}" y2="${base}" class="axis"/></svg><p class="chart-key"><span class="dot" style="background:#b4552d"></span>2026<span class="dot" style="background:#cbbfa5"></span>2025, same month</p>`;
}

// Six months of income vs spending, grouped bars with month labels.
export function sixMonthBars() {
  const months = [
    { label: 'Jun', income: 6740, spent: 3610 },
    { label: 'Jul', income: 6925, spent: 3785 },
    { label: 'Aug', income: 6925, spent: 3840 },
    { label: 'Sep', income: 6925, spent: 3590 },
    { label: 'Oct', income: 6925, spent: 3715 },
    { label: 'Nov', income: 6925, spent: 3521 },
  ];
  const max = 7200;
  const width = 520;
  const height = 190;
  const base = 158;
  const group = width / months.length;
  const bars = months
    .map((m, i) => {
      const x = i * group + 14;
      const inH = Math.round((m.income / max) * 130);
      const outH = Math.round((m.spent / max) * 130);
      return `<rect x="${x}" y="${base - inH}" width="20" height="${inH}" rx="3" fill="#2e7d5b"><title>${m.label} income $${m.income.toLocaleString()}</title></rect><rect x="${x + 24}" y="${base - outH}" width="20" height="${outH}" rx="3" fill="#b4552d"><title>${m.label} spent $${m.spent.toLocaleString()}</title></rect><text x="${x + 22}" y="${base + 20}" class="bar-label">${m.label}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${width} ${height}" class="bars" role="img" aria-label="Income and spending, June to November">${bars}<line x1="0" y1="${base}" x2="${width}" y2="${base}" class="axis"/></svg><p class="chart-key"><span class="dot" style="background:#2e7d5b"></span>Money in<span class="dot" style="background:#b4552d"></span>Money out — November is the month in progress, spending so far.</p>`;
}
