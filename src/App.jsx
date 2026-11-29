import { useMemo, useRef, useState } from 'react';
import BudgetCard from './components/BudgetCard.jsx';
import CategoryChart from './components/CategoryChart.jsx';
import Dashboard from './components/Dashboard.jsx';
import TransactionForm from './components/TransactionForm.jsx';
import TransactionList from './components/TransactionList.jsx';
import { DEFAULT_BUDGET } from './utils/constants.js';
import {
  currentMonthKey,
  formatMonthLabel,
  monthKey,
  uid
} from './utils/format.js';
import { buildSampleData } from './utils/sampleData.js';
import { useLocalStorage } from './utils/useLocalStorage.js';

export default function App() {
  const [transactions, setTransactions] = useLocalStorage(
    'pft.transactions',
    buildSampleData
  );
  const [budget, setBudget] = useLocalStorage('pft.budget', DEFAULT_BUDGET);
  const [month, setMonth] = useState(currentMonthKey());
  const [editing, setEditing] = useState(null);
  const formRef = useRef(null);

  const monthLabel = formatMonthLabel(month);

  const stats = useMemo(() => {
    let balance = 0;
    let income = 0;
    let expense = 0;
    const byCategory = {};

    for (const t of transactions) {
      const amount = Number(t.amount) || 0;
      balance += t.type === 'income' ? amount : -amount;
      if (monthKey(t.date) === month) {
        if (t.type === 'income') {
          income += amount;
        } else {
          expense += amount;
          byCategory[t.category] = (byCategory[t.category] || 0) + amount;
        }
      }
    }

    const chartData = Object.entries(byCategory)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);

    return { balance, income, expense, chartData };
  }, [transactions, month]);

  const handleSubmit = (data) => {
    if (editing) {
      setTransactions((prev) =>
        prev.map((t) => (t.id === editing.id ? { ...t, ...data } : t))
      );
      setEditing(null);
    } else {
      setTransactions((prev) => [
        { id: uid(), createdAt: Date.now(), ...data },
        ...prev
      ]);
    }
  };

  const handleEdit = (t) => {
    setEditing(t);
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleDelete = (id) => {
    if (!window.confirm('Hapus transaksi ini?')) return;
    setTransactions((prev) => prev.filter((t) => t.id !== id));
    if (editing?.id === id) setEditing(null);
  };

  const resetToSample = () => {
    if (!window.confirm('Ganti semua data dengan data contoh?')) return;
    setTransactions(buildSampleData());
    setBudget(DEFAULT_BUDGET);
    setEditing(null);
  };

  const clearAll = () => {
    if (!window.confirm('Hapus SEMUA transaksi? Tindakan ini tidak bisa dibatalkan.'))
      return;
    setTransactions([]);
    setEditing(null);
  };

  return (
    <div className="mx-auto max-w-md space-y-4 px-4 pb-10 pt-4">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-extrabold text-emerald-700">
            Keuanganku
          </h1>
          <p className="text-xs text-slate-500">Pengatur keuangan pribadi</p>
        </div>
        <input
          type="month"
          value={month}
          onChange={(e) => e.target.value && setMonth(e.target.value)}
          className="input !w-auto"
          aria-label="Pilih bulan"
        />
      </header>

      <Dashboard
        balance={stats.balance}
        income={stats.income}
        expense={stats.expense}
        monthLabel={monthLabel}
      />

      <BudgetCard
        budget={budget}
        spent={stats.expense}
        monthLabel={monthLabel}
        onChange={setBudget}
      />

      <div ref={formRef}>
        <TransactionForm
          key={editing ? editing.id : 'new'}
          editing={editing}
          onSubmit={handleSubmit}
          onCancel={() => setEditing(null)}
        />
      </div>

      <CategoryChart data={stats.chartData} monthLabel={monthLabel} />

      <TransactionList
        transactions={transactions}
        month={month}
        monthLabel={monthLabel}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <footer className="flex justify-center gap-4 pt-2 text-xs">
        <button type="button" onClick={resetToSample} className="text-slate-500 underline">
          Reset ke data contoh
        </button>
        <button type="button" onClick={clearAll} className="text-rose-500 underline">
          Hapus semua data
        </button>
      </footer>
    </div>
  );
}
