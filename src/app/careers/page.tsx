import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join a senior-only app development studio. Remote, asynchronous, four-day weeks.",
};

const roles = [
  { title: "Senior iOS Engineer", location: "Remote · EU / US", type: "Full-time" },
  { title: "Senior Android Engineer", location: "Remote · EU / US", type: "Full-time" },
  { title: "Senior Product Designer", location: "Remote · Worldwide", type: "Full-time" },
  { title: "Principal Backend Engineer", location: "Remote · EU", type: "Full-time" },
  { title: "Engineering Manager", location: "Remote · US", type: "Full-time" },
];

const perks = [
  "Four-day workweek by default",
  "Remote forever, async by design",
  "Top 10% of market salary",
  "$3,000 annual learning budget",
  "Equity in every engagement we own",
  "Real ownership, no busywork",
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Work on apps you'd actually use."
        description="A small senior team. Remote-first. Four-day weeks. We hire slowly — and we keep people."
      />

      <section className="py-20 md:py-28">
        <Container>
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold text-primary uppercase tracking-[0.18em]">Perks</p>
              <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-ink tracking-[-0.02em] leading-[1.1]">
                What you get.
              </h2>
              <ul className="mt-7 space-y-3">
                {perks.map((p) => (
                  <li key={p} className="flex items-center gap-2.5 text-[15px] text-ink/85">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-bold text-primary uppercase tracking-[0.18em]">Open roles</p>
              <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-ink tracking-[-0.02em] leading-[1.1]">
                Five seats open.
              </h2>
              <ul className="mt-7 divide-y divide-border border-t border-b border-border">
                {roles.map((r) => (
                  <li key={r.title}>
                    <Link
                      href={`/contact?role=${encodeURIComponent(r.title)}`}
                      className="group flex items-center justify-between gap-6 py-5 hover:bg-soft/50 -mx-2 px-2 rounded-md transition-colors"
                    >
                      <div>
                        <p className="text-lg font-bold text-ink">{r.title}</p>
                        <p className="mt-1 text-xs text-muted inline-flex items-center gap-1.5">
                          <MapPin size={12} />
                          {r.location} · {r.type}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary group-hover:gap-2 transition-all">
                        Apply <ArrowRight size={14} />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-sm text-muted">
                Don&apos;t see a fit but think we should know you?{" "}
                <a href="mailto:hiring@aflowsolutions.com" className="font-semibold text-ink underline underline-offset-4 hover:text-primary">
                  hiring@aflowsolutions.com
                </a>
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
