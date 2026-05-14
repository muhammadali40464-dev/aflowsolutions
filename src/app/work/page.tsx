import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { caseStudies } from "@/data/caseStudies";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/sections/PageHero";
import { CaseStudyCover } from "@/components/ui/CaseStudyCover";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected case studies — iOS, Android, and web products we've designed, built, and shipped for ambitious teams.",
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Selected work"
        title="Apps we've designed, built, and shipped."
        description="A snapshot of recent launches. Many more we can't talk about under NDA — happy to share over a call."
      />

      <section className="py-20 md:py-28">
        <Container>
          <ul className="space-y-12 md:space-y-20">
            {caseStudies.map((cs, i) => {
              const reverse = i % 2 === 1;
              return (
                <li
                  key={cs.slug}
                  id={cs.slug}
                  className={`scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
                    reverse ? "lg:[&>div:first-child]:order-2" : ""
                  }`}
                >
                  <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-border shadow-soft">
                    <CaseStudyCover caseStudy={cs} />
                  </div>
                  <div className="lg:col-span-6">
                    <p className="text-xs font-bold text-primary uppercase tracking-[0.18em]">
                      {cs.industry}
                    </p>
                    <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-ink tracking-[-0.02em] leading-[1.1]">
                      {cs.title}
                    </h2>
                    <p className="mt-4 text-lg text-muted leading-relaxed">{cs.description}</p>
                    <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary-soft px-3.5 py-1.5 text-sm font-bold text-primary">
                      {cs.oneLineResult}
                    </p>
                    <ul className="mt-8 grid grid-cols-3 gap-3">
                      {cs.metrics.map((m) => (
                        <li key={m.label} className="rounded-xl border border-border p-4">
                          <p className="text-2xl font-extrabold text-ink leading-none tracking-tight">
                            {m.value}
                          </p>
                          <p className="mt-1 text-[11px] font-semibold text-muted uppercase tracking-wide">
                            {m.label}
                          </p>
                        </li>
                      ))}
                    </ul>
                    <a
                      href={`/contact?case=${cs.slug}`}
                      className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-primary transition-colors"
                    >
                      Want a similar project? Let&apos;s chat
                      <ArrowUpRight size={14} />
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>
      <FinalCTA />
    </>
  );
}
