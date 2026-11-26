// Small helpers for money, dates and safe HTML. Every figure the site shows passes
// through here so a screen reader and the eye read the same number.

const STORE = 'rumah-ledger-v1';

export function money(n) {
  const sign = n < 0 ? '-' : '';
  return sign + 'Rp ' + Math.abs(Math.round(n)).toLocaleString('en-US');
}

export function shortMoney(n) {
  if (Math.abs(n) >= 1000000) return 'Rp ' + (n / 1000000).toFixed(1) + 'm';
  if (Math.abs(n) >= 1000) return 'Rp ' + Math.round(n / 1000) + 'k';
  return 'Rp ' + Math.round(n);
}

export function percent(a, b) {
  return b === 0 ? 0 : Math.round((a / b) * 100);
}

export function esc(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[ch]);
}

export function loadState(seed) {
  try {
    const raw = globalThis.localStorage?.getItem(STORE);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.transactions) && Array.isArray(parsed.goals)) {
        return {
          transactions: parsed.transactions,
          goals: parsed.goals,
          budgets: Array.isArray(parsed.budgets) ? parsed.budgets : seed.budgets,
        };
      }
    }
  } catch (_) {
    // A blocked or full storage just means this session works from the seed.
  }
  return {
    transactions: seed.transactions.map((row) => ({ ...row })),
    goals: seed.goals.map((goal) => ({ ...goal })),
    budgets: seed.budgets.map((budget) => ({ ...budget })),
  };
}

export function saveState(state) {
  try {
    globalThis.localStorage?.setItem(STORE, JSON.stringify(state));
  } catch (_) {
    // Nothing breaks without storage: the current session keeps its figures.
  }
}

export function resetState(seed) {
  try {
    globalThis.localStorage?.removeItem(STORE);
  } catch (_) {
    // Ignore: the in-memory state is replaced by the caller either way.
  }
  return {
    transactions: seed.transactions.map((row) => ({ ...row })),
    goals: seed.goals.map((goal) => ({ ...goal })),
    budgets: seed.budgets.map((budget) => ({ ...budget })),
  };
}
