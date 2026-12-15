import Link from "next/link";
import { PATHS, type Lang } from "@/lib/i18n";

const CARDS = [
  {
    href: (lang: Lang) => `${PATHS.shram[lang]}#shulka`,
    icon: "📄",
    title: { ne: "श्रम स्वीकृति शुल्क क्याल्कुलेटर", en: "Labour approval fee calculator" },
    text: { ne: "श्रम स्वीकृति तथा नवीकरणसम्बन्धी शुल्क गणना गर्नुहोस्।", en: "Work out labour approval and renewal fees." },
    tone: "border-blue-200 bg-blue-50/80 hover:border-blue-400",
  },
  {
    href: (lang: Lang) => `${PATHS.ssf[lang]}#yogdan`,
    icon: "🛡️",
    title: { ne: "सामाजिक सुरक्षा कोष क्याल्कुलेटर", en: "Social Security Fund calculator" },
    text: { ne: "योगदान अवधि, छुट रकम र अन्तिम भुक्तानी रकम गणना गर्नुहोस्।", en: "Work out the period, discount and final amount." },
    tone: "border-emerald-200 bg-emerald-50/80 hover:border-emerald-400",
  },
] as const;

/** Two small cards that open the two separate calculators. */
export function CalculatorLinks({ lang, className }: { lang: Lang; className?: string }) {
  return (
    <nav aria-label={lang === "ne" ? "क्याल्कुलेटर" : "Calculators"} className={`mx-auto grid max-w-md grid-cols-2 gap-2 px-3 ${className ?? ""}`}>
      {CARDS.map((card) => (
        <Link
          key={card.icon}
          href={card.href(lang)}
          className={`rounded-xl border-2 p-2 shadow-sm transition-colors ${card.tone}`}
        >
          <span className="block text-xs font-bold leading-snug text-dark sm:text-sm">
            {card.icon} {card.title[lang]}
          </span>
          <span className="mt-0.5 block text-[10px] leading-snug text-dark/65 sm:text-[11px]">{card.text[lang]}</span>
        </Link>
      ))}
    </nav>
  );
}
