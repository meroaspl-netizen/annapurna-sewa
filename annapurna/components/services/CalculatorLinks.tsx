import Link from "next/link";
import { PATHS, type Lang } from "@/lib/i18n";

const CARDS = [
  {
    href: (lang: Lang) => `${PATHS.shram[lang]}#shulka`,
    icon: "📄",
    title: { ne: "श्रम स्वीकृति शुल्क Calculator", en: "Labour approval fee calculator" },
    text: { ne: "श्रम स्वीकृति र Renew को शुल्क कति लाग्छ, हेर्नुहोस्।", en: "Work out labour approval and renewal fees." },
    tone: "border-blue-200 bg-blue-50/80 hover:border-blue-400",
  },
  {
    href: (lang: Lang) => `${PATHS.ssf[lang]}#yogdan`,
    icon: "🛡️",
    title: { ne: "सामाजिक सुरक्षा कोष Calculator", en: "Social Security Fund calculator" },
    text: { ne: "कति महिना, कति छुट र जम्मा कति तिर्ने, हेर्नुहोस्।", en: "Work out the period, discount and final amount." },
    tone: "border-emerald-200 bg-emerald-50/80 hover:border-emerald-400",
  },
] as const;

/** Two small cards that open the two separate calculators. */
export function CalculatorLinks({ lang, className }: { lang: Lang; className?: string }) {
  return (
    <nav aria-label={lang === "ne" ? "Calculator" : "Calculators"} className={`mx-auto grid max-w-md grid-cols-2 gap-2 px-3 ${className ?? ""}`}>
      {CARDS.map((card) => (
        <Link
          key={card.icon}
          href={card.href(lang)}
          className={`rounded-xl border-2 p-2 shadow-sm transition-colors ${card.tone}`}
        >
          <span className="block text-xs font-bold leading-snug text-dark sm:text-sm">
            {card.icon} {card.title[lang]}
          </span>
          <span className="mt-0.5 block text-[11px] leading-snug text-dark/70 sm:text-xs">{card.text[lang]}</span>
        </Link>
      ))}
    </nav>
  );
}
