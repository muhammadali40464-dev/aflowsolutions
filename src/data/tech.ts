export type TechItem = {
  name: string;
  color: string;
  initial: string;
};

export type TechCategory = {
  id: "mobile" | "web" | "backend" | "cloud";
  label: string;
  description: string;
  items: TechItem[];
};

export const techCategories: TechCategory[] = [
  {
    id: "mobile",
    label: "Mobile",
    description: "Native and cross-platform stacks for iOS and Android.",
    items: [
      { name: "Swift", color: "#F05138", initial: "Sw" },
      { name: "SwiftUI", color: "#1A6BE7", initial: "Su" },
      { name: "Kotlin", color: "#7F52FF", initial: "Kt" },
      { name: "Jetpack Compose", color: "#3DDC84", initial: "Jc" },
      { name: "React Native", color: "#61DAFB", initial: "Rn" },
      { name: "Flutter", color: "#0468D7", initial: "Fl" },
      { name: "Expo", color: "#000000", initial: "Ex" },
      { name: "TestFlight", color: "#1D63ED", initial: "Tf" },
      { name: "Firebase", color: "#FFCA28", initial: "Fb" },
      { name: "Sentry", color: "#362D59", initial: "Se" },
    ],
  },
  {
    id: "web",
    label: "Web",
    description: "Modern web stacks that hit Core Web Vitals out of the box.",
    items: [
      { name: "Next.js", color: "#000000", initial: "Nx" },
      { name: "React", color: "#61DAFB", initial: "Re" },
      { name: "TypeScript", color: "#3178C6", initial: "Ts" },
      { name: "Tailwind", color: "#06B6D4", initial: "Tw" },
      { name: "Astro", color: "#FF5D01", initial: "As" },
      { name: "Remix", color: "#121212", initial: "Rx" },
      { name: "Vite", color: "#646CFF", initial: "Vt" },
      { name: "Storybook", color: "#FF4785", initial: "Sb" },
      { name: "Playwright", color: "#2EAD33", initial: "Pw" },
      { name: "Framer Motion", color: "#0055FF", initial: "Fm" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    description: "Typed APIs, queues, and databases you can trust in production.",
    items: [
      { name: "Node.js", color: "#5FA04E", initial: "No" },
      { name: "NestJS", color: "#E0234E", initial: "Ne" },
      { name: "Go", color: "#00ADD8", initial: "Go" },
      { name: "Postgres", color: "#336791", initial: "Pg" },
      { name: "Redis", color: "#DC382D", initial: "Rd" },
      { name: "Prisma", color: "#2D3748", initial: "Pr" },
      { name: "GraphQL", color: "#E10098", initial: "Gq" },
      { name: "Kafka", color: "#231F20", initial: "Kf" },
      { name: "Stripe", color: "#635BFF", initial: "St" },
      { name: "Auth0", color: "#EB5424", initial: "A0" },
    ],
  },
  {
    id: "cloud",
    label: "Cloud",
    description: "Production-grade infrastructure with observability built in.",
    items: [
      { name: "AWS", color: "#FF9900", initial: "Aw" },
      { name: "GCP", color: "#4285F4", initial: "Gc" },
      { name: "Vercel", color: "#000000", initial: "Vc" },
      { name: "Docker", color: "#2496ED", initial: "Dk" },
      { name: "Kubernetes", color: "#326CE5", initial: "K8" },
      { name: "Terraform", color: "#7B42BC", initial: "Tf" },
      { name: "GitHub Actions", color: "#2088FF", initial: "Gh" },
      { name: "Datadog", color: "#632CA6", initial: "Dd" },
      { name: "Cloudflare", color: "#F38020", initial: "Cf" },
      { name: "PagerDuty", color: "#06AC38", initial: "Pd" },
    ],
  },
];
