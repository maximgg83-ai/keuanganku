import { useEffect, useRef, useState } from 'react';

const KUNCI = 'keuanganku_pin', GAGAL = 'keuanganku_gagal';
const baca = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const hash = async (teks) => Array.from(new Uint8Array(
  await crypto.subtle.digest('SHA-256', new TextEncoder().encode(teks))
)).map((b) => b.toString(16).padStart(2, '0')).join('');

const layar = { position: 'fixed', inset: 0, zIndex: 9999, display: 'flex', flexDirection: 'column',
  alignItems: 'center', justifyContent: 'center', gap: 20, color: '#fff',
  background: 'linear-gradient(160deg,#10b981,#0f766e)' };
const tombol = { width: 72, height: 72, borderRadius: 36, border: 0, fontSize: 26,
  color: '#fff', background: 'rgba(255,255,255,.18)' };

const Logo = () => (
  <svg width="120" height="120" viewBox="220 220 620 620">
    <rect x="270" y="270" width="440" height="180" rx="50" fill="#a7f3d0" />
    <rect x="232" y="340" width="560" height="410" rx="70" fill="#fff" />
    <rect x="590" y="465" width="240" height="160" rx="55" fill="#065f46" />
    <circle cx="670" cy="545" r="30" fill="#fbbf24" />
  </svg>
);

export default function Gerbang({ children }) {
  const [splash, setSplash] = useState(true);
  // mode: null | 'buka' | 'cek-ganti' | 'cek-hapus' | 'baru' | 'ulang'
  const [mode, setMode] = useState(() => (baca(KUNCI) ? 'buka' : null));
  const [pernahTerbuka, setPernahTerbuka] = useState(() => !baca(KUNCI));
  const [menu, setMenu] = useState(false);
  const [pin, setPin] = useState('');
  const [pesan, setPesan] = useState('');
  const pinBaru = useRef('');
  const sibuk = useRef(false);

  useEffect(() => {
    const t = setTimeout(() => setSplash(false), 1800);
    let keluar = 0;
    const pantau = () => {
      if (document.hidden) keluar = Date.now();
      else if (keluar && Date.now() - keluar > 30000 && baca(KUNCI)) {
        document.activeElement?.blur();
        setMenu(false); setPin(''); setPesan(''); setMode('buka');
      }
    };
    document.addEventListener('visibilitychange', pantau);
    return () => { clearTimeout(t); document.removeEventListener('visibilitychange', pantau); };
  }, []);

  const ke = (m, teks = '') => { setMode(m); setPin(''); setPesan(teks); };

  async function proses(isi) {
    if (mode === 'baru') { pinBaru.current = isi; return ke('ulang'); }
    if (mode === 'ulang') {
      if (isi !== pinBaru.current) return ke('baru', 'PIN tidak sama, ulangi');
      const salt = crypto.randomUUID ? crypto.randomUUID() : String(Math.random());
      localStorage.setItem(KUNCI, JSON.stringify({ salt, h: await hash(salt + isi) }));
      return ke(null);
    }
    const g = baca(GAGAL) || { n: 0, sampai: 0 };
    if (Date.now() < g.sampai) return ke(mode, 'Terlalu banyak salah, tunggu 30 detik');
    const data = baca(KUNCI);
    if ((await hash(data.salt + isi)) !== data.h) {
      const n = g.n + 1;
      localStorage.setItem(GAGAL, JSON.stringify({ n, sampai: n >= 5 ? Date.now() + 30000 : 0 }));
      return ke(mode, 'PIN salah');
    }
    localStorage.removeItem(GAGAL);
    if (mode === 'cek-ganti') return ke('baru');
    if (mode === 'cek-hapus') localStorage.removeItem(KUNCI);
    setPernahTerbuka(true);
    ke(null);
  }

  async function tekan(a) {
    if (sibuk.current) return;
    if (a === '⌫') return setPin(pin.slice(0, -1));
    const isi = pin + a;
    setPin(isi);
    if (isi.length === 6) {
      sibuk.current = true;
      try { await proses(isi); } finally { sibuk.current = false; }
    }
  }

  const judul = { buka: 'Masukkan PIN', 'cek-ganti': 'PIN lama', 'cek-hapus': 'Masukkan PIN untuk mematikan',
    baru: 'Buat PIN baru (6 angka)', ulang: 'Ulangi PIN baru' };
  const pilihan = baca(KUNCI)
    ? [['Ganti PIN', 'cek-ganti'], ['Matikan PIN', 'cek-hapus']]
    : [['Pasang PIN', 'baru']];

  return (
    <>
      {pernahTerbuka && children}

      {!mode && (
        <button onClick={() => setMenu(!menu)} aria-label="Keamanan" style={{ ...tombol, position: 'fixed',
          right: 16, bottom: 24, width: 56, height: 56, background: '#059669', zIndex: 9000 }}>🔒</button>
      )}
      {menu && !mode && (
        <div style={{ position: 'fixed', right: 16, bottom: 90, zIndex: 9000, background: '#fff',
          borderRadius: 16, boxShadow: '0 8px 24px rgba(0,0,0,.2)', overflow: 'hidden' }}>
          {pilihan.map(([label, m]) => (
            <button key={m} onClick={() => { setMenu(false); ke(m); }} style={{ display: 'block',
              width: '100%', padding: '14px 24px', border: 0, background: 'none', color: '#0f172a' }}>{label}</button>
          ))}
        </div>
      )}

      {mode && (
        <div style={layar}>
          <b style={{ fontSize: 20 }}>{judul[mode]}</b>
          <div style={{ letterSpacing: 8, fontSize: 28 }}>{'●'.repeat(pin.length) + '○'.repeat(6 - pin.length)}</div>
          <div style={{ minHeight: 20 }}>{pesan}</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,72px)', gap: 16 }}>
            {['1','2','3','4','5','6','7','8','9','','0','⌫'].map((a, i) => a
              ? <button key={i} style={tombol} onClick={() => tekan(a)}>{a}</button>
              : <span key={i} />)}
          </div>
          {mode !== 'buka' && (
            <button onClick={() => ke(null)} style={{ border: 0, background: 'none', color: '#fff' }}>Batal</button>
          )}
        </div>
      )}

      {splash && (
        <div style={{ ...layar, zIndex: 10000 }}>
          <Logo />
          <b style={{ fontSize: 30 }}>Keuanganku</b>
          <span style={{ opacity: .8 }}>Pengatur keuangan pribadi</span>
        </div>
      )}
    </>
  );
}
