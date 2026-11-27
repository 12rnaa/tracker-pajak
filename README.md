# Tracker Pajak — Ruang Angka

Aplikasi bertahap untuk latihan akuntansi-perpajakan dan pencatatan keuangan pribadi/UMKM. Stack: Next.js App Router, TypeScript, Tailwind CSS, Supabase Auth/PostgreSQL.

## Status tahap
Tahap 1: fondasi aplikasi, autentikasi email Supabase, middleware proteksi, tema, dan navigasi responsif. Skema data, fitur pencatatan, dan perhitungan akan ditambahkan bertahap setelah konfirmasi.

## Prasyarat
- Node.js 20 LTS dan npm
- Akun Supabase dan Vercel (tersedia paket gratis)

## Supabase dan autentikasi
1. Buat proyek Supabase baru.
2. Salin Project URL dan anon public key dari **Settings > API** ke `.env.local` (gunakan `.env.example` sebagai templat).
3. Buka **Authentication > Providers**, aktifkan Email.
4. Di **Authentication > URL Configuration**, set Site URL ke `http://localhost:3000` dan tambahkan Redirect URL `http://localhost:3000/**`. Untuk produksi, tambahkan domain Vercel, misalnya `https://nama-aplikasi.vercel.app/**`.
5. Pendaftaran dengan konfirmasi email mengarahkan ke `/auth/callback`; lupa sandi mengarahkan ke `/atur-ulang`.

## Jalankan lokal
```bash
cp .env.example .env.local # Windows: copy .env.example .env.local
# Isi NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY
npm install
npm run dev
```
Buka `http://localhost:3000`. Coba daftar, konfirmasi email, masuk, pindah mode lewat navigasi, dan keluar. Perintah `npm run build`, `npm run lint`, dan `npm run test` disiapkan untuk validasi proyek.

## Deploy ke Vercel
1. Impor repositori GitHub ini ke Vercel.
2. Isi `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` pada Project Settings > Environment Variables (tanpa service role key).
3. Deploy proyek.
4. Tambahkan domain produksi ke Supabase **Authentication > URL Configuration** sebagai Site URL/Redirect URL yang sesuai.

## Kriteria penerimaan Tahap 1
- [x] Halaman publik dan halaman masuk/daftar/lupa/atur ulang tersedia.
- [x] Supabase Auth memakai anon key dan callback email, tanpa service role di browser.
- [x] Middleware memeriksa sesi; area mode memerlukan login.
- [x] Sidebar desktop dan navigasi bawah mobile, tema mengikuti sistem dan bisa diubah manual.
- [ ] Jalankan `npm install`, `npm run lint`, `npm run build`, dan uji alur Auth setelah mengisi kredensial Supabase.

## Keamanan dan batasan pajak
Jangan commit `.env.local`, dan jangan menaruh service role key pada kode klien ataupun variabel `NEXT_PUBLIC_`. Database dan RLS akan ditambahkan pada Tahap 2. Perhitungan yang dibuat nanti hanya untuk latihan dan referensi; bukan pengganti pelaporan resmi ke DJP. Verifikasi ketentuan terbaru di peraturan resmi atau dengan konsultan pajak.
