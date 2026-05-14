"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isHover, setIsHover] = useState(false);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((i: number) => emblaApi?.scrollTo(i), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi || isHover) return;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;
    const id = setInterval(() => emblaApi.scrollNext(), 6000);
    return () => clearInterval(id);
  }, [emblaApi, isHover]);

  return (
    <section className="py-24 md:py-32 bg-white">
      <Container>
        <SectionHeading
          eyebrow="Testimonials"
          title="What founders say about working with us."
        />

        <div
          className="mt-14 relative"
          onMouseEnter={() => setIsHover(true)}
          onMouseLeave={() => setIsHover(false)}
        >
          <div ref={emblaRef} className="overflow-hidden">
            <ul className="flex">
              {testimonials.map((t) => (
                <li key={t.id} className="flex-[0_0_100%] min-w-0 px-2">
                  <figure className="rounded-3xl bg-soft border border-border p-8 md:p-12 lg:p-14 max-w-4xl mx-auto">
                    <Quote
                      className="text-primary/40 mb-6"
                      size={40}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <blockquote className="text-xl md:text-[26px] lg:text-[30px] font-bold text-ink leading-[1.3] tracking-[-0.01em]">
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                    <figcaption className="mt-8 flex items-center gap-4">
                      <span
                        className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.gradient} grid place-items-center text-white font-bold text-sm shrink-0`}
                        aria-hidden="true"
                      >
                        {t.initials}
                      </span>
                      <div>
                        <p className="text-sm font-bold text-ink">{t.author}</p>
                        <p className="text-xs text-muted">
                          {t.role} · <span className="font-semibold text-ink/80">{t.company}</span>
                        </p>
                      </div>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>

          {/* Controls */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={scrollPrev}
              aria-label="Previous testimonial"
              className="grid place-items-center w-10 h-10 rounded-full bg-white border border-border text-ink hover:border-ink/30 hover:bg-soft transition-colors"
            >
              <ArrowLeft size={16} />
            </button>
            <div className="flex gap-1.5" role="tablist" aria-label="Select testimonial">
              {testimonials.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedIndex === i}
                  aria-label={`Show testimonial ${i + 1}`}
                  onClick={() => scrollTo(i)}
                  className={`h-2 rounded-full transition-all ${
                    selectedIndex === i ? "w-8 bg-primary" : "w-2 bg-border hover:bg-muted/50"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={scrollNext}
              aria-label="Next testimonial"
              className="grid place-items-center w-10 h-10 rounded-full bg-white border border-border text-ink hover:border-ink/30 hover:bg-soft transition-colors"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
