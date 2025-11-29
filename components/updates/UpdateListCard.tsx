import Link from "next/link";
import { formatDateRange } from "@/lib/utils";

export function UpdateListCard({
  href,
  title,
  summary,
  startDate,
  endDate,
}: {
  href: string;
  title: string;
  summary?: string | null;
  startDate?: string;
  endDate?: string;
}) {
  return (
    <Link href={href} className="block">
      <article className="card-surface h-full space-y-3 p-6 transition hover:-translate-y-1">
        <p className="text-xs uppercase tracking-widest text-text-muted">
          {startDate && endDate ? formatDateRange(startDate, endDate) : "Weekly insight"}
        </p>
        <h3 className="text-2xl font-semibold text-text-main">{title}</h3>
        {summary && <p className="text-sm text-text-muted line-clamp-3">{summary}</p>}
        <p className="text-sm font-semibold text-accent">Open details →</p>
      </article>
    </Link>
  );
}

