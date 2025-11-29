export const dynamic = "force-dynamic";

import Link from "next/link";
import { HighlightCard } from "@/components/home/HighlightCard";
import { RiskProfileBadge } from "@/components/risk/RiskProfileBadge";
import { SectionCard } from "@/components/ui/section-card";
import {
  getLatestAiUpdate,
  getLatestMarketUpdate,
  getLatestMyth,
  getLatestRiskGuide,
} from "@/lib/data";
import { formatDate } from "@/lib/utils";

export default async function HomePage() {
  const [marketUpdate, aiUpdate, myth, riskGuide] = await Promise.all([
    getLatestMarketUpdate(),
    getLatestAiUpdate(),
    getLatestMyth(),
    getLatestRiskGuide(),
  ]);

  const lastUpdatedDates = [
    marketUpdate?.week_end_date,
    aiUpdate?.week_end_date,
    myth?.created_at,
    riskGuide?.created_at,
  ].filter(Boolean) as string[];
  const lastUpdated = lastUpdatedDates.length
    ? lastUpdatedDates.sort((a, b) => new Date(b).getTime() - new Date(a).getTime())[0]
    : null;

  return (
    <main className="space-y-8 pb-24 md:space-y-12">
      <section className="flex flex-col gap-4">
        <div className="card-surface space-y-4 p-5 md:p-7">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent/80">
                Weekly educational brief
              </p>
              <h1 className="mt-3 text-3xl font-bold leading-tight text-text-main md:text-5xl">
                <span className="text-gradient">FinAware</span> – global markets & AI made simple for{" "}
                <span className="text-accent">new investors</span>
              </h1>
            </div>
            <RiskProfileBadge />
          </div>
          <p className="text-base leading-relaxed text-text-muted/90 md:text-lg">
            A weekly intelligence brief that decodes macro trends, AI shifts, and financial risks
            for beginners. Clear context. Clean insights.
          </p>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-text-muted backdrop-blur-md">
              <span className="mr-2 text-text-main">Last updated:</span>
              {lastUpdated ? formatDate(lastUpdated) : "Awaiting first publish"}
            </span>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-text-muted/60">
              This week at a glance
            </p>
            <h2 className="text-xl font-bold text-text-main md:text-2xl">Curated insights</h2>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <HighlightCard
            badge="Markets"
            title={marketUpdate?.title ?? "Awaiting first market update"}
            subtitle={marketUpdate?.summary ?? "Weekly macro, FX, crypto and liquidity notes."}
            href={marketUpdate ? `/markets/${marketUpdate.id}` : "/markets"}
          />
          <HighlightCard
            badge="AI Impact"
            title={aiUpdate?.title ?? "AI tracker launches soon"}
            subtitle={aiUpdate?.summary ?? "Sector-by-sector look at AI releases and risks."}
            href={aiUpdate ? `/ai/${aiUpdate.id}` : "/ai"}
          />
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <SectionCard>
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent/80">
                Risky vs Safe Investing
              </p>
              <h3 className="mt-1 text-2xl font-bold text-text-main md:text-3xl">
                {riskGuide?.title ?? "Weekly balance checklist"}
              </h3>
            </div>
            <Link
              href="/risk"
              className="shrink-0 text-sm font-bold text-accent transition-colors hover:text-accent/80"
            >
              view all →
            </Link>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-text-muted line-clamp-4">
            {riskGuide?.context ??
              "Contrast the headline-chasing play with a steadier alternative so you can learn the nuance."}
          </p>
        </SectionCard>

        <SectionCard>
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-text-muted/60">
                Myth vs Fact
              </p>
              <h3 className="mt-1 text-xl font-bold text-text-main md:text-2xl">
                {myth?.myth_title ?? "Myth-busting primer returns weekly"}
              </h3>
            </div>
            <Link
              href="/myths"
              className="shrink-0 text-sm font-bold text-accent transition-colors hover:text-accent/80"
            >
              view all →
            </Link>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-text-muted line-clamp-4">
            {myth?.why_it_matters ??
              "Short, verified explainers. We contrast the myth, anchor to data, and explain why young investors should care."}
          </p>
        </SectionCard>
      </section>

      <section
        id="essentials"
        className="mt-8 flex flex-col items-center gap-2 border-t border-white/10 pt-6 text-[11px] text-text-muted md:flex-row md:justify-center md:gap-6"
      >
        <span className="text-xs font-semibold uppercase tracking-[0.4em] text-text-muted/60">
          ESSENTIALS
        </span>
        <span>Educational purposes only. Not financial advice.</span>
        <span>
          <a href="mailto:abhijeetmore6969@gmail.com" className="text-text-main hover:text-accent">
            abhijeetmore6969@gmail.com
          </a>
        </span>
        <Link
          href="https://bit.ly/privacypolicyfinaware"
          target="_blank"
          rel="noreferrer"
          className="font-semibold text-accent underline-offset-4"
        >
          View Privacy Policy
        </Link>
      </section>
    </main>
  );
}

