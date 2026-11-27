import { z } from "zod";

export const personalTransactionSchema = z.object({
  tanggal: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  deskripsi: z.string().trim().min(1).max(300),
  jumlah: z.number().positive(),
  arah: z.enum(["masuk","keluar"]),
  kategori_id: z.string().uuid().nullable().optional(),
  dompet_id: z.string().uuid().nullable().optional(),
  sumber: z.enum(["manual","csv"]),
  hash_duplikat: z.string().nullable().optional(),
});

export const csvImportSchema = z.object({
  nama_file: z.string().trim().min(1).max(255),
  jumlah_baris: z.number().int().nonnegative(),
  jumlah_duplikat: z.number().int().nonnegative(),
});
