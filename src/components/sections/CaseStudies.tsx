import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { caseStudies } from "@/data/caseStudies";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { CaseStudyCover } from "@/components/ui/CaseStudyCover";

export function CaseStudies() {
  return (
    <section id="work" className="py-24 md:py-32">
      <Container>
        <div className="flex items-end justify-between gap-8 flex-wrap">
          <SectionHeading
            align="left"
            eyebrow="Selected work"
            title="Apps we've shipped."
            description="A few we can talk about. Many more we can't."
            className="mx-0"
          />
          <Link
            href="/work"
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5 transition-all"
          >
            View all work
            <ArrowUpRight size={14} />
          </Link>
        </div>

        <ul className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {caseStudies.map((cs, i) => (
            <Reveal as="li" key={cs.slug} delay={i * 0.05}>
              <Link
                href={`/work#${cs.slug}`}
                className="group block rounded-2xl bg-white border border-border overflow-hidden hover:shadow-elevated hover:-translate-y-1 hover:border-ink/15 transition-all duration-300"
              >
                <CaseStudyCover caseStudy={cs} />
                <div className="p-6">
                  <p className="text-xs font-bold text-muted uppercase tracking-wider">
                    {cs.industry}
                  </p>
                  <h3 className="mt-2 text-xl md:text-2xl font-extrabold text-ink leading-snug">
                    {cs.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">
                    {cs.description}
                  </p>
                  <div className="mt-5 flex items-center justify-between">
                    <p className="text-sm font-bold text-primary">{cs.oneLineResult}</p>
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-ink group-hover:text-primary transition-colors">
                      Read case study
                      <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
