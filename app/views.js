// Hearth & Ledger — the four pages of the site, each rendered from state.
// Dashboard, Transactions, Budgets, and Goals & Bills.

import { HOUSEHOLD, CATEGORIES, FLOW_STEPS, PAYDAY_ROUTINE, LAST_MONTH, YEAR_TREND, WISH_OWNERS } from './data.js';
import { money, moneyShort, monthTotals, spentByCategory, budgetRows } from './state.js';
import { donutChart, sixMonthBars, yearTrendBars } from './charts.js';

export function categoryOf(id) {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0];
}

// What a category's leftover could turn into next month — concrete treats,
// priced to feel real, offered only while the budget is actually under plan.
const TREATS = {
  groceries: 'the holiday bakery box and the good cheese from the corner deli',
  dining: 'one more small dinner out — the place with the lemon pasta',
  fun: 'a family matinee with popcorn, twice over',
  transport: 'a scenic drive on a full tank, with roadside pies',
  utilities: 'thick socks, cocoa, and the heating on without a second thought',
  health: 'a massage booking for whoever carried this month',
  kids: 'the hardback book Sofia circled twice at the fair',
  'home-goods': 'fresh flowers for the table, every week of December',
  housing: 'a framed print for the bare wall by the door',
};

export function treatFor(categoryId) {
  return TREATS[categoryId] ?? 'a small, unplanned treat, taken without guilt';
}

// Miso the cat reviews the month. The verdict is computed from the real
// figures, so it changes when the family adds entries or moves a budget.
export function misoVerdict(state) {
  const rows = budgetRows(state, CATEGORIES);
  const groceries = rows.find((r) => r.category.id === 'groceries');
  const nearGoal = state.goals.find((g) => g.saved / g.target >= 0.8);
  if (groceries && groceries.over) {
    return 'The humans ate well this month. The cat food line, however, remains sacred — and fully funded.';
  }
  if (nearGoal) {
    return `The ${nearGoal.name.toLowerCase()} is nearly there. I approve. Spend it before the old one walks out the door on its own.`;
  }
  return 'Bills paid, goals fed, bowl full. A well-run house. I will nap now.';
}

export function smallJoys(state) {
  return state.transactions.filter((t) => t.amount < 0 && (t.category === 'fun' || t.category === 'dining'));
}

function bar(pct, over) {
  return `<div class="track"><div class="fill${over ? ' over' : ''}" style="width:${pct}%"></div></div>`;
}

