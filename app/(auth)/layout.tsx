import Link from "next/link";
import { ChartNoAxesCombined } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return <main className="app-backdrop flex min-h-screen items-center justify-center px-4 py-10"><div className="w-full max-w-md"><Link href="/" className="mb-8 flex items-center justify-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-denim text-white"><ChartNoAxesCombined size={22}/></span><span className="text-lg font-bold">ruang<span className="text-denim-light">angka</span></span></Link>{children}<p className="muted mt-6 text-center text-xs">Perhitungan pajak untuk latihan dan referensi.</p></div></main>;
}
