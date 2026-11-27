export type Pph21Step = {
  title: string;
  formula: string;
  value: string;
  explanation: string;
};

export type Pph21Result = {
  annualizedTaxableIncome: number;
  tax: number;
  method: "progresif" | "ter";
  steps: Pph21Step[];
};

export type TaxBracket = { batas: number | null; tarif: number };

/** Menghitung PPh 21 menggunakan lapisan progresif Pasal 17 atau estimasi TER bulanan.
 * Input penghasilanTahunan untuk progresif; penghasilanBruto dan tarifTerTahunan untuk metode TER.
 * Catatan: TER membutuhkan kategori PTKP/masa yang terverifikasi dari peraturan aktif.
 */
export function hitungPph21(
  taxableIncomeOrGross: number,
  method: "progresif" | "ter",
  brackets: TaxBracket[],
  terPercent = 0,
): Pph21Result {
  if (!Number.isFinite(taxableIncomeOrGross) || taxableIncomeOrGross < 0) throw new Error("Penghasilan tidak valid");

  if (method === "ter") {
    if (!Number.isFinite(terPercent) || terPercent < 0) throw new Error("Tarif TER tidak valid");
    const tax = taxableIncomeOrGross * terPercent / 100;
    return {
      annualizedTaxableIncome: 0,
      tax: Math.round(tax * 100) / 100,
      method,
      steps: [
        { title: "Mengidentifikasi penghasilan bruto", formula: "Penghasilan bruto = nilai input", value: format(taxableIncomeOrGross), explanation: "Metode TER menggunakan penghasilan bruto pada masa pajak yang bersangkutan." },
        { title: "Mengalikan dengan tarif TER", formula: `PPh 21 = bruto × ${terPercent}%`, value: format(tax), explanation: "Tarif TER hanya boleh dipilih setelah kategori dan tabel TER yang berlaku untuk penerima penghasilan telah ditetapkan." },
      ],
    };
  }

  let remaining = taxableIncomeOrGross;
  let previousLimit = 0;
  let tax = 0;
  const stepLines: Pph21Step[] = [];
  for (const bracket of brackets) {
    const limit = bracket.batas === null ? Infinity : bracket.batas;
    const taxablePart = Math.max(0, Math.min(remaining, limit - previousLimit));
    if (taxablePart > 0) {
      const bracketTax = taxablePart * bracket.tarif / 100;
      tax += bracketTax;
      stepLines.push({
        title: `Lapisan tarif ${bracket.tarif}%`,
        formula: `${format(taxablePart)} × ${bracket.tarif}%`,
        value: format(bracketTax),
        explanation: "Bagian PKP yang masuk lapisan ini dikenakan tarif progresif Pasal 17.",
      });
    }
    remaining -= taxablePart;
    previousLimit = limit;
    if (remaining <= 0) break;
  }

  return {
    annualizedTaxableIncome: taxableIncomeOrGross,
    tax: Math.round(tax * 100) / 100,
    method,
    steps: stepLines.length ? stepLines : [{ title: "Penghasilan kena pajak", formula: "PKP = penghasilan tahunan yang sudah disesuaikan", value: "Rp0", explanation: "Tidak ada bagian penghasilan yang dikenai lapisan progresif pada contoh ini." }],
  };
}

function format(value: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(Math.round(value));
}
