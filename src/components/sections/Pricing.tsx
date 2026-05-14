import { Check } from "lucide-react";
import { pricingPlans } from "@/data/pricing";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32 bg-soft">
      <Container>
        <SectionHeading
          eyebrow="Pricing"
          title="Transparent pricing. No surprise invoices."
          description="A starting weekly rate based on team size and scope. Every quote is fixed, written, and tied to dates."
        />

        <ul className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {pricingPlans.map((plan, i) => (
            <Reveal as="li" key={plan.id} delay={i * 0.05}>
              <div
                className={cn(
                  "relative h-full rounded-2xl border p-7 flex flex-col transition-all",
                  plan.featured
                    ? "bg-white border-primary shadow-primary-glow scale-[1.02]"
                    : "bg-white border-border hover:border-ink/15",
                )}
              >
                {plan.featured ? (
                  <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 inline-flex items-center rounded-full bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                    Most popular
                  </span>
                ) : null}
                <h3 className="text-lg font-bold text-ink">{plan.name}</h3>
                <p className="mt-1 text-sm text-muted">{plan.description}</p>
                <p className="mt-6 text-4xl font-extrabold text-ink leading-none tracking-tight">
                  {plan.priceFrom}
                  {plan.cadence ? (
                    <span className="text-sm font-semibold text-muted ml-1">
                      {plan.cadence}
                    </span>
                  ) : null}
                </p>

                <ul className="mt-7 space-y-3 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex gap-3 text-[15px] text-ink/85">
                      <span className="grid place-items-center w-5 h-5 rounded-full bg-primary-soft text-primary mt-0.5 shrink-0">
                        <Check size={11} strokeWidth={3.5} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <Button
                  href={plan.ctaHref}
                  variant={plan.featured ? "primary" : "secondary"}
                  className="mt-7 w-full"
                >
                  {plan.ctaLabel}
                </Button>
              </div>
            </Reveal>
          ))}
        </ul>

        <p className="mt-10 text-center text-sm text-muted">
          Not sure which fits?{" "}
          <a href="/contact" className="font-semibold text-ink underline underline-offset-4 hover:text-primary">
            Book a free strategy call →
          </a>
        </p>
      </Container>
    </section>
  );
}
