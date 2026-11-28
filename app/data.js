// Hearth & Ledger — seed data for the sample household, the Alvarez family.
// Every figure on the site starts here: one month (November 2026) of income,
// spending, bills and goals, written out in full so no page opens empty.

export const HOUSEHOLD = {
  name: 'The Alvarez Household',
  monthLabel: 'November 2026',
  payday: 'Friday, November 27',
  members: '2 adults · 1 child · 1 very judgmental cat',
};

export const CATEGORIES = [
  { id: 'groceries', label: 'Groceries', color: '#2e7d5b', icon: 'basket' },
  { id: 'housing', label: 'Housing', color: '#2f5d4a', icon: 'home' },
  { id: 'utilities', label: 'Utilities', color: '#7a6c2f', icon: 'bolt' },
  { id: 'transport', label: 'Transport', color: '#38618c', icon: 'car' },
  { id: 'dining', label: 'Dining out', color: '#b4552d', icon: 'fork' },
  { id: 'health', label: 'Health', color: '#7d3c5e', icon: 'cross' },
  { id: 'kids', label: 'Kids & school', color: '#946b00', icon: 'book' },
  { id: 'fun', label: 'Fun & streaming', color: '#5b4b8a', icon: 'play' },
  { id: 'home-goods', label: 'Home goods', color: '#6d5849', icon: 'lamp' },
  { id: 'income', label: 'Income', color: '#1f6f43', icon: 'in' },
];

export const SEED_TRANSACTIONS = [
  { id: 't01', date: '2026-11-02', text: 'Paycheck — Maya (teaching)', category: 'income', amount: 2480 },
  { id: 't02', date: '2026-11-02', text: 'Paycheck — Daniel (design studio)', category: 'income', amount: 1965 },
  { id: 't03', date: '2026-11-16', text: 'Paycheck — Maya (teaching)', category: 'income', amount: 2480 },
  { id: 't04', date: '2026-11-01', text: 'Rent — Maple Street apartment', category: 'housing', amount: -1650 },
  { id: 't05', date: '2026-11-03', text: 'Electric bill — City Power', category: 'utilities', amount: -96.4 },
  { id: 't06', date: '2026-11-04', text: 'Weekly shop — Green Grocer', category: 'groceries', amount: -142.85 },
  { id: 't07', date: '2026-11-05', text: 'Metro cards — monthly top-up ×2', category: 'transport', amount: -104 },
  { id: 't08', date: '2026-11-06', text: 'Pharmacy — prescriptions & vitamins', category: 'health', amount: -58.2 },
  { id: 't09', date: '2026-11-07', text: 'Dinner — Nonna’s Table (anniversary)', category: 'dining', amount: -86.5 },
  { id: 't10', date: '2026-11-08', text: 'School lunch account — Sofia', category: 'kids', amount: -75 },
  { id: 't11', date: '2026-11-09', text: 'Cinema — family matinee', category: 'fun', amount: -42 },
  { id: 't12', date: '2026-11-10', text: 'Water & sewer — City Utilities', category: 'utilities', amount: -61.75 },
  { id: 't13', date: '2026-11-11', text: 'Weekly shop — Green Grocer', category: 'groceries', amount: -128.3 },
  { id: 't14', date: '2026-11-12', text: 'Fuel — Route 9 station', category: 'transport', amount: -52.6 },
  { id: 't15', date: '2026-11-13', text: 'Dentist — Daniel, checkup & clean', category: 'health', amount: -120 },
  { id: 't16', date: '2026-11-14', text: 'Farmers market — vegetables & eggs', category: 'groceries', amount: -47.9 },
  { id: 't17', date: '2026-11-15', text: 'Internet — Fiberline 300', category: 'utilities', amount: -59.99 },
  { id: 't18', date: '2026-11-17', text: 'Takeaway — Siam Orchid (busy Tuesday)', category: 'dining', amount: -38.75 },
  { id: 't19', date: '2026-11-18', text: 'Weekly shop — Green Grocer', category: 'groceries', amount: -151.2 },
  { id: 't20', date: '2026-11-19', text: 'Art supplies — Sofia’s school project', category: 'kids', amount: -26.4 },
  { id: 't21', date: '2026-11-20', text: 'Streaming bundle — films & music', category: 'fun', amount: -23.98 },
  { id: 't22', date: '2026-11-21', text: 'Bedding set — winter duvet', category: 'home-goods', amount: -89.99 },
  { id: 't23', date: '2026-11-22', text: 'Coffee beans & bakery — Sunday', category: 'groceries', amount: -31.55 },
  { id: 't24', date: '2026-11-23', text: 'Car insurance — monthly share', category: 'transport', amount: -132.5 },
  { id: 't25', date: '2026-11-24', text: 'Phone plans — family ×2', category: 'utilities', amount: -84 },
  { id: 't26', date: '2026-11-25', text: 'Weekly shop — Green Grocer', category: 'groceries', amount: -139.65 },
  { id: 't27', date: '2026-11-26', text: 'Book fair — Sofia, three books', category: 'kids', amount: -34.8 },
  { id: 't28', date: '2026-11-26', text: 'Cat food & litter — Miso', category: 'home-goods', amount: -42.3 },
];

