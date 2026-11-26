// Goals page: savings targets with working top-up buttons and a reset control.

import { money, shortMoney, esc } from './store.js';
import { goalRows, totals } from './figures.js';
import { progressBar } from './charts.js';

export function goals(state) {
  const rows = goalRows(state);
  const sum = totals(state);
  const totalTarget = rows.reduce((n, goal) => n + goal.target, 0);
  const totalSaved = rows.reduce((n, goal) => n + goal.saved, 0);

  const cards = rows.map((goal, index) => `
    <article class="goal-card">
      <div class="card-top"><span class="goal-index">0${index + 1}</span><h3>${esc(goal.label)}</h3></div>
      <p class="goal-note">${esc(goal.note)}</p>
      <p class="card-value">${esc(money(goal.saved))} <small>of ${esc(shortMoney(goal.target))}</small></p>
      ${progressBar(goal.pct, '#3d7d8c')}
      <div class="card-foot"><span>${goal.pct}% there</span><span>${esc(shortMoney(goal.remaining))} to go</span></div>
      <form class="inline-form" data-goal="${esc(goal.key)}">
        <label>Add to this goal
          <input type="number" name="amount" min="0" placeholder="100000" required>
        </label>
        <button class="button small" type="submit">Top up</button>
      </form>
    </article>`).join('');

  return `
  <section class="page-head">
    <p class="eyebrow">Goals · saving with a reason</p>
    <h1>Small transfers, real milestones.</h1>
    <p class="lede">Three things this household is saving for. Add money to any goal and its progress bar moves immediately.</p>
  </section>

  <section class="panel">
    <div class="panel-head"><div><h2>All goals together</h2><p>Target ${esc(money(totalTarget))} · saved ${esc(money(totalSaved))} so far this plan.</p></div><span class="chip">${Math.round((totalSaved / totalTarget) * 100)}% complete</span></div>
    <div class="three-col">
      <div><h3>Emergency first</h3><p>A fund that covers half a year of essentials keeps a surprise bill from becoming debt.</p></div>
      <div><h3>Name the date</h3><p>A goal with a month attached is easier to keep than one called "someday".</p></div>
      <div><h3>Pay yourself on payday</h3><p>This month ${esc(shortMoney(sum.saved))} moved to savings before the envelopes were spent.</p></div>
    </div>
  </section>

  <section class="grid-cards">${cards}</section>

  <section class="panel">
    <div class="panel-head"><div><h2>Start the month over</h2><p>Clear any changes you made and load the original March figures again.</p></div></div>
    <button class="button ghost" id="reset-button" type="button">Restore sample figures</button>
  </section>`;
}
