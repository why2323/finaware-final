import { NextResponse } from "next/server";
import { createSupabaseRouteHandlerClient } from "@/lib/supabaseServer";

export async function requireAdminSession() {
  const supabase = createSupabaseRouteHandlerClient();
  const {
    data: { session },
    error,
  } = await supabase.auth.getSession();

  if (error || !session) {
    throw new Response("Unauthorized", { status: 401 });
  }

  return session;
}

export function handleRouteError(error: unknown) {
  if (error instanceof Response) {
    return error;
  }
  const message = error instanceof Error ? error.message : "Unexpected error";
  return NextResponse.json({ message }, { status: 500 });
}

