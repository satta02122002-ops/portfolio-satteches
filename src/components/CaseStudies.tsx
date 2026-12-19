import { caseStudies, sections, type CaseStudy } from "@/content";
import { FocusOrder } from "./HiringFocus";
import { PressStamp } from "./PressStamp";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

const steps = [
  { k: "problem", label: "Problem" },
  { k: "action", label: "Action" },
  { k: "result", label: "Result" },
] as const;

function CaseCard({ c, i }: { c: CaseStudy; i: number }) {
  return (
    <Reveal delay={0.08 * (i % 2)} className="h-full">
      <article className="card card-hover spot flex h-full flex-col overflow-hidden">
        <div className="flex items-center justify-between gap-3 border-b border-line bg-white/[0.015] px-6 py-3.5">
          <span className="label text-muted">Case {String(i + 1).padStart(2, "0")}</span>
          <PressStamp delay={0.1 + 0.05 * i}>{c.stamp}</PressStamp>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-display text-xl font-bold leading-snug tracking-tight text-balance sm:text-[1.4rem]">{c.title}</h3>
          <dl className="relative mt-5 space-y-4 border-l border-line pl-5 text-[0.95rem]">
            {steps.map((s) => (
              <div key={s.k} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[25px] top-1.5 h-2 w-2 rounded-full ring-4 ring-surface ${s.k === "result" ? "bg-ok" : "bg-accent"}`}
                />
                <dt className={`label ${s.k === "result" ? "text-ok" : "text-muted"}`}>{s.label}</dt>
                <dd className={`mt-1 ${s.k === "result" ? "font-semibold text-ink" : "text-ink/85"}`}>{c[s.k]}</dd>
              </div>
            ))}
          </dl>
          <ul aria-label="Tools used" className="mt-auto flex flex-wrap gap-2 pt-6">
            {c.tools.map((t) => (
              <li key={t} className="label rounded-full border border-line-strong px-2.5 py-1 text-muted">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </Reveal>
  );
}

export function CaseStudies({ items = caseStudies }: { items?: CaseStudy[] }) {
  return (
    <section id="cases" aria-labelledby="cases-title" className="section band divider">
      <div className="wrap">
        <Reveal>
          <SectionLabel {...sections.cases} />
          <h2 id="cases-title" className="h2">
            Problems solved, with the receipts.
          </h2>
        </Reveal>
        <FocusOrder
          className="mt-10 grid gap-5 md:grid-cols-2"
          items={items.map((c, i) => ({ key: c.id, pillars: c.pillars, node: <CaseCard c={c} i={i} /> }))}
        />
      </div>
    </section>
  );
}
