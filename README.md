# IAN Finance — Starter Project

Project baru dari nol. SaveIt dijadikan referensi pola fitur publik (pencatatan pemasukan/pengeluaran, budget kategori, target tabungan, dan login), sedangkan desain dan implementasi dibuat original untuk IAN Finance.

## Isi tahap pertama
- Dashboard ringkasan saldo, pemasukan, pengeluaran, transaksi terbaru.
- Modul transaksi pemasukan/pengeluaran.
- Modul budget per kategori.
- Modul target tabungan.
- Halaman laporan dasar dan pengaturan.
- Light mode + dark mode.
- Responsive layout untuk mobile, tablet, desktop.
- PWA manifest + service worker dasar.
- Supabase Auth (email/password dan Google OAuth) dan Supabase database adapter.
- Demo lokal menggunakan localStorage saat Supabase belum dikonfigurasi.

## Menjalankan lokal
Jalankan melalui local web server (ES modules tidak ideal dibuka dengan file://).
Contoh:
```bash
python -m http.server 8000
```
Lalu buka `http://localhost:8000`.

## Menghubungkan Supabase
1. Buat project di https://supabase.com/
2. Buka SQL Editor, jalankan `supabase/schema.sql`.
3. Buka `assets/js/config.js`, isi `SUPABASE_URL` dan `SUPABASE_ANON_KEY` dari Project Settings → API.
4. Jangan pernah menaruh `service_role` key di frontend.
5. Di Authentication → URL Configuration, tambahkan URL lokal dan URL GitHub Pages.
6. Untuk Google login, aktifkan Google provider di Supabase dan lengkapi OAuth credentials pada Google Cloud Console dan Supabase.

## Deploy GitHub Pages
- Upload seluruh isi folder project ke root repository.
- Settings → Pages → Deploy from a branch → pilih `main` dan `/ (root)`, atau gunakan workflow Pages.
- Karena aplikasi memakai ES modules, akses melalui HTTP(S), bukan `file://`.

## Status fitur
- WORKING: UI navigasi, dashboard agregat, transaksi lokal, budget lokal, target tabungan lokal, tema, pencarian/filter transaksi.
- CONFIGURATION REQUIRED: Supabase email/password, Google OAuth, cloud database.
- NOT IMPLEMENTED YET: scan struk/OCR, AI assistant, recurring transactions, reminder, export PDF/CSV, multi-wallet, backup/sync offline conflict resolution.
- IMPORTANT: mode demo menyimpan data di browser perangkat tersebut saja. Itu bukan cloud sync dan bukan backup.

## Catatan pengembangan
Tahap ini adalah fondasi awal, bukan klaim bahwa seluruh fitur SaveIt sudah direplikasi. Lakukan pengujian keamanan, validasi, aksesibilitas, dan skema database sebelum dipakai untuk data keuangan sungguhan.