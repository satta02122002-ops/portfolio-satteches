"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/content";
import { useScrollSpy } from "@/lib/useScrollSpy";

const nav = [
  { href: "/#experience", label: "Experience" },
  { href: "/#cases", label: "Case studies" },
  { href: "/#tools", label: "Tools" },
  { href: "/cv", label: "CV" },
  { href: "/#contact", label: "Contact" },
];
const spyIds = ["proof", "about", "experience", "cases", "skills", "tools", "certifications", "contact"];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useScrollSpy(spyIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => href.startsWith("/#") && active === href.slice(2);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-[background-color,border-color,backdrop-filter] duration-300 print:hidden ${
        scrolled || open ? "border-line bg-paper/80 backdrop-blur-xl" : "border-transparent bg-transparent"
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between gap-4 md:h-[4.5rem]">
        <Link href="/" className="group flex min-h-11 items-center gap-2.5 font-display text-lg font-extrabold tracking-tight" onClick={() => setOpen(false)}>
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-ink text-sm text-paper transition-transform duration-300 group-hover:-rotate-6"
          >
            {site.initials}
          </span>
          <span className="hidden sm:inline">{site.name}</span>
          <span className="sr-only sm:hidden">{site.name}, home</span>
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1">
          <ul className="hidden items-center gap-1 md:flex">
            {nav.map((n) => {
              const on = isActive(n.href);
              return (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={on ? "location" : undefined}
                    className={`group relative inline-flex min-h-11 items-center px-3 text-[0.95rem] font-semibold transition-colors ${on ? "text-ink" : "text-muted hover:text-ink"}`}
                  >
                    {n.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-3 bottom-1.5 h-px origin-left bg-accent transition-transform duration-300 ${on ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
          <a href={site.cvPdf} download className="btn btn-primary ml-3 hidden !min-h-10 !px-5 text-sm lg:inline-flex" data-track="cv_download">
            Download CV
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line-strong md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span aria-hidden="true" className="relative block h-3 w-4">
              <span className={`absolute left-0 top-0 h-0.5 w-4 rounded bg-ink transition-transform duration-300 ${open ? "translate-y-[5px] rotate-45" : ""}`} />
              <span className={`absolute left-0 top-[5px] h-0.5 w-4 rounded bg-ink transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 top-[10px] h-0.5 w-4 rounded bg-ink transition-transform duration-300 ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
            </span>
          </button>
        </nav>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto border-t border-line bg-paper/95 backdrop-blur-xl md:hidden"
      >
        <ul className="wrap flex flex-col gap-1 py-6">
          {nav.map((n, i) => (
            <li key={n.href} className="enter" style={{ "--d": `${i * 50}ms` } as React.CSSProperties}>
              <Link
                href={n.href}
                onClick={() => setOpen(false)}
                className="flex min-h-14 items-center justify-between border-b border-line font-display text-2xl font-bold"
              >
                {n.label}
                <span aria-hidden="true" className="text-accent">→</span>
              </Link>
            </li>
          ))}
          <li className="enter mt-6" style={{ "--d": "260ms" } as React.CSSProperties}>
            <a href={site.cvPdf} download className="btn btn-primary w-full" data-track="cv_download" onClick={() => setOpen(false)}>
              Download CV
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
