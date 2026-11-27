import { createBrowserClient } from "@supabase/ssr";

/** Supabase browser client menggunakan anon key; akses data dibatasi oleh RLS. */
export function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) throw new Error("Konfigurasi Supabase belum diisi. Salin .env.example menjadi .env.local.");
  return createBrowserClient(url, anonKey);
}
