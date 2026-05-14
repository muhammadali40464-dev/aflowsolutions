import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";

export function Services() {
  return (
    <section id="services" className="py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="What we build"
          title="Full-stack app development, end to end."
          description="From the first wireframe to the App Store release — one team, one timeline, one bill."
        />

        <ul className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <Reveal as="li" key={service.id} delay={i * 0.05}>
                <Card interactive className="h-full">
                  <span className="grid place-items-center w-11 h-11 rounded-[12px] bg-primary-soft text-primary">
                    <Icon size={20} strokeWidth={2.2} />
                  </span>
                  <h3 className="mt-5 text-xl font-bold text-ink">{service.title}</h3>
                  <p className="mt-2 text-[15px] text-muted leading-relaxed">
                    {service.description}
                  </p>
                  <Link
                    href={`/services#${service.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5 transition-all"
                  >
                    Learn more
                    <ArrowRight size={14} />
                  </Link>
                </Card>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
