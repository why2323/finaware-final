"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useRiskProfile } from "@/hooks/useRiskProfile";
import { quizQuestions, scoreToProfile } from "@/data/riskQuiz";
import { riskProfileCopy } from "@/data/riskProfiles";
import { cn } from "@/lib/utils";

export function RiskQuizModal() {
  const { profile, updateProfile, loading } = useRiskProfile();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(-1); // -1 = intro, 0-4 = questions, 5 = result
  const [answers, setAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    if (loading) return;
    // Don't show on admin pages or if profile exists
    if (pathname?.startsWith("/admin") || profile) {
      setOpen(false);
      return;
    }
    setOpen(true);
  }, [profile, pathname, loading]);

  const currentQuestion = quizQuestions[step];
  const totalSteps = quizQuestions.length;
  const progress = ((step + 1) / totalSteps) * 100;

  const handleOptionSelect = (value: number) => {
    if (!currentQuestion) return;
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: value }));
    
    // Slight delay for better UX
    setTimeout(() => {
      if (step < totalSteps - 1) {
        setStep((s) => s + 1);
      } else {
        finishQuiz({ ...answers, [currentQuestion.id]: value });
      }
    }, 250);
  };

  const finishQuiz = (finalAnswers: Record<string, number>) => {
    const score = Object.values(finalAnswers).reduce((acc, curr) => acc + curr, 0);
    const result = scoreToProfile(score);
    updateProfile(result);
    setStep(totalSteps); // Show result screen
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (!open) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 backdrop-blur-sm"
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-surface/95 p-6 shadow-2xl backdrop-blur-xl sm:p-8"
        >
          {/* Background Glow */}
          <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full bg-accent/10 blur-[80px]" />
          <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-blue-500/10 blur-[80px]" />

          <div className="relative z-10">
            {step === -1 && (
              <div className="flex flex-col items-center text-center space-y-6 py-4">
                <div className="rounded-full bg-accent/10 p-4">
                  <span className="text-3xl">🎯</span>
                </div>
                <div className="space-y-2">
                  <h2 className="text-2xl font-bold text-text-main">Let&apos;s personalize FinAware</h2>
                  <p className="text-text-muted">
                    Answer 5 quick questions to help us tailor market insights to your risk appetite.
                  </p>
                </div>
                <Button 
                  size="lg" 
                  className="w-full bg-gradient-to-r from-accent to-emerald-500 hover:shadow-lg hover:shadow-accent/25"
                  onClick={() => setStep(0)}
                >
                  Start Assessment
                </Button>
              </div>
            )}

            {step >= 0 && step < totalSteps && currentQuestion && (
              <div className="space-y-6">
                <div className="flex items-center justify-between text-xs font-medium text-text-muted uppercase tracking-widest">
                  <span>Question {step + 1} of {totalSteps}</span>
                  <span>{Math.round(progress)}%</span>
                </div>
                
                {/* Progress Bar */}
                <div className="h-1 w-full rounded-full bg-white/5">
                  <motion.div 
                    className="h-full rounded-full bg-accent"
                    initial={{ width: `${((step) / totalSteps) * 100}%` }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                  />
                </div>

                <motion.div
                  key={step}
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -20, opacity: 0 }}
                  className="space-y-6"
                >
                  <h3 className="text-xl font-semibold leading-relaxed text-text-main">
                    {currentQuestion.prompt}
                  </h3>

                  <div className="space-y-3">
                    {currentQuestion.options.map((option) => {
                      const isSelected = answers[currentQuestion.id] === option.value;
                      return (
                        <button
                          key={option.value}
                          onClick={() => handleOptionSelect(option.value)}
                          className={cn(
                            "w-full rounded-2xl border p-4 text-left text-sm font-medium transition-all duration-200 active:scale-[0.98]",
                            isSelected
                              ? "border-accent bg-accent/15 text-accent shadow-[0_0_20px_rgba(0,200,83,0.15)]"
                              : "border-white/10 bg-white/5 text-text-muted hover:border-white/20 hover:bg-white/10 hover:text-text-main"
                          )}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              </div>
            )}

            {step === totalSteps && profile && (
              <div className="flex flex-col items-center text-center space-y-6 py-4">
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", bounce: 0.5 }}
                  className="rounded-full bg-gradient-to-br from-accent/20 to-emerald-500/20 p-6 ring-1 ring-accent/50"
                >
                  <span className="text-4xl">✨</span>
                </motion.div>
                
                <div className="space-y-2">
                  <p className="text-sm font-medium uppercase tracking-widest text-text-muted">
                    Your Profile
                  </p>
                  <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-accent to-emerald-400">
                    {riskProfileCopy[profile].title}
                  </h2>
                  <p className="text-text-muted leading-relaxed">
                    {riskProfileCopy[profile].description}
                  </p>
                </div>

                <Button 
                  size="lg" 
                  className="w-full bg-surface border border-white/10 text-text-main hover:bg-white/5"
                  onClick={handleClose}
                >
                  Start Exploring
                </Button>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

