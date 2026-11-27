import { describe, expect, it } from "vitest";
import { normalizeAmount, normalizeDate, cleanDescription, makeDuplicateHash, parseCsvRows, detectDelimiter } from "../lib/csv/normalizer";
import { maskAccountNumber, walletSafeSuffix } from "../lib/privacy";

describe("normalisasi CSV pribadi",()=>{
  it("menerima titik sebagai separator ribuan Indonesia",()=>expect(normalizeAmount("Rp 1.250.000")).toBe(1250000));
  it("menerima koma desimal Indonesia",()=>expect(normalizeAmount("1.250,50")).toBe(1250.5));
  it("mendukung format tanggal yang diminta",()=>{
    expect(normalizeDate("27/11/2026")).toBe("2026-11-27");
    expect(normalizeDate("2026-11-27")).toBe("2026-11-27");
    expect(normalizeDate("27-11-2026")).toBe("2026-11-27");
  });
  it("mendeteksi delimiter dan parsing koma semicolon",()=>{expect(detectDelimiter("tanggal;keterangan;debit\n27-11-2026;belanja;10.000")).toBe(";");expect(parseCsvRows("a,b\n1,2",",")).toHaveLength(2)});
  it("membersihkan deskripsi",()=>expect(cleanDescription("  BELANJA   Harian ")).toBe("belanja harian"));
  it("menghasilkan hash duplikat stabil",async()=>{const a=await makeDuplicateHash("2026-11-27",100000,"Belanja Harian");const b=await makeDuplicateHash("2026-11-27",100000,"  belanja   harian ");expect(a).toBe(b)});
});

describe("privasi nomor rekening",()=>{
  it("menyimpan hanya empat digit terakhir",()=>expect(walletSafeSuffix("1234 5678 9012 3456")).toBe("3456"));
  it("menampilkan nomor yang disamarkan",()=>expect(maskAccountNumber("3456")).toBe("•••• 3456"));
});
