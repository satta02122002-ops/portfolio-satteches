import { experience, sections } from "@/content";
import { Reveal } from "./Reveal";
import { RouteLine } from "./RouteLine";
import { SectionLabel } from "./SectionLabel";

/** Career as shipment-tracking milestones, origin to next stop. */
export function RouteTimeline() {
  const milestones = [...experience].reverse();
  return (
    <section id="experience" aria-labelledby="experience-title" className="section divider">
      <div className="wrap">
        <Reveal>
          <SectionLabel {...sections.experience} />
          <h2 id="experience-title" className="h2">
            Tracking history
          </h2>
          <p className="mt-4 max-w-[40rem] text-muted">
            From the warehouse floor of a rail manufacturer to freight and customs in JAFZA. Oldest milestone first.
          </p>
        </Reveal>

        <ol className="relative mt-12 space-y-6 sm:space-y-8">
          <RouteLine />
          {milestones.map((r) => (
            <li key={r.id} className="relative pl-11 sm:pl-14">
              <span
                aria-hidden="true"
                className={`absolute left-[5px] top-7 flex h-[21px] w-[21px] items-center justify-center rounded-full border-2 sm:left-[9px] ${
                  r.current ? "animate-pulse-ring border-accent bg-accent" : "border-accent/70 bg-paper"
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${r.current ? "bg-accent-ink" : "bg-accent"}`} />
              </span>
              <Reveal rise="32px" className="w-full">
                <article className={`card card-hover spot p-5 sm:p-7 ${r.current ? "border-accent/40" : ""}`}>
                  <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="label text-muted">{r.code}</span>
                      <span
                        className={`label rounded-full px-2.5 py-0.5 ${
                          r.current ? "bg-accent text-accent-ink" : "border border-ok/40 bg-ok/5 text-ok"
                        }`}
                      >
                        {r.current ? "In transit · current" : "Delivered"}
                      </span>
                    </div>
                    <p className="label text-muted">{r.dates}</p>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold leading-snug tracking-tight sm:text-[1.6rem]">{r.title}</h3>
                  <p className="mt-1 font-semibold">
                    {r.company} <span className="font-normal text-muted">· {r.place}</span>
                  </p>
                  {r.summary && <p className="mt-3 max-w-[48rem] text-[0.95rem] italic text-muted">{r.summary}</p>}
                  <ul className="mt-5 grid max-w-[52rem] gap-2.5">
                    {r.bullets.map((b) => (
                      <li
                        key={b}
                        className="relative pl-5 text-[0.98rem] text-ink/90 before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-sm before:bg-accent"
                      >
                        {b}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
