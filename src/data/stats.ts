export type Stat = {
  value: string;
  label: string;
  sub?: string;
};

export const stats: Stat[] = [
  { value: "50+", label: "Apps shipped", sub: "iOS, Android, web" },
  { value: "98%", label: "On-time delivery", sub: "across 4 years" },
  { value: "5.0★", label: "Average rating", sub: "on Clutch" },
  { value: "24h", label: "Avg response time", sub: "weekdays" },
];
