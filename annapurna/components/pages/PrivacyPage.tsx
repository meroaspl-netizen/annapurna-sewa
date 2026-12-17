import { ShieldCheck } from "lucide-react";
import { EMAIL, PHONE_DISPLAY } from "@/lib/constants";
import { getDictionary, type Lang } from "@/lib/i18n";
import { PRIVACY_SECTIONS, PRIVACY_UPDATED } from "@/lib/privacy";
import { ServicePage } from "./ServicePage";

export function PrivacyPage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);

  return (
    <ServicePage lang={lang} page="privacy" title={t.privacyTitle} intro={t.privacyPageIntro}>
      <div className="mx-auto max-w-3xl space-y-4 px-4 py-6 sm:px-6">
        {PRIVACY_SECTIONS.map((section) => (
          <section key={section.title.en} className="rounded-2xl border border-black/10 bg-white p-4 sm:p-5">
            <h2 className="flex items-center gap-2 text-base font-bold text-dark sm:text-lg">
              <ShieldCheck className="size-5 shrink-0 text-emerald-700" aria-hidden="true" />
              {section.title[lang]}
            </h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-dark/85">
              {section.points.map((point) => (
                <li key={point.en}>{point[lang]}</li>
              ))}
            </ul>
          </section>
        ))}
        <p className="rounded-2xl bg-black/5 p-4 text-sm text-dark/80">
          {t.privacyContact} {EMAIL} · WhatsApp {PHONE_DISPLAY}
          <br />
          {t.privacyUpdated} {PRIVACY_UPDATED[lang]}
        </p>
      </div>
    </ServicePage>
  );
}
