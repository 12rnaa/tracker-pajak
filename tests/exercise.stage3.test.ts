import { describe, expect, it } from "vitest";
import { calculateExercise } from "../lib/pajak/exercise";

const base={date:"2026-11-27",description:"Tes jurnal",amount:100000,hasPpn:true,includesPpn:false,hasNpwp:true,isFinalSme:false,annualRevenue:0,monthlyRevenue:0,grossSalary:0,pph21Method:"progresif" as const,terPercent:0};

describe("Jurnal dan ringkasan latihan",()=>{
  it("penjualan membuat PPN keluaran",()=>{const r=calculateExercise({...base,kind:"penjualan"});expect(r.ppnOutput).toBe(11000);expect(r.dpp).toBe(100000);});
  it("pembelian membuat PPN masukan",()=>{const r=calculateExercise({...base,kind:"pembelian"});expect(r.ppnInput).toBe(11000);});
  it("jasa tanpa NPWP memperingatkan tarif lebih tinggi",()=>{const r=calculateExercise({...base,kind:"jasa",hasNpwp:false});expect(r.pph23).toBe(4000);expect(r.warnings.join(" ")).toMatch(/NPWP/);});
});
