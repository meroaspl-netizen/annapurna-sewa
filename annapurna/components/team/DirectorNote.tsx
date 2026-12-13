import Image from "next/image";
import { Quote } from "lucide-react";
import { DIRECTOR } from "@/lib/banners";
import { getDictionary, type Lang } from "@/lib/i18n";
import { Reveal } from "@/components/ui/Reveal";

/** The director's short note on the home page; the full message opens in place. */
export function DirectorNote({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);

  return (
    <section className="mx-auto max-w-5xl px-4 pt-12 sm:px-6">
      <Reveal variant="scale">
        <div className="rounded-3xl border border-blue-200 bg-gradient-to-br from-white via-sky-50 to-blue-100 p-5 shadow-md sm:p-7">
          <p className="text-xs font-semibold tracking-wide text-muted uppercase">{t.directorLabel}</p>
          <div className="mt-3 flex flex-col items-center gap-5 text-center sm:flex-row sm:items-start sm:text-left">
            <Image
              src={DIRECTOR.photo}
              alt={DIRECTOR.name[lang]}
              width={112}
              height={112}
              className="size-24 shrink-0 rounded-full object-cover shadow-lg ring-4 ring-white sm:size-28"
            />
            <div className="min-w-0">
              <Quote className="mx-auto size-6 text-primary sm:mx-0" aria-hidden="true" />
              <p className="mt-1 text-lg font-bold leading-relaxed text-dark sm:text-xl">{DIRECTOR.quote[lang]}</p>
              <p className="mt-2 text-sm font-semibold text-primary-dark">
                {DIRECTOR.name[lang]} · <span className="font-normal text-muted">{DIRECTOR.role[lang]}</span>
              </p>
              <details className="group mt-4">
                <summary className="inline-flex cursor-pointer list-none items-center gap-1 rounded-full bg-primary px-4 py-2 text-sm font-bold text-white shadow-sm hover:bg-primary-dark [&::-webkit-details-marker]:hidden">
                  {t.directorRead}
                  <span className="transition-transform group-open:rotate-90" aria-hidden="true">→</span>
                </summary>
                <div className="mt-4 space-y-3 rounded-2xl bg-white/90 p-4 text-left text-dark/85">
                  {DIRECTOR.message[lang].map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </details>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
