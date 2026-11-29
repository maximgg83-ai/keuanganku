import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { colorFor } from '../utils/constants.js';
import { formatIDR } from '../utils/format.js';

export default function CategoryChart({ data, monthLabel }) {
  const total = data.reduce((sum, d) => sum + d.value, 0);

  return (
    <section className="card">
      <h2 className="text-base font-bold">Pengeluaran per Kategori</h2>
      <p className="text-xs text-slate-500">{monthLabel}</p>

      {data.length === 0 ? (
        <p className="py-8 text-center text-sm text-slate-400">
          Belum ada pengeluaran di bulan ini.
        </p>
      ) : (
        <>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={55}
                  outerRadius={90}
                  paddingAngle={2}
                >
                  {data.map((entry) => (
                    <Cell key={entry.name} fill={colorFor(entry.name)} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => formatIDR(value)} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <ul className="mt-2 space-y-2">
            {data.map((d) => (
              <li key={d.name} className="flex items-center gap-2 text-sm">
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: colorFor(d.name) }}
                />
                <span className="flex-1">{d.name}</span>
                <span className="text-xs text-slate-500">
                  {((d.value / total) * 100).toFixed(0)}%
                </span>
                <span className="w-28 text-right font-semibold">
                  {formatIDR(d.value)}
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
