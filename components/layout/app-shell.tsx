"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BookOpenCheck, LayoutDashboard, LogOut, Moon, Settings2, Sun, Wallet, WalletCards } from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import { createClient } from "@/lib/supabase/client";

const navItems = [
  { href: "/latihan", label: "Latihan", icon: BookOpenCheck },
  { href: "/pribadi", label: "Pribadi", icon: Wallet },
  { href: "/umkm", label: "UMKM", icon: WalletCards },
];
export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname(); const router = useRouter(); const { theme, toggleTheme } = useTheme();
  async function signOut() { await createClient().auth.signOut(); router.replace("/masuk"); router.refresh(); }
  return <div className="app-backdrop min-h-screen lg:flex">
    <aside className="glass fixed inset-y-4 left-4 z-20 hidden w-64 flex-col rounded-[26px] p-5 lg:flex">
      <Link href="/latihan" className="flex items-center gap-3 px-2 py-2"><span className="grid h-10 w-10 place-items-center rounded-2xl bg-denim text-white"><LayoutDashboard size={20}/></span><span className="font-bold">ruang<span className="text-blue-200">angka</span></span></Link>
      <p className="muted mb-3 mt-10 px-3 text-xs font-semibold uppercase tracking-[.16em]">Ruang kerja</p>
      <nav className="space-y-2">{navItems.map(({ href, label, icon: Icon }) => <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} className={`flex min-h-12 items-center gap-3 rounded-2xl px-4 text-sm font-semibold transition ${pathname === href ? "bg-denim text-white" : "hover:bg-white/10"}`}><Icon size={19}/>{label}</Link>)}</nav>
      <div className="mt-auto space-y-2"><Link href="/pengaturan" className="flex min-h-12 items-center gap-3 rounded-2xl px-4 text-sm hover:bg-white/10"><Settings2 size={19}/>Pengaturan</Link><button onClick={toggleTheme} className="flex min-h-12 w-full items-center gap-3 rounded-2xl px-4 text-sm hover:bg-white/10">{theme === "dark" ? <Sun size={19}/> : <Moon size={19}/>}Tema {theme === "dark" ? "terang" : "gelap"}</button><button onClick={signOut} className="flex min-h-12 w-full items-center gap-3 rounded-2xl px-4 text-sm hover:bg-white/10"><LogOut size={19}/>Keluar</button></div>
    </aside>
    <header className="glass fixed inset-x-3 top-3 z-20 flex h-14 items-center justify-between rounded-2xl px-4 lg:hidden"><Link href="/latihan" className="font-bold">ruang<span className="text-blue-200">angka</span></Link><button aria-label="Ganti tema" onClick={toggleTheme} className="grid h-11 w-11 place-items-center rounded-xl hover:bg-white/10">{theme === "dark" ? <Sun size={19}/> : <Moon size={19}/>}</button></header>
    <main className="min-h-screen w-full px-4 pb-28 pt-24 sm:px-7 lg:ml-[17rem] lg:px-10 lg:pb-10 lg:pt-10"><div className="mx-auto max-w-7xl">{children}</div></main>
    <nav aria-label="Navigasi utama" className="glass fixed inset-x-3 bottom-3 z-20 grid grid-cols-4 rounded-2xl p-2 lg:hidden">{[...navItems, { href: "/pengaturan", label: "Atur", icon: Settings2 }].map(({ href, label, icon: Icon }) => <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} className={`flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl text-[11px] font-semibold ${pathname === href ? "bg-denim text-white" : "muted"}`}><Icon size={19}/>{label}</Link>)}</nav>
  </div>;
}
