"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function AuthForm({ mode }: { mode: "login" | "signup" | "forgot" }) {
  const router = useRouter();
  const params = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const title = mode === "login" ? "Selamat datang kembali" : mode === "signup" ? "Buat akun baru" : "Atur ulang kata sandi";

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setMessage("");
    try {
      const supabase = createClient();
      if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.replace(params.get("next") || "/latihan"); router.refresh();
      } else if (mode === "signup") {
        const { error, data } = await supabase.auth.signUp({ email, password, options: { data: { full_name: name }, emailRedirectTo: `${location.origin}/auth/callback?next=/latihan` } });
        if (error) throw error;
        setMessage(data.session ? "Akun berhasil dibuat. Silakan lanjut masuk." : "Periksa email untuk mengonfirmasi akun sebelum masuk.");
      } else {
        const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${location.origin}/atur-ulang` });
        if (error) throw error;
        setMessage("Jika email terdaftar, tautan pemulihan akan segera dikirim.");
      }
    } catch (error) { setMessage(error instanceof Error ? error.message : "Terjadi kesalahan. Coba lagi."); }
    finally { setBusy(false); }
  }

  return <section className="glass rounded-[28px] p-6 sm:p-8"><h1 className="text-2xl font-bold">{title}</h1><p className="muted mt-2 text-sm">Gunakan email untuk mengakses ruang keuanganmu.</p><form onSubmit={submit} className="mt-7 space-y-4">
    {mode === "signup" && <label className="block text-sm font-medium">Nama<input required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className="mt-2 h-12 w-full rounded-xl border border-white/15 bg-black/10 px-4 outline-none focus:border-blue-300" placeholder="Nama lengkap" /></label>}
    <label className="block text-sm font-medium">Email<input required type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2 h-12 w-full rounded-xl border border-white/15 bg-black/10 px-4 outline-none focus:border-blue-300" placeholder="nama@email.com" /></label>
    {mode !== "forgot" && <label className="block text-sm font-medium">Kata sandi<input required type="password" minLength={8} autoComplete={mode === "login" ? "current-password" : "new-password"} value={password} onChange={(e) => setPassword(e.target.value)} className="mt-2 h-12 w-full rounded-xl border border-white/15 bg-black/10 px-4 outline-none focus:border-blue-300" placeholder="Minimal 8 karakter" /></label>}
    {mode === "login" && <div className="text-right"><Link className="text-sm text-blue-200 hover:underline" href="/lupa-sandi">Lupa kata sandi?</Link></div>}
    {message && <p role="status" className="rounded-xl bg-blue-300/10 p-3 text-sm text-blue-100">{message}</p>}
    <button disabled={busy} className="min-h-12 w-full rounded-xl bg-denim px-4 py-3 font-semibold text-white transition hover:bg-denim-light disabled:opacity-60">{busy ? "Memproses…" : mode === "login" ? "Masuk" : mode === "signup" ? "Daftar" : "Kirim tautan pemulihan"}</button>
  </form><p className="muted mt-6 text-center text-sm">{mode === "login" ? <>Belum punya akun? <Link href="/daftar" className="font-semibold text-blue-200">Daftar</Link></> : <>Sudah punya akun? <Link href="/masuk" className="font-semibold text-blue-200">Masuk</Link></>}</p></section>;
}
