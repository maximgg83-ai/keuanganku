import { useEffect, useState } from 'react';

// State React yang otomatis tersimpan di localStorage.
// initialValue boleh berupa nilai atau fungsi (dipanggil hanya jika belum ada data tersimpan).
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw !== null) return JSON.parse(raw);
    } catch (e) {
      console.warn('Gagal membaca localStorage', e);
    }
    return typeof initialValue === 'function' ? initialValue() : initialValue;
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn('Gagal menulis localStorage', e);
    }
  }, [key, value]);

  return [value, setValue];
}
