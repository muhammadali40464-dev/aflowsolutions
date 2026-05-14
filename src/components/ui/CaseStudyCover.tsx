import type { CaseStudy } from "@/data/caseStudies";

type Props = {
  caseStudy: CaseStudy;
};

/**
 * Stylized case-study cover composition. Renders a fake product UI tailored
 * to the case study type (phone / dashboard / map / chart) inside a colored
 * gradient block. Avoids the need for real PNG screenshots.
 */
export function CaseStudyCover({ caseStudy }: Props) {
  return (
    <div
      className={`relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br ${caseStudy.gradient}`}
    >
      <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_top_left,white,transparent_55%)]" />
      <div className="absolute inset-0 flex items-center justify-center p-8">
        {caseStudy.cover === "phone" && <PhoneCover />}
        {caseStudy.cover === "dashboard" && <DashboardCover />}
        {caseStudy.cover === "map" && <MapCover />}
        {caseStudy.cover === "chart" && <ChartCover />}
      </div>
      <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-sm px-3 py-1 text-[11px] font-semibold text-ink">
        {caseStudy.industry}
      </div>
    </div>
  );
}

function PhoneCover() {
  return (
    <div className="relative w-[140px] md:w-[160px] rotate-[-8deg]">
      <div className="rounded-[28px] bg-ink p-1.5 shadow-2xl">
        <div className="rounded-[22px] bg-white aspect-[9/19] relative overflow-hidden">
          <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-10 h-2.5 bg-ink rounded-full" />
          <div className="pt-7 px-3 space-y-2">
            <div className="h-3 w-20 bg-ink/80 rounded" />
            <div className="rounded-xl bg-gradient-to-br from-primary to-accent h-16" />
            <div className="space-y-1.5">
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <div className="w-5 h-5 rounded bg-primary-soft" />
                  <div className="flex-1 space-y-0.5">
                    <div className="h-1.5 w-full bg-ink/20 rounded" />
                    <div className="h-1.5 w-2/3 bg-ink/10 rounded" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DashboardCover() {
  return (
    <div className="w-full max-w-[320px] rotate-[-2deg]">
      <div className="rounded-lg bg-white shadow-2xl overflow-hidden">
        <div className="flex items-center gap-1 px-2.5 py-1.5 bg-soft border-b border-border">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF5F57]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#FEBC2E]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#28C840]" />
        </div>
        <div className="p-3 grid grid-cols-3 gap-1.5">
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-md border border-border p-1.5">
              <div className="h-1 w-6 bg-ink/20 rounded mb-1" />
              <div className="h-2 w-10 bg-ink/80 rounded" />
            </div>
          ))}
          <div className="col-span-3 rounded-md border border-border p-2 h-14 flex items-end gap-0.5">
            {[24, 30, 38, 34, 42, 50, 46, 58, 54, 64, 60, 72].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-sm bg-gradient-to-t from-primary/60 to-accent"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MapCover() {
  return (
    <div className="relative w-full max-w-[280px] rotate-[3deg]">
      <div className="rounded-2xl bg-white shadow-2xl p-3">
        <svg viewBox="0 0 200 130" className="w-full h-auto">
          <rect x="0" y="0" width="200" height="130" fill="#F6F8FB" rx="8" />
          {[...Array(8)].map((_, i) => (
            <line
              key={`h-${i}`}
              x1="0"
              x2="200"
              y1={i * 18}
              y2={i * 18}
              stroke="#E5EAF2"
              strokeWidth="1"
            />
          ))}
          {[...Array(11)].map((_, i) => (
            <line
              key={`v-${i}`}
              y1="0"
              y2="130"
              x1={i * 20}
              x2={i * 20}
              stroke="#E5EAF2"
              strokeWidth="1"
            />
          ))}
          <path
            d="M10 110 Q 60 60, 100 65 T 190 25"
            stroke="#1D63ED"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
          <circle cx="10" cy="110" r="5" fill="#1D63ED" />
          <circle cx="190" cy="25" r="5" fill="#0DB7ED" />
          <circle cx="100" cy="65" r="4" fill="#F59E0B" />
        </svg>
      </div>
    </div>
  );
}

function ChartCover() {
  return (
    <div className="w-full max-w-[300px] rotate-[-3deg]">
      <div className="rounded-xl bg-white shadow-2xl p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="h-2 w-20 bg-ink/30 rounded" />
          <div className="h-2 w-12 bg-success/40 rounded" />
        </div>
        <svg viewBox="0 0 300 80" className="w-full h-auto">
          <defs>
            <linearGradient id="cs-grad" x1="0" y1="0" x2="0" y2="80" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#1D63ED" stopOpacity="0.3" />
              <stop offset="1" stopColor="#1D63ED" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 60 L30 50 L60 55 L90 35 L120 40 L150 28 L180 32 L210 18 L240 22 L270 10 L300 14 L300 80 L0 80 Z"
            fill="url(#cs-grad)"
          />
          <path
            d="M0 60 L30 50 L60 55 L90 35 L120 40 L150 28 L180 32 L210 18 L240 22 L270 10 L300 14"
            stroke="#1D63ED"
            strokeWidth="2.5"
            fill="none"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}
