import { getMyths } from "@/lib/data";
import { PageHeader } from "@/components/shared/PageHeader";
import { MythCard } from "@/components/myths/MythCard";

export const dynamic = "force-dynamic";

export default async function MythsPage() {
  const myths = await getMyths();

  return (
    <main className="space-y-10 pb-16">
      <PageHeader
        eyebrow="Myth vs fact"
        title="Debunking the loudest finance myths"
        description="Short, verified explainers. We contrast the myth, anchor to data, and explain why young investors should care."
      />
      <div className="grid gap-6">
        {myths.map((myth) => (
          <MythCard key={myth.id} myth={myth} />
        ))}
        {!myths.length && (
          <p className="text-sm text-text-muted">Myths publish weekly once the admin adds them.</p>
        )}
      </div>
    </main>
  );
}

