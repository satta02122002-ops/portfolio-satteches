import { proof, sections, type Proof } from "@/content";
import { Counter } from "./Counter";
import { FocusOrder, HiringForSelector } from "./HiringFocus";
import { PressStamp } from "./PressStamp";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

export function ProofCard({ p, i }: { p: Proof; i: number }) {
  return (
    <Reveal delay={0.06 * i} className="h-full">
      <div data-tilt className="card card-hover spot flex h-full flex-col justify-between gap-6 p-6 will-change-transform">
        <div className="flex items-start justify-between gap-3">
          <p
            className={`whitespace-nowrap font-display font-extrabold leading-none tracking-tight text-accent ${
              p.display.length > 8 ? "text-[1.75rem] lg:text-[2rem]" : "text-[2.4rem] lg:text-[2.75rem]"
            }`}
          >
            {p.to === null ? p.display : <Counter to={p.to} decimals={p.decimals} prefix={p.prefix} suffix={p.suffix} duration={1200} />}
          </p>
          <PressStamp delay={0.2 + i * 0.06}>{p.stamp}</PressStamp>
        </div>
        <div>
          <span aria-hidden="true" className="mb-4 block h-px w-full bg-gradient-to-r from-accent/40 via-line to-transparent" />
          <p className="text-[0.95rem] leading-relaxed text-muted">{p.label}</p>
        </div>
      </div>
    </Reveal>
  );
}

export function ProofStrip({ items = proof }: { items?: Proof[] }) {
  return (
    <section id="proof" aria-labelledby="proof-title" className="section divider">
      <div className="wrap">
        <Reveal>
          <SectionLabel {...sections.proof} />
          <h2 id="proof-title" className="h2">
            Evidence before opinion.
          </h2>
        </Reveal>
        <HiringForSelector />
        <FocusOrder
          className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          items={items.map((p, i) => ({ key: p.label, pillars: p.pillars, node: <ProofCard p={p} i={i} /> }))}
        />
      </div>
    </section>
  );
}
