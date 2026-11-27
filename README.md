# Tracker Pajak

Latihan akuntansi dan perpajakan (PPN, PPh, jurnal), serta tracker keuangan pribadi dan UMKM.

Status: **Tahap 1** (autentikasi, layout glassmorphism, dashboard kerangka).

## 1. Prasyarat
- Node.js 20 LTS
- Akun Supabase (gratis)
- Akun Vercel (gratis, untuk deploy)

## 2. Buat proyek Supabase
1. Buat proyek baru di supabase.com.
2. Buka **Settings > API**, lalu salin **Project URL** dan **anon public key**.
3. Buka **Authentication > Providers**, pastikan **Email** aktif.
4. Buka **Authentication > URL Configuration**, lalu isi Site URL dengan `http://localhost:3000` untuk pengembangan lokal.

## 3. Jalankan secara lokal
```bash
npm install
cp .env.example .env.local   # Windows: copy .env.example .env.local
# Isi NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY di .env.local
npm run dev
```
Buka http://localhost:3000, lalu daftar dan masuk.

## 4. Deploy ke Vercel
1. Upload repositori ke GitHub.
2. Di Vercel, pilih **Add New > Project**, lalu impor repositori tersebut.
3. Isi environment variables yang sama dengan `.env.local`.
4. Deploy.
5. Setelah domain Vercel tersedia, tambahkan URL-nya ke **Authentication > URL Configuration** di Supabase (Site URL dan Redirect URLs).

## Catatan keamanan
- Jangan pernah meng-commit `.env.local`. File ini sudah masuk `.gitignore`.
- Jangan memakai service role key di sisi klien atau di variabel `NEXT_PUBLIC_`.

## Catatan pajak
Hasil perhitungan di aplikasi ini untuk latihan dan referensi. Ketentuan pajak berubah, jadi selalu verifikasi ke peraturan resmi atau konsultan pajak.
