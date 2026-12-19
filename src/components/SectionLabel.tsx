export function SectionLabel({ n, label }: { n: string; label: string }) {
  return (
    <p className="label mb-5 flex items-center gap-3 text-muted" aria-hidden="true">
      <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-md border border-accent/40 bg-accent/10 px-1.5 text-accent">{n}</span>
      <span className="h-px w-10 bg-gradient-to-r from-line-strong to-transparent" />
      <span>{label}</span>
    </p>
  );
}
