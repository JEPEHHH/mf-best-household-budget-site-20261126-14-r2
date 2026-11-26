// Budgets page: editable envelopes with a live ring chart and a top-up form.
// Changing a limit recalculates every figure on the site through figures.js.

import { money, shortMoney, esc } from './store.js';
import { budgetRows, totals } from './figures.js';
import { donut, progressBar } from './charts.js';

export function budgets(state) {
  const sum = totals(state);
  const rows = budgetRows(state);
  const ring = donut(rows, sum.spent);
  const cards = rows.map((row) => `
    <article class="budget-card ${row.over ? 'over' : ''}">
      <div class="card-top"><span class="dot" style="background:${row.color}"></span><h3>${esc(row.label)}</h3></div>
      <p class="card-value">${esc(money(row.used))}</p>
      ${progressBar(row.pct, row.color)}
      <div class="card-foot">
        <span>${row.over ? `${esc(shortMoney(-row.left))} over` : `${esc(shortMoney(row.left))} left`}</span>
        <span>of ${esc(shortMoney(row.limit))}</span>
      </div>
      <form class="inline-form" data-limit="${row.key}">
        <label>New monthly limit
          <input type="number" name="limit" min="0" value="${row.limit}" required>
        </label>
        <button class="button small" type="submit">Update</button>
      </form>
    </article>`).join('');

  const legend = rows.map((row) => `<li><span class="dot" style="background:${row.color}"></span>${esc(row.label)} <b>${esc(shortMoney(row.used))}</b></li>`).join('');

  return `
  <section class="page-head">
    <p class="eyebrow">Envelopes · ${esc(state.budgets.length)} categories</p>
    <h1>Give every rupee a job.</h1>
    <p class="lede">Set a monthly limit for each envelope. The bars and the ring update the moment you change one.</p>
  </section>

  <section class="panel ring-panel">
    <div class="ring-wrap">${ring}</div>
    <div class="ring-copy">
      <h2>Where the spending went</h2>
      <p>Total budget <b>${esc(money(sum.budgetLimit))}</b> · spent <b>${esc(money(sum.spent))}</b> · still unspent <b>${esc(money(sum.leftToSpend))}</b>.</p>
      <ul class="legend">${legend}</ul>
    </div>
  </section>

  <section class="grid-cards">${cards}</section>

  <section class="panel">
    <div class="panel-head"><div><h2>Household rule of thumb</h2><p>A plain guide this family actually uses.</p></div></div>
    <div class="three-col">
      <div><h3>50 · Needs</h3><p>Rent, food, power, transport and school. These come out first, before anything else.</p></div>
      <div><h3>30 · Wants</h3><p>Family treats, outings and small comforts. This envelope is allowed to run out.</p></div>
      <div><h3>20 · Future</h3><p>Savings jar and extra debt payments. Transfer on payday, not at month end.</p></div>
    </div>
  </section>`;
}
