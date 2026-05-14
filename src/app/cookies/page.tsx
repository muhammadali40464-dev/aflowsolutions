import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "Cookies",
  description: "How aflowsolutions.com uses cookies.",
};

const cookies = [
  {
    name: "aflow_consent",
    purpose: "Stores your cookie preference (essential).",
    duration: "12 months",
  },
  {
    name: "aflow_session",
    purpose: "Maintains session state for client portal sign-in.",
    duration: "Session",
  },
];

export default function CookiesPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Cookies" description="Last updated: 1 May 2026." />
      <section className="py-16 md:py-24">
        <Container>
          <article className="max-w-3xl mx-auto space-y-8 text-[15px] text-ink/85 leading-relaxed">
            <p>
              We use the smallest set of cookies needed to operate aflowsolutions.com.
              No third-party advertising cookies, no cross-site tracking.
            </p>

            <div className="rounded-2xl border border-border overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-soft">
                  <tr className="text-left">
                    <th className="px-4 py-3 font-bold text-ink">Cookie</th>
                    <th className="px-4 py-3 font-bold text-ink">Purpose</th>
                    <th className="px-4 py-3 font-bold text-ink">Duration</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {cookies.map((c) => (
                    <tr key={c.name}>
                      <td className="px-4 py-3 font-mono text-xs text-ink">{c.name}</td>
                      <td className="px-4 py-3 text-muted">{c.purpose}</td>
                      <td className="px-4 py-3 text-muted">{c.duration}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p>
              You can disable cookies in your browser settings, though some features (like
              the client portal sign-in) require them.
            </p>
          </article>
        </Container>
      </section>
    </>
  );
}
