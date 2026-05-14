import { ArrowUpRight, Bell, Search, TrendingUp } from "lucide-react";

export function DashboardMockup() {
  return (
    <div className="relative">
      <span
        className="absolute -inset-12 bg-gradient-to-br from-primary/15 via-accent/10 to-transparent blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative rounded-2xl bg-white border border-border shadow-elevated overflow-hidden">
        {/* App bar */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-border bg-soft/60">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
          </div>
          <div className="flex items-center gap-2 text-muted text-xs">
            <Search size={12} />
            <span>aflow.app/dashboard</span>
          </div>
          <Bell size={14} className="text-muted" />
        </div>

        {/* Header */}
        <div className="px-6 pt-6 pb-4">
          <p className="text-[11px] font-bold text-muted uppercase tracking-wider">
            Pulse — Production
          </p>
          <h3 className="text-2xl font-extrabold text-ink mt-1">Release health</h3>
        </div>

        {/* Stats row */}
        <div className="px-6 grid grid-cols-3 gap-3">
          {[
            { label: "Crash-free users", value: "99.8%", delta: "+0.4pp", tone: "success" as const },
            { label: "P95 latency", value: "92ms", delta: "-18%", tone: "primary" as const },
            { label: "App rating", value: "4.9★", delta: "+0.2", tone: "accent" as const },
          ].map((s) => (
            <div key={s.label} className="rounded-xl border border-border p-3">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">
                {s.label}
              </p>
              <div className="mt-1.5 flex items-baseline justify-between">
                <p className="text-xl font-extrabold text-ink leading-none">{s.value}</p>
                <span
                  className={`text-[10px] font-bold ${
                    s.tone === "success"
                      ? "text-success"
                      : s.tone === "primary"
                        ? "text-primary"
                        : "text-accent"
                  }`}
                >
                  {s.delta}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Chart */}
        <div className="px-6 mt-5">
          <div className="rounded-xl border border-border p-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-[11px] font-semibold text-muted uppercase tracking-wide">
                  Sessions · Last 30 days
                </p>
                <p className="text-xl font-extrabold text-ink mt-0.5">
                  482,910 <span className="text-success text-xs font-bold">+24%</span>
                </p>
              </div>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success/10 text-success text-[11px] font-semibold">
                <TrendingUp size={11} /> Trending
              </span>
            </div>
            <svg viewBox="0 0 320 90" className="w-full h-20">
              <defs>
                <linearGradient id="dm-grad" x1="0" y1="0" x2="0" y2="90" gradientUnits="userSpaceOnUse">
                  <stop offset="0" stopColor="#1D63ED" stopOpacity="0.25" />
                  <stop offset="1" stopColor="#1D63ED" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0 70 L24 60 L48 65 L72 50 L96 55 L120 40 L144 45 L168 30 L192 35 L216 22 L240 26 L264 15 L288 20 L312 8 L320 12 L320 90 L0 90 Z"
                fill="url(#dm-grad)"
              />
              <path
                d="M0 70 L24 60 L48 65 L72 50 L96 55 L120 40 L144 45 L168 30 L192 35 L216 22 L240 26 L264 15 L288 20 L312 8 L320 12"
                stroke="#1D63ED"
                strokeWidth="2.5"
                fill="none"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Activity */}
        <div className="px-6 py-5">
          <div className="rounded-xl border border-border p-4 flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-primary-soft text-primary grid place-items-center">
              <ArrowUpRight size={16} strokeWidth={2.5} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-ink truncate">
                Build #428 promoted to production
              </p>
              <p className="text-xs text-muted">2 min ago · reviewed by Maya · zero rollbacks</p>
            </div>
          </div>
        </div>
      </div>

      {/* Annotation callouts */}
      <div className="hidden md:flex absolute -left-6 top-32 items-center gap-2 rounded-full bg-white border border-border shadow-soft pl-2 pr-3 py-1.5">
        <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
        <span className="text-[11px] font-semibold text-ink">All systems normal</span>
      </div>
      <div className="hidden md:flex absolute -right-4 bottom-24 items-center gap-2 rounded-full bg-primary text-white shadow-primary-glow pl-2 pr-3 py-1.5">
        <span className="text-[11px] font-semibold">Shipped on time</span>
      </div>
    </div>
  );
}
