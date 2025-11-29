import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

export function Badge({
  className,
  children,
  tone = "accent",
  ...props
}: HTMLAttributes<HTMLSpanElement> & { tone?: "accent" | "muted" | "danger" }) {
  const tones = {
    accent: "bg-accent/20 text-accent",
    muted: "bg-white/5 text-text-muted",
    danger: "bg-error/15 text-error",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide",
        tones[tone],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

