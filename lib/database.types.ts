export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      market_updates: {
        Row: {
          id: string;
          week_start_date: string;
          week_end_date: string;
          title: string;
          summary: string | null;
          macro_global: string | null;
          forex: string | null;
          crypto: string | null;
          major_us_news: string | null;
          liquidity_rates: string | null;
          actionable_insights: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          week_start_date: string;
          week_end_date: string;
          title: string;
          summary?: string | null;
          macro_global?: string | null;
          forex?: string | null;
          crypto?: string | null;
          major_us_news?: string | null;
          liquidity_rates?: string | null;
          actionable_insights?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          week_start_date?: string;
          week_end_date?: string;
          title?: string;
          summary?: string | null;
          macro_global?: string | null;
          forex?: string | null;
          crypto?: string | null;
          major_us_news?: string | null;
          liquidity_rates?: string | null;
          actionable_insights?: string | null;
          created_at?: string;
        };
      };
      ai_updates: {
        Row: {
          id: string;
          week_start_date: string;
          week_end_date: string;
          title: string;
          summary: string | null;
          sector_impacts: string | null;
          notable_launches: string | null;
          long_term_take: string | null;
          risks_or_failures: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          week_start_date: string;
          week_end_date: string;
          title: string;
          summary?: string | null;
          sector_impacts?: string | null;
          notable_launches?: string | null;
          long_term_take?: string | null;
          risks_or_failures?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          week_start_date?: string;
          week_end_date?: string;
          title?: string;
          summary?: string | null;
          sector_impacts?: string | null;
          notable_launches?: string | null;
          long_term_take?: string | null;
          risks_or_failures?: string | null;
          created_at?: string;
        };
      };
      myths: {
        Row: {
          id: string;
          myth_title: string;
          myth: string | null;
          fact: string | null;
          why_it_matters: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          myth_title: string;
          myth?: string | null;
          fact?: string | null;
          why_it_matters?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          myth_title?: string;
          myth?: string | null;
          fact?: string | null;
          why_it_matters?: string | null;
          created_at?: string;
        };
      };
      risk_guides: {
        Row: {
          id: string;
          title: string;
          risky_take: string | null;
          safe_take: string | null;
          context: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          risky_take?: string | null;
          safe_take?: string | null;
          context?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          risky_take?: string | null;
          safe_take?: string | null;
          context?: string | null;
          created_at?: string;
        };
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
}

export type MarketUpdate = Database["public"]["Tables"]["market_updates"]["Row"];
export type AiUpdate = Database["public"]["Tables"]["ai_updates"]["Row"];
export type Myth = Database["public"]["Tables"]["myths"]["Row"];
export type RiskGuide = Database["public"]["Tables"]["risk_guides"]["Row"];

