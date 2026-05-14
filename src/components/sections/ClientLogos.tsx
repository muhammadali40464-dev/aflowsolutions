import { clients } from "@/data/clients";
import { ClientLogo } from "@/components/ui/ClientLogo";
import { Container } from "@/components/layout/Container";

export function ClientLogos() {
  const half = Math.ceil(clients.length / 2);
  const rowA = clients.slice(0, half);
  const rowB = clients.slice(half);

  return (
    <section className="py-16 md:py-20 bg-white border-y border-border" aria-label="Clients">
      <Container>
        <p className="text-center text-xs font-bold text-muted uppercase tracking-[0.22em] mb-10">
          Trusted by teams at
        </p>
      </Container>

      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent z-10" />

        <MarqueeRow logos={rowA} direction="forward" className="mb-6" />
        <MarqueeRow logos={rowB} direction="reverse" />
      </div>
    </section>
  );
}

function MarqueeRow({
  logos,
  direction,
  className,
}: {
  logos: typeof clients;
  direction: "forward" | "reverse";
  className?: string;
}) {
  const doubled = [...logos, ...logos];
  return (
    <div className={`group flex overflow-hidden ${className ?? ""}`}>
      <div
        className={`flex gap-12 shrink-0 px-6 ${
          direction === "forward" ? "animate-marquee" : "animate-marquee-reverse"
        } group-hover:[animation-play-state:paused]`}
      >
        {doubled.map((c, i) => (
          <ClientLogo
            key={`${c.name}-${i}`}
            client={c}
            className="text-xl text-muted hover:text-ink transition-colors"
          />
        ))}
      </div>
    </div>
  );
}
