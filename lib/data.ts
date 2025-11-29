import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type {
  AiUpdate,
  Database,
  MarketUpdate,
  Myth,
  RiskGuide,
} from "@/lib/database.types";

let anonClient: SupabaseClient<Database> | null = null;

function getAnonClient(): SupabaseClient<Database> | null {
  if (anonClient) return anonClient;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    return null;
  }

  anonClient = createClient<Database>(url, key, {
    auth: { persistSession: false },
  });
  return anonClient;
}

export async function getLatestMarketUpdate() {
  const supabase = getAnonClient();
  if (!supabase) return null;
  const { data, error } = await supabase
    .from("market_updates")
    .select("*")
    .order("week_start_date", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) throw error;
  return data as MarketUpdate | null;
}

export async function getMarketUpdates() {
  const supabase = getAnonClient();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("market_updates")
    .select("*")
    .order("week_start_date", { ascending: false });

  if (error) return [];
  return (data ?? []) as MarketUpdate[];
}

export async function getMarketUpdateById(id: string) {
  const supabase = getAnonClient();
  if (!supabase) return null;
  const { data, error } = await supabase
    .from("market_updates")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;
  return data as MarketUpdate | null;
}

export async function getLatestAiUpdate() {
  const supabase = getAnonClient();
  if (!supabase) return null;
  const { data, error } = await supabase
    .from("ai_updates")
    .select("*")
    .order("week_start_date", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) throw error;
  return data as AiUpdate | null;
}

export async function getAiUpdates() {
  const supabase = getAnonClient();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("ai_updates")
    .select("*")
    .order("week_start_date", { ascending: false });

  if (error) return [];
  return (data ?? []) as AiUpdate[];
}

export async function getAiUpdateById(id: string) {
  const supabase = getAnonClient();
  if (!supabase) return null;
  const { data, error } = await supabase
    .from("ai_updates")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;
  return data as AiUpdate | null;
}

export async function getMyths(limit?: number) {
  const supabase = getAnonClient();
  if (!supabase) return [];
  let query = supabase.from("myths").select("*").order("created_at", {
    ascending: false,
  });
  if (limit) {
    query = query.limit(limit);
  }
  const { data, error } = await query;
  if (error) return [];
  return (data ?? []) as Myth[];
}

export async function getLatestMyth() {
  const myths = await getMyths(1);
  return myths[0] ?? null;
}

export async function getRiskGuides(limit?: number) {
  const supabase = getAnonClient();
  if (!supabase) return [];
  let query = supabase.from("risk_guides").select("*").order("created_at", {
    ascending: false,
  });
  if (limit) {
    query = query.limit(limit);
  }
  const { data, error } = await query;
  if (error) return [];
  return (data ?? []) as RiskGuide[];
}

export async function getLatestRiskGuide() {
  const guides = await getRiskGuides(1);
  return guides[0] ?? null;
}

