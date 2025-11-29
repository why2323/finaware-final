export const dynamic = "force-dynamic";

import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { getAiUpdateById } from "@/lib/data";
import { UpdateHero } from "@/components/updates/UpdateHero";
import { DetailSection } from "@/components/shared/DetailSection";

type Props = {
  params: { id: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const update = await getAiUpdateById(params.id);
  if (!update) return { title: "AI impact update" };
  return {
    title: `${update.title} · AI impact`,
    description: update.summary ?? undefined,
  };
}

export default async function AiDetailPage({ params }: Props) {
  const update = await getAiUpdateById(params.id);
  if (!update) notFound();

  return (
    <main className="space-y-8 pb-16">
      <Link href="/ai" className="text-sm text-text-muted hover:text-accent">
        ← Back to all AI updates
      </Link>
      <UpdateHero
        title={update.title}
        summary={update.summary}
        startDate={update.week_start_date}
        endDate={update.week_end_date}
      />
      <div className="grid gap-6">
        <DetailSection title="Sector Impacts" body={update.sector_impacts} />
        <DetailSection title="Notable Launches" body={update.notable_launches} />
        <DetailSection title="Long-Term Take" body={update.long_term_take} />
        <DetailSection title="Risks / Failures" body={update.risks_or_failures} />
      </div>
    </main>
  );
}

