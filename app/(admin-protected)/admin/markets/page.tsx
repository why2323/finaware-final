import type { Metadata } from "next";
import { MarketManager } from "@/components/admin/MarketManager";

export const metadata: Metadata = {
  title: "Manage market updates",
};

export default function AdminMarketsPage() {
  return (
    <main className="space-y-8 pb-16">
      <p className="text-sm text-text-muted">
        Publish the weekly macro + FX + crypto recap. All fields support Markdown for emphasis and
        paragraphs.
      </p>
      <MarketManager />
    </main>
  );
}

