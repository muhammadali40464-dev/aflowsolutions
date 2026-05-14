import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/sections/PageHero";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Blog",
  description: "Field notes on shipping apps — from a senior-only studio.",
};

const posts = [
  {
    slug: "what-we-mean-by-senior-only",
    date: "May 8, 2026",
    category: "Hiring",
    title: "What we actually mean by \"senior-only\"",
    excerpt: "A working definition of senior, why it matters, and what we screen for before anyone ships code.",
    readTime: "6 min read",
  },
  {
    slug: "react-native-vs-swiftui-2026",
    date: "Apr 22, 2026",
    category: "Engineering",
    title: "React Native vs SwiftUI in 2026 — when to pick which",
    excerpt: "Five questions we ask before recommending either stack, plus the trade-offs nobody talks about.",
    readTime: "9 min read",
  },
  {
    slug: "fixed-quote-without-bleeding",
    date: "Apr 3, 2026",
    category: "Operations",
    title: "How to give a fixed quote without bleeding margin",
    excerpt: "Our internal estimation rubric, change-order process, and why we still hit ~98% on-time delivery.",
    readTime: "7 min read",
  },
];

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Field notes from the studio."
        description="Engineering, design, and operations posts from the people doing the work."
      />
      <section className="py-20 md:py-28">
        <Container>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((p) => (
              <li key={p.slug}>
                <Card interactive className="h-full flex flex-col">
                  <p className="text-xs font-bold text-primary uppercase tracking-[0.18em]">
                    {p.category}
                  </p>
                  <h2 className="mt-3 text-lg font-extrabold text-ink leading-snug">
                    {p.title}
                  </h2>
                  <p className="mt-3 text-sm text-muted leading-relaxed flex-1">
                    {p.excerpt}
                  </p>
                  <p className="mt-5 text-xs text-muted">
                    {p.date} · {p.readTime}
                  </p>
                </Card>
              </li>
            ))}
          </ul>
          <p className="mt-12 text-center text-sm text-muted">
            More posts coming. Want to be notified?{" "}
            <a href="/contact" className="font-semibold text-ink underline underline-offset-4 hover:text-primary">
              Drop us a line
            </a>
            .
          </p>
        </Container>
      </section>
    </>
  );
}
