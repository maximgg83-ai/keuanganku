import { useState } from 'react';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../utils/constants.js';
import { todayStr } from '../utils/format.js';

const categoriesFor = (type) =>
  type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

export default function TransactionForm({ editing, onSubmit, onCancel }) {
  const [type, setType] = useState(editing?.type || 'expense');
  const [amount, setAmount] = useState(editing ? String(editing.amount) : '');
  const [category, setCategory] = useState(
    editing?.category || categoriesFor('expense')[0]
  );
  const [date, setDate] = useState(editing?.date || todayStr());
  const [note, setNote] = useState(editing?.note || '');
  const [error, setError] = useState('');

  const changeType = (next) => {
    setType(next);
    if (!categoriesFor(next).includes(category)) {
      setCategory(categoriesFor(next)[0]);
    }
  };

  const reset = () => {
    setType('expense');
    setAmount('');
    setCategory(EXPENSE_CATEGORIES[0]);
    setDate(todayStr());
    setNote('');
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const value = Number(amount);
    if (!value || value <= 0) {
      setError('Nominal harus lebih dari 0.');
      return;
    }
    if (!date) {
      setError('Tanggal wajib diisi.');
      return;
    }
    onSubmit({
      type,
      amount: Math.round(value),
      category,
      date,
      note: note.trim()
    });
    if (!editing) reset();
  };

  return (
    <form onSubmit={handleSubmit} className="card space-y-3">
      <h2 className="text-base font-bold">
        {editing ? 'Edit Transaksi' : 'Tambah Transaksi'}
      </h2>

      <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
        <button
          type="button"
          onClick={() => changeType('expense')}
          className={`btn ${
            type === 'expense' ? 'bg-rose-600 text-white' : 'text-slate-600'
          }`}
        >
          Pengeluaran
        </button>
        <button
          type="button"
          onClick={() => changeType('income')}
          className={`btn ${
            type === 'income' ? 'bg-emerald-600 text-white' : 'text-slate-600'
          }`}
        >
          Pemasukan
        </button>
      </div>

      <div>
        <label className="label" htmlFor="amount">
          Nominal (Rp)
        </label>
        <input
          id="amount"
          type="number"
          inputMode="numeric"
          min="0"
          placeholder="contoh: 50000"
          className="input"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label" htmlFor="category">
            Kategori
          </label>
          <select
            id="category"
            className="input"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categoriesFor(type).map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="date">
            Tanggal
          </label>
          <input
            id="date"
            type="date"
            className="input"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
      </div>

      <div>
        <label className="label" htmlFor="note">
          Catatan
        </label>
        <input
          id="note"
          type="text"
          placeholder="opsional"
          className="input"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </div>

      {error && <p className="text-xs font-medium text-rose-600">{error}</p>}

      <div className="flex gap-2">
        <button type="submit" className="btn btn-primary flex-1">
          {editing ? 'Simpan Perubahan' : 'Tambah'}
        </button>
        {editing && (
          <button type="button" onClick={onCancel} className="btn btn-ghost">
            Batal
          </button>
        )}
      </div>
    </form>
  );
}
