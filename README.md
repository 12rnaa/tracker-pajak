# Tracker Pajak — Ruang Angka

Aplikasi bertahap untuk latihan akuntansi-perpajakan dan pencatatan keuangan pribadi/UMKM.

## Status proyek
- Tahap 1: autentikasi, layout glassmorphism, tema, navigasi responsif selesai.
- Tahap 2: skema database, RLS, profil, referensi pajak, dan seed bagan akun selesai.

## Prasyarat
- Node.js 20 LTS
- npm
- Akun Supabase dan Vercel

## 1. Buat proyek Supabase
1. Buat proyek baru.
2. Salin **Project URL** dan **anon public key** dari Settings > API.
3. Aktifkan Email di Authentication > Providers.
4. Masukkan URL lokal dan domain Vercel pada Authentication > URL Configuration.

## 2. Konfigurasi lingkungan
```bash
cp .env.example .env.local
```
Isi hanya:
```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=anon-public-key
```
Jangan pernah menaruh service role key pada variabel `NEXT_PUBLIC_` atau kode klien.

## 3. Jalankan migrasi dan seed
Buka Supabase SQL Editor dan jalankan berurutan:
1. `supabase/migrations/20261127000002_stage2_schema.sql`
2. `supabase/seed.sql`

Alternatif Supabase CLI:
```bash
npx supabase login
npx supabase link --project-ref <project-ref>
npx supabase db push
```
Setelah push migrasi, jalankan seed melalui SQL Editor atau:
```bash
npx supabase db execute --file supabase/seed.sql
```

## 4. Jalankan lokal
```bash
npm install
npm run dev
```
Buka `http://localhost:3000`.

## 5. Perintah validasi
```bash
npm run lint
npm run build
npm run test
```

## 6. Deploy ke Vercel
1. Import repositori GitHub ke Vercel.
2. Isi environment variables Supabase yang sama dengan `.env.local`.
3. Deploy.
4. Tambahkan domain Vercel ke Supabase Authentication > URL Configuration.

## Catatan keamanan database
Semua tabel pengguna mengaktifkan RLS. Kebijakan membandingkan `auth.uid()` dengan `user_id` atau relasi pemilik. `settings_pajak` hanya dapat dibaca oleh pengguna terautentikasi. Nomor NPWP tidak memiliki format tampilan otomatis; UI menyamarkannya pada tempat yang menampilkannya.

## Catatan pajak
Hasil perhitungan nanti untuk latihan dan referensi, bukan pengganti pelaporan resmi ke DJP. Verifikasi ketentuan terbaru di peraturan resmi atau dengan konsultan pajak.
