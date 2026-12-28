import { Ambulance, HandHeart, HeartPulse, Home, Phone, Plane, ShieldCheck } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

/**
 * What a worker gets by going abroad with a valid labour approval.
 * Every point is from the Foreign Employment Board's own page (feb.gov.np/about),
 * read 2026-12-15. No amounts: those were only in news reports, not confirmed.
 */
const BENEFITS = [
  {
    icon: HandHeart,
    ne: "मृत्यु भएमा परिवारलाई आर्थिक सहायता",
    en: "Financial help for the family if the worker dies",
  },
  {
    icon: HeartPulse,
    ne: "बिरामी वा अङ्गभङ्ग भएमा उपचार खर्च",
    en: "Treatment costs if the worker falls ill or is disabled",
  },
  {
    icon: Plane,
    ne: "मृत्यु भएमा शव नेपाल ल्याउन नि:शुल्क सेवा",
    en: "Free transport of the body home to Nepal",
  },
  {
    icon: Ambulance,
    ne: "युद्ध, द्वन्द्व वा आर्थिक मन्दीमा अलपत्र परेमा उद्धार",
    en: "Rescue if stranded by war, unrest or economic crisis",
  },
  {
    icon: Home,
    ne: "विदेशमा समस्यामा परेमा सुरक्षित आवास (सेफ हाउस)",
    en: "Safe house abroad when in trouble",
  },
  {
    icon: Phone,
    ne: "गुनासो र समस्याका लागि नि:शुल्क Phone ११४१",
    en: "Free helpline 1141 for complaints and problems",
  },
] as const;

const TEXT = {
  title: {
    ne: "श्रम स्वीकृति लिएर जाँदा पाइने सरकारी सुविधा",
    en: "Government support you get with a labour approval",
  },
  why: {
    ne: "यी सुविधा श्रम स्वीकृतिको म्याद बाँकी रहेसम्म मात्र पाइन्छ। म्याद सकिएपछि केही भयो भने परिवारले सहायता नपाउन सक्छ, त्यसैले म्याद सकिनुअघि नै Renew गर्नुहोस्।",
    en: "These apply only while your labour approval is valid. If something happens after it ends, your family may not get this help, so renew before it expires.",
  },
  source: {
    ne: "स्रोत: वैदेशिक रोजगार बोर्ड (feb.gov.np)",
    en: "Source: Foreign Employment Board (feb.gov.np)",
  },
} as const;

export function PermitBenefits({ lang, className }: { lang: Lang; className?: string }) {
  return (
    <section className={cn("mx-auto max-w-xl px-4 pt-6 sm:px-6", className)} aria-labelledby="permit-benefits">
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 shadow-sm">
        <h2 id="permit-benefits" className="flex items-center gap-2 text-base font-bold text-dark sm:text-lg">
          <ShieldCheck className="size-5 shrink-0 text-emerald-600" aria-hidden="true" />
          {TEXT.title[lang]}
        </h2>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {BENEFITS.map(({ icon: Icon, ne, en }) => (
            <li key={en} className="flex items-start gap-2 rounded-lg bg-white px-2.5 py-2 text-sm leading-snug text-dark">
              <Icon className="mt-0.5 size-4 shrink-0 text-emerald-600" aria-hidden="true" />
              <span>{lang === "ne" ? ne : en}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-2 text-xs font-semibold leading-relaxed text-amber-900 sm:text-sm">
          ⚠️ {TEXT.why[lang]}
        </p>
        <p className="mt-2 text-[11px] text-slate-500">{TEXT.source[lang]}</p>
      </div>
    </section>
  );
}
