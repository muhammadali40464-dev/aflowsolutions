"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, BarChart3, Check, TrendingUp, Users, Zap } from "lucide-react";

export function HeroMockup() {
  return (
    <motion.div
      className="relative w-full max-w-[560px] mx-auto"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
    >
      <div className="absolute -inset-20 bg-gradient-hero pointer-events-none" aria-hidden="true" />

      <div className="relative">
        {/* Dashboard / laptop card — back layer */}
        <motion.div
          className="relative rounded-[14px] bg-white shadow-elevated border border-border overflow-hidden"
          style={{ transform: "perspective(1200px) rotateY(-6deg) rotateX(4deg)" }}
          initial={{ rotate: -1 }}
          animate={{ rotate: [-1, 1, -1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Window chrome */}
          <div className="flex items-center gap-1.5 px-4 py-3 bg-soft border-b border-border">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
            <div className="ml-3 h-5 w-44 rounded bg-white border border-border" />
          </div>

          {/* Dashboard content */}
          <div className="p-5 grid grid-cols-3 gap-3 bg-white">
            <StatTile label="Active users" value="48.2k" delta="+12.4%" tone="primary" icon={<Users size={14} />} />
            <StatTile label="Crash rate" value="0.2%" delta="-94%" tone="success" icon={<TrendingUp size={14} />} />
            <StatTile label="App rating" value="4.9★" delta="+0.3" tone="accent" icon={<Zap size={14} />} />

            {/* Chart card */}
            <div className="col-span-3 rounded-xl border border-border p-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-[11px] font-medium text-muted uppercase tracking-wide">Sessions · Last 30 days</p>
                  <p className="text-lg font-bold text-ink mt-0.5">+182% MoM</p>
                </div>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success/10 text-success text-[11px] font-semibold">
                  <BarChart3 size={11} /> Live
                </span>
              </div>
              <MiniChart />
            </div>

            {/* Activity row */}
            <div className="col-span-3 rounded-xl border border-border p-3 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary-soft text-primary grid place-items-center">
                <Check size={14} strokeWidth={3} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-semibold text-ink truncate">v2.4.0 shipped to App Store</p>
                <p className="text-[11px] text-muted">2 min ago · reviewed by Maya</p>
              </div>
              <ArrowUpRight size={14} className="text-muted" />
            </div>
          </div>
        </motion.div>

        {/* Phone mockup — front layer, overlapping */}
        <motion.div
          className="absolute -bottom-12 -right-6 sm:-right-10 w-[180px] sm:w-[210px]"
          initial={{ y: 0 }}
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <div
            className="rounded-[36px] bg-ink p-2 shadow-elevated"
            style={{ transform: "rotate(6deg)" }}
          >
            <div className="rounded-[28px] bg-white overflow-hidden aspect-[9/19] relative">
              {/* Status bar */}
              <div className="flex items-center justify-between px-5 pt-4 pb-2 text-[10px] font-semibold text-ink">
                <span>9:41</span>
                <span className="w-12 h-3 rounded-full bg-ink/10" />
              </div>
              {/* Notch */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-4 bg-ink rounded-full" />

              <div className="px-4 pt-3 pb-5 space-y-3">
                <div>
                  <p className="text-[9px] font-semibold text-muted uppercase tracking-wider">Today</p>
                  <p className="text-base font-extrabold text-ink leading-tight">Welcome back, Alex</p>
                </div>

                {/* Hero card */}
                <div className="rounded-2xl bg-gradient-to-br from-primary to-accent p-3 text-white">
                  <p className="text-[9px] font-medium opacity-90">Daily streak</p>
                  <p className="text-2xl font-extrabold leading-none mt-1">14 days</p>
                  <div className="mt-2 flex gap-1">
                    {[...Array(7)].map((_, i) => (
                      <span
                        key={i}
                        className={`flex-1 h-1.5 rounded-full ${i < 5 ? "bg-white" : "bg-white/30"}`}
                      />
                    ))}
                  </div>
                </div>

                {/* List rows */}
                {[
                  { t: "Morning workout", s: "32 min · Cardio" },
                  { t: "Hydration", s: "1.8 / 2.5 L" },
                  { t: "Sleep score", s: "84 · Restful" },
                ].map((row) => (
                  <div key={row.t} className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-primary-soft text-primary grid place-items-center">
                      <Check size={12} strokeWidth={3} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] font-semibold text-ink truncate">{row.t}</p>
                      <p className="text-[9px] text-muted">{row.s}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function StatTile({
  label,
  value,
  delta,
  tone,
  icon,
}: {
  label: string;
  value: string;
  delta: string;
  tone: "primary" | "success" | "accent";
  icon: React.ReactNode;
}) {
  const toneMap = {
    primary: "bg-primary-soft text-primary",
    success: "bg-success/10 text-success",
    accent: "bg-accent/10 text-accent",
  };
  return (
    <div className="rounded-xl border border-border p-3">
      <div className="flex items-center justify-between mb-2">
        <span className={`w-6 h-6 rounded-md grid place-items-center ${toneMap[tone]}`}>
          {icon}
        </span>
        <span className="text-[10px] font-semibold text-success">{delta}</span>
      </div>
      <p className="text-[10px] text-muted font-medium uppercase tracking-wide">{label}</p>
      <p className="text-base font-bold text-ink leading-tight mt-0.5">{value}</p>
    </div>
  );
}

function MiniChart() {
  const points = [22, 28, 24, 36, 30, 42, 38, 50, 46, 58, 52, 64];
  const max = Math.max(...points);
  return (
    <div className="h-16 flex items-end gap-1">
      {points.map((p, i) => (
        <div
          key={i}
          className="flex-1 rounded-sm bg-gradient-to-t from-primary/60 to-accent"
          style={{ height: `${(p / max) * 100}%` }}
        />
      ))}
    </div>
  );
}
