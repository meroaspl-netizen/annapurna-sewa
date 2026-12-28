import Link from "next/link";
import { CalendarClock, FileSearch } from "lucide-react";
import { getDictionary, PATHS, type Lang } from "@/lib/i18n";
import { QuickFeeBox } from "./QuickFeeBox";
import { CalculatorLinks } from "./CalculatorLinks";
import { SsfContributionCalculator } from "@/components/ssf/SsfContributionCalculator";

/**
 * The home page's calculators.
 * Phone: the labour fee box, then two small cards that open each calculator (as before).
 * Laptop: the labour fee box on the left with two quick links under it, the SSF calculator on the right.
 */
export function HomeCalculators({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const links = [
    { href: PATHS.shramCheck[lang], icon: FileSearch, title: t.tileShramCheckTitle.replace(/^🔍\s*/, ""), text: t.tileShramCheckText },
    { href: PATHS.reminder[lang], icon: CalendarClock, title: t.tileReminderTitle, text: t.tileReminderText },
  ];

  return (
    <div className="mx-auto max-w-5xl pt-4 min-[1360px]:max-w-6xl lg:grid lg:grid-cols-2 lg:gap-5 lg:px-6">
      <div className="flex flex-col gap-3">
        <QuickFeeBox className="lg:max-w-none lg:px-0" />
        <CalculatorLinks lang={lang} className="lg:hidden" />
        <div className="hidden flex-1 grid-rows-2 gap-3 lg:grid">
          {links.map(({ href, icon: Icon, title, text }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-md ring-1 ring-black/5 transition-colors hover:ring-primary/40"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-bold leading-snug text-dark">{title}</span>
                <span className="mt-0.5 block text-xs leading-snug text-dark/65">{text}</span>
              </span>
              <span aria-hidden="true" className="text-dark/40">→</span>
            </Link>
          ))}
        </div>
      </div>
      <SsfContributionCalculator className="hidden lg:block lg:max-w-none lg:px-0" />
    </div>
  );
}
