insert into public.settings_pajak
(id, tarif_ppn, batas_omzet_pph_final, tarif_pph23_dengan_npwp, tarif_pph23_tanpa_npwp,
 lapisan_pph21, tanggal_jatuh_tempo, berlaku_mulai, sumber_peraturan, catatan)
values
(1,11,4800000000,2,4,
 '[{"batas":60000000,"tarif":5},{"batas":250000000,"tarif":15},{"batas":500000000,"tarif":25},{"batas":5000000000,"tarif":30},{"batas":null,"tarif":35}]'::jsonb,
 15,'2022-04-01','Undang-Undang HPP No.7/2021; PPN PMK 18/2021; PP 55/2022; PPh 23 UU PPh Pasal 23; PPh 21 UU HPP/PER-16/PJ',
 'Tarif/aturan perlu diverifikasi terhadap periode transaksi dan peraturan yang berlaku.')
 on conflict (id) do update set
  tarif_ppn=excluded.tarif_ppn,
  batas_omzet_pph_final=excluded.batas_omzet_pph_final,
  tarif_pph23_dengan_npwp=excluded.tarif_pph23_dengan_npwp,
  tarif_pph23_tanpa_npwp=excluded.tarif_pph23_tanpa_npwp,
  lapisan_pph21=excluded.lapisan_pph21,
  tanggal_jatuh_tempo=excluded.tanggal_jatuh_tempo,
  berlaku_mulai=excluded.berlaku_mulai,
  sumber_peraturan=excluded.sumber_peraturan,
  catatan=excluded.catatan;

-- Bagan akun standar bersifat templat. Pengguna dapat menyalinnya saat profil dibuat oleh aplikasi.
insert into public.accounts (kode,nama,tipe,user_id) values
('1001','Kas','aset',null),('1002','Bank','aset',null),('1101','Piutang Usaha','aset',null),('1201','Persediaan','aset',null),
('2001','Utang Usaha','kewajiban',null),('2002','PPN Keluaran','kewajiban',null),('2003','PPN Masukan','aset',null),
('2004','Utang PPh 21','kewajiban',null),('2005','Utang PPh 23','kewajiban',null),
('3001','Modal Pemilik','ekuitas',null),('4001','Pendapatan Usaha','pendapatan',null),
('5001','Beban Operasional','beban',null),('5002','Beban Gaji','beban',null),('5003','Beban Sewa','beban',null),('5004','Beban Jasa Pihak Ketiga','beban',null)
on conflict do nothing;