export const SEED_BUDGETS = {
  groceries: 620,
  housing: 1650,
  utilities: 320,
  transport: 300,
  dining: 180,
  health: 220,
  kids: 180,
  fun: 120,
  'home-goods': 150,
};

export const SEED_BILLS = [
  { id: 'b1', name: 'Rent — Maple Street', amount: 1650, due: 'Dec 1', paid: false },
  { id: 'b2', name: 'Electric — City Power', amount: 96.4, due: 'Dec 3', paid: false },
  { id: 'b3', name: 'Internet — Fiberline 300', amount: 59.99, due: 'Dec 5', paid: true },
  { id: 'b4', name: 'Phone plans ×2', amount: 84, due: 'Dec 9', paid: false },
  { id: 'b5', name: 'Car insurance', amount: 132.5, due: 'Dec 12', paid: false },
  { id: 'b6', name: 'School lunch — Sofia', amount: 75, due: 'Dec 14', paid: false },
];

export const SEED_GOALS = [
  {
    id: 'g1', name: 'Emergency cushion', target: 6000, saved: 4350,
    note: 'Three months of essentials. The goal that lets everyone sleep.',
    pieces: [['two weeks of rent', 825], ['a month of bills', 390], ['groceries for three weeks', 435]],
  },
  {
    id: 'g2', name: 'Spring trip to the coast', target: 1800, saved: 920,
    note: 'Four nights, the small hotel near the harbor, train tickets included.',
    pieces: [['the train tickets', 240], ['two more hotel nights', 420], ['the harbor seafood dinner', 220]],
  },
  {
    id: 'g3', name: 'New washing machine', target: 750, saved: 610,
    note: 'The current one walks across the floor on spin cycle. Nearly there.',
    pieces: [['delivery & installation', 90], ['the first big box of detergent', 50]],
  },
];

// Last month (October 2026), kept so the dashboard can say honestly whether
// this month is going better or worse, category by category.
export const LAST_MONTH = {
  label: 'October',
  income: 6925,
  totalSpent: 3715,
  toGoals: 260,
  spentByCategory: {
    groceries: 585,
    housing: 1650,
    utilities: 296.5,
    transport: 318.4,
    dining: 168.9,
    health: 96.2,
    kids: 152.6,
    fun: 118.4,
    'home-goods': 329,
  },
};

// The year so far, month by month: total spending in 2026 against the same
// month in 2025, so the Compare page can show the long view, not just last
// month. December 2026 has not happened yet (null); November 2026 matches
// the live month total on the dashboard, and Jun–Oct match the chart there.
export const YEAR_TREND = [
  { label: 'Jan', thisYear: 3480, lastYear: 3590 },
  { label: 'Feb', thisYear: 3395, lastYear: 3470 },
  { label: 'Mar', thisYear: 3560, lastYear: 3680 },
  { label: 'Apr', thisYear: 3625, lastYear: 3710 },
  { label: 'May', thisYear: 3510, lastYear: 3605 },
  { label: 'Jun', thisYear: 3610, lastYear: 3745 },
  { label: 'Jul', thisYear: 3785, lastYear: 3920 },
  { label: 'Aug', thisYear: 3840, lastYear: 3985 },
  { label: 'Sep', thisYear: 3590, lastYear: 3705 },
  { label: 'Oct', thisYear: 3715, lastYear: 3845 },
  { label: 'Nov', thisYear: 3521, lastYear: 3690 },
  { label: 'Dec', thisYear: null, lastYear: 4120 },
];