export function dashboardView(state) {
  const totals = monthTotals(state);
  const unpaidBills = state.bills.filter((b) => !b.paid).reduce((s, b) => s + b.amount, 0);
  const decemberFloat = 1056;
  const free = Math.round((totals.left - unpaidBills - decemberFloat) * 100) / 100;
  const spent = spentByCategory(state);
  const donutRows = CATEGORIES.filter((c) => c.id !== 'income' && spent[c.id])
    .map((c) => ({ label: c.label, color: c.color, value: spent[c.id] }))
    .sort((a, b) => b.value - a.value);
  const topBudgets = budgetRows(state, CATEGORIES).slice(0, 4);
  const allRows = budgetRows(state, CATEGORIES);
  const underRows = allRows.filter((r) => r.left > 0);
  const totalLeft = underRows.reduce((s, r) => s + r.left, 0);
  const biggestTreat = [...underRows].sort((a, b) => b.left - a.left)[0];
  const groceryDiff = (spent.groceries ?? 0) - LAST_MONTH.spentByCategory.groceries;
  const homeDiff = (spent['home-goods'] ?? 0) - LAST_MONTH.spentByCategory['home-goods'];
  const joys = smallJoys(state);
  const joysTotal = joys.reduce((s, t) => s + -t.amount, 0);
  const recent = [...state.transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
  const flow = FLOW_STEPS.map(
    (s, i) =>
      `<div class="flow-step ${s.tone}"><span class="flow-num">${i + 1}</span><div><h3>${s.title}</h3><p>${s.text}</p></div></div>${i < FLOW_STEPS.length - 1 ? '<div class="flow-arrow">↓</div>' : ''}`,
  ).join('');
  return `
  <section class="hero">
    <div>
      <p class="eyebrow">${HOUSEHOLD.monthLabel} · ${HOUSEHOLD.members}</p>
      <h1>Good evening. Here is where the <em>money</em> stands.</h1>
      <p class="lede">One page for the whole month: what came in, what went out, what is already spoken for, and what is free to move to goals on payday, ${HOUSEHOLD.payday}.</p>
    </div>
    <div class="hero-cards">
      <div class="stat"><span>Money in</span><strong>${money(totals.income)}</strong></div>
      <div class="stat"><span>Money out so far</span><strong>${money(totals.spent)}</strong></div>
      <div class="stat"><span>Spoken for (Dec bills + float)</span><strong>${money(unpaidBills + decemberFloat)}</strong></div>
      <div class="stat accent"><span>Free to move to goals</span><strong>${money(free)}</strong></div>
    </div>
  </section>
  <figure class="family-banner">
    <img src="${state.banner ?? 'family.svg'}" alt="${state.banner ? 'Your own family photo, chosen by you' : 'Illustration of the Alvarez family — father, mother, child and Miso the cat — in front of their house at dusk'}">
    <figcaption>
      ${state.banner ? 'Your family, in the place of honour. The photo is kept only in this browser — it is never uploaded anywhere.' : 'The Alvarez family — Maya, Daniel, Sofia, and Miso (resident cat, budget supervisor), the household every figure on this page belongs to. In your house this space holds your family instead: replace the illustration with your own photo, and it never leaves your browser.'}
      <span class="banner-actions">
        <label class="button small ghost-file">${state.banner ? 'Choose a different photo' : 'Use your own family photo'}<input type="file" id="banner-file" accept="image/*" hidden></label>
        ${state.banner ? '<button class="button small ghost" id="banner-reset" type="button">Back to the illustration</button>' : ''}
      </span>
    </figcaption>
  </figure>
  <a class="diff-tile" href="#/compare">
    <span><strong>vs ${LAST_MONTH.label}:</strong> ${money(Math.abs(totals.spent - LAST_MONTH.totalSpent))} ${totals.spent < LAST_MONTH.totalSpent ? 'less' : 'more'} spent so far · groceries ${groceryDiff >= 0 ? '▲' : '▼'} ${money(Math.abs(groceryDiff))} · home goods ${homeDiff >= 0 ? '▲' : '▼'} ${money(Math.abs(homeDiff))} · goals ▲ ${money(50)}</span>
    <span class="diff-go">Full comparison →</span>
  </a>
  <section class="grid two">
    <div class="card">
      <h2>Where it went</h2>
      ${donutChart(donutRows, 'Spent', moneyShort(totals.spent))}
      <p class="muted">Groceries ran over this month — holiday cooking for twelve. The budget page shows exactly by how much, and what we are doing about it.</p>
    </div>
    <div class="card">
      <h2>The month’s flow</h2>
      <div class="flow">${flow}</div>
    </div>
  </section>
  <section class="grid two">
    <div class="card">
      <h2>Small joys this month</h2>
      <p class="muted">A budget that only counts sacrifices will not survive February. These were the point of the money, and they cost ${money(joysTotal)} in total:</p>
      <ul class="mini-list">
        ${joys.map((t) => `<li><span>${t.text}</span><strong>${money(-t.amount)}</strong></li>`).join('')}
      </ul>
      <div class="bubble">
        <p><strong>Miso, resident cat, reviews the month:</strong> “${misoVerdict(state)}”</p>
      </div>
    </div>
    <div class="card">
      <h2>Kept under budget — so next month…</h2>
      <p class="muted">Every category still under its plan adds up to <strong>${money(totalLeft)}</strong> of room. Room is only real if it becomes something:</p>
      ${underRows
        .map(
          (r) => `<div class="bubble treat"><p><strong>${r.category.label}: ${money(r.left)} left</strong> — enough for ${treatFor(r.category.id)}.</p></div>`,
        )
        .join('')}
      ${biggestTreat ? `<p class="muted small">The biggest win is ${biggestTreat.category.label}. Hold it to month-end and December starts with the treat already earned.</p>` : ''}
    </div>
  <section class="grid two">
    <div class="card">
      <h2>Budgets to watch</h2>
      ${topBudgets
        .map(
          (r) => `<div class="budget-line"><div class="budget-head"><span><span class="dot" style="background:${r.category.color}"></span>${r.category.label}</span><span>${money(r.used)} of ${money(r.budget)}</span></div>${bar(r.barPct, r.over)}<p class="muted small">${r.over ? `${money(-r.left)} over — the December budget absorbs it from Dining out.` : `${money(r.left)} left with five days to go.`}</p></div>`,
        )
        .join('')}
      <p><a class="button ghost" href="#/budgets">Open all budgets</a></p>
    </div>
    <div class="card">
      <h2>Last six months</h2>
      ${sixMonthBars()}
      <h2 class="subhead">Latest entries</h2>
      <ul class="mini-list">
        ${recent.map((t) => `<li><span>${t.text}</span><strong class="${t.amount < 0 ? 'neg' : 'pos'}">${money(t.amount)}</strong></li>`).join('')}
      </ul>
      <p><a class="button ghost" href="#/transactions">See every entry</a></p>
    </div>
  </section>
  </section>`;
}

// Month against month: October's real figures beside November's, so "are we
// doing better?" has an answer instead of a feeling.
export function compareView(state) {
  const spent = spentByCategory(state);
  const totals = monthTotals(state);
  const rows = CATEGORIES.filter((c) => c.id !== 'income').map((c) => {
    const oct = LAST_MONTH.spentByCategory[c.id] ?? 0;
    const nov = spent[c.id] ?? 0;
    return { category: c, oct, nov, diff: nov - oct };
  });
  const better = rows.filter((r) => r.diff < -0.005).length;
  const worse = rows.filter((r) => r.diff > 0.005).length;
  const biggestUp = [...rows].sort((a, b) => b.diff - a.diff)[0];
  const biggestDown = [...rows].sort((a, b) => a.diff - b.diff)[0];
  const totalDiff = totals.spent - LAST_MONTH.totalSpent;
  return `
  <section class="card">
    <h1>November vs ${LAST_MONTH.label}</h1>
    <p class="lede">Same house, same income (${money(totals.income)} both months), two different months. November is not finished yet — four days remain and the big bills are already paid — so read this as a pace check, not a final score.</p>
    <div class="table-wrap"><table>
      <thead><tr><th>Category</th><th class="num">${LAST_MONTH.label}</th><th class="num">November</th><th class="num">Difference</th><th>Reading</th></tr></thead>
      <tbody>
      ${rows
        .map(
          (r) => `<tr><td><span class="dot" style="background:${r.category.color}"></span>${r.category.label}</td><td class="num">${money(r.oct)}</td><td class="num">${money(r.nov)}</td><td class="num ${r.diff > 0.005 ? 'neg' : r.diff < -0.005 ? 'pos' : ''}">${r.diff > 0.005 ? '▲' : r.diff < -0.005 ? '▼' : '—'} ${money(Math.abs(r.diff))}</td><td class="muted">${compareNote(r)}</td></tr>`,
        )
        .join('')}
      <tr class="total-row"><td><strong>All spending</strong></td><td class="num"><strong>${money(LAST_MONTH.totalSpent)}</strong></td><td class="num"><strong>${money(totals.spent)}</strong></td><td class="num ${totalDiff > 0 ? 'neg' : 'pos'}"><strong>${totalDiff > 0 ? '▲' : '▼'} ${money(Math.abs(totalDiff))}</strong></td><td class="muted">So far, with days to spare</td></tr>
      <tr><td>Move to goals</td><td class="num">${money(LAST_MONTH.toGoals)}</td><td class="num">${money(310)} lined up</td><td class="num pos">▲ ${money(50)}</td><td class="muted">The habit is growing, slowly and on purpose</td></tr>
      </tbody>
    </table></div>
    <div class="bubble treat"><p><strong>The one-line verdict:</strong> ${better} categories cost less than in ${LAST_MONTH.label}, ${worse} cost more. The biggest rise is ${biggestUp.category.label} (${money(biggestUp.diff)} more — ${riseReason(biggestUp.category.id)}). The biggest fall is ${biggestDown.category.label} (${money(-biggestDown.diff)} less — ${LAST_MONTH.label}'s bookshelf was a one-off). Net: a calmer month, not a cheaper-feeling one.</p></div>
  </section>
  <section class="card">
    <h2>The year so far — 2026 against 2025</h2>
    <p class="lede">The long view, in one place: every month of this year beside the same month last year. Same comparison habit as above, stretched over twelve months instead of two.</p>
    ${yearTrendBars(YEAR_TREND)}
    ${yearSummary()}
    <p><a class="button ghost" href="#/">Back to the dashboard</a></p>
  </section>`;
}

function yearSummary() {
  const done = YEAR_TREND.filter((m) => m.thisYear != null);
  const ytd = done.reduce((s, m) => s + m.thisYear, 0);
  const ytdLast = done.reduce((s, m) => s + m.lastYear, 0);
  const lowerCount = done.filter((m) => m.thisYear < m.lastYear).length;
  const best = [...done].sort((a, b) => a.thisYear - a.lastYear - (b.thisYear - b.lastYear))[0];
  return `<div class="bubble treat"><p><strong>Year to date:</strong> ${money(ytd)} spent from January to November, against ${money(ytdLast)} in the same months of 2025 — <strong>${money(ytdLast - ytd)} less</strong>, and ${lowerCount} of the ${done.length} months came in under last year. The widest gap is ${best.label} (${money(best.lastYear - best.thisYear)} under). December is the one tall pale bar left standing: last year it cost ${money(YEAR_TREND[11].lastYear)}, the most expensive month of 2025, and this year's plan for it is already written on the Budgets page.</p></div>`;
}

function riseReason(categoryId) {
  const reasons = {
    groceries: 'the holiday table, already forgiven and already planned for',
    health: 'the annual dentist visit, a once-a-year cost doing its job',
    utilities: 'colder evenings, and the heating earning its keep',
  };
  return reasons[categoryId] ?? 'a one-off, already named on the Budgets page';
}

function compareNote(r) {
  const notes = {
    groceries: 'Holiday cooking for twelve — expected, and December’s plan already rose',
    housing: 'Rent does not move. It is the anchor, not a variable',
    utilities: 'Slightly up: colder evenings, heating on earlier',
    transport: 'Insurance month both times; a quieter driving month',
    dining: 'Down — two planned meals instead of three impulse ones',
    health: 'Up: the annual dentist visit landed in November',
    kids: 'Down a little: no trip deposit this month',
    fun: 'Down, and the month still had a cinema trip in it',
    'home-goods': 'Way down: October bought the bookshelf, November bought a duvet',
  };
  return notes[r.category.id] ?? '';
}

// Stars for a progress fraction: one star per fifth, five for complete.
function stars(fraction) {
  const filled = Math.max(0, Math.min(5, Math.floor(fraction * 5 + (fraction >= 1 ? 1 : 0))));
  return '★'.repeat(filled) + '☆'.repeat(5 - filled);
}

function wishProgress(wish) {
  return wish.price > 0 ? wish.kept / wish.price : 0;
}

// The wishlist: wishes are not bought with new money — there is no new money.
// Each wish names its trade (a category held under budget), the under-spend
// banks toward the price, and a completed trade promotes the wish to a goal.
export function wishlistView(state) {
  const waiting = state.wishes.filter((w) => w.status === 'waiting');
  const promoted = state.wishes.filter((w) => w.status === 'promoted');
  const letGo = state.wishes.filter((w) => w.status === 'let-go');
  const catLabel = (id) => CATEGORIES.find((c) => c.id === id)?.label ?? id;
  const ownerStrip = WISH_OWNERS.map((owner) => {
    const mine = waiting.filter((w) => w.owner === owner);
    if (!mine.length) return '';
    const kept = mine.reduce((s, w) => s + w.kept, 0);
    const price = mine.reduce((s, w) => s + w.price, 0);
    const frac = price > 0 ? kept / price : 0;
    return `<li><span class="owner-name">${owner === 'Miso' ? 'Miso 🐾' : owner}</span><span class="stars">${stars(frac)}</span><strong>${Math.min(100, Math.round(frac * 100))}%</strong><span class="muted">${money(kept)} of ${money(price)} traded</span></li>`;
  }).join('');
  return `
  <section class="card">
    <h1>The wishlist — lovely, not required</h1>
    <p class="lede">Goals are the must-dos. This is the other list: the wouldn't-it-be-lovely things. Income is fixed, so nothing here is bought with new money — every wish names its <strong>trade</strong>: one category held under budget for a few months, and what is not spent there is what the wish gets bought with. Giving something up stops being a sacrifice and becomes an exchange, written down where everyone can watch it fill up.</p>
    <ul class="owner-strip">${ownerStrip}</ul>
  </section>
  <section class="grid two">
    ${waiting
      .map((w) => {
        const frac = wishProgress(w);
        const pct = Math.min(100, Math.round(frac * 100));
        const ready = frac >= 1;
        return `<article class="card wish">
        <header><h3>${w.name}</h3><strong>${money(w.price)}</strong></header>
        <p class="muted small">${w.owner === 'Miso' ? 'Miso 🐾' : w.owner}'s wish · ${w.why}</p>
        <p class="trade-line">Trade: <strong>${catLabel(w.tradeCategory)}</strong> held under budget — month ${w.monthsDone} of ${w.tradeMonths} done</p>
        ${bar(pct, false)}
        <p class="wish-progress"><span class="stars">${stars(frac)}</span><strong>${pct}%</strong><span class="muted">${money(w.kept)} traded so far · ${ready ? 'the trade is complete' : `${money(w.price - w.kept)} to go`}</span></p>
        ${ready ? '<p class="badge ready">Ready — promote it to a goal and start saving on purpose</p>' : pct >= 80 ? '<p class="badge nearly">Nearly there — a little more of the trade</p>' : ''}
        <div class="wish-actions">
          ${ready ? `<button class="button small" data-promote="${w.id}" type="button">Promote to a goal</button>` : ''}
          <button class="button small ghost" data-letgo="${w.id}" type="button">Let it go</button>
        </div>
      </article>`;
      })
      .join('')}
  </section>
  <section class="grid two">
    <div class="card">
      <h2>Add a wish</h2>
      <p class="lede">Name the wish and its trade honestly — the trade is the promise that makes it fair.</p>
      <form id="wish-form" class="stack-form">
        <label>What is wished for?<input type="text" name="name" required placeholder="e.g. A reading chair"></label>
        <label>Price $<input type="number" name="price" min="1" step="1" required placeholder="120"></label>
        <label>Whose wish?
          <select name="owner">${WISH_OWNERS.map((o) => `<option>${o}</option>`).join('')}</select>
        </label>
        <label>The trade — hold this under budget
          <select name="tradeCategory">${CATEGORIES.filter((c) => c.id !== 'income').map((c) => `<option value="${c.id}">${c.label}</option>`).join('')}</select>
        </label>
        <label>For how many months?<input type="number" name="tradeMonths" min="1" max="12" step="1" value="2"></label>
        <label>Why this one?<input type="text" name="why" placeholder="One line, in your own words"></label>
        <button class="button" type="submit">Put it on the wishlist</button>
      </form>
    </div>
    <div>
      <div class="card">
        <h2>Promoted to goals</h2>
        <p class="lede">Trades that finished. These wishes graduated — they are saved for on the Goals page now.</p>
        <ul class="simple-list">${promoted.map((w) => `<li><span>${w.name} — ${w.owner === 'Miso' ? 'Miso 🐾' : w.owner}</span><strong>${money(w.price)}</strong></li>`).join('') || '<li class="muted">None yet.</li>'}</ul>
      </div>
      <div class="card">
        <h2>Let go, on purpose</h2>
        <p class="lede">Not failures — decisions. A wish let go frees its trade for the next one.</p>
        <ul class="simple-list">${letGo.map((w) => `<li><span>${w.name} — ${w.owner === 'Miso' ? 'Miso 🐾' : w.owner}</span><strong>${money(w.price)}</strong></li>`).join('') || '<li class="muted">None yet.</li>'}</ul>
      </div>
    </div>
  </section>`;
}

export function transactionsView(state, filter) {
  const query = (filter.query ?? '').toLowerCase();
  const cat = filter.category ?? 'all';
  const totals = monthTotals(state);
  const catTotal =
    cat === 'all'
      ? null
      : state.transactions.filter((t) => t.category === cat).reduce((s, t) => s + t.amount, 0);
  const rows = [...state.transactions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .filter((t) => (cat === 'all' ? true : t.category === cat))
    .filter((t) => (query ? t.text.toLowerCase().includes(query) : true));
  const options = CATEGORIES.map(
    (c) => `<option value="${c.id}"${c.id === filter.newCategory ? ' selected' : ''}>${c.label}</option>`,
  ).join('');
  const filterOptions = ['all', ...CATEGORIES.map((c) => c.id)]
    .map((id) => {
      const label = id === 'all' ? 'All categories' : categoryOf(id).label;
      return `<option value="${id}"${id === cat ? ' selected' : ''}>${label}</option>`;
    })
    .join('');
  return `
  <section class="card">
    <h1>Transactions</h1>
    <p class="lede">Every entry for ${HOUSEHOLD.monthLabel}, newest first. Add one, search, filter, or remove a mistake — the dashboard and budgets update themselves.</p>
    <form id="add-form" class="add-form">
      <label>Date<input type="date" name="date" value="2026-11-27" required></label>
      <label class="grow">What was it?<input type="text" name="text" placeholder="Weekly shop — Green Grocer" required></label>
      <label>Category<select name="category">${options}</select></label>
      <label>Amount $<input type="number" name="amount" step="0.01" min="0.01" placeholder="0.00" required></label>
      <label>Type<select name="kind"><option value="out">Money out</option><option value="in">Money in</option></select></label>
      <button class="button" type="submit">Add entry</button>
    </form>
    <div class="tools">
      <label>Search<input type="search" id="tx-search" placeholder="Try “grocer” or “school”" value="${filter.query ?? ''}"></label>
      <label>Category<select id="tx-filter">${filterOptions}</select></label>
      <span class="muted">${rows.length} of ${state.transactions.length} entries shown</span>
    </div>
    <div class="totals-strip">
      <span class="totals-in">Money in <strong>${money(totals.income)}</strong></span>
      ${catTotal !== null ? `<span class="totals-cat">${categoryOf(cat).label} this month <strong>${money(catTotal)}</strong></span>` : ''}
      <span class="totals-out">Money out <strong>${money(totals.spent)}</strong></span>
      <span class="totals-left">Left <strong>${money(totals.left)}</strong></span>
    </div>
    <div class="table-wrap"><table>
      <thead><tr><th>Date</th><th>Entry</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
      <tbody>
      ${rows
        .map(
          (t) => `<tr><td>${t.date.slice(5)}</td><td>${t.text}</td><td><span class="dot" style="background:${categoryOf(t.category).color}"></span>${categoryOf(t.category).label}</td><td class="num ${t.amount < 0 ? 'neg' : 'pos'}">${money(t.amount)}</td><td><button class="icon-button" data-remove="${t.id}" title="Remove this entry" aria-label="Remove ${t.text}">×</button></td></tr>`,
        )
        .join('') || '<tr><td colspan="5" class="muted">No entries match. Clear the search or pick another category.</td></tr>'}
      </tbody>
    </table></div>
  </section>`;
}

// The month-end report card: praise what held, name what went over, and turn
// both into next month's plan. Every line is computed from the real figures.
export function reportCard(state) {
  const rows = budgetRows(state, CATEGORIES);
  const totals = monthTotals(state);
  const over = rows.filter((r) => r.over);
  const calmest = [...rows].filter((r) => !r.over && r.budget >= 100).sort((a, b) => a.pct - b.pct)[0];
  const praise = [];
  const watch = [];
  const advice = [];
  if (calmest) {
    praise.push(`${calmest.category.label} finished at ${calmest.pct}% of plan — and still held a cinema trip and a streaming night. A fun budget that survives the month is doing its job.`);
  }
  praise.push(`The goals were paid before any extra spending, and ${money(Math.max(0, totals.left - state.bills.filter((b) => !b.paid).reduce((s, b) => s + b.amount, 0) - 1056))} is lined up to move on payday. The system held.`);
  for (const r of over) {
    watch.push(`${r.category.label} went ${money(-r.left)} over plan (${money(r.used)} against ${money(r.budget)}). Not a disaster — a measurement. It gets a bigger plan or a smaller December, on purpose.`);
    const donor = [...rows].filter((x) => !x.over && x.left >= -r.left).sort((a, b) => b.left - a.left)[0];
    if (donor) {
      advice.push(`Raise ${r.category.label} by ${money(-r.left + 4)} in December and take it from ${donor.category.label}, which finished ${money(donor.left)} under. The month already proved both numbers.`);
    }
  }
  const transport = rows.find((r) => r.category.id === 'transport');
  if (transport && !transport.over) {
    advice.push('December has no insurance payment, so Transport can drop to $170 — the freed $130 lands the coast trip two months sooner if it moves to the goal on payday.');
  }
  const nearGoal = state.goals.find((g) => g.target - g.saved > 0 && g.target - g.saved <= 150);
  if (nearGoal) {
    advice.push(`One more ${money(nearGoal.target - nearGoal.saved)} finishes “${nearGoal.name}”. Put it first in December, before anything discretionary — a finished goal is the best motivation there is.`);
  }
  const list = (items) => `<ul class="report-list">${items.map((t) => `<li>${t}</li>`).join('')}</ul>`;
  return `<section class="card report">
    <h2>November’s report card</h2>
    <div class="report-grid">
      <div><h3 class="praise">Well done</h3>${list(praise)}</div>
      <div><h3 class="watch">Watch out</h3>${watch.length ? list(watch) : '<p class="muted">Nothing went over this month. Genuinely — well run.</p>'}</div>
      <div><h3 class="advice">December, adjusted</h3>${list(advice)}</div>
    </div>
  </section>`;
}

export function budgetsView(state) {
  const rows = budgetRows(state, CATEGORIES);
  const totalBudget = rows.reduce((s, r) => s + r.budget, 0);
  const totalUsed = rows.reduce((s, r) => s + r.used, 0);
  return `
  ${reportCard(state)}
  <section class="card">
    <h1>Budgets</h1>
    <p class="lede">One honest number per category: what we planned, what we spent, what is left. Change a plan and every page follows. Total planned ${money(totalBudget)} · spent ${money(totalUsed)}.</p>
    <div class="budget-grid">
    ${rows
      .map(
        (r) => `<article class="budget-card${r.over ? ' is-over' : ''}">
        <header><span><span class="dot" style="background:${r.category.color}"></span>${r.category.label}</span><strong>${r.pct}%</strong></header>
        ${bar(r.barPct, r.over)}
        <p class="figures">${money(r.used)} spent · ${r.over ? `${money(-r.left)} over plan` : `${money(r.left)} left`}</p>
        <form class="budget-form" data-budget="${r.category.id}">
          <label>Monthly plan $<input type="number" name="budget" value="${r.budget}" min="0" step="5"></label>
          <button class="button small" type="submit">Save plan</button>
        </form>
        <p class="muted small">${budgetNote(r)}</p>
        ${r.over ? `<div class="bubble"><p>Miso notes: over is a fact, not a failure. Name it, move it, feed the cat.</p></div>` : Math.abs(r.left) < 0.005 ? `<div class="bubble treat"><p>Exactly on plan — nothing left, and nothing over. This line did precisely its job.</p></div>` : `<div class="bubble treat"><p>Hold this line to month-end and the ${money(r.left)} left becomes ${treatFor(r.category.id)}.</p></div>`}
      </article>`,
      )
      .join('')}
    </div>
  </section>`;
}

function budgetNote(r) {
  const notes = {
    groceries: 'Over plan: a holiday table for twelve. December’s plan rises by the same amount, taken from Dining out.',
    housing: 'Rent is fixed all year — this one never moves, and that is the point.',
    utilities: 'Five days left and the big bills are already paid. On track.',
    transport: 'Insurance month is always the heavy one. Next month drops back under $160.',
    dining: 'Two meals out, both planned. Room left for one more small one.',
    health: 'Dentist done for the year. December should be pharmacy only.',
    kids: 'Book fair and lunch account covered. School trip deposit lands in January.',
    fun: 'The quietest category this month — cinema once, streaming as usual.',
    'home-goods': 'The winter duvet was the plan, and Miso’s supplies ride along here.',
  };
  return notes[r.category.id] ?? '';
}

export function goalsView(state) {
  const unpaid = state.bills.filter((b) => !b.paid);
  const rows = budgetRows(state, CATEGORIES);
  const room = rows.filter((r) => r.left > 0).reduce((s, r) => s + r.left, 0);
  const dreamBySpring = room * 5;
  return `
  <section class="grid two">
    <div class="card">
      <h1>Short-term goals — this season's must-dos</h1>
      <p class="lede">Goals are paid on payday, before extra spending — that order is the whole system. What is left to save is shown in pieces, because one big lump is a wall and a list of pieces is a path. The long-term must-dos have their own box further down — separate on purpose, because a thing measured in years gets forgotten in a list measured in months.</p>
      <div class="bubble treat">
        <p><strong>A new dream, priced:</strong> the budgets still under plan hold ${money(room)} of room this month. Keep that pace for five months and it is about ${money(dreamBySpring)} — a second trip, the cushion finished early, or the good sofa, chosen on purpose instead of by accident.</p>
      </div>
      ${state.goals
        .map((g) => {
          const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
          const left = g.target - g.saved;
          return `<article class="goal">
          <header><h3>${g.name}</h3><strong>${moneyShort(g.saved)} of ${moneyShort(g.target)}</strong></header>
          ${bar(pct, false)}
          <p class="muted small">${pct}% there · ${money(left)} to go. ${g.note}</p>
          <ul class="pieces">
            ${(g.pieces ?? []).map(([label, amount]) => `<li><span>${label}</span><strong>${money(amount)}</strong></li>`).join('')}
          </ul>
          <form class="goal-form" data-goal="${g.id}">
            <label>Add $<input type="number" name="amount" min="1" step="1" value="25"></label>
            <button class="button small" type="submit">Add to goal</button>
          </form>
        </article>`;
        })
        .join('')}
      <form id="goal-add-form" class="stack-form goal-add">
        <h3>Add a goal of your own</h3>
        <p class="muted small">The goals above are this sample family's, here so the page opens full. Yours starts with this form — and from then on it is your list, not ours.</p>
        <label>What is the goal?<input type="text" name="name" placeholder="e.g. A garden shed" required></label>
        <label>Target $<input type="number" name="target" min="1" step="1" placeholder="600" required></label>
        <label>Already saved $<input type="number" name="saved" min="0" step="1" value="0"></label>
        <label>What is it, in one line?<input type="text" name="note" placeholder="Why this one, in your own words"></label>
        <label>Piece 1<span class="piece-row"><input type="text" name="piece1Label" placeholder="e.g. The shed itself"><input type="number" name="piece1Amount" min="0" step="1" placeholder="450"></span></label>
        <label>Piece 2<span class="piece-row"><input type="text" name="piece2Label" placeholder="e.g. Delivery & base"><input type="number" name="piece2Amount" min="0" step="1" placeholder="90"></span></label>
        <label>Piece 3<span class="piece-row"><input type="text" name="piece3Label" placeholder="e.g. First tools"><input type="number" name="piece3Amount" min="0" step="1" placeholder="60"></span></label>
        <button class="button" type="submit">Put it on the goals list</button>
      </form>
    </div>
    <div>
      <div class="card">
        <h2>Coming bills</h2>
        <p class="lede">${unpaid.length} bills still to leave the account, ${money(unpaid.reduce((s, b) => s + b.amount, 0))} in total. Tick one off when it is paid.</p>
        <ul class="bill-list">
        ${state.bills
          .map(
            (b) => `<li class="${b.paid ? 'paid' : ''}"><label><input type="checkbox" data-bill="${b.id}"${b.paid ? ' checked' : ''}> ${b.name}</label><span>${money(b.amount)} · due ${b.due}</span></li>`,
          )
          .join('')}
        </ul>
      </div>
      <div class="card">
        <h2>The payday routine</h2>
        <p class="lede">Five checks, ten minutes, once a month — ${HOUSEHOLD.payday}.</p>
        <ul class="routine">
        ${PAYDAY_ROUTINE.map(
          (step, i) => `<li><label><input type="checkbox" data-routine="${i}"${state.routineDone[i] ? ' checked' : ''}> ${step}</label></li>`,
        ).join('')}
        </ul>
        <form id="month-note-form" class="note-form">
          <label>The month note — step five, in the family's own words
            <textarea name="note" rows="2" placeholder="What changed, what is next">${state.monthNote ?? ''}</textarea>
          </label>
          <button class="button small" type="submit">Keep the note</button>
        </form>
        <p><button class="button ghost" id="reset-demo" type="button">Reset the month to how this page first opened</button></p>
      </div>
    </div>
  </section>
  <section class="card">
    <h2>Long-term goals — the long game</h2>
    <p class="lede">A different box for a different clock. These are not saved out of what is left; a small fixed amount leaves every month, automatically, for years. The only question this box answers is: <strong>at this pace, where do we land?</strong> Change the monthly amount and the landing is worked out again, honestly.</p>
    ${state.longGoals
      .map((g) => {
        const monthsLeft = (g.dueYear - 2026) * 12 + (g.dueMonth - 11);
        const projected = g.saved + g.monthly * monthsLeft;
        const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
        const short = g.target - projected;
        const verdict =
          short <= 0
            ? `On track — at ${money(g.monthly)} a month this lands at ${money(projected)} by ${g.dueLabel}, ${money(-short)} past the target.`
            : `Short by ${money(short)} at this pace — it lands at ${money(projected)} by ${g.dueLabel}. Another ${money(Math.ceil(short / monthsLeft))} a month, starting in January, closes the gap exactly.`;
        return `<article class="goal">
        <header><h3>${g.name}</h3><strong>${moneyShort(g.saved)} of ${moneyShort(g.target)}</strong></header>
        ${bar(pct, false)}
        <p class="muted small">${pct}% saved · due ${g.dueLabel} · ${money(g.monthly)} a month since ${g.since} · ${monthsLeft} monthly payments to go. ${g.note}</p>
        <p class="verdict-line"><strong>The landing:</strong> ${verdict}</p>
        <form class="goal-form long-goal-form" data-long-goal="${g.id}">
          <label>Monthly $<input type="number" name="monthly" min="0" step="1" value="${g.monthly}"></label>
          <button class="button small" type="submit">Recalculate the landing</button>
        </form>
      </article>`;
      })
      .join('')}
  </section>
  <footer class="maker-note">
    ${state.familyMotto ? `<p class="family-motto">The family's own word: “${state.familyMotto}”</p>` : ''}
    <form id="motto-form" class="motto-form">
      <label>${state.familyMotto ? 'Change the family line' : 'Add the family line — one sentence of your own, first on this page’s last page'}
        <input type="text" name="motto" value="${(state.familyMotto ?? '').replace(/"/g, '&quot;')}" placeholder="e.g. In this house, money talk is happy talk.">
      </label>
      <button class="button small ghost" type="submit">${state.familyMotto ? 'Change it' : 'Add our line'}</button>
    </form>
    <p>A note from the maker — this book was made hoping that money talk at home turns into happy talk. Gather round, peek in together, and dream out loud. That is what the numbers are for.</p>
  </footer>`;
}
