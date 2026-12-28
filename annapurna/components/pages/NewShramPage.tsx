import Link from "next/link";
import { ScanSearch } from "lucide-react";
import { getDictionary, PATHS, type Lang } from "@/lib/i18n";
import { NewShramCard } from "@/components/services/NewShramCard";
import { FacilitationNotice } from "@/components/ui/FacilitationNotice";
import { ServicePage } from "./ServicePage";

export function NewShramPage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);

  return (
    <ServicePage
      lang={lang}
      page="newShram"
      title={t.newShramTitle}
      intro={t.newShramPageIntro}
    >
      <div className="mx-auto max-w-3xl px-4 pt-6 sm:px-6">
        <Link
          href={PATHS.visa[lang]}
          className="flex items-center gap-3 rounded-2xl border-2 border-emerald-200 bg-emerald-50/90 p-3 font-semibold text-dark shadow-sm hover:border-emerald-400"
        >
          <ScanSearch className="size-6 shrink-0 text-emerald-700" aria-hidden="true" />
          <span className="flex-1">{t.visaLinkTitle}</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <NewShramCard />
        <FacilitationNotice lang={lang} className="mt-6" />
      </div>
    </ServicePage>
  );
}
