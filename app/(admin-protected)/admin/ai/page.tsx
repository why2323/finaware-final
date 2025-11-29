import type { Metadata } from "next";
import { AiManager } from "@/components/admin/AiManager";

export const metadata: Metadata = {
  title: "Manage AI updates",
};

export default function AdminAiPage() {
  return (
    <main className="space-y-8 pb-16">
      <p className="text-sm text-text-muted">
        Document AI launches, sector impacts, regulatory shifts, and risks. Each section accepts
        Markdown so you can drop links or emphasis when needed.
      </p>
      <AiManager />
    </main>
  );
}

