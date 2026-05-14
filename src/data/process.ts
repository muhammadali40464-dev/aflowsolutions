import {
  Compass,
  PenTool,
  Code2,
  TestTube2,
  Rocket,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
  tags: string[];
  icon: LucideIcon;
};

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    description:
      "We pressure-test the idea, interview users, and pin down the metric we're moving. No code yet — just the right plan.",
    tags: ["User research", "Workshops", "Roadmap"],
    icon: Compass,
  },
  {
    number: "02",
    title: "Design",
    description:
      "High-fidelity Figma prototypes you can click through and ship to users for feedback before a single line of code.",
    tags: ["Figma prototypes", "Design system", "UX writing"],
    icon: PenTool,
  },
  {
    number: "03",
    title: "Develop",
    description:
      "Senior engineers building in weekly sprints. You see real progress in your staging env every Friday.",
    tags: ["Weekly sprints", "Pair programming", "Code review"],
    icon: Code2,
  },
  {
    number: "04",
    title: "Test",
    description:
      "Automated unit, integration, and E2E suites. Manual QA on real devices. Performance and a11y baked in.",
    tags: ["E2E tests", "Real devices", "A11y audit"],
    icon: TestTube2,
  },
  {
    number: "05",
    title: "Launch",
    description:
      "App Store, Play Store, and production cutover handled. Monitoring and rollback paths set up before day one.",
    tags: ["App Store", "Play Store", "Zero-downtime"],
    icon: Rocket,
  },
  {
    number: "06",
    title: "Scale",
    description:
      "Post-launch we stay on as a retainer — shipping iterations, watching dashboards, paging if something breaks.",
    tags: ["Retainer", "Observability", "Growth"],
    icon: TrendingUp,
  },
];
