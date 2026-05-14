"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { faqs } from "@/data/faqs";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faqs" className="py-24 md:py-32 bg-white">
      <Container>
        <SectionHeading
          eyebrow="FAQ"
          title="Questions, answered."
          description="Common things teams ask before kicking off a project."
        />

        <ul className="mt-14 max-w-3xl mx-auto divide-y divide-border border-t border-b border-border">
          {faqs.map((f, i) => {
            const open = openIdx === i;
            return (
              <li key={f.q}>
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenIdx(open ? null : i)}
                  className="w-full flex items-center justify-between gap-6 py-6 text-left group"
                >
                  <span className="text-base md:text-lg font-bold text-ink">{f.q}</span>
                  <span
                    className={`grid place-items-center w-9 h-9 rounded-full border border-border text-ink shrink-0 transition-transform ${
                      open ? "rotate-45 bg-primary text-white border-primary" : "group-hover:border-ink/30"
                    }`}
                  >
                    <Plus size={16} />
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-[max-height,opacity] duration-300 ease-out ${
                    open ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="pb-6 pr-12 text-[15px] text-muted leading-relaxed">{f.a}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
