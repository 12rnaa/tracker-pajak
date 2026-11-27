# Stage 3 — Mode Latihan

Tahap ini menambahkan:
- Kalkulator PPN dari tarif pada settings_pajak
- PPh 21 progresif/TER
- PPh 23 ber-NPWP/tanpa NPWP
- PPh Final UMKM berdasarkan batas omzet
- Jurnal debit/kredit dan ringkasan latihan
- 7 contoh latihan siap pakai
- Penyimpanan serta pembukaan kembali latihan Supabase

## Jalankan
1. Jalankan migration `20261127000003_stage3_exercise.sql` setelah migration Tahap 2.
2. Jalankan aplikasi dan buka `/latihan`.
3. Pilih contoh atau tambahkan transaksi, lalu simpan latihan.

## Kriteria penerimaan
- [ ] Transaksi penjualan menghitung PPN keluaran.
- [ ] Transaksi pembelian/jasa/sewa menghitung PPN masukan bila relevan.
- [ ] PPh 21 mendukung progresif dan TER.
- [ ] PPh 23 memperlihatkan perbedaan tarif ber-NPWP/tanpa NPWP.
- [ ] PPh Final UMKM memakai batas dari pengaturan data.
- [ ] Setiap hasil memiliki langkah perhitungan yang dapat dibuka.
- [ ] Jurnal debit/kredit tampil untuk setiap transaksi.
- [ ] Latihan dapat disimpan dan dibuka kembali.
- [ ] Hasil disertai catatan bahwa ini alat bantu latihan.
