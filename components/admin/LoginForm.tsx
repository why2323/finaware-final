"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createSupabaseBrowserClient } from "@/lib/supabaseBrowser";

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const supabase = createSupabaseBrowserClient();
      const { error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (authError) {
        setError(authError.message);
        return;
      }
      router.replace("/admin");
    } catch (err) {
      setError("Unable to sign in. Check network & credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="card-surface flex w-full max-w-md flex-col gap-5 rounded-3xl p-8"
    >
      <div>
        <p className="text-xs uppercase tracking-[0.5em] text-text-muted">FinAware CMS</p>
        <h1 className="mt-2 text-2xl font-semibold text-text-main">Admin sign in</h1>
        <p className="text-sm text-text-muted">Restricted area. Email access only.</p>
      </div>
      {error && (
        <p className="rounded-lg border border-error/40 bg-error/10 p-3 text-sm text-error">
          {error}
        </p>
      )}
      <label className="space-y-2 text-sm">
        <span className="text-text-muted">Email</span>
        <Input
          type="email"
          placeholder="you@finaware.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </label>
      <label className="space-y-2 text-sm">
        <span className="text-text-muted">Password</span>
        <Input
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </label>
      <Button type="submit" loading={loading}>
        Enter cockpit
      </Button>
    </form>
  );
}

