import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/LoginForm";
import { createSupabaseServerComponentClient } from "@/lib/supabaseServer";

export const metadata: Metadata = {
  title: "Admin login",
};

export default async function AdminLoginPage() {
  const supabase = createSupabaseServerComponentClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (session) {
    redirect("/admin");
  }

  return (
    <main className="flex min-h-[70vh] items-center justify-center">
      <LoginForm />
    </main>
  );
}

