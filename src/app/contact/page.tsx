import type { Metadata } from "next";
import { Calendar, Clock, Mail, MessageSquare } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a free 30-minute strategy call. We'll scope your idea, share a fixed quote, and map a timeline.",
};

const promises = [
  { icon: Clock, text: "Response within 24 hours, weekdays." },
  { icon: Calendar, text: "Free 30-min strategy call before any quote." },
  { icon: MessageSquare, text: "A real human reads every message. No bots." },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us about your project."
        description="No sales calls, no pitch decks. A senior engineer or designer will read your message and reply within a day."
      />

      <section className="py-20 md:py-28">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div>
              <ContactForm />
            </div>
            <div className="lg:pl-8 lg:pt-2">
              <h2 className="text-2xl font-extrabold text-ink">What happens next</h2>
              <ul className="mt-6 space-y-4">
                {promises.map((p) => (
                  <li key={p.text} className="flex gap-3">
                    <span className="grid place-items-center w-9 h-9 rounded-[10px] bg-primary-soft text-primary shrink-0">
                      <p.icon size={16} strokeWidth={2.2} />
                    </span>
                    <p className="text-[15px] text-ink/85 leading-relaxed pt-1.5">{p.text}</p>
                  </li>
                ))}
              </ul>

              <div className="mt-10 rounded-2xl bg-soft border border-border p-6">
                <p className="text-xs font-bold text-primary uppercase tracking-[0.18em]">
                  Prefer email?
                </p>
                <a
                  href="mailto:hello@aflowsolutions.com"
                  className="mt-3 inline-flex items-center gap-2 text-lg font-bold text-ink hover:text-primary transition-colors"
                >
                  <Mail size={18} />
                  hello@aflowsolutions.com
                </a>
                <p className="mt-3 text-sm text-muted leading-relaxed">
                  For procurement, security, or DPA requests reach{" "}
                  <a
                    href="mailto:legal@aflowsolutions.com"
                    className="font-semibold text-ink underline underline-offset-2 hover:text-primary"
                  >
                    legal@aflowsolutions.com
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
