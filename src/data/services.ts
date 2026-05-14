import {
  Smartphone,
  TabletSmartphone,
  Layers,
  Globe,
  Server,
  Cloud,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  id: string;
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  icon: LucideIcon;
  highlights: string[];
};

export const services: Service[] = [
  {
    id: "ios",
    slug: "ios",
    title: "iOS Apps",
    description: "Native Swift / SwiftUI apps that feel at home on iPhone and iPad.",
    longDescription:
      "Idiomatic SwiftUI and UIKit apps that respect Apple's design language, ship through TestFlight, and pass App Review the first time.",
    icon: Smartphone,
    highlights: ["SwiftUI & UIKit", "App Store submission", "StoreKit, HealthKit, ARKit"],
  },
  {
    id: "android",
    slug: "android",
    title: "Android Apps",
    description: "Kotlin & Jetpack Compose. Fast, accessible, Play Store ready.",
    longDescription:
      "Modern Android stacks with Kotlin, Jetpack Compose, and Material 3. Crash-free, accessible, and ready for the Play Console.",
    icon: TabletSmartphone,
    highlights: ["Kotlin + Compose", "Material 3", "Play Store optimization"],
  },
  {
    id: "cross-platform",
    slug: "cross-platform",
    title: "Cross-platform",
    description: "React Native and Flutter for teams that need one codebase.",
    longDescription:
      "Ship to iOS and Android from one codebase without the typical performance tax. Native modules where they matter.",
    icon: Layers,
    highlights: ["React Native", "Flutter", "Expo + EAS"],
  },
  {
    id: "web",
    slug: "web",
    title: "Web Apps & SaaS",
    description: "Next.js, React, and Node. Snappy frontends, scalable backends.",
    longDescription:
      "Modern web products built on Next.js and TypeScript. Fast Core Web Vitals, accessible by default, ready to scale.",
    icon: Globe,
    highlights: ["Next.js + React", "Edge rendering", "Stripe, Auth, RBAC"],
  },
  {
    id: "backend",
    slug: "backend",
    title: "Backend & APIs",
    description: "REST and GraphQL APIs, real-time, queues, payments, auth.",
    longDescription:
      "Typed APIs you can trust in production. Postgres, Redis, queues, real-time, and payments — built to operate.",
    icon: Server,
    highlights: ["Node + NestJS / Go", "Postgres + Redis", "Queues & realtime"],
  },
  {
    id: "cloud",
    slug: "cloud",
    title: "Cloud & DevOps",
    description: "AWS, GCP, Vercel. CI/CD, observability, zero-downtime deploys.",
    longDescription:
      "Production-grade infrastructure on AWS, GCP, and Vercel. CI/CD, observability, blue/green deploys, and on-call playbooks.",
    icon: Cloud,
    highlights: ["AWS + GCP + Vercel", "Terraform IaC", "Observability stack"],
  },
];
