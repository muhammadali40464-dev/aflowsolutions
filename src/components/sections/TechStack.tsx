"use client";

import { useState } from "react";
import { techCategories, type TechCategory } from "@/data/tech";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechLogo } from "@/components/ui/TechLogo";

export function TechStack() {
  const [active, setActive] = useState<TechCategory["id"]>("mobile");
  const activeCat = techCategories.find((c) => c.id === active) ?? techCategories[0];

  return (
    <section className="py-24 md:py-32 bg-soft">
      <Container>
        <SectionHeading
          eyebrow="Tech stack"
          title="The stack we master."
          description="Pragmatic, modern, and battle-tested. We pick the right tool for the job — not the trendy one."
        />

        {/* Tab strip */}
        <div className="mt-12 flex justify-center">
          <div
            className="inline-flex bg-white border border-border rounded-full p-1 gap-1"
            role="tablist"
            aria-label="Tech categories"
          >
            {techCategories.map((cat) => {
              const isActive = active === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`tech-panel-${cat.id}`}
                  id={`tech-tab-${cat.id}`}
                  onClick={() => setActive(cat.id)}
                  className={`px-4 sm:px-5 h-9 text-sm font-semibold rounded-full transition-all ${
                    isActive
                      ? "bg-ink text-white shadow-soft"
                      : "text-ink/70 hover:text-ink"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-muted">
          {activeCat.description}
        </p>

        <div
          id={`tech-panel-${activeCat.id}`}
          role="tabpanel"
          aria-labelledby={`tech-tab-${activeCat.id}`}
          className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3"
        >
          {activeCat.items.map((item) => (
            <TechLogo key={item.name} tech={item} />
          ))}
        </div>
      </Container>
    </section>
  );
}
