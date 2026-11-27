import { describe, expect, it } from "vitest";
import { hitungPpn } from "../lib/pajak/ppn";
import { hitungPph23 } from "../lib/pajak/pph23";
import { hitungPph21 } from "../lib/pajak/pph21";
import { hitungPphFinalUmkm } from "../lib/pajak/pphFinal";

// Uji angka dasar agar modul dapat dipindahkan atau dimodifikasi tanpa bergantung pada React.
describe("PPN",()=>{
  it("menghitung DPP dan PPN dari nilai sebelum PPN",()=>{
    const r=hitungPpn(100000,11,false);expect(r.dpp).toBe(100000);expect(r.ppn).toBe(11000);
  });
  it("menormalisasi nilai yang sudah termasuk PPN",()=>{
    const r=hitungPpn(111000,11,true);expect(r.dpp).toBe(100000);expect(r.ppn).toBe(11000);
  });
});

describe("PPh 23",()=>{
  it("memakai tarif 2% untuk NPWP",()=>expect(hitungPph23(10000000,true,2,4).tax).toBe(200000));
  it("memakai tarif lebih tinggi tanpa NPWP",()=>expect(hitungPph23(10000000,false,2,4).tax).toBe(400000));
});

describe("PPh 21",()=>{
  it("menghitung lapisan progresif",()=>{
    const r=hitungPph21(100000000,"progresif",[{batas:60000000,tarif:5},{batas:250000000,tarif:15},{batas:null,tarif:25}]);expect(r.tax).toBe(9000000);
  });
  it("menghitung metode TER",()=>expect(hitungPph21(10000000,"ter",[],2).tax).toBe(200000));
});

describe("PPh Final UMKM",()=>{
  it("menghitung 0,5% bila omzet tahunan memenuhi batas",()=>expect(hitungPphFinalUmkm(10000000,100000000,4800000000,.5).tax).toBe(50000));
  it("tidak menghitung bila melewati batas",()=>expect(hitungPphFinalUmkm(10000000,5000000000,4800000000,.5).tax).toBe(0));
});
