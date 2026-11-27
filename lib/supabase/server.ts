import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

/** Klien server tetap memakai anon key dan cookie sesi pengguna. */
export async function createClient() {
  const cookieStore = cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
        setAll: (cookiesToSet) => {
          try {
            cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
          } catch {
            // Server Component tidak dapat menulis cookie; middleware menyegarkan sesi.
          }
        },
      },
    },
  );
}
