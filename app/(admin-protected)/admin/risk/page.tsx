import type { Metadata } from "next";
import { RiskGuideManager } from "@/components/admin/RiskGuideManager";

export const metadata: Metadata = {
  title: "Manage risky vs safe guides",
};

export default function AdminRiskPage() {
  return (
    <main className="space-y-8 pb-16">
      <p className="text-sm text-text-muted">
        Contrast the high-volatility take with the steadier alternative. Keep it educational, no
        investment advice.
      </p>
      <RiskGuideManager />
    </main>
  );
}

