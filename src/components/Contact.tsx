import { contact, contactCopy, sections, site, whatsappLink } from "@/content";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

export function Contact({ form }: { form?: React.ReactNode }) {
  const wa = whatsappLink();
  const channels = [
    { label: "Email", value: contact.email, href: `mailto:${contact.email}`, track: "contact_click" },
    { label: "Mobile", value: contact.phone, href: contact.phoneHref, track: "phone_click" },
    { label: "LinkedIn", value: contact.linkedinLabel, href: contact.linkedin, track: "linkedin_click" },
    ...(wa ? [{ label: "WhatsApp", value: `${contact.phone} (chat)`, href: wa, track: "whatsapp_click" }] : []),
    { label: "CV", value: "Download CV (PDF)", href: site.cvPdf, track: "cv_download", download: true },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="section band divider relative isolate overflow-hidden">
      <div aria-hidden="true" className="bg-grid grid-fade absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="absolute -bottom-48 left-[-10%] -z-10 h-[480px] w-[480px] rounded-full bg-[radial-gradient(closest-side,rgb(255_154_60/0.1),transparent)] blur-2xl"
      />
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          <Reveal>
            <SectionLabel {...sections.contact} />
            <h2 id="contact-title" className="h2">
              {contactCopy.heading}
            </h2>
            <p className="mt-5 max-w-[34rem] text-muted">{contactCopy.body}</p>
            <ul className="mt-8 grid gap-2.5">
              {channels.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    data-track={c.track}
                    {...("download" in c ? { download: true } : {})}
                    {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="card spot group flex min-h-16 items-center justify-between gap-3 px-4 py-3 sm:gap-4 sm:px-5 transition-[border-color,transform] duration-300 hover:border-accent/40 sm:hover:translate-x-1"
                  >
                    <span className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-4">
                      <span className="label shrink-0 text-muted sm:w-20">{c.label}</span>
                      <span className="font-semibold [overflow-wrap:anywhere] transition-colors group-hover:text-accent">{c.value}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line-strong text-accent transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink"
                    >
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>{form}</Reveal>
        </div>
      </div>
    </section>
  );
}
