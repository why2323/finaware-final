export const dynamic = "force-dynamic";

import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { getMarketUpdateById } from "@/lib/data";
import { UpdateHero } from "@/components/updates/UpdateHero";
import { DetailSection } from "@/components/shared/DetailSection";

type Props = {
  params: { id: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const update = await getMarketUpdateById(params.id);
  if (!update) {
    return { title: "Market update" };
  }
  return {
    title: update.title,
    description: update.summary ?? undefined,
  };
}

export default async function MarketDetailPage({ params }: Props) {
  const update = await getMarketUpdateById(params.id);
  if (!update) notFound();

  return (
    <main className="space-y-8 pb-16">
      <Link href="/markets" className="text-sm text-text-muted hover:text-accent">
        ← Back to all markets
      </Link>
      <UpdateHero
        title={update.title}
        summary={update.summary}
        startDate={update.week_start_date}
        endDate={update.week_end_date}
      />
      <div className="grid gap-6">
        <DetailSection title="Macro & Global Markets" body={update.macro_global} />
        <DetailSection title="Forex" body={update.forex} />
        <DetailSection title="Crypto" body={update.crypto} />
        <DetailSection title="Major U.S. News" body={update.major_us_news} />
        <DetailSection title="Liquidity / Rates" body={update.liquidity_rates} />
        <DetailSection title="Actionable Educational Insights" body={update.actionable_insights} />
      </div>
    </main>
  );
}

