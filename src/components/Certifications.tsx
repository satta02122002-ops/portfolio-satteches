import { awards, certifications, education, sections } from "@/content";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

export function Certifications() {
  return (
    <section id="certifications" aria-labelledby="certs-title" className="section divider">
      <div className="wrap">
        <Reveal>
          <SectionLabel {...sections.certs} />
          <h2 id="certs-title" className="h2">
            Certifications, awards and education
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <ul className="grid gap-3 sm:grid-cols-2">
            {certifications.map((c, i) => (
              <Reveal as="li" key={c.name} delay={0.04 * i} className="card card-hover spot flex flex-col gap-3 p-5">
                <span aria-hidden="true" className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12ZM8.5 13.5 7 21l5-3 5 3-1.5-7.5" />
                  </svg>
                </span>
                <span className="font-semibold leading-snug">{c.name}</span>
                <span className="label mt-auto text-muted">{c.issuer}</span>
              </Reveal>
            ))}
          </ul>
          <div className="grid content-start gap-4">
            <Reveal className="card overflow-hidden p-6">
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ok/60 to-transparent" />
              <h3 className="label text-muted">Education</h3>
              <p className="mt-3 font-display text-xl font-bold leading-snug">{education.name}</p>
              <p className="mt-1">{education.school}</p>
              <p className="mt-1 text-muted">
                {education.date} · <span className="font-semibold text-ok">{education.grade}</span>
              </p>
            </Reveal>
            <Reveal delay={0.08} className="card p-6">
              <h3 className="label text-muted">Awards</h3>
              <ul className="mt-3 space-y-4">
                {awards.map((a) => (
                  <li key={a.name} className="flex gap-4">
                    <span aria-hidden="true" className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent ring-1 ring-accent/30">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M8 21h8M12 17v4M7 4h10v4a5 5 0 0 1-10 0V4ZM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4" />
                      </svg>
                    </span>
                    <div>
                      <p className="font-display text-lg font-bold">{a.name}</p>
                      <p className="text-[0.95rem] text-muted">{a.context}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
