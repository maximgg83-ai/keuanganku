# Keuanganku – Personal Finance Tracker

React + Vite + Tailwind CSS + Recharts, dibungkus Capacitor menjadi aplikasi Android (APK).
Data tersimpan di `localStorage` perangkat (tanpa server).

## Fitur
- Dashboard: saldo saat ini, pemasukan & pengeluaran bulan terpilih (format Rupiah)
- Form transaksi cepat (jenis, nominal, kategori, tanggal, catatan)
- Riwayat: cari, filter jenis/kategori, edit, hapus
- Grafik pengeluaran per kategori (Recharts)
- Batas anggaran bulanan dengan progres bar (hijau → kuning → merah)
- Data contoh otomatis saat pertama dibuka

## Struktur
```
keuanganku/
├── .github/workflows/build-apk.yml
├── capacitor.config.json
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── components/
    │   ├── BudgetCard.jsx
    │   ├── CategoryChart.jsx
    │   ├── Dashboard.jsx
    │   ├── TransactionForm.jsx
    │   └── TransactionList.jsx
    └── utils/
        ├── constants.js
        ├── format.js
        ├── sampleData.js
        └── useLocalStorage.js
```

## Perintah terminal (lokal, opsional)
```bash
npm install                 # pasang dependensi
npm run dev                 # jalankan di browser (http://localhost:5173)
npm run build               # build web ke folder dist/
npx cap add android         # buat proyek Android (sekali saja)
npx cap sync android        # salin hasil build ke proyek Android
npx cap open android        # buka di Android Studio (opsional)
```
Setiap kali kode web berubah: `npm run build && npx cap sync android`.

## Konfigurasi Capacitor (`capacitor.config.json`)
- `appId`: `com.ucup.keuanganku` (ID unik aplikasi; ganti sebelum rilis ke Play Store bila perlu)
- `appName`: `Keuanganku`
- `webDir`: `dist` (output Vite)

> Folder `android/` sengaja ada di `.gitignore`. Workflow akan membuatnya otomatis
> (`npx cap add android`) setiap build. Jika Anda ingin meng-commit folder `android/`,
> hapus baris `android/` dari `.gitignore`.

## Cara mendapatkan APK dari GitHub (dari nol)
1. Buat akun GitHub (jika belum), lalu klik **New repository**. Beri nama, mis. `keuanganku`, lalu **Create repository**.
2. Upload semua file proyek ini ke repo (pastikan folder `.github/workflows/build-apk.yml` ikut ter-upload):
   - Lewat web: **Add file → Upload files**, seret seluruh isi folder proyek (kecuali `node_modules`), lalu **Commit changes** ke branch `main`.
   - Atau lewat Git:
     ```bash
     git init
     git add .
     git commit -m "first commit"
     git branch -M main
     git remote add origin https://github.com/USERNAME/keuanganku.git
     git push -u origin main
     ```
3. Buka tab **Actions** di repo. Workflow **Build Android APK** berjalan otomatis saat push ke `main`.
   Bisa juga dijalankan manual: pilih workflow → **Run workflow**.
4. Tunggu sampai tanda centang hijau (sekitar 5–10 menit).
5. Klik run yang selesai → bagian **Artifacts** di bawah → unduh **keuanganku-debug-apk** (berupa .zip, ekstrak untuk mendapat `keuanganku-debug.apk`).
6. (Opsional) Untuk membuat **Release** dengan link unduh langsung:
   ```bash
   git tag v1.0.0
   git push origin v1.0.0
   ```
   APK akan muncul di tab **Releases**.
7. Pindahkan APK ke HP, buka file-nya, izinkan **Install dari sumber tidak dikenal** bila diminta, lalu install.

## Catatan
- APK yang dihasilkan adalah **debug build** (ditandatangani otomatis dengan debug key) — cukup untuk dipakai pribadi, bukan untuk Play Store.
- Data tersimpan di penyimpanan aplikasi pada HP. Menghapus data aplikasi / uninstall akan menghapus data.
