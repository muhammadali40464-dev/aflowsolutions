import { Package, Users, Zap, type LucideIcon } from "lucide-react";

export type EngagementModel = {
  id: string;
  title: string;
  tagline: string;
  bullets: string[];
  icon: LucideIcon;
  ctaLabel: string;
  ctaHref: string;
  featured?: boolean;
};

export const engagementModels: EngagementModel[] = [
  {
    id: "fixed",
    title: "Fixed-scope project",
    tagline: "Best for MVPs and well-defined launches.",
    bullets: [
      "Fixed price and fixed deadline",
      "Locked scope, weekly sprint demos",
      "Handover docs + 30-day warranty",
    ],
    icon: Package,
    ctaLabel: "Choose this",
    ctaHref: "/contact?model=fixed",
  },
  {
    id: "squad",
    title: "Dedicated app squad",
    tagline: "Best for funded teams shipping continuously.",
    bullets: [
      "Senior squad of 3–7 — designer, mobile, web, backend",
      "Embedded in your Slack and standups",
      "Roadmap reviewed every 2 weeks",
    ],
    icon: Users,
    ctaLabel: "Choose this",
    ctaHref: "/contact?model=squad",
    featured: true,
  },
  {
    id: "talent",
    title: "Talent on demand",
    tagline: "Best for plugging skill gaps fast.",
    bullets: [
      "Single senior engineer or designer",
      "Start within 1 week, no recruiter fees",
      "Pause or extend monthly",
    ],
    icon: Zap,
    ctaLabel: "Choose this",
    ctaHref: "/contact?model=talent",
  },
];
