export type CaseStudy = {
  slug: string;
  industry: string;
  title: string;
  oneLineResult: string;
  description: string;
  metrics: { label: string; value: string }[];
  gradient: string;
  cover: "phone" | "dashboard" | "map" | "chart";
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "pulse",
    industry: "Health & Fitness",
    title: "Pulse — Fitness coaching iOS app",
    oneLineResult: "+180% retention in 90 days",
    description:
      "Native SwiftUI app with HealthKit integration, AI coaching, and an Apple Watch companion. Re-architected from a React Native prototype.",
    metrics: [
      { label: "Retention", value: "+180%" },
      { label: "App Store rating", value: "4.9★" },
      { label: "Shipped in", value: "7 weeks" },
    ],
    gradient: "from-[#1D63ED] to-[#0DB7ED]",
    cover: "phone",
  },
  {
    slug: "ledger",
    industry: "Fintech / SaaS",
    title: "Ledger — Accounting SaaS",
    oneLineResult: "50,000+ teams onboarded",
    description:
      "Next.js dashboard, Node + Postgres backend, real-time reconciliation. Replatformed off legacy Rails monolith.",
    metrics: [
      { label: "Teams onboarded", value: "50k+" },
      { label: "API p95", value: "120ms" },
      { label: "Uptime", value: "99.99%" },
    ],
    gradient: "from-[#10B981] to-[#0DB7ED]",
    cover: "dashboard",
  },
  {
    slug: "wayfinder",
    industry: "Travel Marketplace",
    title: "Wayfinder — Travel marketplace",
    oneLineResult: "4.9★ on the App Store",
    description:
      "Cross-platform Flutter app + Next.js partner portal. Real-time inventory, payments, and 11 currencies.",
    metrics: [
      { label: "App Store rating", value: "4.9★" },
      { label: "Bookings / week", value: "42k" },
      { label: "Markets", value: "11" },
    ],
    gradient: "from-[#F59E0B] to-[#EF4444]",
    cover: "map",
  },
  {
    slug: "meditrack",
    industry: "Healthcare",
    title: "MediTrack — Patient adherence",
    oneLineResult: "60% faster diagnoses",
    description:
      "HIPAA-compliant React Native app + clinician dashboard. Push reminders, charting, secure messaging.",
    metrics: [
      { label: "Faster diagnoses", value: "60%" },
      { label: "Active clinicians", value: "8,400" },
      { label: "MAU", value: "240k" },
    ],
    gradient: "from-[#8B5CF6] to-[#1D63ED]",
    cover: "chart",
  },
];
