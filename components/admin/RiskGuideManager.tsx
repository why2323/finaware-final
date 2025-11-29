"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { RiskGuide } from "@/lib/database.types";
import { formatDate } from "@/lib/utils";

const emptyForm = {
  title: "",
  risky_take: "",
  safe_take: "",
  context: "",
};

export function RiskGuideManager() {
  const [entries, setEntries] = useState<RiskGuide[]>([]);
  const [form, setForm] = useState({ ...emptyForm });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const fetchEntries = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/risk-guides");
      const data = await response.json();
      setEntries(data ?? []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEntries();
  }, []);

  const handleChange =
    (field: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [field]: event.target.value }));

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setMessage(null);
    try {
      const method = editingId ? "PATCH" : "POST";
      const url = editingId ? `/api/risk-guides/${editingId}` : "/api/risk-guides";
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error("Unable to save guide");
      setForm({ ...emptyForm });
      setEditingId(null);
      setMessage("Saved.");
      await fetchEntries();
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : "Unable to save guide. Try again.";
      setMessage(message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this guide?")) return;
    const response = await fetch(`/api/risk-guides/${id}`, { method: "DELETE" });
    if (!response.ok) {
      alert("Unable to delete. Try again.");
      return;
    }
    fetchEntries();
  };

  const handleEdit = (entry: RiskGuide) => {
    setEditingId(entry.id);
    setForm({
      title: entry.title,
      risky_take: entry.risky_take ?? "",
      safe_take: entry.safe_take ?? "",
      context: entry.context ?? "",
    });
  };

  return (
    <div className="space-y-8">
      <form onSubmit={handleSubmit} className="card-surface space-y-5 p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-text-main">
            {editingId ? "Edit risky vs safe guide" : "Create risky vs safe guide"}
          </h2>
          {editingId && (
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setEditingId(null);
                setForm({ ...emptyForm });
              }}
            >
              Cancel edit
            </Button>
          )}
        </div>
        {message && (
          <p className="rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-text-muted">
            {message}
          </p>
        )}
        <label className="space-y-2 text-sm text-text-muted">
          Theme title
          <Input value={form.title} onChange={handleChange("title")} required />
        </label>
        <label className="space-y-2 text-sm text-text-muted">
          Riskier approach
          <Textarea rows={3} value={form.risky_take} onChange={handleChange("risky_take")} required />
        </label>
        <label className="space-y-2 text-sm text-text-muted">
          Safer alternative
          <Textarea rows={3} value={form.safe_take} onChange={handleChange("safe_take")} required />
        </label>
        <label className="space-y-2 text-sm text-text-muted">
          Context / notes
          <Textarea rows={3} value={form.context} onChange={handleChange("context")} required />
        </label>
        <Button type="submit" loading={submitting}>
          {editingId ? "Save changes" : "Publish guide"}
        </Button>
      </form>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-text-main">
          {loading ? "Loading entries..." : `${entries.length} guides published`}
        </h3>
        <div className="grid gap-4">
          {entries.map((entry) => (
            <article key={entry.id} className="rounded-2xl border border-border bg-surface/70 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-wide text-text-muted">
                    {formatDate(entry.created_at)}
                  </p>
                  <h4 className="text-lg font-semibold text-text-main">{entry.title}</h4>
                </div>
                <div className="flex gap-2">
                  <Button variant="secondary" size="sm" onClick={() => handleEdit(entry)}>
                    Edit
                  </Button>
                  <Button variant="danger" size="sm" onClick={() => handleDelete(entry.id)}>
                    Delete
                  </Button>
                </div>
              </div>
              <p className="mt-3 text-sm text-error/90">
                Risky: <span className="text-text-muted">{entry.risky_take}</span>
              </p>
              <p className="mt-1 text-sm text-accent/90">
                Safer: <span className="text-text-muted">{entry.safe_take}</span>
              </p>
              <p className="mt-1 text-xs text-text-muted">{entry.context}</p>
            </article>
          ))}
          {!entries.length && !loading && (
            <p className="text-sm text-text-muted">No guides yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}

