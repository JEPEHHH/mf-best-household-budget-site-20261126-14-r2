// Seed figures for one household, March 2026. All amounts are Indonesian rupiah (Rp).

export const household = {
  name: 'The Sari household',
  month: 'March 2026',
  members: 4,
  income: [
    { label: 'Salary — Nur', amount: 12400000 },
    { label: 'Salary — Ardi', amount: 8600000 },
    { label: 'Weekly tutoring', amount: 2100000 },
  ],
  accounts: [
    { name: 'Everyday account', balance: 8450000 },
    { name: 'Savings jar', balance: 26750000 },
    { name: 'Cash envelope', balance: 1240000 },
  ],
  budgets: [
    { key: 'food', label: 'Food & groceries', limit: 4200000, color: '#d97742' },
    { key: 'home', label: 'Home & bills', limit: 3800000, color: '#3d7d8c' },
    { key: 'travel', label: 'Transport', limit: 1600000, color: '#7a6fb0' },
    { key: 'school', label: 'School & books', limit: 1400000, color: '#4e8f63' },
    { key: 'fun', label: 'Family & fun', limit: 900000, color: '#b5566d' },
  ],
  goals: [
    { key: 'emergency', label: 'Emergency fund', target: 30000000, saved: 18750000, note: '6 months of essentials' },
    { key: 'study', label: 'Study fund for Rani', target: 12000000, saved: 4350000, note: 'Due August 2026' },
    { key: 'roof', label: 'Roof repair', target: 9000000, saved: 6200000, note: 'Quote from March 2026' },
  ],
  transactions: [
    { id: 1, day: 2, title: 'Monthly salary — Nur', category: 'income', amount: 12400000, account: 'Everyday account' },
    { id: 2, day: 2, title: 'Rent and parking', category: 'home', amount: 3100000, account: 'Everyday account' },
    { id: 3, day: 3, title: 'Weekly market shop', category: 'food', amount: 780000, account: 'Cash envelope' },
    { id: 4, day: 4, title: 'Electricity and water', category: 'home', amount: 615000, account: 'Everyday account' },
    { id: 5, day: 5, title: 'School books', category: 'school', amount: 430000, account: 'Cash envelope' },
    { id: 6, day: 6, title: 'Salary — Ardi', category: 'income', amount: 8600000, account: 'Everyday account' },
    { id: 7, day: 7, title: 'Bus passes for four', category: 'travel', amount: 540000, account: 'Everyday account' },
    { id: 8, day: 8, title: 'Sunday family lunch', category: 'fun', amount: 365000, account: 'Cash envelope' },
    { id: 9, day: 9, title: 'Vegetables and rice', category: 'food', amount: 625000, account: 'Cash envelope' },
    { id: 10, day: 11, title: 'Tutoring — Thursday', category: 'income', amount: 700000, account: 'Everyday account' },
    { id: 11, day: 12, title: 'Internet plan', category: 'home', amount: 385000, account: 'Everyday account' },
    { id: 12, day: 14, title: 'Pharmacy', category: 'home', amount: 255000, account: 'Cash envelope' },
    { id: 13, day: 16, title: 'Big shop at the market', category: 'food', amount: 1140000, account: 'Everyday account' },
    { id: 14, day: 18, title: 'Tutoring — Thursday', category: 'income', amount: 700000, account: 'Everyday account' },
    { id: 15, day: 19, title: 'Movie afternoon', category: 'fun', amount: 220000, account: 'Cash envelope' },
    { id: 16, day: 21, title: 'Fuel and parking', category: 'travel', amount: 390000, account: 'Everyday account' },
    { id: 17, day: 22, title: 'Extra study worksheets', category: 'school', amount: 285000, account: 'Cash envelope' },
    { id: 18, day: 23, title: 'Savings transfer', category: 'savings', amount: 2500000, account: 'Savings jar' },
    { id: 19, day: 25, title: 'Tutoring — Thursday', category: 'income', amount: 700000, account: 'Everyday account' },
    { id: 20, day: 26, title: 'Fish and vegetables', category: 'food', amount: 510000, account: 'Cash envelope' },
    { id: 21, day: 27, title: 'Gas cylinder', category: 'home', amount: 190000, account: 'Everyday account' },
    { id: 22, day: 28, title: 'Picnic at the river', category: 'fun', amount: 180000, account: 'Cash envelope' },
  ],
};

export const categories = [
  { key: 'income', label: 'Income', color: '#4e8f63' },
  { key: 'savings', label: 'Savings', color: '#3d7d8c' },
  ...household.budgets.map((b) => ({ key: b.key, label: b.label, color: b.color })),
];
