/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server";
import { getRiskGuides } from "@/lib/data";
import { getSupabaseAdminClient } from "@/lib/supabaseAdmin";
import { handleRouteError, requireAdminSession } from "@/lib/auth";
import type { Database } from "@/lib/database.types";
type RiskGuideInsert = Database["public"]["Tables"]["risk_guides"]["Insert"];

export async function GET() {
  const data = await getRiskGuides();
  return NextResponse.json(data);
}

export async function POST(request: Request) {
  try {
    await requireAdminSession();
    const payload = (await request.json()) as RiskGuideInsert;
    const supabase = getSupabaseAdminClient();
    const table = supabase.from("risk_guides") as any;
    const { data, error } = await table.insert(payload).select().single();
    if (error) {
      return NextResponse.json({ message: error.message }, { status: 400 });
    }
    return NextResponse.json(data);
  } catch (error) {
    return handleRouteError(error);
  }
}

