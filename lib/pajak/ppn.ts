export type CalculationStep = {
  title: string;
  formula: string;
  value: string;
  explanation: string;
};

export type PpnResult = {
  dpp: number;
  ppn: number;
  includedInAmount: boolean;
  steps: CalculationStep[];
  warning?: string;
};

/** Menghitung PPN dengan tarif dari settings_pajak, tanpa mengandalkan tarif di UI.
 * Dasar acuan: UU PPN Pasal 8A dan tarif PPN 11% sebagaimana diatur UU HPP.
 */
export function hitungPpn(
  amount: number,
  tariffPercent: number,
  priceIncludesTax = false,
): PpnResult {
  if (!Number.isFinite(amount) || amount < 0) throw new Error("Nilai transaksi tidak valid");
  if (!Number.isFinite(tariffPercent) || tariffPercent < 0) throw new Error("Tarif PPN tidak valid");

  const dpp = priceIncludesTax ? amount / (1 + tariffPercent / 100) : amount;
  const ppn = dpp * tariffPercent / 100;
  const steps: CalculationStep[] = [
    {
      title: "Menentukan Dasar Pengenaan Pajak",
      formula: priceIncludesTax
        ? "DPP = nilai termasuk PPN ÷ (1 + tarif PPN)"
        : "DPP = nilai transaksi",
      value: formatRupiah(dpp),
      explanation: priceIncludesTax
        ? "Jika angka input sudah memuat PPN, PPN tidak dihitung dari nilai bruto agar tidak terjadi penghitungan ganda."
        : "Nilai yang digunakan sebagai dasar PPN adalah nilai transaksi sebelum PPN.",
    },
    {
      title: "Menghitung PPN",
      formula: `PPN = DPP × ${tariffPercent}%`,
      value: formatRupiah(ppn),
      explanation: "PPN dihitung atas DPP sesuai ketentuan tarif PPN yang aktif pada pengaturan pajak.",
    },
  ];

  return {
    dpp: roundRupiah(dpp),
    ppn: roundRupiah(ppn),
    includedInAmount: priceIncludesTax,
    steps,
    warning: priceIncludesTax
      ? "Waspadai kesalahan umum: PPN dihitung dari nilai bruto yang sudah termasuk PPN. Aplikasi sudah menormalisasi DPP."
      : undefined,
  };
}

export function roundRupiah(value: number) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function formatRupiah(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(roundRupiah(value));
}
