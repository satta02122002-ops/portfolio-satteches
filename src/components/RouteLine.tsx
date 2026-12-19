"use client";

import { useEffect, useRef } from "react";

/**
 * Timeline spine: a faint track with an amber fill that follows the reader
 * down the list. Reduced-motion visitors see the full line straight away.
 */
export function RouteLine() {
  const track = useRef<HTMLSpanElement>(null);
  const fill = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const t = track.current;
    const f = fill.current;
    if (!t || !f) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      f.style.transform = "scaleY(1)";
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = t.getBoundingClientRect();
      const p = (window.innerHeight * 0.6 - r.top) / Math.max(1, r.height);
      f.style.transform = `scaleY(${Math.min(1, Math.max(0, p)).toFixed(4)})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <span ref={track} aria-hidden="true" className="absolute bottom-8 left-[15px] top-4 w-px bg-line-strong sm:left-[19px]">
      <span
        ref={fill}
        className="absolute inset-0 origin-top bg-gradient-to-b from-accent via-accent to-accent/40"
        style={{ transform: "scaleY(1)" }}
      />
    </span>
  );
}
