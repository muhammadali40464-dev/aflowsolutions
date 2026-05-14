import { clients } from "@/data/clients";
import { ClientLogo } from "@/components/ui/ClientLogo";
import { Container } from "@/components/layout/Container";

/**
 * Alternate-background static logo grid that breaks up the page between
 * case studies and testimonials. Same logos, different layout.
 */
export function LogoStrip() {
  // Show 12 in a 4-col x 3-row grid on desktop
  const sample = clients.slice(0, 12);

  return (
    <section className="py-20 md:py-24 bg-soft border-y border-border">
      <Container>
        <p className="text-center text-xs font-bold text-muted uppercase tracking-[0.22em] mb-10">
          Founders we&apos;ve shipped for
        </p>
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-6 items-center justify-items-center">
          {sample.map((c) => (
            <li key={c.name}>
              <ClientLogo client={c} className="text-lg text-muted hover:text-ink transition-colors" />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
