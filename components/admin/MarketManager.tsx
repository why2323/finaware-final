"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { MarketUpdate } from "@/lib/database.types";
import { formatDateRange } from "@/lib/utils";

const emptyForm = {
  week_start_date: "",
  week_end_date: "",
  title: "",
  summary: "",
  macro_global: "",
  forex: "",
  crypto: "",
  major_us_news: "",
  liquidity_rates: "",
  actionable_insights: "",
};

export function MarketManager() {
  const [entries, setEntries] = useState<MarketUpdate[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [formState, setFormState] = useState({ ...emptyForm });
  const [editingId, setEditingId] = useState<string | null>(null);

  const fetchEntries = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/markets");
      const data = await response.json();
      setEntries(data ?? []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEntries();
  }, []);

  const handleChange =
    (field: keyof typeof formState) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormState((prev) => ({ ...prev, [field]: event.target.value }));
    };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setMessage(null);
    try {
      const method = editingId ? "PATCH" : "POST";
      const url = editingId ? `/api/markets/${editingId}` : "/api/markets";
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });
      if (!response.ok) {
        const payload = await response.json();
        throw new Error(payload?.message ?? "Unable to save update");
      }
      setMessage(editingId ? "Update revised." : "New market note published.");
      setFormState({ ...emptyForm });
      setEditingId(null);
      await fetchEntries();
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : "Unable to save update. Try again.";
      setMessage(message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (entry: MarketUpdate) => {
    setEditingId(entry.id);
    setFormState({
      week_start_date: entry.week_start_date,
      week_end_date: entry.week_end_date,
      title: entry.title,
      summary: entry.summary ?? "",
      macro_global: entry.macro_global ?? "",
      forex: entry.forex ?? "",
      crypto: entry.crypto ?? "",
      major_us_news: entry.major_us_news ?? "",
      liquidity_rates: entry.liquidity_rates ?? "",
      actionable_insights: entry.actionable_insights ?? "",
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this market update?")) return;
    try {
      const response = await fetch(`/api/markets/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Unable to delete update");
      await fetchEntries();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="space-y-8">
      <form onSubmit={handleSubmit} className="card-surface space-y-5 p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-text-main">
            {editingId ? "Edit market update" : "Create weekly market update"}
          </h2>
          {editingId && (
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setEditingId(null);
                setFormState({ ...emptyForm });
                setMessage(null);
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
            <Input
              type="date"
              value={formState.week_start_date}
              onChange={handleChange("week_start_date")}
              required
            />
          </label>
          <label className="space-y-2 text-sm text-text-muted">
            Week end
            <Input
              type="date"
              value={formState.week_end_date}
              onChange={handleChange("week_end_date")}
              required
            />
          </label>
        </div>
        <label className="space-y-2 text-sm text-text-muted">
          Title
          <Input value={formState.title} onChange={handleChange("title")} required />
        </label>
        <label className="space-y-2 text-sm text-text-muted">
          Summary
          <Textarea
            rows={4}
            value={formState.summary}
            onChange={handleChange("summary")}
            required
          />
        </label>
        {(
          [
            ["macro_global", "Macro & Global"],
            ["forex", "Forex"],
            ["crypto", "Crypto"],
            ["major_us_news", "Major U.S. News"],
            ["liquidity_rates", "Liquidity / Rates"],
            ["actionable_insights", "Actionable educational insights"],
          ] as const
        ).map(([field, label]) => (
          <label key={field} className="space-y-2 text-sm text-text-muted">
            {label}
            <Textarea
              rows={4}
              value={formState[field]}
              onChange={handleChange(field)}
              required
            />
          </label>
        ))}
        <Button type="submit" loading={submitting}>
          {editingId ? "Save changes" : "Publish update"}
        </Button>
      </form>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-text-main">
          {loading ? "Loading weeks..." : `${entries.length} published weeks`}
        </h3>
        <div className="grid gap-4">
          {entries.map((entry) => (
            <article
              key={entry.id}
              className="rounded-2xl border border-border bg-surface/70 p-5"
            >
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
            <p className="text-sm text-text-muted">No updates yet. Create the first note.</p>
          )}
        </div>
      </div>
    </div>
  );
}

