import { z } from "zod";

/** Validasi server-side untuk perubahan profil dan preferensi pengguna. */
export const profileSchema = z.object({
  nama: z.string().trim().min(1).max(100),
  mode_aktif: z.enum(["latihan","pribadi","umkm"]),
  npwp: z.string().trim().refine((value) => value === "" || /^[0-9]{15}$/.test(value), "NPWP harus 15 digit"),
});
