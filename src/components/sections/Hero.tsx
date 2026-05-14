"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { HeroMockup } from "./HeroMockup";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28 bg-gradient-hero">
      <div
        className="absolute inset-0 bg-grid opacity-[0.5] pointer-events-none mask-fade"
        aria-hidden="true"
        style={{
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 30%, black 30%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 30%, black 30%, transparent 80%)",
        }}
      />

      <Container className="relative">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-primary-soft px-3.5 py-1.5 text-xs font-semibold text-primary">
                <Sparkles size={13} strokeWidth={2.5} />
                <span className="font-medium">New</span>
                <span className="w-px h-3 bg-primary/30" />
                <span>We&apos;re booking projects for Q3 2026</span>
              </span>
            </motion.div>

            <motion.h1
              className="text-display mt-6 text-[44px] sm:text-[56px] lg:text-[68px] xl:text-[76px] text-balance"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
            >
              We build apps that{" "}
              <span className="relative inline-block">
                <span className="relative z-10 bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent">
                  ship
                </span>
              </span>
              {" "}— and scale.
            </motion.h1>

            <motion.p
              className="mt-6 text-lg md:text-xl text-muted max-w-[600px] leading-relaxed"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            >
              A Flow Solutions is a senior-only app development studio. We design,
              build, and launch iOS, Android, and web products for ambitious teams.
            </motion.p>

            <motion.div
              className="mt-8 flex flex-col sm:flex-row gap-3"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            >
              <Button href="/contact" size="lg">
                Book a free strategy call
                <ArrowRight size={16} />
              </Button>
              <Button href="/work" variant="ghost" size="lg">
                See our work
                <ArrowRight size={16} />
              </Button>
            </motion.div>

            <motion.div
              className="mt-10 flex flex-wrap items-center gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.25 }}
            >
              <div className="flex -space-x-2">
                {[
                  { from: "#1D63ED", to: "#0DB7ED", initials: "MK" },
                  { from: "#10B981", to: "#22D3EE", initials: "RJ" },
                  { from: "#F59E0B", to: "#EF4444", initials: "AP" },
                ].map((a) => (
                  <span
                    key={a.initials}
                    className="w-9 h-9 rounded-full border-2 border-white grid place-items-center text-[11px] font-bold text-white"
                    style={{
                      background: `linear-gradient(135deg, ${a.from}, ${a.to})`,
                    }}
                    aria-hidden="true"
                  >
                    {a.initials}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-1.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="fill-warning text-warning" />
                ))}
              </div>
              <p className="text-sm text-muted">
                <span className="font-semibold text-ink">5.0 on Clutch</span>
                <span className="mx-1.5 text-muted/40">·</span>
                <span className="font-semibold text-ink">50+ apps shipped</span>
              </p>
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <HeroMockup />
          </div>
        </div>
      </Container>
    </section>
  );
}
