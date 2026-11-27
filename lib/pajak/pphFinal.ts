export type PphFinalResult = {
  omzetTahunan: number;
  threshold: number;
  isEligible: boolean;
  tax: number;
  steps: { title: string; formula: string; value: string; explanation: string }[];
};

/** Menghitung PPh Final UMKM PP 55/2022.
 * Skema ini menampilkan tarif umum 0,5% untuk Wajib Pajak yang memenuhi ketentuan dan omzet tahunan di bawah ambang batas.
 * Masa berlaku dan syarat usaha tertentu harus diverifikasi dari peraturan aktif.
 */
export function hitungPphFinalUmkm(monthlyRevenue: number, annualRevenue: number, threshold: number, rate = 0.5): PphFinalResult {
  if (![monthlyRevenue, annualRevenue, threshold, rate].every((n) => Number.isFinite(n) && n >= 0)) throw new Error("Input PPh Final tidak valid");
  const isEligible = annualRevenue <= threshold;
  const tax = isEligible ? monthlyRevenue * rate / 100 : 0;
  const format = (n: number) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);
  return {
    omzetTahunan,
    threshold,
    isEligible,
    tax: Math.round(tax * 100) / 100,
    steps: [
      { title: "Membandingkan omzet tahunan", formula: "Omzet tahunan ≤ batas PP 55/2022", value: format(annualRevenue), explanation: isEligible ? "Omzet tahunan masih berada dalam batas yang dihitung sebagai kriteria skema PPh Final pada latihan." : "Omzet tahunan melewati batas skema latihan; PPh Final tidak dihitung otomatis." },
      { title: "Menghitung PPh Final", formula: `PPh Final = omzet bulan × ${rate}%`, value: format(tax), explanation: isEligible ? "Perhitungan memakai tarif umum PPh Final UMKM 0,5% sebagaimana PP 55/2022/UU HPP untuk peserta yang memenuhi syarat." : "Tidak ada PPh Final pada skenario ini karena kriteria batas omzet tidak terpenuhi." },
    ],
  };

  function omzetTahunan() { return annualRevenue; }
}
