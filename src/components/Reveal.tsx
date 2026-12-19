"use client";

import { useReveal } from "@/lib/useReveal";

type Props = {
  children: React.ReactNode;
  as?: "div" | "li" | "section" | "article" | "span" | "ol" | "ul";
  className?: string;
  /** Seconds to wait before playing, for staggered groups. */
  delay?: number;
  /** Rise distance, e.g. "16px". */
  rise?: string;
  style?: React.CSSProperties;
};

/**
 * Fades and lifts its children in the first time they scroll into view.
 * Server HTML and reduced-motion visitors always get the final, visible state.
 */
export function Reveal({ children, as: Tag = "div", className = "", delay = 0, rise, style }: Props) {
  const [ref, state] = useReveal<HTMLElement>();
  const cls = state === "armed" ? "reveal-armed" : state === "shown" ? "reveal-shown" : "";
  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      className={`${className} ${cls}`.trim()}
      style={{ ...style, ...(rise ? ({ "--rise": rise } as React.CSSProperties) : {}), ...(state === "shown" && delay ? { animationDelay: `${delay}s` } : {}) }}
    >
      {children}
    </Tag>
  );
}
