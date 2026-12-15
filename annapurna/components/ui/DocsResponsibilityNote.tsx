import { AlertTriangle } from "lucide-react";
import { DOCS_RESPONSIBILITY } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

/**
 * The owner's notice (2026-12-15): the documents a customer sends must be genuine,
 * the sender answers for false ones, and we only apply; the government approves.
 */
export function DocsResponsibilityNote({ lang, className }: { lang: Lang; className?: string }) {
  return (
    <div
      role="note"
      className={cn("rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-[11px] leading-relaxed text-amber-950 sm:text-xs", className)}
    >
      <p className="flex items-center gap-1.5 font-bold">
        <AlertTriangle className="size-3.5 shrink-0 text-amber-600" aria-hidden="true" />
        {DOCS_RESPONSIBILITY.title[lang]}
      </p>
      <ul className="mt-1 list-disc space-y-0.5 pl-5">
        {DOCS_RESPONSIBILITY.points.map((point) => (
          <li key={point.en}>{point[lang]}</li>
        ))}
      </ul>
    </div>
  );
}
