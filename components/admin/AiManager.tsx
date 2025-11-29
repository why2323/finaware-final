"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { AiUpdate } from "@/lib/database.types";
import { formatDateRange } from "@/lib/utils";

const emptyForm = {
  week_start_date: "",
  week_end_date: "",
  title: "",
  summary: "",
  sector_impacts: "",
  notable_launches: "",
  long_term_take: "",
  risks_or_failures: "",
};

export function AiManager() {
  const [entries, setEntries] = useState<AiUpdate[]>([]);
  const [form, setForm] = useState({ ...emptyForm });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const fetchEntries = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/ai");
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
      const url = editingId ? `/api/ai/${editingId}` : "/api/ai";
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error?.message ?? "Unable to save AI update");
      }
      setForm({ ...emptyForm });
      setEditingId(null);
      setMessage("Saved.");
      await fetchEntries();
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : "Unable to save AI update. Try again.";
      setMessage(message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this AI update?")) return;
    const response = await fetch(`/api/ai/${id}`, { method: "DELETE" });
    if (!response.ok) {
      alert("Unable to delete. Try again.");
      return;
    }
    fetchEntries();
  };

  const handleEdit = (entry: AiUpdate) => {
    setEditingId(entry.id);
    setForm({
      week_start_date: entry.week_start_date,
      week_end_date: entry.week_end_date,
      title: entry.title,
      summary: entry.summary ?? "",
      sector_impacts: entry.sector_impacts ?? "",
      notable_launches: entry.notable_launches ?? "",
      long_term_take: entry.long_term_take ?? "",
      risks_or_failures: entry.risks_or_failures ?? "",
    });
  };

  return (
    <div className="space-y-8">
      <form onSubmit={handleSubmit} className="card-surface space-y-5 p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-text-main">
            {editingId ? "Edit AI impact update" : "Create AI impact update"}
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
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-2 text-sm text-text-muted">
            Week start
            <Input type="date" value={form.week_start_date} onChange={handleChange("week_start_date")} required />
          </label>
          <label className="space-y-2 text-sm text-text-muted">
            Week end
            <Input type="date" value={form.week_end_date} onChange={handleChange("week_end_date")} required />
          </label>
        </div>
        <label className="space-y-2 text-sm text-text-muted">
          Title
          <Input value={form.title} onChange={handleChange("title")} required />
        </label>
        <label className="space-y-2 text-sm text-text-muted">
          Summary
          <Textarea rows={4} value={form.summary} onChange={handleChange("summary")} required />
        </label>
        {(
          [
            ["sector_impacts", "Sector impacts"],
            ["notable_launches", "Notable launches"],
            ["long_term_take", "Long-term take"],
            ["risks_or_failures", "Risks / failures"],
          ] as const
        ).map(([field, label]) => (
          <label key={field} className="space-y-2 text-sm text-text-muted">
            {label}
            <Textarea rows={4} value={form[field]} onChange={handleChange(field)} required />
          </label>
        ))}
        <Button type="submit" loading={submitting}>
          {editingId ? "Save changes" : "Publish AI update"}
        </Button>
      </form>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-text-main">
          {loading ? "Loading weeks..." : `${entries.length} published weeks`}
        </h3>
        <div className="grid gap-4">
          {entries.map((entry) => (
            <article key={entry.id} className="rounded-2xl border border-border bg-surface/70 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-wide text-text-muted">
                    {formatDateRange(entry.week_start_date, entry.week_end_date)}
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
              <p className="mt-3 text-sm text-text-muted line-clamp-3">{entry.summary}</p>
            </article>
          ))}
          {!entries.length && !loading && (
            <p className="text-sm text-text-muted">No AI updates yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}

