import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";

export function FinalCTA() {
  return (
    <section className="relative py-24 md:py-32 bg-dark text-white overflow-hidden">
      <div
        className="absolute inset-0 opacity-90 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(29, 99, 237, 0.45), transparent 70%), radial-gradient(circle at 80% 20%, rgba(13, 183, 237, 0.30), transparent 60%), radial-gradient(circle at 20% 80%, rgba(13, 183, 237, 0.18), transparent 60%)",
        }}
      />
      <div
        className="absolute inset-0 bg-grid opacity-[0.07] pointer-events-none"
        aria-hidden="true"
      />

      <Container className="relative">
        <div className="max-w-2xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-white">
            <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
            Booking projects for Q3 2026
          </span>

          <h2 className="mt-6 text-display text-[40px] sm:text-[56px] md:text-[64px] text-white text-balance">
            Ready to ship your app?
          </h2>
          <p className="mt-5 text-lg md:text-xl text-white/75 leading-relaxed text-balance">
            Book a free 30-minute strategy call. We&apos;ll scope your idea, share a fixed quote, and map a timeline. No pitch.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center items-center">
            <Button href="/contact" variant="white" size="lg">
              Book a call
              <ArrowRight size={16} />
            </Button>
            <a
              href="mailto:hello@aflowsolutions.com"
              className="inline-flex items-center gap-2 h-12 px-5 rounded-[10px] text-white/85 hover:text-white text-[15px] font-semibold transition-colors"
            >
              <Mail size={16} />
              hello@aflowsolutions.com
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
