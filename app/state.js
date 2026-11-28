// Hearth & Ledger — household state: loads the seed month, keeps the family's
// edits in localStorage, and does every sum the pages show.

import { SEED_TRANSACTIONS, SEED_BUDGETS, SEED_BILLS, SEED_GOALS, SEED_WISHES, SEED_LONG_GOALS } from './data.js';

const STORAGE_KEY = 'hearth-ledger-v1';

function seedState() {
  return {
    transactions: [...SEED_TRANSACTIONS],
    budgets: { ...SEED_BUDGETS },
    bills: SEED_BILLS.map((b) => ({ ...b })),
    goals: SEED_GOALS.map((g) => ({ ...g })),
    wishes: SEED_WISHES.map((w) => ({ ...w })),
    longGoals: SEED_LONG_GOALS.map((g) => ({ ...g })),
    routineDone: [true, true, false, false, false],
    monthNote: '',
    familyMotto: '',
    banner: null,
    nextId: 100,
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedState();
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.transactions)) return seedState();
    if (!Array.isArray(parsed.wishes)) parsed.wishes = SEED_WISHES.map((w) => ({ ...w }));
    if (!Array.isArray(parsed.longGoals)) parsed.longGoals = SEED_LONG_GOALS.map((g) => ({ ...g }));
    if (typeof parsed.monthNote !== 'string') parsed.monthNote = '';
    if (typeof parsed.familyMotto !== 'string') parsed.familyMotto = '';
    return parsed;
  } catch {
    return seedState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Private mode or a full disk: the site keeps working for this visit.
  }
}

export function resetState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Nothing to clear; a fresh seed is returned either way.
  }
  return seedState();
}

export function money(value) {
  const sign = value < 0 ? '−' : '';
  const abs = Math.abs(value);
  return `${sign}$${abs.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function moneyShort(value) {
  const sign = value < 0 ? '−' : '';
  const abs = Math.abs(value);
  return `${sign}$${abs.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
}

export function monthTotals(state) {
  let income = 0;
  let spent = 0;
  for (const t of state.transactions) {
    if (t.amount >= 0) income += t.amount;
    else spent += -t.amount;
  }
  const left = income - spent;
  const savingsRate = income > 0 ? Math.round((left / income) * 100) : 0;
  return { income, spent, left, savingsRate };
}

export function spentByCategory(state) {
  const totals = {};
  for (const t of state.transactions) {
    if (t.amount < 0) totals[t.category] = (totals[t.category] ?? 0) + -t.amount;
  }
  return totals;
}

export function budgetRows(state, categories) {
  const spent = spentByCategory(state);
  return categories
    .filter((c) => c.id !== 'income')
    .map((c) => {
      const budget = state.budgets[c.id] ?? 0;
      const used = spent[c.id] ?? 0;
      const pct = budget > 0 ? Math.round((used / budget) * 100) : 0;
      return { category: c, budget, used, left: budget - used, pct, barPct: Math.min(100, pct), over: used > budget };
    })
    .sort((a, b) => b.pct - a.pct);
}
