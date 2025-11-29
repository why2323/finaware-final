"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Overview", href: "/admin" },
  { label: "Market Updates", href: "/admin/markets" },
  { label: "AI Updates", href: "/admin/ai" },
  { label: "Myths", href: "/admin/myths" },
  { label: "Risky vs Safe", href: "/admin/risk" },
];

export function AdminNav() {
  const pathname = usePathname();
  return (
    <nav className="flex flex-wrap gap-3 rounded-2xl border border-border bg-surface/80 p-3">
      {navItems.map((item) => {
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition",
              active
                ? "bg-accent text-night shadow-glow"
                : "text-text-muted hover:text-text-main"
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

