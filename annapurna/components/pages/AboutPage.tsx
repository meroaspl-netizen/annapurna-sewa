import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, Clock, Globe, MapPin, Phone } from "lucide-react";
import {
  ADDRESS_DISPLAY,
  FACEBOOK_URL,
  MAPS_URL,
  PHONE_DISPLAY,
  PHONE_E164,
  LANDLINE_DISPLAY,
  LANDLINE_E164,
  REGISTRATION_NUMBER,
  TIKTOK_URL,
} from "@/lib/constants";
import { DIRECTOR } from "@/lib/banners";
import { getDictionary, PATHS, type Lang } from "@/lib/i18n";
import { FeedbackCard } from "@/components/ui/FeedbackCard";
import { Team } from "@/components/team/Team";
import { ServicePage } from "./ServicePage";

export function AboutPage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const how = [t.aboutHow1, t.aboutHow2, t.aboutHow3, t.aboutHow4];
  const services = [
    { page: "shram", label: t.aboutSvcShram },
    { page: "ssf", label: t.aboutSvcSsf },
    { page: "police", label: t.aboutSvcPolice },
    { page: "passport", label: t.aboutSvcPassport },
    { page: "ticket", label: t.aboutSvcTicket },
  ] as const;

  return (
    <ServicePage
      lang={lang}
      page="about"
      title={t.aboutTitle}
      intro={t.aboutPageIntro}
    >
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-6 sm:px-6">
        <section className="rounded-2xl border border-blue-200 bg-white/90 p-5 shadow-sm">
          <h2 className="text-lg font-bold text-dark">{t.aboutWhoTitle}</h2>
          <p className="mt-2 leading-relaxed text-dark/85">{t.aboutWhoText}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {services.map((s) => (
              <li key={s.page}>
                <Link
                  href={PATHS[s.page][lang]}
                  className="inline-block rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm font-semibold text-primary-dark hover:border-primary"
                >
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-5">
          <h2 className="text-lg font-bold text-dark">{t.aboutHowTitle}</h2>
          <ul className="mt-3 space-y-2">
            {how.map((item) => (
              <li key={item} className="flex gap-2 text-dark/85">
                <BadgeCheck
                  className="mt-0.5 size-5 shrink-0 text-emerald-600"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col items-center gap-4 rounded-2xl border border-blue-200 bg-white/90 p-5 text-center shadow-sm sm:flex-row sm:text-left">
          <Image
            src={DIRECTOR.photo}
            alt={DIRECTOR.name[lang]}
            width={112}
            height={112}
            className="size-24 shrink-0 rounded-full object-cover ring-4 ring-blue-100"
          />
          <div>
            <p className="text-lg font-semibold leading-snug text-dark">
              “{DIRECTOR.quote[lang]}”
            </p>
            <p className="mt-2 text-sm text-muted">
              <span className="font-bold text-primary-dark">
                {DIRECTOR.name[lang]}
              </span>{" "}
              · {DIRECTOR.role[lang]}
            </p>
          </div>
        </section>

        <FeedbackCard lang={lang} />

        <section className="rounded-2xl border border-black/10 bg-white/90 p-5 shadow-sm">
          <h2 className="text-lg font-bold text-dark">{t.aboutDetailsTitle}</h2>
          <dl className="mt-3 space-y-3 text-dark/85">
            <div className="flex gap-3">
              <BadgeCheck
                className="mt-0.5 size-5 shrink-0 text-primary"
                aria-hidden="true"
              />
              <div>
                <dt className="font-semibold text-dark">
                  {t.aboutCompanyName}
                </dt>
                <dd>
                  {t.footerRegistration} {REGISTRATION_NUMBER}
                </dd>
              </div>
            </div>
            <div className="flex gap-3">
              <MapPin
                className="mt-0.5 size-5 shrink-0 text-primary"
                aria-hidden="true"
              />
              <dd>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-primary-dark"
                >
                  {ADDRESS_DISPLAY[lang]}
                </a>
              </dd>
            </div>
            <div className="flex gap-3">
              <Clock
                className="mt-0.5 size-5 shrink-0 text-primary"
                aria-hidden="true"
              />
              <dd>
                {t.footerOnlineHours}
                <br />
                {t.footerOfficeHours}
              </dd>
            </div>
            <div className="flex gap-3">
              <Phone
                className="mt-0.5 size-5 shrink-0 text-primary"
                aria-hidden="true"
              />
              <dd>
                <a
                  href={`tel:${PHONE_E164}`}
                  className="font-semibold underline hover:text-primary-dark"
                >
                  {PHONE_DISPLAY}
                </a>{" "}
                {t.aboutPhoneNote}
                <br />
                {t.landlineLabel}:{" "}
                <a
                  href={`tel:${LANDLINE_E164}`}
                  className="font-semibold underline hover:text-primary-dark"
                >
                  {LANDLINE_DISPLAY}
                </a>
              </dd>
            </div>
            <div className="flex gap-3">
              <Globe
                className="mt-0.5 size-5 shrink-0 text-primary"
                aria-hidden="true"
              />
              <dd className="flex flex-wrap gap-x-4">
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-primary-dark"
                >
                  Facebook
                </a>
                <a
                  href={TIKTOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-primary-dark"
                >
                  TikTok
                </a>
              </dd>
            </div>
          </dl>
          <p className="mt-4 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-900">
            {t.partnerNote}
          </p>
        </section>
      </div>
      <Team lang={lang} className="max-w-3xl" />
    </ServicePage>
  );
}
