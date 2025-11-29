"use client";

import { useMemo, useState } from "react";
import { quizQuestions, scoreToProfile } from "@/data/riskQuiz";
import { Button } from "@/components/ui/button";
import { useRiskProfile } from "@/hooks/useRiskProfile";
import { riskProfileCopy } from "@/data/riskProfiles";

export function RiskQuizForm() {
  const { updateProfile, profile } = useRiskProfile();
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submittedProfile, setSubmittedProfile] = useState<string | null>(null);

  const score = useMemo(
    () => Object.values(answers).reduce((acc, curr) => acc + curr, 0),
    [answers]
  );

  const completed = Object.keys(answers).length === quizQuestions.length;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!completed) return;
    const result = scoreToProfile(score);
    updateProfile(result);
    setSubmittedProfile(result);
  };

  const displayProfile = submittedProfile ?? profile ?? null;

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <ol className="space-y-6">
        {quizQuestions.map((question, index) => (
          <li key={question.id} className="card-surface space-y-4 p-6">
            <p className="text-xs uppercase tracking-[0.4em] text-text-muted">
              Q{index + 1}
            </p>
            <p className="text-lg font-semibold text-text-main">{question.prompt}</p>
            <div className="grid gap-3">
              {question.options.map((option) => {
                const selected = answers[question.id] === option.value;
                return (
                  <button
                    type="button"
                    key={option.value}
                    onClick={() =>
                      setAnswers((prev) => ({ ...prev, [question.id]: option.value }))
                    }
                    className={`rounded-2xl border px-4 py-3 text-left text-sm transition ${
                      selected
                        ? "border-accent bg-accent/10 text-text-main"
                        : "border-border bg-surface/70 text-text-muted hover:border-accent/40"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </li>
        ))}
      </ol>

      <Button type="submit" size="lg" disabled={!completed}>
        {profile ? "Update my profile" : "See my profile"}
      </Button>

      {displayProfile && (
        <div className="card-surface space-y-3 p-6">
          <p className="text-xs uppercase tracking-[0.4em] text-accent">Your profile</p>
          <h3 className="text-2xl font-semibold text-text-main">
            {riskProfileCopy[displayProfile as keyof typeof riskProfileCopy].title}
          </h3>
          <p className="text-sm text-text-muted">
            {riskProfileCopy[displayProfile as keyof typeof riskProfileCopy].description}
          </p>
        </div>
      )}
    </form>
  );
}

