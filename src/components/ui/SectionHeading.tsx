import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: Props) {
  const alignCls = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={cn("max-w-2xl", alignCls, className)}>
      {eyebrow ? (
        <p className="text-xs font-bold text-primary uppercase tracking-[0.18em] mb-4">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-[32px] sm:text-[40px] md:text-[48px] font-extrabold leading-[1.05] tracking-[-0.025em] text-ink text-balance">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 text-base md:text-lg text-muted leading-relaxed text-balance">
          {description}
        </p>
      ) : null}
    </div>
  );
}
