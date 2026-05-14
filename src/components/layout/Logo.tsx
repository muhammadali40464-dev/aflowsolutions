import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = {
  href?: string;
  className?: string;
  variant?: "dark" | "light";
};

export function Logo({ href = "/", className, variant = "dark" }: Props) {
  const textColor = variant === "dark" ? "text-ink" : "text-white";
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2.5 font-bold tracking-tight",
        textColor,
        className,
      )}
      aria-label="A Flow Solutions home"
    >
      <span className="grid place-items-center">
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="logo-grad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#1D63ED" />
              <stop offset="1" stopColor="#0DB7ED" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="28" height="28" rx="8" fill="url(#logo-grad)" />
          <path
            d="M9 22V10h10M9 16h7"
            stroke="white"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="22.5" cy="20.5" r="2.5" fill="white" />
        </svg>
      </span>
      <span className="text-[17px] leading-none">
        A Flow <span className="font-extrabold">Solutions</span>
      </span>
    </Link>
  );
}
