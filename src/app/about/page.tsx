import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/sections/PageHero";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "About",
  description:
    "A Flow Solutions is a senior-only app development studio building iOS, Android, and web products that ship and scale.",
};

const values = [
  {
    title: "Senior or nothing",
    body: "Every project gets engineers with 5+ years shipping production apps. No junior offshoring, no sub-contracting, no exceptions.",
  },
  {
    title: "Outcomes over hours",
    body: "We don't bill by the hour. We bill by the launch — and we work alongside you until the metric we agreed on is moving.",
  },
  {
    title: "Tight feedback loops",
    body: "Weekly demos, Slack-first communication, and a staging build you can use every Friday. No surprise drops.",
  },
  {
    title: "Honest scope",
    body: "We say no to features that don't earn their keep. Fewer, sharper features ship; bloat doesn't.",
  },
];

const team = [
  { initials: "MK", name: "Maya Kovac", role: "Co-founder · Engineering", gradient: "from-[#1D63ED] to-[#0DB7ED]" },
  { initials: "RJ", name: "Ren Jovanović", role: "Co-founder · Design", gradient: "from-[#10B981] to-[#0DB7ED]" },
  { initials: "AP", name: "Arman Pillai", role: "Principal iOS", gradient: "from-[#F59E0B] to-[#EF4444]" },
  { initials: "TN", name: "Tomi Nakamura", role: "Principal Android", gradient: "from-[#8B5CF6] to-[#1D63ED]" },
  { initials: "CL", name: "Camille Laurent", role: "Principal Web", gradient: "from-[#EC4899] to-[#F59E0B]" },
  { initials: "SO", name: "Samir Otieno", role: "Principal Backend", gradient: "from-[#22D3EE] to-[#1D63ED]" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A small, senior, slightly opinionated team."
        description="We started A Flow Solutions in 2020 because we kept seeing great ideas die in long agency proposals and short offshore sprints. The fix was to do less, with better people, on a tighter loop."
      />

      <section className="py-20 md:py-28">
        <Container>
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold text-primary uppercase tracking-[0.18em]">Our principles</p>
              <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-ink tracking-[-0.02em] leading-[1.1]">
                Four things we don&apos;t budge on.
              </h2>
              <p className="mt-4 text-muted leading-relaxed">
                These aren&apos;t marketing copy. They&apos;re what we say no to engagements for.
              </p>
            </div>
            <ul className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
              {values.map((v, i) => (
                <li key={v.title} className="rounded-2xl bg-soft border border-border p-6">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary text-white font-bold text-sm">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-ink">{v.title}</h3>
                  <p className="mt-2 text-[15px] text-muted leading-relaxed">{v.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-28 bg-soft">
        <Container>
          <div className="max-w-2xl">
            <p className="text-xs font-bold text-primary uppercase tracking-[0.18em]">The team</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-ink tracking-[-0.02em] leading-[1.1]">
              People who&apos;ve been in the trenches.
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Combined we&apos;ve shipped Apple Design Award winners, Y Combinator launches, Series-A pivots, and our share of weekend hotfixes.
            </p>
          </div>
          <ul className="mt-14 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {team.map((p) => (
              <li key={p.initials} className="text-center">
                <span
                  className={`mx-auto block w-20 h-20 rounded-full bg-gradient-to-br ${p.gradient} grid place-items-center text-white font-extrabold text-xl`}
                  aria-hidden="true"
                >
                  {p.initials}
                </span>
                <p className="mt-3 text-sm font-bold text-ink">{p.name}</p>
                <p className="text-xs text-muted">{p.role}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <FinalCTA />
    </>
  );
}
