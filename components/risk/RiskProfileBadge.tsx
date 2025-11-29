"use client";

import Link from "next/link";
import { riskProfileCopy } from "@/data/riskProfiles";
import { useRiskProfile } from "@/hooks/useRiskProfile";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function RiskProfileBadge() {
  const { profile } = useRiskProfile();

  if (!profile) {
    return (
      <div className="flex flex-col items-end gap-2 text-right">
        <p className="text-[10px] font-semibold uppercase tracking-[0.5em] text-text-muted">
          Calibrate
        </p>
        <Button
          asChild
          size="sm"
          className="rounded-full border border-white/20 bg-transparent px-4 py-1 text-xs font-semibold uppercase tracking-widest text-text-main"
        >
          <Link href="/quiz">Start quiz</Link>
        </Button>
      </div>
    );
  }

  const copy = riskProfileCopy[profile];

  return (
    <div className="flex flex-col items-end gap-2 text-right">
      <p className="text-[10px] font-semibold uppercase tracking-[0.5em] text-text-muted">
        Current profile
      </p>
      <div className="flex items-center gap-3">
        <Badge tone="accent" className="px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em]">
          {copy.title}
        </Badge>
        <Button asChild variant="ghost" size="sm" className="text-text-muted hover:text-text-main">
          <Link href="/quiz">Retake</Link>
        </Button>
      </div>
      <p className="max-w-xs text-xs text-text-muted">{copy.description}</p>
    </div>
  );
}
