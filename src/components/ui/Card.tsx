import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
  padded?: boolean;
};

export function Card({ children, className, interactive, padded = true }: Props) {
  return (
    <div
      className={cn(
        "relative rounded-2xl bg-white border border-border",
        padded && "p-6 md:p-7",
        interactive &&
          "transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated hover:border-ink/15",
        className,
      )}
    >
      {children}
    </div>
  );
}
