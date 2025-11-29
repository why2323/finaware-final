import type { Myth } from "@/lib/database.types";
import { formatDate } from "@/lib/utils";

export function MythCard({ myth }: { myth: Myth }) {
  return (
    <article className="card-surface space-y-3 p-6">
      <p className="text-xs uppercase tracking-[0.4em] text-text-muted">
        {formatDate(myth.created_at)}
      </p>
      <h3 className="text-xl font-semibold text-text-main">{myth.myth_title}</h3>
      <div className="rounded-2xl border border-error/40 bg-error/10 p-4 text-sm text-text-main">
        <p className="font-semibold text-error/90">Myth</p>
        <p className="mt-1 text-text-main/90">{myth.myth ?? "Pending detail."}</p>
      </div>
      <div className="rounded-2xl border border-accent/40 bg-accent/10 p-4 text-sm text-text-main">
        <p className="font-semibold text-accent">Fact</p>
        <p className="mt-1 text-text-main/90">{myth.fact ?? "Pending fact."}</p>
      </div>
      <p className="text-sm text-text-muted">
        <span className="font-semibold text-text-main">Why it matters: </span>
        {myth.why_it_matters ?? "Context on impact will appear here."}
      </p>
    </article>
  );
}

