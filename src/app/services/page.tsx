import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { services } from "@/data/services";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Full-stack app development services. iOS, Android, cross-platform, web & SaaS, backend & APIs, cloud & DevOps.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What we build"
        title="App development, from first sketch to launch."
        description="One senior team handling design, mobile, web, backend, and ops. No coordinator-tax, no hand-offs to junior contractors."
      >
        <Button href="/contact" size="lg">
          Book a free strategy call <ArrowRight size={16} />
        </Button>
      </PageHero>

      <section className="py-20 md:py-28">
        <Container>
          <ul className="space-y-16 md:space-y-24">
            {services.map((service, i) => {
              const Icon = service.icon;
              const reverse = i % 2 === 1;
              return (
                <li
                  key={service.id}
                  id={service.slug}
                  className={`scroll-mt-24 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
                    reverse ? "lg:[&>div:first-child]:order-2" : ""
                  }`}
                >
                  <div>
                    <span className="grid place-items-center w-12 h-12 rounded-[14px] bg-primary-soft text-primary">
                      <Icon size={22} strokeWidth={2.2} />
                    </span>
                    <h2 className="mt-5 text-3xl md:text-4xl font-extrabold text-ink tracking-[-0.02em] leading-[1.1]">
                      {service.title}
                    </h2>
                    <p className="mt-4 text-lg text-muted leading-relaxed">
                      {service.longDescription}
                    </p>
                    <ul className="mt-6 space-y-2.5">
                      {service.highlights.map((h) => (
                        <li key={h} className="flex gap-2.5 text-[15px] text-ink/85">
                          <span className="grid place-items-center w-5 h-5 rounded-full bg-primary-soft text-primary mt-0.5 shrink-0">
                            <Check size={11} strokeWidth={3.5} />
                          </span>
                          {h}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/contact?service=${service.slug}`}
                      className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5 transition-all"
                    >
                      Discuss a {service.title.toLowerCase()} project
                      <ArrowRight size={14} />
                    </Link>
                  </div>

                  <div className="rounded-2xl bg-soft border border-border aspect-[4/3] grid place-items-center overflow-hidden relative">
                    <div className="absolute inset-0 opacity-50 bg-gradient-hero" aria-hidden="true" />
                    <div className="relative">
                      <span className="grid place-items-center w-24 h-24 rounded-[24px] bg-white shadow-elevated text-primary">
                        <Icon size={42} strokeWidth={1.8} />
                      </span>
                    </div>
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
