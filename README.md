# Tracker Pajak — Ruang Angka

Aplikasi latihan akuntansi-perpajakan dan pencatatan keuangan pribadi/UMKM yang dibangun dengan Next.js, Supabase, TypeScript, dan Tailwind CSS.

## Status fitur

- Autentikasi Supabase dan navigasi responsif
- Mode latihan untuk PPh 21, PPh 23, PPh Final, dan PPN
- Mode pribadi untuk dompet, kategori, anggaran, transaksi, dan impor CSV
- Mode UMKM untuk pencatatan transaksi bisnis
- Skema database dengan Row Level Security

## Persyaratan

- Node.js 20 LTS
- npm
- Proyek Supabase

## Instalasi

```bash
npm install
cp .env.example .env.local
```

Isi `.env.local` menggunakan Project URL dan anon public key Supabase:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=anon-public-key
```

Jangan pernah menaruh service role key pada variabel `NEXT_PUBLIC_` atau kode klien.

## Migrasi Supabase

Jalankan file SQL migration melalui Supabase SQL Editor secara berurutan:

```text
supabase/migrations/20261127000002_stage2_schema.sql
supabase/migrations/20261127000003_stage3_exercise.sql
supabase/migrations/20261127000004_stage4_personal.sql
```

Kemudian jalankan `supabase/seed.sql`.

Alternatif Supabase CLI:

```bash
npx supabase login
npx supabase link --project-ref <project-ref>
npx supabase db push
npx supabase db execute --file supabase/seed.sql
```

## Pengembangan

```bash
npm run dev
npm run lint
npm run test
npm run build
```

Aplikasi tersedia di `http://localhost:3000`.

## Keamanan

- Semua data pengguna dilindungi Supabase RLS.
- Nomor NPWP dan informasi sensitif tidak ditampilkan secara tidak perlu.
- CSV diproses di browser dan memerlukan pratinjau sebelum diimpor.
- Gunakan anon key pada klien; service role key harus tetap rahasia di server.

## Lisensi

Distribusi tersedia di bawah lisensi MIT. Lihat file `LICENSE`.

## Catatan pajak

Hasil perhitungan hanya untuk latihan dan referensi. Verifikasi ketentuan terbaru melalui DJP atau konsultan pajak resmi.
