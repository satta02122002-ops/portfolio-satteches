import Image from "next/image";
import { contact, hero, site } from "@/content";
import { GridBackdrop } from "./GridBackdrop";
import { StampChip } from "./StampChip";

const stamps = ["ACCURATE", "ON TIME", "CLEARED"];
const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export function Hero({ preparedFor }: { preparedFor?: string }) {
  const words = hero.h1.split(" ");
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="bg-grid grid-fade absolute inset-0 -z-10" />
      <div aria-hidden="true" className="grid-fade absolute inset-0 -z-10">
        <GridBackdrop />
      </div>
      <div
        aria-hidden="true"
        className="absolute -top-40 right-[-10%] -z-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgb(255_154_60/0.13),transparent)] blur-2xl"
      />

      <div className="wrap grid gap-12 pb-16 pt-8 md:pt-16 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-16 lg:pb-28 lg:pt-20">
        <div>
          {preparedFor && (
            <p className="label enter mb-6 inline-flex items-center gap-2 rounded-full border border-accent/60 bg-accent/10 px-3 py-1.5 text-accent">
              Prepared for {preparedFor}
            </p>
          )}
          <div className="enter flex items-center gap-3" style={d(0)}>
            <Image
              src={site.photo}
              alt=""
              width={640}
              height={799}
              sizes="44px"
              priority
              className="h-11 w-11 rounded-full border border-line-strong object-cover object-top sm:hidden"
            />
            <p className="label flex items-center gap-2 text-muted">
              <span aria-hidden="true" className="hidden h-px w-8 bg-accent sm:inline-block" />
              {hero.eyebrow}
            </p>
          </div>
          <h1
            id="hero-title"
            aria-label={hero.h1}
            className="mt-5 font-display text-[2.35rem] font-extrabold leading-[1.02] tracking-[-0.035em] text-balance sm:text-6xl lg:text-[4.1rem]"
          >
            <span aria-hidden="true">
              {words.map((w, i) => (
                <span key={i}>
                  <span className="word" style={{ "--i": i } as React.CSSProperties}>
                    {w}
                  </span>
                  {i < words.length - 1 ? " " : ""}
                </span>
              ))}
            </span>
          </h1>
          <dl aria-label="Headline results" className="enter card mt-6 grid grid-cols-3 divide-x divide-line overflow-hidden sm:hidden" style={d(500)}>
            {hero.headline.map((h) => (
              <div key={h.label} className="flex flex-col-reverse justify-end px-3 py-3">
                <dt className="text-[0.75rem] leading-tight text-muted">{h.label}</dt>
                <dd className="font-display text-lg font-extrabold leading-tight tracking-tight text-accent">{h.value}</dd>
              </div>
            ))}
          </dl>
          <p className="enter mt-5 max-w-[36rem] text-[1.05rem] text-muted text-pretty sm:mt-7 sm:text-xl" style={d(450)}>
            {hero.sub}
          </p>
          <div className="enter mt-8 flex flex-wrap gap-3" style={d(600)}>
            <a href={site.cvPdf} download className="btn btn-primary" data-track="cv_download">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 3v12m0 0-5-5m5 5 5-5M4 21h16" />
              </svg>
              Download CV
            </a>
            <a href="#contact" className="btn btn-ghost" data-track="contact_click">
              Contact me
              <span aria-hidden="true" className="arrow">→</span>
            </a>
          </div>
          <ul aria-label="Key systems and sectors" className="enter mt-9 flex flex-wrap gap-2" style={d(750)}>
            {hero.trust.map((t) => (
              <li key={t} className="label rounded-full border border-line px-3 py-1.5 text-muted">
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="enter relative mx-auto w-full max-w-[440px] max-sm:hidden lg:mx-0 lg:max-w-none" style={d(300)}>
          <figure className="card overflow-hidden p-2">
            <div className="relative overflow-hidden rounded-[10px]">
              <Image
                src={site.photo}
                alt={`${site.name}, ${site.role}`}
                width={640}
                height={799}
                sizes="(min-width: 1024px) 440px, 400px"
                priority
                className="aspect-[4/4.4] h-auto w-full object-cover object-[50%_18%]"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-paper via-paper/10 to-transparent" />
              <figcaption className="label absolute left-4 top-4 flex items-center gap-2 rounded-full border border-line-strong bg-paper/70 px-3 py-1.5 text-ink backdrop-blur">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ok" />
                {site.location}
              </figcaption>
            </div>
          </figure>

          <div className="card relative z-10 -mt-24 mx-3 overflow-hidden bg-surface/90 backdrop-blur-xl lg:-ml-10 lg:mr-6">
            <div className="label flex items-center justify-between border-b border-line px-5 py-3 text-muted">
              <span>Consignment · Results</span>
              <span>{site.location}</span>
            </div>
            <dl className="divide-y divide-line">
              {hero.headline.map((h, i) => (
                <div key={h.label} className="enter flex items-center justify-between gap-4 px-5 py-3.5" style={d(700 + i * 120)}>
                  <div className="flex flex-col-reverse">
                    <dt className="text-sm text-muted">{h.label}</dt>
                    <dd className="font-display text-[1.75rem] font-extrabold leading-tight tracking-tight text-accent">{h.value}</dd>
                  </div>
                  <StampChip>{stamps[i]}</StampChip>
                </div>
              ))}
            </dl>
            <div className="label flex flex-wrap items-center justify-between gap-2 border-t border-line px-5 py-3 text-muted">
              <span>JAFZA → Get in touch</span>
              <a href={`mailto:${contact.email}`} className="link normal-case tracking-normal" data-track="contact_click">
                {contact.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
