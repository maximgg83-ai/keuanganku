export const EXPENSE_CATEGORIES = [
  'Makanan',
  'Transportasi',
  'Belanja',
  'Tagihan',
  'Hiburan',
  'Kesehatan',
  'Pendidikan',
  'Lainnya'
];

export const INCOME_CATEGORIES = [
  'Gaji',
  'Bonus',
  'Investasi',
  'Hadiah',
  'Lainnya'
];

export const ALL_CATEGORIES = Array.from(
  new Set([...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES])
);

export const CATEGORY_COLORS = {
  Makanan: '#f97316',
  Transportasi: '#3b82f6',
  Belanja: '#ec4899',
  Tagihan: '#eab308',
  Hiburan: '#8b5cf6',
  Kesehatan: '#ef4444',
  Pendidikan: '#14b8a6',
  Gaji: '#10b981',
  Bonus: '#22c55e',
  Investasi: '#06b6d4',
  Hadiah: '#f43f5e',
  Lainnya: '#64748b'
};

export const colorFor = (category) => CATEGORY_COLORS[category] || '#94a3b8';

export const DEFAULT_BUDGET = 5000000;
