import { contact, footer } from "@/content";

export function Footer() {
  return (
    <footer className="divider pb-32 pt-10 md:pb-24 print:hidden">
      <div className="wrap flex flex-col gap-3 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>{footer}</p>
        <p className="label">
          GitHub:{" "}
          <a href={contact.github} className="link normal-case" rel="noopener">
            {contact.githubLabel}
          </a>
        </p>
      </div>
    </footer>
  );
}
