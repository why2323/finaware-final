"use client";

import { forwardRef } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  asChild?: boolean;
};

const baseStyles =
  "inline-flex items-center justify-center rounded-full font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-accent disabled:opacity-50 disabled:cursor-not-allowed";

const variantStyles: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-accent text-night hover:shadow-glow focus-visible:ring-offset-night",
  secondary:
    "bg-surface text-text-main border border-border hover:border-accent/60",
  ghost: "bg-transparent text-text-main hover:text-accent",
  danger: "bg-error/90 text-white hover:bg-error",
};

const sizeStyles: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "px-4 py-1.5 text-sm",
  md: "px-5 py-2 text-sm",
  lg: "px-6 py-2.5 text-base",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant = "primary", size = "md", loading, children, asChild, ...props },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";
    const isDisabled = loading || props.disabled;
    const shared = asChild
      ? { ...props, "aria-disabled": isDisabled || undefined }
      : { ...props, disabled: isDisabled };

    return (
      <Comp
        ref={ref}
        className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
        {...shared}
      >
        {loading ? "Please wait..." : children}
      </Comp>
    );
  }
);

Button.displayName = "Button";

