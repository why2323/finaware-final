import { createBrowserClient } from "@supabase/auth-helpers-nextjs";
import type { Database } from "@/lib/database.types";

export function createSupabaseBrowserClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error("Supabase browser client is missing environment variables.");
  }

  return createBrowserClient<Database>(supabaseUrl, supabaseAnonKey);
}

