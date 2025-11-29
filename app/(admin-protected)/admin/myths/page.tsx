import type { Metadata } from "next";
import { MythManager } from "@/components/admin/MythManager";

export const metadata: Metadata = {
  title: "Manage myths",
};

export default function AdminMythsPage() {
  return (
    <main className="space-y-8 pb-16">
      <p className="text-sm text-text-muted">
        Add snappy myths, the fact, and the “why it matters” context. Entries auto-sort by newest.
      </p>
      <MythManager />
    </main>
  );
}

