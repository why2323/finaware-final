import type { ReactNode } from "react";
import { AdminNav } from "@/components/admin/AdminNav";
import { SignOutButton } from "@/components/admin/SignOutButton";

export function AdminShell({
  children,
  email,
}: {
  children: ReactNode;
  email: string;
}) {
  return (
    <div className="space-y-6">
      <header className="glass-panel flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-text-muted">FinAware CMS</p>
          <h1 className="text-2xl font-semibold text-text-main">Content cockpit</h1>
          <p className="text-sm text-text-muted">Signed in as {email}</p>
        </div>
        <SignOutButton />
      </header>
      <AdminNav />
      <section>{children}</section>
    </div>
  );
}

