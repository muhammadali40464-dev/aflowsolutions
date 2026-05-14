import Link from "next/link";
import { Container } from "./Container";
import { Logo } from "./Logo";

function LinkedinIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3v9zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .2V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z"/>
    </svg>
  );
}
function TwitterIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  );
}
function GithubIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.22c0 4.51 2.87 8.34 6.84 9.69.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.36-3.37-1.36-.45-1.18-1.1-1.49-1.1-1.49-.91-.63.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.56-1.13-4.56-5.04 0-1.11.39-2.02 1.03-2.74-.1-.26-.45-1.29.1-2.69 0 0 .84-.27 2.75 1.05A9.38 9.38 0 0112 6.92c.85 0 1.71.12 2.51.34 1.91-1.32 2.75-1.05 2.75-1.05.55 1.4.2 2.43.1 2.69.64.72 1.03 1.63 1.03 2.74 0 3.92-2.35 4.78-4.59 5.03.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.6.69.49C19.13 20.56 22 16.73 22 12.22 22 6.58 17.52 2 12 2z"/>
    </svg>
  );
}
function ClutchIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 16a6 6 0 116-6 6 6 0 01-6 6zm0-9.5A3.5 3.5 0 1015.5 12 3.5 3.5 0 0012 8.5z"/>
    </svg>
  );
}

const linkCols = [
  {
    title: "Services",
    links: [
      { label: "iOS apps", href: "/services#ios" },
      { label: "Android apps", href: "/services#android" },
      { label: "Cross-platform", href: "/services#cross-platform" },
      { label: "Web & SaaS", href: "/services#web" },
      { label: "Backend & APIs", href: "/services#backend" },
      { label: "Cloud & DevOps", href: "/services#cloud" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Work", href: "/work" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Pricing", href: "/#pricing" },
      { label: "FAQs", href: "/#faqs" },
      { label: "Careers", href: "/careers" },
    ],
  },
];

const socials = [
  { label: "LinkedIn", href: "https://linkedin.com/company/aflowsolutions", icon: LinkedinIcon },
  { label: "X / Twitter", href: "https://x.com/aflowsolutions", icon: TwitterIcon },
  { label: "GitHub", href: "https://github.com/aflowsolutions", icon: GithubIcon },
  { label: "Clutch", href: "https://clutch.co/profile/aflowsolutions", icon: ClutchIcon },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-white mt-auto">
      <Container className="py-16 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
          <div className="col-span-2">
            <Logo />
            <p className="mt-4 text-sm text-muted max-w-xs leading-relaxed">
              A senior-only app development studio. We ship iOS, Android, and web products for ambitious teams.
            </p>
          </div>
          {linkCols.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-bold text-ink uppercase tracking-wider mb-4">
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-muted hover:text-ink transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h4 className="text-xs font-bold text-ink uppercase tracking-wider mb-4">
              Connect
            </h4>
            <ul className="space-y-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors"
                  >
                    <s.icon size={14} />
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-muted">
            © 2026 A Flow Solutions. All rights reserved.
          </p>
          <div className="flex gap-5">
            <Link href="/privacy" className="text-xs text-muted hover:text-ink">Privacy</Link>
            <Link href="/terms" className="text-xs text-muted hover:text-ink">Terms</Link>
            <Link href="/cookies" className="text-xs text-muted hover:text-ink">Cookies</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
