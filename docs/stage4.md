# Tahap 4 — Mode Pribadi

Tambahan Tahap 4:
- Pencatatan pemasukan dan pengeluaran manual
- Dompet tunai, rekening, dan e-wallet
- Nomor rekening hanya menyimpan/menampilkan empat digit terakhir
- Kategori dan anggaran dengan indikator persentase
- Proses impor CSV seluruhnya di browser
- Header CSV dapat dipetakan manual dan delimiter dipilih otomatis
- Format tanggal DD/MM/YYYY, YYYY-MM-DD, dan DD-MM/YYYY
- Format nominal Indonesia dan standar
- Pratinjau 10 baris pertama beserta valid, duplikat, dan bermasalah
- Hash SHA-256 dari tanggal + nominal + deskripsi untuk mendeteksi duplikat
- Grafik pengeluaran kategori berbasis CSS dan tren bulanan
- Limit daftar 200 transaksi terbaru

## Jalankan
1. Jalankan migration `20261127000004_stage4_personal.sql`.
2. Jalankan `npm install` dan `npm run test`.
3. Buka `/pribadi` setelah autentikasi.

## Peta kolom bank
Pemetaan bank disimpan sementara di browser selama sesi impor. Penyimpanan pemetaan lintas bank dapat ditambahkan pada tahap lanjutan melalui `wallets.mapping_bank`; kolom sudah disediakan pada migration.

## Kriteria penerimaan
- [ ] Transaksi manual dapat ditambah dan dihapus.
- [ ] Dompet memiliki tipe dan nomor rekening tersamarkan.
- [ ] CSV diproses di browser dan memerlukan pratinjau sebelum impor.
- [ ] Header CSV dapat dipetakan manual.
- [ ] Duplikat dikenali dari tanggal, nominal, dan deskripsi.
- [ ] Grafik kategori dan tren bulanan tampil dari transaksi.
- [ ] Anggaran menampilkan persentase penggunaan.
- [ ] Daftar dibatasi 200 baris terbaru.
