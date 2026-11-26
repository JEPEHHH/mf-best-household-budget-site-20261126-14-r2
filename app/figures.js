// All arithmetic for the dashboard, budgets and goals lives here, separate from the
// markup. Spending means money out; saving and income are kept out of spend totals.

import { household } from './seed.js';

export function totals(state) {
  let income = 0;
  let saved = 0;
  let spent = 0;
  const byCategory = {};
  for (const row of state.transactions) {
    if (row.category === 'income') income += row.amount;
    else if (row.category === 'savings') saved += row.amount;
    else {
      spent += row.amount;
      byCategory[row.category] = (byCategory[row.category] ?? 0) + row.amount;
    }
  }
  const plannedIncome = household.income.reduce((sum, item) => sum + item.amount, 0);
  const budgetLimit = state.budgets.reduce((sum, item) => sum + item.limit, 0);
  return {
    income,
    saved,
    spent,
    leftToSpend: budgetLimit - spent,
    plannedIncome,
    budgetLimit,
    byCategory,
    net: income - saved - spent,
  };
}

export function budgetRows(state) {
  const sum = totals(state);
  return state.budgets.map((budget) => {
    const used = sum.byCategory[budget.key] ?? 0;
    return {
      ...budget,
      used,
      left: budget.limit - used,
      pct: Math.min(100, Math.round((used / budget.limit) * 100)),
      over: used > budget.limit,
    };
  });
}

export function goalRows(state) {
  return state.goals.map((goal) => ({
    ...goal,
    pct: Math.min(100, Math.round((goal.saved / goal.target) * 100)),
    remaining: Math.max(0, goal.target - goal.saved),
  }));
}

export function dailySeries(state, days = 28) {
  const series = Array.from({ length: days }, (_, i) => ({ day: i + 1, spent: 0, income: 0 }));
  for (const row of state.transactions) {
    if (row.day < 1 || row.day > days) continue;
    const cell = series[row.day - 1];
    if (row.category === 'income') cell.income += row.amount;
    else if (row.category !== 'savings') cell.spent += row.amount;
  }
  let running = 0;
  for (const cell of series) {
    running += cell.spent;
    cell.running = running;
  }
  return series;
}

export function recent(state, count = 6) {
  return [...state.transactions].sort((a, b) => b.day - a.day || b.id - a.id).slice(0, count);
}

export function accountBalances(state) {
  const sum = totals(state);
  return household.accounts.map((account) => {
    const delta = state.transactions
      .filter((row) => row.account === account.name)
      .reduce((acc, row) => acc + (row.category === 'income' ? row.amount : -row.amount), 0);
    return { ...account, closing: account.balance + delta, delta };
  });
}
