import Link from "next/link";
import { ExternalLink, Info, Search } from "lucide-react";
import { getDictionary, PATHS, type Lang } from "@/lib/i18n";
import { PictureSlider } from "@/components/ui/PictureSlider";
import { PAGE_SLIDES } from "@/lib/page-slides";
import { ServicePage } from "./ServicePage";

/** The Department of Foreign Employment's public search, read on 2026-12-15. */
export const SHRAM_CHECK_URL = "https://foreignjob.dofe.gov.np/";

/** Sends the worker straight to the government site to see their last labour approval. */
export function ShramCheckPage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const steps = [t.shramCheckStep1, t.shramCheckStep2, t.shramCheckStep3];
  const slides = PAGE_SLIDES.shramCheck;

  return (
    <ServicePage lang={lang} page="shramCheck" title={t.shramCheckTitle} intro={t.shramCheckIntro}>
      {slides.length > 0 && (
        <div className="mx-auto max-w-3xl px-3 pt-4 sm:px-6 sm:pt-6">
          <PictureSlider
            slides={slides.map((slide) => ({ src: slide.src, alt: slide.alt[lang] }))}
            label={t.shramCheckTitle}
            width={1672}
            height={941}
            sizes="(min-width: 768px) 720px, 100vw"
          />
        </div>
      )}
      <section className="mx-auto max-w-3xl px-3 pt-6 sm:px-6">
        <div className="glow-border rounded-2xl border-2 border-blue-200 bg-blue-50/80 p-4 shadow-sm sm:p-6">
          <a
            href={SHRAM_CHECK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-800 px-4 py-3 text-center font-bold text-white shadow-md transition-transform hover:-translate-y-0.5 sm:text-lg"
          >
            <Search className="size-5 shrink-0" aria-hidden="true" />
            {t.shramCheckButton}
            <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
          </a>
          <p className="mt-2 break-all text-center text-xs text-dark/60">foreignjob.dofe.gov.np</p>

          <h2 className="mt-5 text-base font-bold text-dark sm:text-lg">{t.shramCheckHowTitle}</h2>
          <ol className="mt-3 space-y-2">
            {steps.map((step, index) => (
              <li key={step} className="flex gap-3 text-sm leading-relaxed text-dark sm:text-base">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-blue-700 text-xs font-bold text-white">
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>

          <p className="mt-5 flex items-start gap-1.5 text-[11px] leading-relaxed text-dark/70 sm:text-xs">
            <Info className="mt-0.5 size-3.5 shrink-0 text-sky-600" aria-hidden="true" />
            <span>{t.shramCheckNotice}</span>
          </p>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <Link
            href={PATHS.reminder[lang]}
            className="rounded-xl border border-black/10 bg-white px-4 py-3 text-sm font-semibold text-primary-dark shadow-sm hover:border-primary"
          >
            {t.shramCheckReminderLink} →
          </Link>
          <Link
            href={PATHS.shram[lang]}
            className="rounded-xl border border-black/10 bg-white px-4 py-3 text-sm font-semibold text-primary-dark shadow-sm hover:border-primary"
          >
            {t.shramCheckRenewLink} →
          </Link>
        </div>
      </section>
    </ServicePage>
  );
}
