/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server";
import { getSupabaseAdminClient } from "@/lib/supabaseAdmin";
import { handleRouteError, requireAdminSession } from "@/lib/auth";
import type { Database } from "@/lib/database.types";
type RiskGuideUpdateShape = Database["public"]["Tables"]["risk_guides"]["Update"];

type Params = { params: { id: string } };

export async function PATCH(request: Request, { params }: Params) {
  try {
    await requireAdminSession();
    const payload = (await request.json()) as RiskGuideUpdateShape;
    const supabase = getSupabaseAdminClient();
    const table = supabase.from("risk_guides") as any;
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
    const { error } = await supabase.from("risk_guides").delete().eq("id", params.id);
    if (error) {
      return NextResponse.json({ message: error.message }, { status: 400 });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    return handleRouteError(error);
  }
}

