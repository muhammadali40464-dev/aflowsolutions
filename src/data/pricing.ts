export type PricingPlan = {
  id: string;
  name: string;
  priceFrom: string;
  cadence: string;
  description: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
  featured?: boolean;
};

export const pricingPlans: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    priceFrom: "from $4,800",
    cadence: "/week",
    description: "A senior engineer + designer working on a focused build.",
    features: [
      "1 senior engineer + part-time designer",
      "Weekly sprint demos",
      "Slack + Linear access",
      "30-day post-launch support",
    ],
    ctaLabel: "Get a quote",
    ctaHref: "/contact?plan=starter",
  },
  {
    id: "growth",
    name: "Growth",
    priceFrom: "from $12,500",
    cadence: "/week",
    description: "Cross-functional squad shipping continuously.",
    features: [
      "3-engineer squad + designer + PM",
      "Embedded in your standups",
      "Roadmap & OKR alignment",
      "On-call rotation included",
      "Quarterly executive reviews",
    ],
    ctaLabel: "Get a quote",
    ctaHref: "/contact?plan=growth",
    featured: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    priceFrom: "Custom",
    cadence: "",
    description: "Multi-team programs with SLAs and procurement support.",
    features: [
      "Multiple squads in parallel",
      "Custom SLAs and DPA",
      "Dedicated tech lead + account director",
      "SOC 2 evidence on request",
      "Compliance-friendly invoicing",
    ],
    ctaLabel: "Talk to sales",
    ctaHref: "/contact?plan=enterprise",
  },
];
