/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server";
import { getAiUpdateById } from "@/lib/data";
import { getSupabaseAdminClient } from "@/lib/supabaseAdmin";
import { handleRouteError, requireAdminSession } from "@/lib/auth";
import type { Database } from "@/lib/database.types";
type AiUpdateShape = Database["public"]["Tables"]["ai_updates"]["Update"];

type Params = { params: { id: string } };

export async function GET(_request: Request, { params }: Params) {
  const data = await getAiUpdateById(params.id);
  if (!data) {
    return NextResponse.json({ message: "Not found" }, { status: 404 });
  }
  return NextResponse.json(data);
}

export async function PATCH(request: Request, { params }: Params) {
  try {
    await requireAdminSession();
    const payload = (await request.json()) as AiUpdateShape;
    const supabase = getSupabaseAdminClient();
    const table = supabase.from("ai_updates") as any;
    const { data, error } = await table
      .update(payload)
      .eq("id", params.id)
      .select()
      .single();
    if (error) {
      return NextResponse.json({ message: error.message }, { status: 400 });
    }
    return NextResponse.json(data);
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function DELETE(_request: Request, { params }: Params) {
  try {
    await requireAdminSession();
    const supabase = getSupabaseAdminClient();
    const { error } = await supabase.from("ai_updates").delete().eq("id", params.id);
    if (error) {
      return NextResponse.json({ message: error.message }, { status: 400 });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    return handleRouteError(error);
  }
}

