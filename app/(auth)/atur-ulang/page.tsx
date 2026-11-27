"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
export default function ResetPasswordPage() {
  const [password, setPassword] = useState(""); const [message, setMessage] = useState(""); const [busy, setBusy] = useState(false); const router = useRouter();
  async function submit(event: React.FormEvent<HTMLFormElement>) { event.preventDefault(); setBusy(true); setMessage(""); try { const { error } = await createClient().auth.updateUser({ password }); if (error) throw error; setMessage("Kata sandi berhasil diubah. Mengarahkan ke aplikasi…"); setTimeout(() => router.replace("/masuk"), 1200); } catch (err) { setMessage(err instanceof Error ? err.message : "Tautan tidak valid atau kedaluwarsa."); } finally { setBusy(false); } }
  return <section className="glass rounded-[28px] p-6 sm:p-8"><h1 className="text-2xl font-bold">Atur kata sandi baru</h1><form onSubmit={submit} className="mt-6 space-y-4"><label className="block text-sm font-medium">Kata sandi baru<input type="password" required minLength={8} autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-2 h-12 w-full rounded-xl border border-white/15 bg-black/10 px-4" /></label>{message && <p role="status" className="text-sm text-blue-100">{message}</p>}<button disabled={busy} className="min-h-12 w-full rounded-xl bg-denim px-4 py-3 font-semibold text-white disabled:opacity-60">{busy ? "Menyimpan…" : "Simpan kata sandi"}</button></form></section>;
}
