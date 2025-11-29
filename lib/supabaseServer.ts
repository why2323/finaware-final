import { cookies } from "next/headers";
import { createServerClient } from "@supabase/auth-helpers-nextjs";
import type { Database } from "@/lib/database.types";

type CookieStore = ReturnType<typeof cookies>;
type CookieSetterOptions = Omit<Parameters<CookieStore["set"]>[0], "name" | "value">;

function getServerClient() {
  const cookieStore = cookies();
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error("Supabase environment variables are missing");
  }

  return createServerClient<Database>(supabaseUrl, supabaseAnonKey, {
    cookies: {
      get(name: string) {
        return cookieStore.get(name)?.value;
      },
      set(name: string, value: string, options?: CookieSetterOptions) {
        cookieStore.set({ name, value, ...(options ?? {}) });
      },
      remove(name: string) {
        cookieStore.delete(name);
      },
    },
  });
}

export function createSupabaseServerComponentClient() {
  return getServerClient();
}

export function createSupabaseRouteHandlerClient() {
  return getServerClient();
}

