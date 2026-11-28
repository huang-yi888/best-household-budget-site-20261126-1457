// Sample household data for November 2026, plus October for month navigation.
export const CATEGORIES = [
  { name: 'Housing', color: '#2563a8', budget: 1600 },
  { name: 'Groceries', color: '#1f7a4d', budget: 600 },
  { name: 'Transport', color: '#b97a12', budget: 300 },
  { name: 'Utilities', color: '#7a4da8', budget: 250 },
  { name: 'Dining', color: '#b23a2e', budget: 250 },
  { name: 'Health', color: '#2e8b8b', budget: 200 },
  { name: 'Leisure', color: '#c25e8a', budget: 200 },
  { name: 'Other', color: '#8a8f88', budget: 150 },
];

export const GOAL = { name: 'Emergency fund', target: 10000, savedBefore: 6850 };

const tx = (date, desc, cat, amount, kind = 'expense') => ({ date, desc, cat, amount, kind });

export const SEED = [
  // October 2026
  tx('2026-10-01', 'Salary', 'Income', 5200, 'income'),
  tx('2026-10-02', 'Rent', 'Housing', 1500),
  tx('2026-10-03', 'Market basket', 'Groceries', 132.4),
  tx('2026-10-05', 'Metro card', 'Transport', 86),
  tx('2026-10-07', 'Electric bill', 'Utilities', 94.2),
  tx('2026-10-09', 'Groceries', 'Groceries', 118.75),
  tx('2026-10-12', 'Dentist', 'Health', 120),
  tx('2026-10-15', 'Freelance payout', 'Income', 640, 'income'),
  tx('2026-10-16', 'Groceries', 'Groceries', 141.1),
  tx('2026-10-18', 'Cinema', 'Leisure', 36),
  tx('2026-10-20', 'Internet', 'Utilities', 59.99),
  tx('2026-10-22', 'Fuel', 'Transport', 64.3),
  tx('2026-10-24', 'Groceries', 'Groceries', 126.9),
  tx('2026-10-26', 'Restaurant', 'Dining', 82.5),
  tx('2026-10-28', 'Pharmacy', 'Health', 24.6),
  // November 2026
  tx('2026-11-01', 'Salary', 'Income', 5200, 'income'),
  tx('2026-11-02', 'Rent', 'Housing', 1500),
  tx('2026-11-03', 'Market basket', 'Groceries', 148.2),
  tx('2026-11-04', 'Metro card', 'Transport', 86),
  tx('2026-11-05', 'Electric bill', 'Utilities', 101.4),
  tx('2026-11-06', 'Coffee with Ana', 'Dining', 18.5),
  tx('2026-11-08', 'Groceries', 'Groceries', 132.65),
  tx('2026-11-09', 'Gym membership', 'Health', 45),
  tx('2026-11-10', 'Bookstore', 'Leisure', 42.9),
  tx('2026-11-12', 'Groceries', 'Groceries', 119.3),
  tx('2026-11-13', 'Fuel', 'Transport', 58.75),
  tx('2026-11-15', 'Freelance payout', 'Income', 720, 'income'),
  tx('2026-11-16', 'Groceries', 'Groceries', 154.8),
  tx('2026-11-17', 'Internet', 'Utilities', 59.99),
  tx('2026-11-19', 'Restaurant', 'Dining', 96.4),
  tx('2026-11-20', 'Groceries', 'Groceries', 121.45),
  tx('2026-11-21', 'Concert tickets', 'Leisure', 110),
  tx('2026-11-22', 'Pharmacy', 'Health', 31.2),
  tx('2026-11-24', 'Groceries', 'Groceries', 138.6),
  tx('2026-11-25', 'Water bill', 'Utilities', 38.7),
  tx('2026-11-26', 'Thanksgiving groceries', 'Groceries', 176.25),
  tx('2026-11-27', 'Gift for parents', 'Other', 85),
];
