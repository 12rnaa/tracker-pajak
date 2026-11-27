export type ExerciseKind = "penjualan" | "pembelian" | "gaji" | "jasa" | "sewa";

export type ExerciseInput = {
  kind: ExerciseKind;
  date: string;
  description: string;
  amount: number;
  hasPpn: boolean;
  includesPpn: boolean;
  hasNpwp: boolean;
  isFinalSme: boolean;
  annualRevenue: number;
  monthlyRevenue: number;
  grossSalary: number;
  pph21Method: "progresif" | "ter";
  terPercent: number;
};

export type JournalLine = { account: string; debit: number; credit: number };

export type ExerciseCalculation = {
  dpp: number;
  ppnOutput: number;
  ppnInput: number;
  pph21: number;
  pph23: number;
  pphFinal: number;
  journal: JournalLine[];
  warnings: string[];
};

/** Membuat hasil latihan secara deterministik untuk ditampilkan UI dan disimpan ke exercise_transactions. */
export function calculateExercise(input: ExerciseInput, ppnRate = 11, pph23WithNpwp = 2, pph23WithoutNpwp = 4, finalThreshold = 4800000000) {
  const amount = input.amount;
  let dpp = amount;
  let ppnOutput = 0;
  let ppnInput = 0;
  let pph21 = 0;
  let pph23 = 0;
  let pphFinal = 0;
  const warnings: string[] = [];

  if (input.includesPpn) dpp = amount / (1 + ppnRate / 100);
  const ppn = dpp * ppnRate / 100;

  const journal: JournalLine[] = [];
  if (input.kind === "penjualan") {
    ppnOutput = input.hasPpn ? ppn : 0;
    journal.push({ account: "Kas/Bank", debit: amount + (input.hasPpn && !input.includesPpn ? ppn : 0), credit: 0 });
    journal.push({ account: "Pendapatan Usaha", debit: 0, credit: dpp });
    if (ppnOutput) journal.push({ account: "PPN Keluaran", debit: 0, credit: ppnOutput });
  } else if (input.kind === "pembelian") {
    ppnInput = input.hasPpn ? ppn : 0;
    journal.push({ account: "Persediaan/Beban", debit: dpp, credit: 0 });
    if (ppnInput) journal.push({ account: "PPN Masukan", debit: ppnInput, credit: 0 });
    journal.push({ account: "Kas/Bank/Utang", debit: 0, credit: amount + (input.hasPpn && !input.includesPpn ? ppn : 0) });
  } else if (input.kind === "gaji") {
    pph21 = input.pph21Method === "ter"
      ? input.grossSalary * input.terPercent / 100
      : calculateProgressivePph21(input.grossSalary);
    journal.push({ account: "Beban Gaji", debit: input.grossSalary, credit: 0 });
    journal.push({ account: "Utang PPh 21", debit: 0, credit: pph21 });
    journal.push({ account: "Kas/Bank", debit: 0, credit: Math.max(0, input.grossSalary - pph21) });
  } else if (input.kind === "jasa") {
    const rate = input.hasNpwp ? pph23WithNpwp : pph23WithoutNpwp;
    pph23 = dpp * rate / 100;
    ppnInput = input.hasPpn ? ppn : 0;
    if (!input.hasNpwp) warnings.push("Tidak ada NPWP pada transaksi yang seharusnya memakai NPWP, sehingga tarif PPh 23 lebih tinggi diterapkan.");
    journal.push({ account: "Beban Jasa", debit: dpp, credit: 0 });
    if (ppnInput) journal.push({ account: "PPN Masukan", debit: ppnInput, credit: 0 });
    journal.push({ account: "Utang PPh 23", debit: 0, credit: pph23 });
    journal.push({ account: "Kas/Bank/Utang", debit: 0, credit: dpp + ppnInput - pph23 });
  } else if (input.kind === "sewa") {
    ppnInput = input.hasPpn ? ppn : 0;
    pph23 = dpp * (input.hasNpwp ? pph23WithNpwp : pph23WithoutNpwp) / 100;
    if (!input.hasNpwp) warnings.push("Tidak ada NPWP pada transaksi sewa; tarif pemotongan PPh disesuaikan lebih tinggi pada latihan.");
    journal.push({ account: "Beban Sewa", debit: dpp, credit: 0 });
    if (ppnInput) journal.push({ account: "PPN Masukan", debit: ppnInput, credit: 0 });
    journal.push({ account: "Utang PPh 23", debit: 0, credit: pph23 });
    journal.push({ account: "Kas/Bank/Utang", debit: 0, credit: dpp + ppnInput - pph23 });
  }

  if (input.isFinalSme && input.annualRevenue <= finalThreshold) {
    pphFinal = input.monthlyRevenue * 0.005;
  }
  if (input.includesPpn) warnings.push("Nilai input sudah termasuk PPN. DPP dihitung dengan membagi nilai bruto oleh 1 + tarif PPN.");

  return { dpp: round(dpp), ppnOutput: round(ppnOutput), ppnInput: round(ppnInput), pph21: round(pph21), pph23: round(pph23), pphFinal: round(pphFinal), journal, warnings } satisfies ExerciseCalculation;
}

export function calculateProgressivePph21(taxableIncome: number) {
  const brackets = [
    [60_000_000, 0.05], [250_000_000, 0.15], [500_000_000, 0.25], [5_000_000_000, 0.30], [Infinity, 0.35],
  ] as const;
  let remaining = taxableIncome;
  let prior = 0;
  let tax = 0;
  for (const [limit, rate] of brackets) {
    const part = Math.max(0, Math.min(remaining, limit - prior));
    tax += part * rate;
    remaining -= part;
    prior = limit;
    if (remaining <= 0) break;
  }
  return round(tax);
}

export function round(value: number) { return Math.round((value + Number.EPSILON) * 100) / 100; }
