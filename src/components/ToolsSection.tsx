"use client";

import { useId, useRef, useState } from "react";
import { sections } from "@/content";
import { track } from "@/lib/analytics";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";
import dynamic from "next/dynamic";
import { ChargeableWeight } from "./tools/ChargeableWeight";

// Only the first tool ships with the page; the rest load when their tab opens.
const loading = () => <p className="text-muted">Loading tool…</p>;
const ContainerFit = dynamic(() => import("./tools/ContainerFit").then((m) => m.ContainerFit), { loading });
const Demurrage = dynamic(() => import("./tools/Demurrage").then((m) => m.Demurrage), { loading });
const Incoterms = dynamic(() => import("./tools/Incoterms").then((m) => m.Incoterms), { loading });
const Mirsal2Checklist = dynamic(() => import("./tools/Mirsal2Checklist").then((m) => m.Mirsal2Checklist), { loading });

const tools = [
  { id: "chargeable", label: "Chargeable weight", Comp: ChargeableWeight },
  { id: "cbm", label: "CBM & container fit", Comp: ContainerFit },
  { id: "demurrage", label: "Demurrage cost", Comp: Demurrage },
  { id: "incoterms", label: "Incoterms 2020", Comp: Incoterms },
  { id: "mirsal", label: "Mirsal 2 checklist", Comp: Mirsal2Checklist },
];

export function ToolsSection() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const base = useId();
  const Active = tools[active].Comp;

  function select(i: number, focus = false) {
    setActive(i);
    track("tool_open", { tool: tools[i].id });
    if (focus) tabs.current[i]?.focus();
  }

  function onKey(e: React.KeyboardEvent, i: number) {
    const last = tools.length - 1;
    const next = e.key === "ArrowRight" ? (i === last ? 0 : i + 1) : e.key === "ArrowLeft" ? (i === 0 ? last : i - 1) : e.key === "Home" ? 0 : e.key === "End" ? last : null;
    if (next === null) return;
    e.preventDefault();
    select(next, true);
  }

  return (
    <section id="tools" aria-labelledby="tools-title" className="section band divider">
      <div className="wrap">
        <Reveal>
          <SectionLabel {...sections.tools} />
          <h2 id="tools-title" className="h2">
            Tools I built
          </h2>
          <p className="mt-4 max-w-[42rem] text-muted">
            Small, practical freight tools, the same kind of thing I build to remove manual work. All results are
            illustrative estimates, not quotes.
          </p>
        </Reveal>
        <Reveal delay={0.08} className="card mt-10 overflow-hidden">

        <div className="flex items-center gap-3 border-b border-line bg-white/[0.015] px-4 py-3 sm:px-6">
          <span aria-hidden="true" className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
            <span className="h-2.5 w-2.5 rounded-full bg-accent/70" />
          </span>
          <span className="label truncate text-muted">Freight console · {tools[active].label}</span>
        </div>
        <div role="tablist" aria-label="Freight tools" className="flex gap-2 overflow-x-auto border-b border-line px-4 py-3 sm:flex-wrap sm:px-6">
          {tools.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`${base}-tab-${t.id}`}
              aria-selected={i === active}
              aria-controls={`${base}-panel`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => select(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={`min-h-11 shrink-0 rounded-full border px-4 text-[0.95rem] font-semibold transition-[background-color,border-color,color,transform] duration-200 active:scale-95 ${
                i === active ? "border-accent bg-accent text-accent-ink" : "border-line-strong text-ink hover:border-ink"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div
          role="tabpanel"
          id={`${base}-panel`}
          aria-labelledby={`${base}-tab-${tools[active].id}`}
          tabIndex={0}
          className="p-4 sm:p-7"
        >
          <div key={active} className="enter" style={{ "--rise": "10px" } as React.CSSProperties}>
            <Active />
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
