export type Pph23Result = {
  dpp: number;
  rate: number;
  tax: number;
  hasNpwp: boolean;
  steps: { title: string; formula: string; value: string; explanation: string }[];
  warning?: string;
};

/** Menghitung PPh Pasal 23 atas jasa.
 * Rujukan: UU PPh Pasal 23 dengan tarif umumnya 2% ber-NPWP dan 100% lebih tinggi tanpa NPWP.
 * Objek dan pengecualian tertentu wajib dicek terhadap ketentuan terbaru.
 */
export function hitungPph23(dpp: number, hasNpwp: boolean, rateWithNpwp = 2, rateWithoutNpwp = 4) {
  if (!Number.isFinite(dpp) || dpp < 0) throw new Error("DPP PPh 23 tidak valid");
  const rate = hasNpwp ? rateWithNpwp : rateWithoutNpwp;
  const tax = dpp * rate / 100;
  const format = (n: number) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);
  return {
    dpp,
    rate,
    tax: Math.round(tax * 100) / 100,
    hasNpwp,
    steps: [
      { title: "Menentukan DPP PPh 23", formula: "DPP = jumlah bruto jasa", value: format(dpp), explanation: "DPP PPh 23 jasa umumnya adalah jumlah penghasilan bruto, kecuali ketentuan khusus menentukan lain." },
      { title: "Menentukan tarif", formula: hasNpwp ? `Tarif PPh 23 = ${rate}%` : `Tanpa NPWP = ${rate}% (100% lebih tinggi)`, value: `${rate}%`, explanation: hasNpwp ? "Pemotongan menggunakan tarif PPh 23 ber-NPWP yang tersimpan pada pengaturan." : "Untuk pihak yang tidak memiliki NPWP, latihan menampilkan tarif yang lebih tinggi sesuai pengaturan." },
      { title: "Menghitung PPh 23", formula: `PPh 23 = DPP × ${rate}%`, value: format(tax), explanation: "Jumlah ini merupakan potensi pemotongan PPh 23 atas transaksi jasa." },
    ],
    warning: hasNpwp ? undefined : "Tidak ada NPWP pada transaksi PPh 23; aplikasi menerapkan tarif tanpa NPWP dari pengaturan.",
  } satisfies Pph23Result;
}
