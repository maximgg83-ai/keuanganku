import { uid } from './format.js';

const pad = (n) => String(n).padStart(2, '0');

// Membuat data contoh relatif terhadap bulan berjalan agar langsung tampil di dashboard.
export function buildSampleData() {
  const now = new Date();
  const thisY = now.getFullYear();
  const thisM = now.getMonth(); // 0-based

  const prev = new Date(thisY, thisM - 1, 1);
  const prevY = prev.getFullYear();
  const prevM = prev.getMonth();

  const ds = (y, m, day) => `${y}-${pad(m + 1)}-${pad(day)}`;

  const rows = [
    // Bulan lalu
    ['income', 7500000, 'Gaji', ds(prevY, prevM, 25), 'Gaji bulanan'],
    ['expense', 1200000, 'Tagihan', ds(prevY, prevM, 27), 'Sewa kos'],
    ['expense', 650000, 'Makanan', ds(prevY, prevM, 28), 'Makan sebulan'],
    // Bulan ini
    ['income', 8000000, 'Gaji', ds(thisY, thisM, 1), 'Gaji bulanan'],
    ['income', 500000, 'Bonus', ds(thisY, thisM, 5), 'Bonus proyek'],
    ['expense', 1500000, 'Tagihan', ds(thisY, thisM, 2), 'Sewa kos & listrik'],
    ['expense', 45000, 'Makanan', ds(thisY, thisM, 3), 'Sarapan & kopi'],
    ['expense', 120000, 'Transportasi', ds(thisY, thisM, 4), 'Bensin motor'],
    ['expense', 350000, 'Belanja', ds(thisY, thisM, 6), 'Belanja bulanan'],
    ['expense', 85000, 'Hiburan', ds(thisY, thisM, 8), 'Nonton bioskop'],
    ['expense', 200000, 'Kesehatan', ds(thisY, thisM, 10), 'Vitamin & obat'],
    ['expense', 60000, 'Makanan', ds(thisY, thisM, 12), 'Makan siang'],
    ['expense', 150000, 'Pendidikan', ds(thisY, thisM, 14), 'Kursus online']
  ];

  return rows.map(([type, amount, category, date, note]) => ({
    id: uid(),
    type,
    amount,
    category,
    date,
    note,
    createdAt: Date.now()
  }));
}
