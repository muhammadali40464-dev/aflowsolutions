import { Check } from "lucide-react";
import { stats } from "@/data/stats";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/ui/Reveal";
import { DashboardMockup } from "./DashboardMockup";

const bullets = [
  "No junior offshoring, no sub-contracting — every engineer has 5+ years shipping production apps.",
  "Weekly sprint demos and a shared Slack channel so you always know what's next, what's done, and what changed.",
  "We own the launch. App Store, Play Store, infrastructure, monitoring — all included, all in one quote.",
];

export function WhyAFlow() {
  return (
    <section className="py-24 md:py-32 bg-soft">
      <Container>
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, i) => (
            <Reveal as="li" key={stat.label} delay={i * 0.05}>
              <div className="rounded-2xl bg-white border border-border p-6 h-full">
                <p className="text-3xl md:text-4xl font-extrabold text-ink tracking-tight">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm font-semibold text-ink">{stat.label}</p>
                {stat.sub ? (
                  <p className="mt-0.5 text-xs text-muted">{stat.sub}</p>
                ) : null}
              </div>
            </Reveal>
          ))}
        </ul>

        <div className="mt-20 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <Reveal>
            <p className="text-xs font-bold text-primary uppercase tracking-[0.18em]">
              Why A Flow
            </p>
            <h2 className="mt-4 text-[32px] sm:text-[40px] md:text-[48px] font-extrabold leading-[1.05] tracking-[-0.025em] text-ink text-balance">
              Senior-only.
              <br />
              Outcome-obsessed.
            </h2>
            <p className="mt-5 text-lg text-muted leading-relaxed">
              We&apos;re small on purpose. Every project gets a senior team that owns the
              outcome, not a deck of bullet points.
            </p>
            <ul className="mt-8 space-y-4">
              {bullets.map((b) => (
                <li key={b} className="flex gap-3">
                  <span className="grid place-items-center w-6 h-6 rounded-full bg-primary-soft text-primary mt-0.5 shrink-0">
                    <Check size={13} strokeWidth={3} />
                  </span>
                  <p className="text-[15px] text-ink/85 leading-relaxed">{b}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <DashboardMockup />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
