// Tiny hand-drawn SVG charts. No library, no canvas, no network: the markup these
// functions return is inserted into the page by the view that asked for it.

import { esc } from './store.js';
import { shortMoney } from './store.js';

export function barChart(series, color = '#d97742') {
  const w = 720;
  const h = 190;
  const pad = 26;
  const peak = Math.max(1, ...series.map((point) => point.spent));
  const step = (w - pad * 2) / series.length;
  const bars = series.map((point, i) => {
    const bh = Math.round((point.spent / peak) * (h - pad * 2));
    const x = pad + i * step + 1;
    const y = h - pad - bh;
    return `<rect x="${x.toFixed(1)}" y="${y}" width="${(step - 3).toFixed(1)}" height="${Math.max(1, bh)}" rx="3" fill="${color}" opacity="${point.day === 28 ? 1 : 0.78}"><title>Day ${point.day}: ${esc(shortMoney(point.spent))}</title></rect>`;
  }).join('');
  const ticks = [0, 0.5, 1].map((f) => {
    const y = h - pad - f * (h - pad * 2);
    return `<line x1="${pad}" y1="${y}" x2="${w - pad}" y2="${y}" stroke="#d9e1e4"/><text x="4" y="${y + 4}" class="axis">${esc(shortMoney(Math.round(f * peak)))}</text>`;
  }).join('');
  return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="Daily spending across the month">${ticks}${bars}</svg>`;
}

export function donut(rows, total) {
  const radius = 54;
  const ring = 20;
  const c = 2 * Math.PI * radius;
  let offset = 0;
  const parts = rows.map((row) => {
    const share = total ? row.used / total : 0;
    const length = share * c;
    const piece = `<circle cx="72" cy="72" r="${radius}" fill="none" stroke="${row.color}" stroke-width="${ring}" stroke-dasharray="${length.toFixed(2)} ${(c - length).toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}"><title>${esc(row.label)}: ${esc(shortMoney(row.used))}</title></circle>`;
    offset += length;
    return piece;
  }).join('');
  return `<svg class="donut" viewBox="0 0 144 144" role="img" aria-label="Spending split by category"><circle cx="72" cy="72" r="${radius}" fill="none" stroke="#e9eeef" stroke-width="${ring}"/>${parts}<text x="72" y="68" class="donut-num" text-anchor="middle">${esc(shortMoney(total))}</text><text x="72" y="86" class="donut-cap" text-anchor="middle">spent</text></svg>`;
}

export function sparkline(series, color = '#4e8f63') {
  const w = 300;
  const h = 64;
  const peak = Math.max(1, ...series.map((point) => point.running));
  const points = series.map((point, i) => {
    const x = 4 + (i / (series.length - 1)) * (w - 8);
    const y = h - 6 - (point.running / peak) * (h - 14);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');
  return `<svg class="spark" viewBox="0 0 ${w} ${h}" role="img" aria-label="Cumulative spending trend"><polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/></svg>`;
}

export function progressBar(pct, color) {
  return `<span class="meter"><span class="meter-fill" style="width:${pct}%;background:${color}"></span></span>`;
}
