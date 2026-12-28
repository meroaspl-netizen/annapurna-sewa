import { BadgeCheck, Clock, Mail, MapPin, Phone } from "lucide-react";
import {
  ADDRESS_DISPLAY,
  EMAIL,
  FACEBOOK_URL,
  MAILTO_LINK,
  MAPS_URL,
  PHONE_DISPLAY,
  PHONE_E164,
  LANDLINE_DISPLAY,
  LANDLINE_E164,
  REGISTRATION_NUMBER,
  TIKTOK_URL,
  WHATSAPP_CHANNEL_URL,
  WHATSAPP_NUMBER,
} from "@/lib/constants";
import Link from "next/link";
import { getDictionary, PATHS, type Lang } from "@/lib/i18n";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

/** The company only; every service is in the ☰ menu (owner, 2026-12-28: nothing twice). */
const FOOTER_LINKS = ["about", "refund", "privacy"] as const;

const SOCIAL_LINKS = [
  { name: "Facebook", url: FACEBOOK_URL },
  { name: "TikTok", url: TIKTOK_URL },
  { name: "WhatsApp Channel", url: WHATSAPP_CHANNEL_URL, join: { ne: "हामीसँग जोडिनुहोस्", en: "Join us" } },
];

export function Footer({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);

  return (
    <footer className="bg-dark pt-12 pb-24 sm:pb-12 text-white">
      <div className="mx-auto grid max-w-5xl gap-10 px-4 sm:grid-cols-2 sm:px-6">
        <div>
          <h3 className="text-xl font-bold">{t.businessName}</h3>
          <p className="mt-1 text-sm text-white/70">{t.footerTagline}</p>
          <p className="mt-3 flex items-center gap-2 text-sm text-white/80">
            <BadgeCheck className="size-4 shrink-0" aria-hidden="true" />
            {t.footerRegistration} {REGISTRATION_NUMBER}
          </p>

          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 flex items-center gap-2 text-sm text-white/80 hover:text-white"
          >
            <MapPin className="size-4 shrink-0" aria-hidden="true" />
            {ADDRESS_DISPLAY[lang]}
          </a>
          <a href={MAILTO_LINK} className="mt-2 flex items-center gap-2 text-sm text-white/80 hover:text-white">
            <Mail className="size-4 shrink-0" aria-hidden="true" />
            {EMAIL}
          </a>
          <a
            href={`tel:${PHONE_E164}`}
            className="mt-2 flex items-center gap-2 text-sm text-white/80 hover:text-white"
          >
            <Phone className="size-4 shrink-0" aria-hidden="true" />
            {PHONE_DISPLAY}
          </a>
          <a
            href={`tel:${LANDLINE_E164}`}
            className="mt-2 flex items-center gap-2 text-sm text-white/80 hover:text-white"
          >
            <Phone className="size-4 shrink-0" aria-hidden="true" />
            {t.landlineLabel}: {LANDLINE_DISPLAY}
          </a>
          <div className="mt-2 flex items-start gap-2 text-sm text-white/80">
            <Clock className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <div>
              <p>{t.footerOnlineHours}</p>
              <p className="mt-1">{t.footerOfficeHours}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start gap-3 sm:items-end">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-105"
          >
            <WhatsAppIcon className="size-4" />
            {t.footerWhatsApp}
          </a>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-white/80">
            <span>{t.footerFollow}</span>
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="py-1 font-semibold text-white underline underline-offset-4 hover:text-white/80"
              >
                {link.name}
                {link.join && ` (${link.join[lang]})`}
              </a>
            ))}
          </p>
          <p className="text-sm text-white/60">{t.footerResponse}</p>
        </div>
      </div>

      <nav
        aria-label={t.footerLinksTitle}
        className="mx-auto mt-10 max-w-5xl border-t border-white/10 px-4 pt-6 sm:px-6"
      >
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
          {FOOTER_LINKS.map((key) => (
            <li key={key}>
              <Link
                href={PATHS[key][lang]}
                className="text-white/80 underline-offset-4 hover:text-white hover:underline"
              >
                {t[`footerLink_${key}`]}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href={`${PATHS.about[lang]}#gunaso`}
              className="text-white/80 underline-offset-4 hover:text-white hover:underline"
            >
              {lang === "ne" ? "गुनासो र सुझाव" : "Complaints and suggestions"}
            </Link>
          </li>
        </ul>
      </nav>

      <p className="mt-6 text-center text-xs text-white/40">
        © {new Date().getFullYear()} {t.businessName}. {t.rights}
      </p>
    </footer>
  );
}
