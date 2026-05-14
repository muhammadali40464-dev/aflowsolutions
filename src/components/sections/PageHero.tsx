import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
};

export function PageHero({ eyebrow, title, description, children }: Props) {
  return (
    <section className="relative overflow-hidden pt-16 pb-12 md:pt-24 md:pb-16 bg-gradient-hero">
      <div
        className="absolute inset-0 bg-grid opacity-[0.5] pointer-events-none"
        aria-hidden="true"
        style={{
          maskImage:
            "radial-gradient(ellipse 60% 50% at 50% 30%, black 30%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 60% 50% at 50% 30%, black 30%, transparent 80%)",
        }}
      />
      <Container className="relative">
        <div className="max-w-3xl mx-auto text-center">
          {eyebrow ? (
            <p className="text-xs font-bold text-primary uppercase tracking-[0.18em]">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="mt-4 text-[40px] sm:text-[52px] md:text-[60px] font-extrabold leading-[1.05] tracking-[-0.025em] text-ink text-balance">
            {title}
          </h1>
          {description ? (
            <p className="mt-5 text-lg md:text-xl text-muted leading-relaxed text-balance">
              {description}
            </p>
          ) : null}
          {children ? <div className="mt-8">{children}</div> : null}
        </div>
      </Container>
    </section>
  );
}
