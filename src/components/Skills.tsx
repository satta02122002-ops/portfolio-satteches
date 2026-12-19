import { sections, skills } from "@/content";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section divider">
      <div className="wrap">
        <Reveal>
          <SectionLabel {...sections.skills} />
          <h2 id="skills-title" className="h2">
            Skills and systems
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((g, gi) => (
            <Reveal key={g.group} delay={0.06 * gi} className="card card-hover spot p-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-lg font-bold">{g.group}</h3>
                <span aria-hidden="true" className="label rounded-md border border-line px-2 py-0.5 text-muted">
                  {String(g.items.length).padStart(2, "0")}
                </span>
              </div>
              <span aria-hidden="true" className="mt-4 block h-px bg-gradient-to-r from-accent/50 via-line to-transparent" />
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s} className="chip text-[0.9rem] hover:border-accent/60 hover:text-accent">
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
