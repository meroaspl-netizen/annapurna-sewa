import Link from "next/link";
import { CalendarClock, FileSearch } from "lucide-react";
import { getDictionary, PATHS, type Lang } from "@/lib/i18n";
import { CalculatorCards } from "./CalculatorCards";

/** The home page's calculators: two cards that open on a tap. Laptops also get two quick links under them. */
export function HomeCalculators({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const links = [
    { href: PATHS.shramCheck[lang], icon: FileSearch, title: t.tileShramCheckTitle.replace(/^🔍\s*/, ""), text: t.tileShramCheckText },
    { href: PATHS.reminder[lang], icon: CalendarClock, title: t.tileReminderTitle, text: t.tileReminderText },
  ];

  return (
    <div className="pt-4">
      <CalculatorCards />
      <div className="hidden px-6 pt-4 lg:block">
        <div className="mx-auto grid max-w-3xl grid-cols-2 gap-4">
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
    </div>
  );
}
