import { BadgeCheck, Clock, MapPin, Phone } from "lucide-react";
import { ADDRESS_DISPLAY, LANDLINE_DISPLAY, LANDLINE_E164, MAPS_URL, PHONE_DISPLAY, PHONE_E164, REGISTRATION_NUMBER } from "@/lib/constants";
import { getDictionary, type Lang } from "@/lib/i18n";

/** The company in short, for the three-step window. The about page has the rest. */
export function AboutCard({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const row = "flex items-start gap-3";
  const icon = "mt-0.5 size-5 shrink-0 text-primary";
  return (
    <div className="space-y-4 text-dark/85">
      <p className="leading-relaxed">{t.aboutWhoText}</p>
      <ul className="space-y-3">
        <li className={row}>
          <BadgeCheck className={icon} aria-hidden="true" />
          {t.footerRegistration} {REGISTRATION_NUMBER}
        </li>
        <li className={row}>
          <MapPin className={icon} aria-hidden="true" />
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="underline">{ADDRESS_DISPLAY[lang]}</a>
        </li>
        <li className={row}>
          <Phone className={icon} aria-hidden="true" />
          <span>
            <a href={`tel:${PHONE_E164}`} className="font-semibold underline">{PHONE_DISPLAY}</a>
            <br />
            {t.landlineLabel}: <a href={`tel:${LANDLINE_E164}`} className="font-semibold underline">{LANDLINE_DISPLAY}</a>
          </span>
        </li>
        <li className={row}>
          <Clock className={icon} aria-hidden="true" />
          <span>{t.footerOnlineHours}<br />{t.footerOfficeHours}</span>
        </li>
      </ul>
    </div>
  );
}
