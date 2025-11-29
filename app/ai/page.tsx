import { getAiUpdates } from "@/lib/data";
import { PageHeader } from "@/components/shared/PageHeader";
import { UpdateListCard } from "@/components/updates/UpdateListCard";

export const dynamic = "force-dynamic";

export default async function AiPage() {
  const updates = await getAiUpdates();

  return (
    <main className="space-y-10 pb-16">
      <PageHeader
        eyebrow="AI impact"
        title="Weekly AI adoption & risk tracker"
        description="Education-focused analysis of AI launches, sector shifts, and policy reactions across India, the U.S., and the EU."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {updates.map((update) => (
          <UpdateListCard
            key={update.id}
            href={`/ai/${update.id}`}
            title={update.title}
            summary={update.summary}
            startDate={update.week_start_date}
            endDate={update.week_end_date}
          />
        ))}
        {!updates.length && (
          <p className="text-sm text-text-muted">No AI updates yet.</p>
        )}
      </div>
    </main>
  );
}

