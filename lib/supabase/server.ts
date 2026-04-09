import { cookies } from "next/headers";

import { createServerClient } from "@supabase/ssr";

function getPublicEnv(name: string) {
  const value = process.env[name];

  if (!value) {
    throw new Error(`${name} topilmadi. .env faylni tekshiring.`);
  }

  return value;
}

export async function createServerSupabaseClient() {
  const cookieStore = await cookies();

  return createServerClient(
    getPublicEnv("NEXT_PUBLIC_SUPABASE_URL"),
    getPublicEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY"),
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) => {
              cookieStore.set(name, value, options);
            });
          } catch {
            // Server Components ichida cookie yozish har doim kerak bo‘lmaydi.
          }
        },
      },
    },
  );
}
