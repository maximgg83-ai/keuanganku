import { formatIDR } from '../utils/format.js';

export default function Dashboard({ balance, income, expense, monthLabel }) {
  return (
    <section className="space-y-3">
      <div className="rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 p-5 text-white shadow">
        <p className="text-xs uppercase tracking-wide text-emerald-100">
          Saldo saat ini
        </p>
        <p className="mt-1 text-3xl font-bold">{formatIDR(balance)}</p>
        <p className="mt-1 text-xs text-emerald-100">
          Akumulasi seluruh transaksi
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="card">
          <p className="text-xs text-slate-500">Pemasukan · {monthLabel}</p>
          <p className="mt-1 text-lg font-bold text-emerald-600">
            {formatIDR(income)}
          </p>
        </div>
        <div className="card">
          <p className="text-xs text-slate-500">Pengeluaran · {monthLabel}</p>
          <p className="mt-1 text-lg font-bold text-rose-600">
            {formatIDR(expense)}
          </p>
        </div>
      </div>
    </section>
  );
}
