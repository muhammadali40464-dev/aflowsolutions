import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How A Flow Solutions collects, uses, and protects your data.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy policy" description="Last updated: 1 May 2026." />
      <section className="py-16 md:py-24">
        <Container>
          <article className="prose-body max-w-3xl mx-auto space-y-8 text-[15px] text-ink/85 leading-relaxed">
            <p>
              A Flow Solutions (&ldquo;we&rdquo;, &ldquo;us&rdquo;) operates aflowsolutions.com.
              This page explains what data we collect, why, and how we protect it.
            </p>
            <Section title="Information we collect">
              We collect only what you give us — your name, email, company, and the message
              you send through our contact form. We also collect anonymized analytics on
              which pages people read.
            </Section>
            <Section title="How we use it">
              Contact submissions are read by a human and used only to reply to your enquiry.
              We don&apos;t sell, rent, or share your data with third parties for marketing.
            </Section>
            <Section title="Cookies">
              We use a single first-party cookie to remember your cookie preferences. We don&apos;t
              use third-party advertising cookies. See our{" "}
              <a className="font-semibold underline underline-offset-2" href="/cookies">
                cookies page
              </a>
              .
            </Section>
            <Section title="Data retention">
              Contact submissions are retained for 24 months and then deleted unless you become
              a client, in which case retention is governed by our MSA.
            </Section>
            <Section title="Your rights (GDPR / CCPA)">
              You can request access, correction, or deletion of your data at any time by
              emailing{" "}
              <a className="font-semibold underline underline-offset-2" href="mailto:legal@aflowsolutions.com">
                legal@aflowsolutions.com
              </a>
              .
            </Section>
            <Section title="Contact">
              For privacy questions reach{" "}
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
