import { processSteps } from "@/data/process";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Process() {
  return (
    <section id="process" className="py-24 md:py-32 bg-white">
      <Container>
        <SectionHeading
          eyebrow="Our process"
          title="The A Flow method."
          description="Six tight phases. No surprise meetings, no shifting goalposts — just a sequence that's shipped 50+ apps."
        />

        <div className="mt-16">
          {/* Connector line — desktop */}
          <div className="relative hidden lg:block mb-8">
            <div className="absolute left-[8%] right-[8%] top-1/2 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5">
            {processSteps.map((step, i) => {
              const Icon = step.icon;
              return (
                <Reveal as="li" key={step.number} delay={i * 0.05}>
                  <div className="rounded-2xl bg-white border border-border p-5 h-full hover:border-primary/30 hover:shadow-soft transition-all">
                    <div className="flex items-center justify-between mb-4">
                      <span className="grid place-items-center w-10 h-10 rounded-xl bg-primary-soft text-primary">
                        <Icon size={18} strokeWidth={2.2} />
                      </span>
                      <span className="text-xs font-bold text-muted/60 tabular-nums">
                        {step.number}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-ink">{step.title}</h3>
                    <p className="mt-2 text-[13px] text-muted leading-relaxed">
                      {step.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {step.tags.map((t) => (
                        <span
                          key={t}
                          className="inline-flex items-center rounded-full bg-soft border border-border px-2 py-0.5 text-[10px] font-semibold text-ink/70"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
