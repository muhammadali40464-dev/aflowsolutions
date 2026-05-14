import type { TechItem } from "@/data/tech";

type Props = {
  tech: TechItem;
};

/**
 * Tech stack tile — color-tinted square + label. The "initial" is a 2-char
 * abbreviation that stands in for a brand glyph.
 */
export function TechLogo({ tech }: Props) {
  return (
    <div className="group flex items-center gap-3 rounded-xl border border-border bg-white px-4 py-3 transition-all duration-200 hover:-translate-y-[2px] hover:border-ink/20 hover:shadow-soft">
      <span
        className="grid place-items-center w-9 h-9 rounded-lg shrink-0 text-white font-bold text-[11px] tracking-tight"
        style={{ backgroundColor: tech.color }}
        aria-hidden="true"
      >
        {tech.initial}
      </span>
      <span className="text-sm font-semibold text-ink">{tech.name}</span>
    </div>
  );
}
