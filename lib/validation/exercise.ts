import { z } from "zod";

export const exerciseInputSchema = z.object({
  kind: z.enum(["penjualan","pembelian","gaji","jasa","sewa"]),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  description: z.string().trim().min(3).max(300),
  amount: z.number().nonnegative(),
  hasPpn: z.boolean(),
  includesPpn: z.boolean(),
  hasNpwp: z.boolean(),
  isFinalSme: z.boolean(),
  annualRevenue: z.number().nonnegative(),
  monthlyRevenue: z.number().nonnegative(),
  grossSalary: z.number().nonnegative(),
  pph21Method: z.enum(["progresif","ter"]),
  terPercent: z.number().min(0).max(100),
});
