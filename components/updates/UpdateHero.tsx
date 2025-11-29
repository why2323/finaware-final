import { formatDateRange } from "@/lib/utils";

export function UpdateHero({
  title,
  summary,
  startDate,
  endDate,
}: {
  title: string;
  summary?: string | null;
  startDate?: string;
  endDate?: string;
}) {
  return (
    <section className="card-surface space-y-4 p-8">
      <p className="text-xs uppercase tracking-[0.4em] text-text-muted">
        {startDate && endDate ? formatDateRange(startDate, endDate) : "Weekly insight"}
      </p>
      <h1 className="text-3xl font-semibold text-text-main sm:text-4xl">{title}</h1>
      {summary && <p className="text-base text-text-muted">{summary}</p>}
    </section>
  );
}

