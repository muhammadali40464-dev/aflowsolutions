import type { Client } from "@/data/clients";

type Props = {
  client: Client;
  className?: string;
};

/**
 * Stylized wordmark glyph for placeholder client logos.
 * Six variants give the marquee variety without requiring real brand SVGs.
 */
export function ClientLogo({ client, className }: Props) {
  const { name, variant } = client;
  switch (variant) {
    case "dot":
      return (
        <span className={cls(className)}>
          <span className="w-2 h-2 rounded-full bg-current mr-2" aria-hidden="true" />
          {name}
        </span>
      );
    case "monogram":
      return (
        <span className={cls(className)}>
          <span
            className="w-7 h-7 rounded-md bg-current/15 grid place-items-center mr-2 text-current"
            aria-hidden="true"
          >
            <span className="text-[11px] font-extrabold">{name.slice(0, 2)}</span>
          </span>
          {name}
        </span>
      );
    case "bracket":
      return (
        <span className={cls(className)}>
          <span className="font-mono text-current/60 mr-1" aria-hidden="true">[</span>
          {name}
          <span className="font-mono text-current/60 ml-1" aria-hidden="true">]</span>
        </span>
      );
    case "slash":
      return (
        <span className={cls(className)}>
          <span className="font-mono text-current/60 mr-1.5" aria-hidden="true">{"//"}</span>
          {name}
        </span>
      );
    case "arrow":
      return (
        <span className={cls(className)}>
          {name}
          <span className="ml-1 text-current/60" aria-hidden="true">→</span>
        </span>
      );
    case "wordmark":
    default:
      return <span className={cls(className)}>{name}</span>;
  }
}

function cls(extra?: string) {
  return [
    "inline-flex items-center font-extrabold tracking-tight whitespace-nowrap select-none",
    extra ?? "",
  ]
    .filter(Boolean)
    .join(" ");
}
