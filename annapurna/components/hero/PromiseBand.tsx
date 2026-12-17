import { HandHelping } from "lucide-react";
import { getDictionary, PATHS, type Lang } from "@/lib/i18n";

/** The company's promise, as a card just above the list of services (owner, 2026-12-17). */
export function PromiseBand({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);

  return (
    <section aria-labelledby="promise-title" className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
      <div className="flex flex-col gap-4 rounded-2xl bg-dark px-4 py-4 text-white shadow-sm sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5">
        <div className="flex items-start gap-3">
          <HandHelping className="mt-1 size-6 shrink-0 text-accent" aria-hidden="true" />
          <div>
            <h2 id="promise-title" className="text-lg leading-snug font-bold sm:text-xl">
              {t.promiseTitle}
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-white/80">
              {t.promiseText}
              {/* On a phone the fee link sits at the end of this same line, in small letters, instead of a big button. */}
              <a
                href={PATHS.shram[lang]}
                className="ml-1 whitespace-nowrap text-xs font-semibold text-accent underline underline-offset-2 sm:hidden"
              >
                {t.promiseFees} →
              </a>
            </p>
          </div>
        </div>
        <a
          href={PATHS.shram[lang]}
          className="hidden shrink-0 self-start rounded-full bg-white sm:inline-block px-5 py-2.5 text-sm font-semibold text-dark hover:bg-white/90 sm:self-center"
        >
          {t.promiseFees}
        </a>
      </div>
    </section>
  );
}
