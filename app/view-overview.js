// Overview page: the month at a glance, with the numbers a household checks first.

import { household, categories } from './seed.js';
import { money, shortMoney, percent, esc } from './store.js';
import { totals, budgetRows, dailySeries, recent, accountBalances } from './figures.js';
import { barChart, sparkline, progressBar } from './charts.js';

export function overview(state) {
  const sum = totals(state);
  const budgets = budgetRows(state);
  const series = dailySeries(state);
  const accounts = accountBalances(state);
  const rows = recent(state, 5);
  const planned = sum.plannedIncome;
  const incomePct = percent(sum.income, planned);
  const colorOf = (key) => categories.find((cat) => cat.key === key)?.color ?? '#54707c';

  const cards = [
    { label: 'Money in this month', value: money(sum.income), sub: `${incomePct}% of planned ${shortMoney(planned)}`, tone: 'good' },
    { label: 'Spent so far', value: money(sum.spent), sub: `of ${shortMoney(sum.budgetLimit)} budgeted`, tone: 'warm' },
    { label: 'Left to spend', value: money(sum.leftToSpend), sub: 'before the envelope is empty', tone: 'neutral' },
    { label: 'Put aside', value: money(sum.saved), sub: 'moved to the savings jar', tone: 'cool' },
  ].map((card) => `<article class="stat-card ${card.tone}"><span class="stat-label">${esc(card.label)}</span><strong>${esc(card.value)}</strong><span class="stat-sub">${esc(card.sub)}</span></article>`).join('');

  const budgetList = budgets.map((row) => `
    <li class="budget-line">
      <span class="dot" style="background:${row.color}"></span>
      <span class="budget-name">${esc(row.label)}</span>
      ${progressBar(row.pct, row.color)}
      <span class="budget-num">${esc(shortMoney(row.used))} / ${esc(shortMoney(row.limit))}</span>
    </li>`).join('');

  const recentList = rows.map((row) => `
    <li class="tx-line">
      <span class="day">${String(row.day).padStart(2, '0')}</span>
      <span class="tx-title">${esc(row.title)}</span>
      <span class="tag" style="--tag:${colorOf(row.category)}">${esc(row.category)}</span>
      <b class="${row.category === 'income' ? 'in' : 'out'}">${row.category === 'income' ? '+' : '-'}${esc(shortMoney(row.amount))}</b>
    </li>`).join('');

  const accountList = accounts.map((acc) => `
    <li><span>${esc(acc.name)}</span><b>${esc(money(acc.closing))}</b></li>`).join('');

  return `
  <section class="hero">
    <div>
      <p class="eyebrow">${esc(household.name)} · ${esc(household.month)} · ${household.members} people</p>
      <h1>One calm place for the month's money.</h1>
      <p class="lede">Everything below is real, editable and kept on this device. See what came in, what went out, and what is still safe to spend.</p>
      <div class="hero-actions"><a class="button" href="#transactions">Add a transaction</a><a class="button ghost" href="#budgets">Check envelopes</a></div>
    </div>
    <div class="hero-panel">
      <span class="panel-cap">Cumulative spend</span>
      ${sparkline(series)}
      <div class="panel-foot"><span>Day 1</span><strong>${esc(shortMoney(sum.spent))} by day 28</strong></div>
    </div>
  </section>

  <section class="stats">${cards}</section>

  <section class="two-col">
    <article class="panel wide">
      <div class="panel-head"><div><h2>Daily spending</h2><p>Every out-going rupee, day by day.</p></div><span class="chip">${esc(household.month)}</span></div>
      ${barChart(series)}
      <p class="note">Busiest day: ${esc(busiestDay(series))}. Hover a bar for its exact amount.</p>
    </article>
    <article class="panel">
      <div class="panel-head"><div><h2>Envelopes</h2><p>How much of each budget is used.</p></div><a class="link" href="#budgets">Edit →</a></div>
      <ul class="budget-list">${budgetList}</ul>
    </article>
  </section>

  <section class="two-col">
    <article class="panel">
      <div class="panel-head"><div><h2>Recent activity</h2><p>The last five entries in the ledger.</p></div><a class="link" href="#transactions">All entries →</a></div>
      <ul class="tx-list">${recentList}</ul>
    </article>
    <article class="panel">
      <div class="panel-head"><div><h2>Where the money sits</h2><p>Closing balances after this month's entries.</p></div></div>
      <ul class="account-list">${accountList}</ul>
      <p class="note">Net this month: <b>${esc(money(sum.net))}</b> after saving.</p>
    </article>
  </section>`;
}

function busiestDay(series) {
  const top = series.reduce((best, point) => (point.spent > best.spent ? point : best), series[0]);
  return `day ${top.day} at ${shortMoney(top.spent)}`;
}
