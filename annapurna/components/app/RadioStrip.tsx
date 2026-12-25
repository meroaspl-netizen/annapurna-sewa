import Image from "next/image";
import { Headphones } from "lucide-react";
import { APP_RADIO_URL } from "@/lib/constants";
import { getDictionary, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";
import { RadioPicture } from "./RadioPicture";

/** One slim line to the Baideshik Rojgar app's online radio. It opens in a new tab, so our page stays open. */
export function RadioStrip({ lang, className }: { lang: Lang; className?: string }) {
  const t = getDictionary(lang);

  return (
    <a
      href={APP_RADIO_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("flex items-center gap-3 rounded-2xl border border-red-200 bg-white/95 px-3 py-2 shadow-sm hover:border-red-400", className)}
    >
      <Image src="/images/rojgar-app-logo.png" alt={t.appLogoAlt} width={44} height={44} className="size-11 shrink-0 rounded-full" />
      <RadioPicture className="h-9 w-11 shrink-0" />
      <span className="min-w-0 flex-1 text-sm font-bold leading-snug text-dark sm:text-base">{t.radioTitle}</span>
      <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-red-600 px-3 py-1.5 text-sm font-bold text-white">
        <Headphones className="size-4" aria-hidden="true" />
        {t.radioListen}
      </span>
    </a>
  );
}
