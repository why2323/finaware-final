import { getAiUpdates, getMarketUpdates, getMyths, getRiskGuides } from "@/lib/data";
import { formatDate } from "@/lib/utils";
import { NotificationTrigger } from "@/components/admin/NotificationTrigger";

export default async function AdminDashboardPage() {
  const [markets, ai, myths, riskGuides] = await Promise.all([
    getMarketUpdates(),
    getAiUpdates(),
    getMyths(),
    getRiskGuides(),
  ]);

  const latestMarket = markets[0];
  const latestAi = ai[0];

  const stats = [
    { label: "Market weeks", value: markets.length },
    { label: "AI updates", value: ai.length },
    { label: "Myths published", value: myths.length },
    { label: "Risk guides", value: riskGuides.length },
  ];

  return (
    <main className="space-y-8 pb-16">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-2xl border border-border bg-surface/70 p-5">
            <p className="text-xs uppercase tracking-[0.4em] text-text-muted">{stat.label}</p>
            <p className="mt-3 text-3xl font-semibold text-text-main">{stat.value}</p>
          </div>
        ))}
      </div>
      <NotificationTrigger />
      <section className="grid gap-6 lg:grid-cols-2">
        <article className="card-surface p-6">
          <p className="text-xs uppercase tracking-[0.4em] text-text-muted">Latest market week</p>
          {latestMarket ? (
            <>
              <h3 className="mt-2 text-2xl font-semibold text-text-main">{latestMarket.title}</h3>
              <p className="mt-2 text-sm text-text-muted">{latestMarket.summary}</p>
              <p className="mt-4 text-xs text-text-muted">
                Updated {formatDate(latestMarket.week_end_date ?? latestMarket.created_at)}
              </p>
            </>
          ) : (
            <p className="mt-4 text-sm text-text-muted">No market week published yet.</p>
          )}
        </article>
        <article className="card-surface p-6">
          <p className="text-xs uppercase tracking-[0.4em] text-text-muted">Latest AI update</p>
          {latestAi ? (
            <>
              <h3 className="mt-2 text-2xl font-semibold text-text-main">{latestAi.title}</h3>
              <p className="mt-2 text-sm text-text-muted">{latestAi.summary}</p>
              <p className="mt-4 text-xs text-text-muted">
                Updated {formatDate(latestAi.week_end_date ?? latestAi.created_at)}
              </p>
            </>
          ) : (
            <p className="mt-4 text-sm text-text-muted">No AI update yet.</p>
          )}
        </article>
      </section>
    </main>
  );
}

