export type CsvMapping = {
  tanggal: number;
  keterangan: number;
  debit?: number;
  kredit?: number;
  amount?: number;
  nominal?: number;
  saldo?: number;
};

export type NormalizedCsvRow = {
  tanggal: string;
  keterangan: string;
  nominal: number;
  arah: "masuk" | "keluar";
  hash_duplikat: string;
  valid: boolean;
  masalah?: string;
};

/** Mengubah berbagai format tanggal Indonesia menjadi YYYY-MM-DD. */
export function normalizeDate(value: string): string | null {
  const text = value.trim();
  let match = text.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (match) return toIso(match[1], match[2], match[3]);
  match = text.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);
  if (match) {
    const separator = text.includes("-") ? "-" : "/";
    void separator;
    return toIso(match[3], match[2], match[1]);
  }
  match = text.match(/^(\d{1,2})-(\d{1,2})-(\d{4})$/);
  if (match) return toIso(match[3], match[2], match[1]);
  return null;
}

function toIso(year: string, month: string, day: string) {
  const y = Number(year), m = Number(month), d = Number(day);
  const date = new Date(Date.UTC(y, m - 1, d));
  if (date.getUTCFullYear() !== y || date.getUTCMonth() !== m - 1 || date.getUTCDate() !== d) return null;
  return `${year.padStart(4,"0")}-${month.padStart(2,"0")}-${day.padStart(2,"0")}`;
}

/** Normalisasi format nominal Indonesia dan standar. Hanya mengirim angka tersimpan ke server. */
export function normalizeAmount(value: string): number | null {
  let text = value.trim().replace(/[^0-9,.\-]/g, "");
  if (!text) return null;
  if (text.includes(".") && text.includes(",")) {
    text = text.lastIndexOf(",") > text.lastIndexOf(".")
      ? text.replace(/\./g, "").replace(",", ".")
      : text.replace(/,/g, "");
  } else if (text.includes(",")) {
    const pieces = text.split(",");
    text = pieces.length > 2 ? pieces.join("") : pieces[1].length === 3 ? pieces.join("") : pieces.join(".");
  } else if (text.includes(".")) {
    const pieces = text.split(".");
    text = pieces.length > 2 && pieces.every((p) => p.length === 3)
      ? pieces.join("")
      : text;
  }
  const amount = Number(text);
  return Number.isFinite(amount) ? Math.abs(amount) : null;
}

export function cleanDescription(value: string) {
  return value.trim().replace(/\s+/g, " ").toLocaleLowerCase("id-ID");
}

/** Hash duplikat dibuat dari tanggal + nominal + deskripsi yang sudah dibersihkan. */
export async function makeDuplicateHash(tanggal: string, nominal: number, deskripsi: string) {
  const source = `${tanggal}|${nominal.toFixed(2)}|${cleanDescription(deskripsi)}`;
  const bytes = new TextEncoder().encode(source);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

export function detectDelimiter(csv: string) {
  const firstLine = csv.split(/\r?\n/)[0] ?? "";
  const comma = (firstLine.match(/,/g) ?? []).length;
  const semicolon = (firstLine.match(/;/g) ?? []).length;
  return semicolon > comma ? ";" : ",";
}

export function parseCsvRows(csv: string, delimiter = detectDelimiter(csv)) {
  const text = csv.replace(/^\uFEFF/, "");
  const rows: string[][] = [];
  let row: string[] = [], field = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (char === '"') {
      if (quoted && text[i + 1] === '"') { field += '"'; i++; }
      else quoted = !quoted;
    } else if (char === delimiter && !quoted) { row.push(field); field = ""; }
    else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && text[i + 1] === "\n") i++;
      row.push(field); if (row.some((v) => v.trim())) rows.push(row); row = []; field = "";
    } else field += char;
  }
  row.push(field); if (row.some((v) => v.trim())) rows.push(row);
  return rows;
}

export function guessMapping(headers: string[]) {
  const mapping: CsvMapping = { tanggal: -1, keterangan: -1, nominal: -1, debit: -1, kredit: -1 } as CsvMapping;
  headers.forEach((header, index) => {
    const h = header.toLocaleLowerCase("id-ID").replace(/[^a-z0-9]/g, "");
    if (["tanggal","date","txdate","postingdate"].includes(h)) mapping.tanggal = index;
    if (["keterangan","description","deskripsi","note","uraian","memo","narasi"].includes(h)) mapping.keterangan = index;
    if (["debit","pengeluaran","out","mutasikeluar"].includes(h)) mapping.debit = index;
    if (["kredit","pemasukan","in","mutasimasuk"].includes(h)) mapping.kredit = index;
    if (["jumlah","nominal","amount","nilai","transactionamount"].includes(h)) mapping.nominal = index;
  });
  return mapping;
}
