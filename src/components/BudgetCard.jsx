import { useEffect, useState } from 'react';
import { formatIDR } from '../utils/format.js';

export default function BudgetCard({ budget, spent, monthLabel, onChange }) {
  const [draft, setDraft] = useState(String(budget));

  useEffect(() => {
    setDraft(String(budget));
  }, [budget]);

  const percent = budget > 0 ? (spent / budget) * 100 : 0;
  const barWidth = Math.min(percent, 100);
  const over = spent > budget;

  let barColor = 'bg-emerald-500';
  if (percent >= 100) barColor = 'bg-rose-500';
  else if (percent >= 70) barColor = 'bg-amber-500';

  const save = () => {
    const value = Math.round(Number(draft));
    if (value > 0) onChange(value);
    else setDraft(String(budget));
  };

  return (
    <section className="card space-y-3">
      <div className="flex items-baseline justify-between">
        <h2 className="text-base font-bold">Batas Anggaran</h2>
        <span className="text-xs text-slate-500">{monthLabel}</span>
      </div>

      <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200">
        <div
          className={`h-full rounded-full transition-all ${barColor}`}
          style={{ width: `${barWidth}%` }}
        />
      </div>

      <div className="flex justify-between text-sm">
        <span>
          Terpakai{' '}
          <strong className={over ? 'text-rose-600' : ''}>
            {formatIDR(spent)}
          </strong>
        </span>
        <span className="text-slate-500">{percent.toFixed(0)}%</span>
      </div>

      <p
        className={`text-xs font-medium ${
          over ? 'text-rose-600' : 'text-emerald-700'
        }`}
      >
        {over
          ? `Melebihi anggaran sebesar ${formatIDR(spent - budget)}`
          : `Sisa anggaran ${formatIDR(budget - spent)} dari ${formatIDR(
              budget
            )}`}
      </p>

      <div className="flex gap-2">
        <input
          type="number"
          inputMode="numeric"
          min="0"
          className="input"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          aria-label="Batas anggaran bulanan"
        />
        <button type="button" onClick={save} className="btn btn-primary">
          Simpan
        </button>
      </div>
    </section>
  );
}
