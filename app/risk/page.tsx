import { getRiskGuides } from "@/lib/data";
import { PageHeader } from "@/components/shared/PageHeader";
import { RiskGuideCard } from "@/components/risk/RiskGuideCard";

export const dynamic = "force-dynamic";

export default async function RiskPage() {
  const guides = await getRiskGuides();

  return (
    <main className="space-y-10 pb-16">
      <PageHeader
        eyebrow="Risky vs safe"
        title="Compare the hype trade with the disciplined alternative"
        description="The goal isn’t to tell you what to buy. It’s to explain how risk translates into everyday decisions you can evaluate yourself."
      />
      <div className="grid gap-6">
        {guides.map((guide) => (
          <RiskGuideCard key={guide.id} guide={guide} />
        ))}
        {!guides.length && (
          <p className="text-sm text-text-muted">No guides published yet.</p>
        )}
      </div>
    </main>
  );
}