// Long-term goals live in their own box, apart from this season's goals —
// a box that exists gets used. These are measured in years, not months:
// a small fixed amount leaves every month, and the page does the honest
// maths of where that pace lands by the due date. Months left and the
// projection are counted from November 2026, the site's current month.
export const SEED_LONG_GOALS = [
  {
    id: 'lg1', name: 'Sofia’s university fund', target: 9000, saved: 1840, monthly: 75,
    dueLabel: 'September 2034', dueYear: 2034, dueMonth: 9, since: '2023',
    note: 'Started when she started school. Small, automatic, and never skipped — that is the whole strategy.',
  },
  {
    id: 'lg2', name: 'The later-years fund', target: 40000, saved: 6200, monthly: 110,
    dueLabel: 'April 2051', dueYear: 2051, dueMonth: 4, since: '2021',
    note: 'For Maya and Daniel, decades out. It only has to be steady, not heroic.',
  },
];

// The wishlist: the "wouldn't it be lovely" things, kept apart from the goals
// (the "must do" things). Income is fixed, so no wish is funded by new money —
// each wish names its trade: one category held under budget for a few months,
// and the money not spent there is what the wish is bought with. Giving
// something up stops being a sad sacrifice and becomes an exchange.
// kept = the under-budget amounts the trade has already banked (October and
// November, from the real budget figures on the Budgets page).
export const WISH_OWNERS = ['Maya', 'Daniel', 'Sofia', 'Miso', 'The whole family'];

export const SEED_WISHES = [
  {
    id: 'w1', name: 'The big atlas of the world', price: 55, owner: 'Sofia',
    why: 'For the map project — and every question that comes after it.',
    tradeCategory: 'fun', tradeMonths: 2, monthsDone: 2, kept: 55, status: 'waiting',
  },
  {
    id: 'w2', name: 'Espresso maker', price: 180, owner: 'Daniel',
    why: 'Twenty minutes in the café line, twice a day, is a lot of a life.',
    tradeCategory: 'dining', tradeMonths: 3, monthsDone: 1, kept: 54.75, status: 'waiting',
  },
  {
    id: 'w3', name: 'A bench for the balcony', price: 120, owner: 'Maya',
    why: 'Morning coffee outside is a small daily ceremony worth having.',
    tradeCategory: 'transport', tradeMonths: 3, monthsDone: 1, kept: 10.9, status: 'waiting',
  },
  {
    id: 'w4', name: 'Window hammock', price: 38, owner: 'Miso',
    why: 'The sunny spot is hers by right. The hammock makes it official.',
    tradeCategory: 'home-goods', tradeMonths: 2, monthsDone: 1, kept: 17.71, status: 'waiting',
  },
  {
    id: 'w5', name: 'The long board game for winter evenings', price: 85, owner: 'The whole family',
    why: 'One game the whole table can argue about until spring.',
    tradeCategory: 'kids', tradeMonths: 2, monthsDone: 2, kept: 71.2, status: 'waiting',
  },
  {
    id: 'w6', name: 'Running shoes', price: 95, owner: 'Daniel',
    why: 'The old pair had walked their last mile, twice.',
    tradeCategory: 'dining', tradeMonths: 2, monthsDone: 2, kept: 95, status: 'promoted',
  },
  {
    id: 'w7', name: 'Glitter craft kit', price: 22, owner: 'Sofia',
    why: 'Beautiful, and everywhere, forever.',
    tradeCategory: 'fun', tradeMonths: 1, monthsDone: 0, kept: 0, status: 'let-go',
  },
];

// The monthly money flow, in the order the household actually runs it on payday.
export const FLOW_STEPS = [
  { title: 'Money in', text: 'Paychecks land across the month: $6,925 in total.', tone: 'in' },
  { title: 'Fixed bills first', text: 'Rent, utilities, phones and insurance leave on set dates: $2,085.', tone: 'fixed' },
  { title: 'Everyday spending', text: 'Groceries, transport, the kids and small joys, inside the budgets below.', tone: 'daily' },
  { title: 'Goals before fun extras', text: 'On payday, what is left moves to goals — this month $310 is lined up.', tone: 'goal' },
];

export const PAYDAY_ROUTINE = [
  'Check both paychecks landed in full',
  'Confirm rent and bill dates against the calendar',
  'Move the goal transfer before any extra spending',
  'Glance at any budget past 80% and name it out loud',
  'Write one line in the month note: what changed, what is next',
];
