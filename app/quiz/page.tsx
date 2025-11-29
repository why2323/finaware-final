import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";
import { RiskQuizForm } from "@/components/quiz/RiskQuizForm";

export const metadata: Metadata = {
  title: "Risk profiling quiz",
  description: "5 quick questions to calibrate how we present risky vs safe insights to you.",
};

export default function QuizPage() {
  return (
    <main className="space-y-10 pb-16">
      <PageHeader
        eyebrow="Quiz"
        title="Find your current risk learning style"
        description="No scores, no ads. Your profile only lives on-device and tailors the language we use when we talk about markets."
      />
      <RiskQuizForm />
    </main>
  );
}

