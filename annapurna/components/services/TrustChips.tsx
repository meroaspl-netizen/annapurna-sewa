import { CheckCircle2 } from "lucide-react";
import { REGISTRATION_NUMBER } from "@/lib/constants";
import { getDictionary, type Lang } from "@/lib/i18n";

/** Why people can trust the company, in four short chips. */
export function TrustChips({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const items = [t.trustFees, t.trustWhatsApp, t.trustTeach, `${t.trustRegistered} · ${REGISTRATION_NUMBER}`];
  return (
    <ul className="mx-auto mt-5 flex max-w-3xl flex-wrap justify-center gap-2 px-4">
      {items.map((item) => (
        <li
          key={item}
          className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-white/80 px-3 py-1 text-xs font-semibold text-emerald-800"
        >
          <CheckCircle2 className="size-3.5" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}
