import { getMarketUpdates } from "@/lib/data";
import { PageHeader } from "@/components/shared/PageHeader";
import { UpdateListCard } from "@/components/updates/UpdateListCard";

export const dynamic = "force-dynamic";

export default async function MarketsPage() {
  const updates = await getMarketUpdates();

  return (
    <main className="space-y-10 pb-16">
      <PageHeader
        eyebrow="Markets"
        title="Weekly global market intelligence"
        description="From macro and FX to crypto and liquidity trends. Updated every weekend with educational context across India, the U.S., and Europe."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {updates.map((update) => (
          <UpdateListCard
            key={update.id}
            href={`/markets/${update.id}`}
            title={update.title}
            summary={update.summary}
            startDate={update.week_start_date}
            endDate={update.week_end_date}
          />
        ))}
        {!updates.length && (
          <p className="text-sm text-text-muted">No market updates published yet.</p>
        )}
      </div>
    </main>
  );
}

