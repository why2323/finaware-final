import { redirect } from "next/navigation";
import { ReactNode } from "react";
import { createSupabaseServerComponentClient } from "@/lib/supabaseServer";
import { AdminShell } from "@/components/admin/AdminShell";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const supabase = createSupabaseServerComponentClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) {
    redirect("/admin/login");
  }

  return <AdminShell email={session.user.email ?? "admin@finaware.app"}>{children}</AdminShell>;
}

