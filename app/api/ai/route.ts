import { NextResponse } from "next/server";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { getAiUpdates } from "@/lib/data";
import { getSupabaseAdminClient } from "@/lib/supabaseAdmin";
import { handleRouteError, requireAdminSession } from "@/lib/auth";
import type { Database } from "@/lib/database.types";
type AiInsert = Database["public"]["Tables"]["ai_updates"]["Insert"];

export async function GET() {
  const data = await getAiUpdates();
  return NextResponse.json(data);
}

export async function POST(request: Request) {
  try {
    await requireAdminSession();
    const payload = (await request.json()) as AiInsert;
    const supabase = getSupabaseAdminClient();
    const table = supabase.from("ai_updates") as any;
    const { data, error } = await table.insert(payload).select().single();
    if (error) {
      return NextResponse.json({ message: error.message }, { status: 400 });
    }
    return NextResponse.json(data);
  } catch (error) {
    return handleRouteError(error);
  }
}

