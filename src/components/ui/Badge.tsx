import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "primary" | "neutral" | "accent" | "success";

const tones: Record<Tone, string> = {
  primary: "bg-primary-soft text-primary",
  neutral: "bg-soft text-ink border border-border",
  accent: "bg-accent/10 text-accent",
  success: "bg-success/10 text-success",
};

type Props = {
  children: ReactNode;
  tone?: Tone;
  className?: string;
};

export function Badge({ children, tone = "primary", className }: Props) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
