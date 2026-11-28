// Hearth & Ledger — the router and the wiring: every control on every page
// (the add-entry form, search, filters, budget plans, goal contributions,
// bill checkboxes and the routine) is connected here.

import { loadState, saveState, resetState } from './state.js';
import { dashboardView, transactionsView, budgetsView, goalsView, compareView, wishlistView } from './views.js';

let state = loadState();
const filter = { query: '', category: 'all', newCategory: 'groceries' };
const root = document.getElementById('page');

function route() {
  const hash = location.hash || '#/';
  if (hash.startsWith('#/transactions')) return 'transactions';
  if (hash.startsWith('#/budgets')) return 'budgets';
  if (hash.startsWith('#/compare')) return 'compare';
  if (hash.startsWith('#/wishlist')) return 'wishlist';
  if (hash.startsWith('#/goals')) return 'goals';
  return 'dashboard';
}

function render() {
  const page = route();
  document.querySelectorAll('.nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === `#/${page === 'dashboard' ? '' : page}` || (page === 'dashboard' && a.getAttribute('href') === '#/'));
  });
  if (page === 'dashboard') root.innerHTML = dashboardView(state);
  if (page === 'transactions') root.innerHTML = transactionsView(state, filter);
  if (page === 'budgets') root.innerHTML = budgetsView(state);
  if (page === 'compare') root.innerHTML = compareView(state);
  if (page === 'wishlist') root.innerHTML = wishlistView(state);
  if (page === 'goals') root.innerHTML = goalsView(state);
  wire(page);
  window.scrollTo(0, 0);
}

function persistAndRender() {
  saveState(state);
  render();
}

