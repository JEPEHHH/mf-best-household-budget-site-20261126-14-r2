// Transactions page: a filterable ledger with a working add-entry form.
// The form writes into shared state; boot.js re-renders after each change.

import { household, categories } from './seed.js';
import { money, shortMoney, esc } from './store.js';
import { totals } from './figures.js';

export function transactions(state, filter = 'all') {
  const sum = totals(state);
  const options = categories.map((cat) => `<option value="${cat.key}">${esc(cat.label)}</option>`).join('');
  const accounts = household.accounts.map((acc) => `<option value="${esc(acc.name)}">${esc(acc.name)}</option>`).join('');
  const keys = filter === 'all' ? null : filter.split(',');

  const rows = state.transactions
    .filter((row) => !keys || keys.includes(row.category))
    .sort((a, b) => a.day - b.day || a.id - b.id)
    .map((row) => {
      const cat = categories.find((c) => c.key === row.category);
      const sign = row.category === 'income' ? '+' : '-';
      return `<tr>
        <td class="num">${String(row.day).padStart(2, '0')}</td>
        <td><b>${esc(row.title)}</b><small>${esc(row.account)}</small></td>
        <td><span class="tag" style="--tag:${cat?.color ?? '#54707c'}">${esc(cat?.label ?? row.category)}</span></td>
        <td class="num ${row.category === 'income' ? 'in' : 'out'}">${sign}${esc(money(row.amount))}</td>
        <td class="num"><button class="icon-btn" data-remove="${row.id}" aria-label="Remove ${esc(row.title)}">×</button></td>
      </tr>`;
    }).join('');

  const filters = [{ key: 'all', label: 'Everything' },
    { key: 'income', label: 'Income' },
    { key: 'food,home,travel,school,fun', label: 'Spending' },
    { key: 'savings', label: 'Savings' }]
    .map((item) => `<button class="filter ${filter === item.key ? 'on' : ''}" data-filter="${item.key}">${esc(item.label)}</button>`).join('');

  return `
  <section class="page-head">
    <p class="eyebrow">Ledger · ${esc(household.month)}</p>
    <h1>Every rupee, in one list.</h1>
    <p class="lede">${state.transactions.length} entries recorded · ${esc(money(sum.income))} in · ${esc(money(sum.spent))} out · ${esc(money(sum.saved))} saved.</p>
  </section>

  <section class="two-col">
    <article class="panel wide">
      <div class="panel-head"><div><h2>Entries</h2><p>Sorted by day. Remove any line with the × button.</p></div></div>
      <div class="filters">${filters}</div>
      <div class="table-wrap"><table class="ledger">
        <thead><tr><th>Day</th><th>What</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
        <tbody>${rows || '<tr><td colspan="5" class="empty">No entries in this view.</td></tr>'}</tbody>
        <tfoot><tr><td colspan="3">Shown entries</td><td class="num">${state.transactions.filter((r) => !keys || keys.includes(r.category)).length}</td><td></td></tr></tfoot>
      </table></div>
    </article>

    <article class="panel">
      <div class="panel-head"><div><h2>Add an entry</h2><p>New entries appear at once and survive a refresh.</p></div></div>
      <form id="add-form" class="form">
        <label>Day of the month
          <input name="day" type="number" min="1" max="28" value="28" required>
        </label>
        <label>What was it?
          <input name="title" type="text" maxlength="60" placeholder="e.g. Weekly market shop" required>
        </label>
        <label>Category
          <select name="category" required>${options}</select>
        </label>
        <label>Account
          <select name="account" required>${accounts}</select>
        </label>
        <label>Amount
          <input name="amount" type="number" min="0" placeholder="250000" required>
        </label>
        <button class="button" type="submit">Save entry</button>
        <p class="form-note" id="form-note" role="status"></p>
      </form>
    </article>
  </section>`;
}
