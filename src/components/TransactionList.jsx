import { useMemo, useState } from 'react';
import { ALL_CATEGORIES, colorFor } from '../utils/constants.js';
import { formatDate, formatIDR, monthKey } from '../utils/format.js';

export default function TransactionList({
  transactions,
  month,
  monthLabel,
  onEdit,
  onDelete
}) {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [allMonths, setAllMonths] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return transactions
      .filter((t) => (allMonths ? true : monthKey(t.date) === month))
      .filter((t) => (typeFilter === 'all' ? true : t.type === typeFilter))
      .filter((t) =>
        categoryFilter === 'all' ? true : t.category === categoryFilter
      )
      .filter((t) => {
        if (!q) return true;
        return (
          (t.note || '').toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q) ||
          String(t.amount).includes(q)
        );
      })
      .sort((a, b) =>
        a.date === b.date
          ? (b.createdAt || 0) - (a.createdAt || 0)
          : b.date.localeCompare(a.date)
      );
  }, [transactions, month, search, typeFilter, categoryFilter, allMonths]);

  return (
    <section className="card space-y-3">
      <h2 className="text-base font-bold">Riwayat Transaksi</h2>

      <input
        type="search"
        placeholder="Cari catatan, kategori, atau nominal..."
        className="input"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="grid grid-cols-2 gap-3">
        <select
          className="input"
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
        >
          <option value="all">Semua jenis</option>
          <option value="income">Pemasukan</option>
          <option value="expense">Pengeluaran</option>
        </select>
        <select
          className="input"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="all">Semua kategori</option>
          {ALL_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <label className="flex items-center gap-2 text-xs text-slate-600">
        <input
          type="checkbox"
          checked={allMonths}
          onChange={(e) => setAllMonths(e.target.checked)}
        />
        Tampilkan semua bulan (default: {monthLabel})
      </label>

      {filtered.length === 0 ? (
        <p className="py-6 text-center text-sm text-slate-400">
          Tidak ada transaksi yang cocok.
        </p>
      ) : (
        <ul className="divide-y divide-slate-100">
          {filtered.map((t) => (
            <li key={t.id} className="flex items-center gap-3 py-3">
              <span
                className="h-9 w-9 flex-shrink-0 rounded-full"
                style={{ backgroundColor: colorFor(t.category) }}
                aria-hidden="true"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">
                  {t.note || t.category}
                </p>
                <p className="text-xs text-slate-500">
                  {t.category} · {formatDate(t.date)}
                </p>
              </div>
              <div className="text-right">
                <p
                  className={`text-sm font-bold ${
                    t.type === 'income' ? 'text-emerald-600' : 'text-rose-600'
                  }`}
                >
                  {t.type === 'income' ? '+' : '-'}
                  {formatIDR(t.amount)}
                </p>
                <div className="mt-1 flex justify-end gap-3 text-xs">
                  <button
                    type="button"
                    onClick={() => onEdit(t)}
                    className="font-medium text-sky-600"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(t.id)}
                    className="font-medium text-rose-600"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