function wire(page) {
  if (page === 'dashboard') {
    const fileInput = document.getElementById('banner-file');
    if (fileInput) {
      fileInput.addEventListener('change', () => {
        const file = fileInput.files?.[0];
        if (!file) return;
        const url = URL.createObjectURL(file);
        const img = new Image();
        img.onload = () => {
          const scale = Math.min(1, 1200 / img.naturalWidth);
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.naturalWidth * scale);
          canvas.height = Math.round(img.naturalHeight * scale);
          canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
          URL.revokeObjectURL(url);
          state.banner = canvas.toDataURL('image/jpeg', 0.82);
          persistAndRender();
        };
        img.src = url;
      });
    }
    const reset = document.getElementById('banner-reset');
    if (reset) {
      reset.addEventListener('click', () => {
        state.banner = null;
        persistAndRender();
      });
    }
  }
  if (page === 'transactions') {
    const form = document.getElementById('add-form');
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const amount = Math.abs(Number(data.get('amount')));
      if (!amount) return;
      filter.newCategory = String(data.get('category'));
      state.transactions.push({
        id: `t${state.nextId++}`,
        date: String(data.get('date')),
        text: String(data.get('text')).trim(),
        category: filter.newCategory,
        amount: data.get('kind') === 'in' ? amount : -amount,
      });
      persistAndRender();
    });
    const search = document.getElementById('tx-search');
    search.addEventListener('input', () => {
      filter.query = search.value;
      const cursor = search.selectionStart;
      render();
      const again = document.getElementById('tx-search');
      again.focus();
      again.setSelectionRange(cursor, cursor);
    });
    document.getElementById('tx-filter').addEventListener('change', (event) => {
      filter.category = event.target.value;
      render();
    });
    root.querySelectorAll('[data-remove]').forEach((button) => {
      button.addEventListener('click', () => {
        state.transactions = state.transactions.filter((t) => t.id !== button.dataset.remove);
        persistAndRender();
      });
    });
  }
  if (page === 'budgets') {
    root.querySelectorAll('.budget-form').forEach((form) => {
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        const value = Number(new FormData(form).get('budget'));
        if (Number.isFinite(value) && value >= 0) {
          state.budgets[form.dataset.budget] = value;
          persistAndRender();
        }
      });
    });
  }
  if (page === 'wishlist') {
    root.querySelectorAll('[data-promote]').forEach((button) => {
      button.addEventListener('click', () => {
        const wish = state.wishes.find((w) => w.id === button.dataset.promote);
        if (!wish) return;
        wish.status = 'promoted';
        state.goals.push({
          id: `g${state.nextId++}`,
          name: wish.name,
          target: wish.price,
          saved: Math.min(wish.price, Math.round(wish.kept)),
          note: `Promoted from the wishlist — ${wish.owner}'s wish, earned by its trade. ${wish.why}`,
          pieces: [],
        });
        persistAndRender();
      });
    });
    root.querySelectorAll('[data-letgo]').forEach((button) => {
      button.addEventListener('click', () => {
        const wish = state.wishes.find((w) => w.id === button.dataset.letgo);
        if (wish) {
          wish.status = 'let-go';
          persistAndRender();
        }
      });
    });
    const form = document.getElementById('wish-form');
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const price = Number(data.get('price'));
      const name = String(data.get('name')).trim();
      if (!name || !(price > 0)) return;
      state.wishes.push({
        id: `w${state.nextId++}`,
        name,
        price,
        owner: String(data.get('owner')),
        why: String(data.get('why')).trim(),
        tradeCategory: String(data.get('tradeCategory')),
        tradeMonths: Math.max(1, Number(data.get('tradeMonths')) || 1),
        monthsDone: 0,
        kept: 0,
        status: 'waiting',
      });
      persistAndRender();
    });
  }
  if (page === 'goals') {
    const noteForm = document.getElementById('month-note-form');
    if (noteForm) {
      noteForm.addEventListener('submit', (event) => {
        event.preventDefault();
        state.monthNote = String(new FormData(noteForm).get('note')).trim();
        persistAndRender();
      });
    }
    const mottoForm = document.getElementById('motto-form');
    if (mottoForm) {
      mottoForm.addEventListener('submit', (event) => {
        event.preventDefault();
        state.familyMotto = String(new FormData(mottoForm).get('motto')).trim();
        persistAndRender();
      });
    }
    const goalAddForm = document.getElementById('goal-add-form');
    if (goalAddForm) {
      goalAddForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const data = new FormData(goalAddForm);
        const name = String(data.get('name')).trim();
        const target = Number(data.get('target'));
        if (!name || !(target > 0)) return;
        const pieces = [];
        for (const n of [1, 2, 3]) {
          const label = String(data.get(`piece${n}Label`) ?? '').trim();
          const amount = Number(data.get(`piece${n}Amount`));
          if (label && amount > 0) pieces.push([label, amount]);
        }
        state.goals.push({
          id: `g${state.nextId++}`,
          name,
          target,
          saved: Math.min(target, Math.max(0, Number(data.get('saved')) || 0)),
          note: String(data.get('note')).trim(),
          pieces,
        });
        persistAndRender();
      });
    }
    root.querySelectorAll('.long-goal-form').forEach((form) => {
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        const value = Number(new FormData(form).get('monthly'));
        const goal = state.longGoals.find((g) => g.id === form.dataset.longGoal);
        if (goal && Number.isFinite(value) && value >= 0) {
          goal.monthly = value;
          persistAndRender();
        }
      });
    });
    root.querySelectorAll('.goal-form:not(.long-goal-form)').forEach((form) => {
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        const value = Number(new FormData(form).get('amount'));
        const goal = state.goals.find((g) => g.id === form.dataset.goal);
        if (goal && value > 0) {
          goal.saved = Math.min(goal.target, goal.saved + value);
          persistAndRender();
        }
      });
    });
    root.querySelectorAll('[data-bill]').forEach((box) => {
      box.addEventListener('change', () => {
        const bill = state.bills.find((b) => b.id === box.dataset.bill);
        if (bill) {
          bill.paid = box.checked;
          persistAndRender();
        }
      });
    });
    root.querySelectorAll('[data-routine]').forEach((box) => {
      box.addEventListener('change', () => {
        state.routineDone[Number(box.dataset.routine)] = box.checked;
        saveState(state);
      });
    });
    document.getElementById('reset-demo').addEventListener('click', () => {
      state = resetState();
      render();
    });
  }
}

window.addEventListener('hashchange', render);
render();
