export type QuizOption = {
  label: string;
  value: number;
};

export type QuizQuestion = {
  id: string;
  prompt: string;
  options: QuizOption[];
};

export const quizQuestions: QuizQuestion[] = [
  {
    id: "horizon",
    prompt: "How long can you leave your investments untouched?",
    options: [
      { label: "Less than 2 years", value: 1 },
      { label: "3 to 5 years", value: 2 },
      { label: "More than 5 years", value: 3 },
    ],
  },
  {
    id: "volatility",
    prompt: "How do you react when markets drop 15% in a month?",
    options: [
      { label: "Move to cash immediately", value: 1 },
      { label: "Wait it out cautiously", value: 2 },
      { label: "Invest more if thesis holds", value: 3 },
    ],
  },
  {
    id: "goal",
    prompt: "What best describes your primary investing goal?",
    options: [
      { label: "Capital preservation", value: 1 },
      { label: "Balanced growth", value: 2 },
      { label: "High growth potential", value: 3 },
    ],
  },
  {
    id: "knowledge",
    prompt: "How familiar are you with market cycles?",
    options: [
      { label: "Just starting out", value: 1 },
      { label: "Learning & researching", value: 2 },
      { label: "Comfortable navigating cycles", value: 3 },
    ],
  },
  {
    id: "income",
    prompt: "What best describes your income stability?",
    options: [
      { label: "Irregular / uncertain", value: 1 },
      { label: "Stable but committed elsewhere", value: 2 },
      { label: "Stable with surplus cash flow", value: 3 },
    ],
  },
];

export function scoreToProfile(score: number): "Conservative" | "Balanced" | "Aggressive" {
  if (score <= 7) return "Conservative";
  if (score <= 11) return "Balanced";
  return "Aggressive";
}

