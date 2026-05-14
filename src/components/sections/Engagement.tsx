import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { engagementModels } from "@/data/engagement";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function Engagement() {
  return (
    <section id="engagement" className="py-24 md:py-32 bg-white">
      <Container>
        <SectionHeading
          eyebrow="How we work together"
          title="Three engagement models."
          description="Pick the shape that fits the work. Switch between them as your needs change."
        />

        <ul className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-5">
          {engagementModels.map((m, i) => {
            const Icon = m.icon;
            return (
              <Reveal as="li" key={m.id} delay={i * 0.05}>
                <div
                  className={cn(
                    "relative h-full rounded-2xl border p-7 transition-all",
                    m.featured
                      ? "bg-ink text-white border-ink shadow-elevated"
                      : "bg-white border-border hover:border-ink/15 hover:shadow-soft",
                  )}
                >
                  {m.featured ? (
                    <span className="absolute -top-2.5 left-7 inline-flex items-center rounded-full bg-primary px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                      Most chosen
                    </span>
                  ) : null}
                  <span
                    className={cn(
                      "grid place-items-center w-11 h-11 rounded-[12px]",
                      m.featured ? "bg-white/10 text-white" : "bg-primary-soft text-primary",
                    )}
                  >
                    <Icon size={20} strokeWidth={2.2} />
                  </span>
                  <h3
                    className={cn(
                      "mt-5 text-xl font-bold",
                      m.featured ? "text-white" : "text-ink",
                    )}
                  >
                    {m.title}
                  </h3>
                  <p
                    className={cn(
                      "mt-1.5 text-sm",
                      m.featured ? "text-white/70" : "text-muted",
                    )}
                  >
                    {m.tagline}
                  </p>
                  <ul className="mt-6 space-y-2.5">
                    {m.bullets.map((b) => (
                      <li
                        key={b}
                        className={cn(
                          "flex gap-2.5 text-sm leading-relaxed",
                          m.featured ? "text-white/85" : "text-ink/85",
                        )}
                      >
                        <span
                          className={cn(
                            "mt-1.5 w-1.5 h-1.5 rounded-full shrink-0",
                            m.featured ? "bg-white/60" : "bg-primary",
                          )}
                          aria-hidden="true"
                        />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={m.ctaHref}
                    className={cn(
                      "mt-7 inline-flex items-center gap-1.5 text-sm font-semibold hover:gap-2.5 transition-all",
                      m.featured ? "text-white" : "text-primary",
                    )}
                  >
                    {m.ctaLabel}
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
