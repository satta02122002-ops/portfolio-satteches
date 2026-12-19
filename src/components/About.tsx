import Image from "next/image";
import { about, pillars, sections, site } from "@/content";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section band divider">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-[1fr_340px] lg:gap-16">
          <div>
            <Reveal>
              <SectionLabel {...sections.about} />
              <h2 id="about-title" className="h2">
                {about.heading}
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              {about.body.map((para) => (
                <p key={para} className="mt-7 max-w-[44rem] text-[1.1rem] text-pretty md:text-xl">
                  {para}
                </p>
              ))}
            </Reveal>
            <ul className="mt-6 grid max-w-[44rem] gap-3">
              {about.highlights.map((h, i) => (
                <Reveal as="li" key={h} delay={0.12 + i * 0.07} className="flex items-start gap-3 rounded-xl border border-line bg-surface/60 px-4 py-3 text-pretty">
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="mt-1 shrink-0 text-accent">
                    <path d="m5 12 5 5 9-10" />
                  </svg>
                  <span>{h}</span>
                </Reveal>
              ))}
            </ul>
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-[44rem] text-muted text-pretty">{about.closing}</p>
            </Reveal>

            <ol className="mt-12 grid gap-4 md:grid-cols-3">
              {pillars.map((p, i) => (
                <Reveal as="li" key={p.title} delay={0.08 * i} className="card card-hover spot p-5">
                  <p className="label text-accent">0{i + 1}</p>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug">{p.title}</h3>
                  <p className="mt-2 text-[0.95rem] text-muted">{p.body}</p>
                </Reveal>
              ))}
            </ol>
          </div>

          <Reveal as="div" delay={0.1} className="order-first lg:order-none">
            <aside aria-label="Quick facts" className="lg:sticky lg:top-28">
              <figure className="card overflow-hidden p-2">
                <Image
                  src={site.photo}
                  alt={`${site.name}, ${site.role}, in a grey blazer`}
                  width={640}
                  height={799}
                  sizes="(min-width: 1024px) 340px, (min-width: 640px) 50vw, 100vw"
                  className="aspect-[4/5] h-auto w-full rounded-[10px] object-cover object-top max-lg:max-h-[360px] max-lg:object-[50%_20%]"
                />
                <figcaption className="label px-3 pb-2 pt-3 text-muted">
                  {site.name} · {site.location}
                </figcaption>
              </figure>
              <dl className="card mt-4 divide-y divide-line text-[0.95rem]">
                {about.facts.map((f) => (
                  <div key={f.k} className="px-5 py-3.5">
                    <dt className="label text-muted">{f.k}</dt>
                    <dd className="mt-1">{f.v}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
