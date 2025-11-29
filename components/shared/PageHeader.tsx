import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("flex flex-col gap-3 text-center sm:text-left", className)}>
      {eyebrow && (
        <p className="text-xs uppercase tracking-[0.5em] text-text-muted">{eyebrow}</p>
      )}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-text-main sm:text-4xl">{title}</h1>
          {description && <p className="mt-2 text-base text-text-muted">{description}</p>}
        </div>
        {actions}
      </div>
    </header>
  );
}

