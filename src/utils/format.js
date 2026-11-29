const idrFormatter = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0
});

export const formatIDR = (value) => idrFormatter.format(Number(value) || 0);

const pad = (n) => String(n).padStart(2, '0');

// Tanggal hari ini (zona waktu lokal) dalam format YYYY-MM-DD
export const todayStr = () => {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

// Bulan berjalan dalam format YYYY-MM
export const currentMonthKey = () => todayStr().slice(0, 7);

// Ambil YYYY-MM dari tanggal YYYY-MM-DD
export const monthKey = (dateStr) => (dateStr || '').slice(0, 7);

export const formatDate = (dateStr) => {
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
};

export const formatMonthLabel = (key) => {
  const [y, m] = key.split('-').map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString('id-ID', {
    month: 'long',
    year: 'numeric'
  });
};

export const uid = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
