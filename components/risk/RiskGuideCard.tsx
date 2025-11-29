import { formatDate } from "@/lib/utils";
import type { RiskGuide } from "@/lib/database.types";

export function RiskGuideCard({ guide }: { guide: RiskGuide }) {
  return (
    <article className="card-surface flex flex-col gap-6 p-6 md:p-8">
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-text-muted/60">
            Risky vs Safe
          </p>
          <span className="text-[10px] font-medium text-text-muted border border-white/10 bg-white/5 px-2 py-0.5 rounded-full">
            {formatDate(guide.created_at)}
          </span>
        </div>
        <h3 className="text-xl font-bold text-text-main md:text-2xl">{guide.title}</h3>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2">
        <div className="group relative overflow-hidden rounded-2xl border border-error/20 bg-error/5 p-5 transition-colors hover:bg-error/10">
          <div className="absolute left-0 top-0 h-full w-1 bg-error transition-all group-hover:w-1.5" />
          <p className="text-xs font-bold uppercase tracking-wider text-error">Riskier Take</p>
          <p className="mt-2 text-sm leading-relaxed text-text-main/90">
            {guide.risky_take ?? "Admin will add details soon."}
          </p>
        </div>
        
        <div className="group relative overflow-hidden rounded-2xl border border-accent/20 bg-accent/5 p-5 transition-colors hover:bg-accent/10">
          <div className="absolute left-0 top-0 h-full w-1 bg-accent transition-all group-hover:w-1.5" />
          <p className="text-xs font-bold uppercase tracking-wider text-accent">Safer Posture</p>
          <p className="mt-2 text-sm leading-relaxed text-text-main/90">
            {guide.safe_take ?? "Admin will add details soon."}
          </p>
        </div>
      </div>

      {guide.context && (
        <div className="rounded-xl border border-white/5 bg-white/5 p-4">
          <p className="text-sm leading-relaxed text-text-muted">
            <span className="font-bold text-text-main">Why this matters: </span>
            {guide.context}
          </p>
        </div>
      )}
    </article>
  );
}
