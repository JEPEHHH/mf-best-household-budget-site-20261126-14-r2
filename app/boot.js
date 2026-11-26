// Boot module: route the hash to a view, then wire the controls each view exposes.
// State lives in store.js; all figures are derived fresh on every render.

import { household } from './seed.js';
import { loadState, saveState, resetState, esc } from './store.js';
import { totals } from './figures.js';
import { overview } from './view-overview.js';
import { transactions } from './view-transactions.js';
import { budgets } from './view-budgets.js';
import { goals } from './view-goals.js';
import { guide } from './view-guide.js';

const page = document.getElementById('page');
const footer = document.getElementById('footer-stat');
const nav = document.getElementById('nav');
let state = loadState(household);
let filter = 'all';
let notice = '';

const views = {
  overview: () => overview(state),
  transactions: () => transactions(state, filter),
  budgets: () => budgets(state),
  goals: () => goals(state),
  guide: () => guide(),
};

function route() {
  const name = (location.hash || '#overview').slice(1).split('/')[0];
  const key = Object.hasOwn(views, name) ? name : 'overview';
  const sum = totals(state);
  page.innerHTML = views[key]();
  if (notice) {
    const slot = document.createElement('p');
    slot.className = 'notice';
    slot.setAttribute('role', 'status');
    slot.textContent = notice;
    page.prepend(slot);
    notice = '';
  }
  footer.textContent = `${household.name} · ${state.transactions.length} entries`;
  for (const link of nav.querySelectorAll('a')) {
    link.classList.toggle('active', link.getAttribute('href') === `#${key}`);
  }
  bind();
}

function commit(message) {
  saveState(state);
  notice = message;
  route();
}

function bind() {
  const add = document.getElementById('add-form');
  if (add) add.addEventListener('submit', (event) => {
    event.preventDefault();
    const form = new FormData(add);
    const amount = Number(form.get('amount'));
    const day = Number(form.get('day'));
    const title = String(form.get('title') ?? '').trim();
    if (!title || !Number.isFinite(amount) || amount <= 0 || day < 1 || day > 28) {
      const slot = document.getElementById('form-note');
      if (slot) slot.textContent = 'Use a title, a day from 1 to 28 and an amount above zero.';
      return;
    }
    state.transactions.push({
      id: Math.max(0, ...state.transactions.map((row) => row.id)) + 1,
      day,
      title,
      category: String(form.get('category')),
      amount,
      account: String(form.get('account')),
    });
    commit('Entry saved. The ledger and all totals have been updated.');
  });

  for (const button of page.querySelectorAll('[data-filter]')) {
    button.addEventListener('click', () => {
      filter = button.dataset.filter;
      route();
    });
  }

  for (const button of page.querySelectorAll('[data-remove]')) {
    button.addEventListener('click', () => {
      const id = Number(button.dataset.remove);
      state.transactions = state.transactions.filter((row) => row.id !== id);
      commit('Entry removed.');
    });
  }

  for (const form of page.querySelectorAll('[data-limit]')) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const limit = Number(new FormData(form).get('limit'));
      if (!Number.isFinite(limit) || limit <= 0) return;
      const budget = state.budgets.find((item) => item.key === form.dataset.limit);
      if (budget) budget.limit = limit;
      commit(`${budget?.label ?? 'Envelope'} limit is now ${esc(limit.toLocaleString('en-US'))}.`);
    });
  }

  for (const form of page.querySelectorAll('[data-goal]')) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const amount = Number(new FormData(form).get('amount'));
      if (!Number.isFinite(amount) || amount <= 0) return;
      const goal = state.goals.find((item) => item.key === form.dataset.goal);
      if (goal) goal.saved += amount;
      commit(`${goal?.label ?? 'Goal'} received ${esc(amount.toLocaleString('en-US'))}.`);
    });
  }

  const reset = document.getElementById('reset-button');
  if (reset) reset.addEventListener('click', () => {
    state = resetState(household);
    filter = 'all';
    commit('Sample figures restored.');
  });
}

globalThis.addEventListener('hashchange', route);
route();
