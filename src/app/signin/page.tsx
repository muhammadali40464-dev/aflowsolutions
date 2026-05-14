import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Client sign in",
  description: "Sign in to your A Flow Solutions client workspace.",
};

export default function SignInPage() {
  return (
    <section className="py-24 md:py-32 bg-soft min-h-[calc(100vh-200px)] grid place-items-center">
      <Container>
        <div className="max-w-md mx-auto">
          <div className="rounded-2xl bg-white border border-border p-8 md:p-10 shadow-soft">
            <p className="text-xs font-bold text-primary uppercase tracking-[0.18em]">
              Client portal
            </p>
            <h1 className="mt-3 text-3xl font-extrabold text-ink tracking-[-0.02em]">
              Sign in
            </h1>
            <p className="mt-2 text-muted">
              The client workspace launches Q3 2026. In the meantime, reach us directly.
            </p>

            <form className="mt-7 space-y-4" action="/contact">
              <div>
                <label htmlFor="signin-email" className="block text-sm font-semibold text-ink mb-1.5">
                  Email
                </label>
                <input
                  id="signin-email"
                  name="email"
                  type="email"
                  placeholder="you@company.com"
                  className="w-full h-11 rounded-[10px] border border-border bg-white px-4 text-sm text-ink placeholder:text-muted/60 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-colors"
                />
              </div>
              <Button type="submit" className="w-full">
                Continue <ArrowRight size={16} />
              </Button>
            </form>

            <div className="mt-7 pt-6 border-t border-border text-center">
              <p className="text-sm text-muted">
                Not a client yet?{" "}
                <Link href="/contact" className="font-semibold text-primary hover:underline underline-offset-4">
                  Book a call →
                </Link>
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
