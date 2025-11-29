"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { Myth } from "@/lib/database.types";
import { formatDate } from "@/lib/utils";

const emptyForm = {
  myth_title: "",
  myth: "",
  fact: "",
  why_it_matters: "",
};

export function MythManager() {
  const [entries, setEntries] = useState<Myth[]>([]);
  const [form, setForm] = useState({ ...emptyForm });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const fetchEntries = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/myths");
      const payload = await response.json();
      setEntries(payload ?? []);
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
      const url = editingId ? `/api/myths/${editingId}` : "/api/myths";
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok) {
        throw new Error("Unable to save entry");
      }
      setForm({ ...emptyForm });
      setEditingId(null);
      setMessage("Saved.");
      await fetchEntries();
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : "Unable to save myth entry. Try again.";
      setMessage(message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this entry?")) return;
    const response = await fetch(`/api/myths/${id}`, { method: "DELETE" });
    if (!response.ok) {
      alert("Unable to delete. Try again.");
      return;
    }
    fetchEntries();
  };

  const handleEdit = (entry: Myth) => {
    setEditingId(entry.id);
    setForm({
      myth_title: entry.myth_title,
      myth: entry.myth ?? "",
      fact: entry.fact ?? "",
      why_it_matters: entry.why_it_matters ?? "",
    });
  };

  return (
    <div className="space-y-8">
      <form onSubmit={handleSubmit} className="card-surface space-y-5 p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-text-main">
            {editingId ? "Edit myth vs fact" : "Create myth vs fact entry"}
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
          Myth title
          <Input value={form.myth_title} onChange={handleChange("myth_title")} required />
        </label>
        <label className="space-y-2 text-sm text-text-muted">
          Myth
          <Textarea rows={3} value={form.myth} onChange={handleChange("myth")} required />
        </label>
        <label className="space-y-2 text-sm text-text-muted">
          Fact
          <Textarea rows={3} value={form.fact} onChange={handleChange("fact")} required />
        </label>
        <label className="space-y-2 text-sm text-text-muted">
          Why it matters
          <Textarea
            rows={3}
            value={form.why_it_matters}
            onChange={handleChange("why_it_matters")}
            required
          />
        </label>
        <Button type="submit" loading={submitting}>
          {editingId ? "Save changes" : "Publish myth"}
        </Button>
      </form>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-text-main">
          {loading ? "Loading entries..." : `${entries.length} myths published`}
        </h3>
        <div className="grid gap-4">
          {entries.map((entry) => (
            <article key={entry.id} className="rounded-2xl border border-border bg-surface/70 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-wide text-text-muted">
                    {formatDate(entry.created_at)}
                  </p>
                  <h4 className="text-lg font-semibold text-text-main">{entry.myth_title}</h4>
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
                Myth: <span className="text-text-muted">{entry.myth}</span>
              </p>
              <p className="mt-1 text-sm text-accent/90">
                Fact: <span className="text-text-muted">{entry.fact}</span>
              </p>
              <p className="mt-1 text-xs text-text-muted">
                Why it matters: {entry.why_it_matters}
              </p>
            </article>
          ))}
          {!entries.length && !loading && (
            <p className="text-sm text-text-muted">No myths yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}

