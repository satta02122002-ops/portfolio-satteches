import { waybill } from "@/content";

export function WaybillStrip() {
  return (
    <div className="border-b border-line bg-paper-2 text-muted print:hidden">
      <p className="label wrap flex items-center truncate py-2 text-[0.6875rem]">
        <span aria-hidden="true" className="relative mr-2.5 inline-flex h-2 w-2 shrink-0">
          <span className="absolute inset-0 animate-ping rounded-full bg-ok opacity-60 [animation-duration:2.4s]" />
          <span className="relative h-2 w-2 rounded-full bg-ok" />
        </span>
        <span className="truncate sm:hidden">{waybill.short}</span>
        <span className="hidden truncate sm:inline">{waybill.full}</span>
      </p>
    </div>
  );
}
