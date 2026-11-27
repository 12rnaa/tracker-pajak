"use client";

import { useEffect, useState } from "react";
import { Info, Save } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function SettingsPage() {
  const [nama,setNama] = useState("");
  const [npwp,setNpwp] = useState("");
  const [mode,setMode] = useState<"latihan"|"pribadi"|"umkm">("latihan");
  const [settings,setSettings] = useState<Record<string,string|number|null>>({});
  const [message,setMessage] = useState("");
  const [busy,setBusy] = useState(false);

  useEffect(() => {
    const supabase=createClient();
    supabase.auth.getUser().then(({data})=>{
      if(!data.user)return;
      supabase.from("profiles").select("nama,npwp,mode_aktif").eq("id",data.user.id).single().then(({data:p})=>{
        if(p){setNama(p.nama||"");setNpwp(p.npwp||"");setMode(p.mode_aktif||"latihan");}
      });
    });
    supabase.from("settings_pajak").select("*").eq("id",1).single().then(({data})=>{if(data)setSettings(data);});
  },[]);

  async function save(event:React.FormEvent<HTMLFormElement>) {
    event.preventDefault();setBusy(true);setMessage("");
    try {
      if(!/^(\d{15})?$/.test(npwp)) throw new Error("NPWP harus terdiri atas 15 digit atau dikosongkan.");
      const supabase=createClient();const {data:{user}}=await supabase.auth.getUser();if(!user)throw new Error("Sesi berakhir. Silakan masuk lagi.");
      const {error}=await supabase.from("profiles").upsert({id:user.id,nama:nama.trim(),npwp:npwp||null,mode_aktif:mode});
      if(error)throw error;setMessage("Pengaturan profil berhasil disimpan.");
    } catch(error){setMessage(error instanceof Error?error.message:"Gagal menyimpan pengaturan.");}
    finally{setBusy(false);}
  }

  return <><header className="mb-8"><p className="text-sm font-semibold text-blue-200">PENGATURAN</p><h1 className="mt-2 text-3xl font-bold">Profil & referensi pajak</h1><p className="muted mt-2">Atur identitas ringkas dan mode awal aplikasi.</p></header>
  <form onSubmit={save} className="grid gap-6 lg:grid-cols-[1fr_.72fr]"><section className="glass rounded-[24px] p-6"><h2 className="text-xl font-bold">Profil pengguna</h2><div className="mt-6 space-y-5">
  <label className="block text-sm font-medium">Nama<input value={nama} onChange={e=>setNama(e.target.value)} required maxLength={100} className="mt-2 h-12 w-full rounded-xl border border-white/15 bg-black/10 px-4" /></label>
  <label className="block text-sm font-medium">NPWP (opsional)<input inputMode="numeric" value={npwp} onChange={e=>setNpwp(e.target.value.replace(/\D/g,"").slice(0,15))} placeholder="15 digit, disimpan dan ditampilkan tersamarkan" className="mt-2 h-12 w-full rounded-xl border border-white/15 bg-black/10 px-4" /><span className="muted mt-2 block text-xs">Tampil sebagai 15 digit di halaman ini; gunakan penyamaran pada tampilan lain.</span></label>
  <fieldset><legend className="text-sm font-medium">Mode aktif</legend><div className="mt-2 grid grid-cols-3 gap-2">{(["latihan","pribadi","umkm"] as const).map(item=><label key={item} className={`min-h-12 cursor-pointer rounded-xl border px-2 text-center text-sm font-semibold leading-[2.75rem] ${mode===item?"border-blue-300 bg-denim text-white":"border-white/15"}`}><input className="sr-only" type="radio" name="mode" value={item} checked={mode===item} onChange={()=>setMode(item)} />{item[0].toUpper?.()}{item.slice(1)}</label>)}</div></fieldset>
  {message&&<p role="status" className="rounded-xl bg-blue-300/10 p-3 text-sm text-blue-100">{message}</p>}<button disabled={busy} className="flex min-h-12 items-center gap-2 rounded-xl bg-denim px-5 font-semibold text-white disabled:opacity-60"><Save size={18}/>{busy?"Menyimpan…":"Simpan pengaturan"}</button></div></section>
  <aside className="glass rounded-[24px] p-6"><div className="flex items-center gap-2"><Info size={20} className="text-blue-200"/><h2 className="text-xl font-bold">Referensi pajak aktif</h2></div><dl className="mt-5 space-y-4 text-sm"><div className="flex justify-between gap-4"><dt className="muted">Tarif PPN</dt><dd className="font-bold tabular-nums">{String(settings.tarif_ppn??11)}%</dd></div><div className="flex justify-between gap-4"><dt class="muted">Batas omzet PPh Final</dt><dd class="text-right font-bold tabular-nums">Rp {(Number(settings.batas_omzet_pph_final??4800000000)/1000000000).toLocaleString("id-ID")} M</dd></div><div className="flex justify-between gap-4"><dt className="muted">PPh 23 ber-NPWP</dt><dd className="font-bold tabular-nums">{String(settings.tarif_pph23_dengan_npwp??2)}%</dd></div><div className="flex justify-between gap-4"><dt className="muted">PPh 23 tanpa NPWP</dt><dd className="font-bold tabular-nums">{String(settings.tarif_pph23_tanpa_npwp??4)}%</dd></div><div className="flex justify-between gap-4"><dt className="muted">Jatuh tempo</dt><dd className="font-bold">Tanggal {String(settings.tanggal_jatuh_tempo??15)}</dd></div></dl><div className="mt-6 rounded-2xl border border-white/10 p-4"><p className="text-xs font-semibold uppercase tracking-wider text-blue-200">Sumber & berlaku</p><p className="muted mt-2 text-xs leading-5">{String(settings.sumber_peraturan||"Peraturan pajak aktif belum dimuat.")}</p><p class="muted mt-2 text-xs">Mulai: {String(settings.berlaku_mulai||"2022-04-01")}</p></div><p className="muted mt-5 text-xs leading-5">Hasil ini untuk latihan dan referensi. Verifikasi ketentuan terbaru di peraturan resmi atau dengan konsultan pajak.</p></aside></form></>;
}
