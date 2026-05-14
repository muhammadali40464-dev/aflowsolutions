import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "Terms of service",
  description: "Terms of service for aflowsolutions.com.",
};

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of service" description="Last updated: 1 May 2026." />
      <section className="py-16 md:py-24">
        <Container>
          <article className="max-w-3xl mx-auto space-y-8 text-[15px] text-ink/85 leading-relaxed">
            <p>
              These terms govern your use of aflowsolutions.com. Engagements with A Flow
              Solutions are governed separately by a Master Services Agreement (MSA) and
              Statement of Work.
            </p>
            <Section title="Use of the site">
              You agree not to misuse this site or attempt to disrupt its operation. The
              content (copy, designs, code samples) is © A Flow Solutions unless otherwise
              noted.
            </Section>
            <Section title="No warranty">
              The site is provided &ldquo;as is&rdquo;. We don&apos;t warrant uninterrupted access,
              and we&apos;re not liable for any loss arising from your use of the site.
            </Section>
            <Section title="Engagements">
              Quoting, scope, payment, IP ownership, and confidentiality are governed by the
              MSA and Statement of Work signed before any engagement begins.
            </Section>
            <Section title="Governing law">
              These terms are governed by the laws of England &amp; Wales.
            </Section>
            <Section title="Contact">
              Questions? Email{" "}
              <a className="font-semibold underline underline-offset-2" href="mailto:legal@aflowsolutions.com">
                legal@aflowsolutions.com
              </a>
              .
            </Section>
          </article>
        </Container>
      </section>
    </>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-xl font-extrabold text-ink mb-3">{title}</h2>
      <p>{children}</p>
    </div>
  );
}
