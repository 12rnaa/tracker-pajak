import Link from "next/link";
import { ArrowUpRight, BadgeCheck, BookOpenCheck, ChartNoAxesCombined, ShieldCheck, WalletCards } from "lucide-react";

const highlights = [
  { icon: BookOpenCheck, title: "Belajar dari transaksi nyata", text: "Masukkan skenario sendiri, telusuri hitungan pajak dan jurnal langkah demi langkah." },
  { icon: WalletCards, title: "Keuangan lebih tertata", text: "Ruang terpisah untuk pencatatan pribadi, usaha, dan latihan akuntansi." },
  { icon: ShieldCheck, title: "Data milikmu", text: "Autentikasi Supabase menjadi fondasi akses privat dan kebijakan RLS pada tahap berikutnya." },
];

export default function HomePage() {
  return (
    <main className="app-backdrop min-h-screen px-5 py-7 sm:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <Link href="/" className="flex items-center gap-3" aria-label="Ruang Angka beranda">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-denim text-white"><ChartNoAxesCombined size={22} /></span>
          <span className="font-bold tracking-tight">ruang<span className="text-denim-light">angka</span></span>
        </Link>
        <Link href="/masuk" className="rounded-full border border-white/20 px-5 py-3 text-sm font-semibold transition hover:bg-white/10">Masuk <ArrowUpRight className="ml-1 inline" size={16} /></Link>
      </div>
      <section className="mx-auto grid max-w-7xl gap-12 pb-14 pt-16 sm:pt-24 lg:grid-cols-[1.15fr_.85fr] lg:items-center lg:pb-24">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-denim-light/35 bg-denim/20 px-4 py-2 text-sm text-blue-100"><BadgeCheck size={16} /> Belajar, catat, pahami</p>
          <h1 className="max-w-3xl text-4xl font-bold leading-[1.12] tracking-tight sm:text-6xl">Pahami angka. <span className="text-blue-200">Kuasai</span> keuangan dan pajak.</h1>
          <p className="muted mt-6 max-w-2xl text-lg leading-8">Satu ruang untuk latihan PPN, PPh dan jurnal akuntansi, sekaligus merapikan keuangan pribadi atau UMKM.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/daftar" className="rounded-2xl bg-denim px-6 py-4 text-center font-semibold text-white shadow-lg shadow-black/20 transition hover:bg-denim-light">Mulai gratis <ArrowUpRight className="ml-1 inline" size={18} /></Link>
            <Link href="/masuk" className="rounded-2xl border border-white/20 px-6 py-4 text-center font-semibold transition hover:bg-white/10">Saya sudah punya akun</Link>
          </div>
          <p className="muted mt-6 max-w-2xl text-xs leading-5">Alat bantu dan latihan, bukan pengganti pelaporan resmi ke DJP. Verifikasi ketentuan pajak yang berlaku.</p>
        </div>
        <div className="glass rounded-[28px] p-5 sm:p-7">
          <div className="flex items-center justify-between"><div><p className="muted text-sm">Ringkasan bulan ini</p><p className="mt-1 text-2xl font-bold">Satu langkah lebih paham</p></div><span className="rounded-2xl bg-blue-300/15 p-3 text-blue-200"><ChartNoAxesCombined /></span></div>
          <div className="mt-8 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4"><p className="muted text-xs">Mode belajar</p><p className="mt-2 text-lg font-bold">Latihan pajak</p><p className="mt-1 text-xs text-blue-200">PPN · PPh · jurnal</p></div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4"><p className="muted text-xs">Mode pencatatan</p><p className="mt-2 text-lg font-bold">Pribadi & UMKM</p><p className="mt-1 text-xs text-blue-200">Catat · pantau · lapor</p></div>
          </div>
          <div className="mt-4 h-32 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-blue-400/10 to-indigo-300/5 p-4">
            <div className="flex h-full items-end gap-3" aria-label="Ilustrasi tren keuangan"><span className="h-[35%] flex-1 rounded-t-lg bg-blue-300/35"/><span className="h-[54%] flex-1 rounded-t-lg bg-blue-300/50"/><span className="h-[45%] flex-1 rounded-t-lg bg-blue-300/35"/><span className="h-[75%] flex-1 rounded-t-lg bg-blue-300/60"/><span className="h-[62%] flex-1 rounded-t-lg bg-blue-300/45"/><span className="h-[92%] flex-1 rounded-t-lg bg-blue-200/75"/></div>
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-4 pb-8 md:grid-cols-3">
        {highlights.map(({ icon: Icon, title, text }) => <article key={title} className="glass rounded-3xl p-6"><span className="mb-5 inline-grid h-11 w-11 place-items-center rounded-2xl bg-denim/50 text-blue-100"><Icon size={21}/></span><h2 className="text-lg font-bold">{title}</h2><p className="muted mt-2 text-sm leading-6">{text}</p></article>)}
      </section>
    </main>
  );
}
