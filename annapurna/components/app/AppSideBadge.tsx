"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { X } from "lucide-react";
import { APP_LINKS } from "@/lib/constants";
import { PATHS } from "@/lib/i18n";
import { useLang } from "@/components/ui/LangProvider";
import { RadioPicture } from "./RadioPicture";
import { useRadio } from "./RadioProvider";

/**
 * Computers only: a small app badge on the right edge. Pointing at it (or tabbing to it)
 * opens the Google Play and App Store buttons. Phones already see the app band on the home page.
 */
export function AppSideBadge() {
  const { t } = useLang();
  const { state, toggle } = useRadio();
  const radioOn = state !== "off";
  const pathname = usePathname();
  const [closed, setClosed] = useState(false);

  const onAppPage = pathname === PATHS.app.ne || pathname === PATHS.app.en;
  // While the radio plays, the badge stays: it holds the stop button.
  if (!radioOn && (closed || onAppPage || (!APP_LINKS.android && !APP_LINKS.ios))) return null;

  const stores = [
    { url: APP_LINKS.android, label: "Google Play" },
    { url: APP_LINKS.ios, label: "App Store" },
  ].filter((s): s is { url: string; label: string } => Boolean(s.url));

  return (
    <aside
      aria-label={t.appSideTitle}
      className="group fixed right-3 top-1/2 z-30 hidden -translate-y-1/2 lg:block"
    >
      <div className="flex flex-col items-center gap-1.5 rounded-2xl border border-blue-200 bg-white/95 p-2 shadow-lg">
        <Image src="/images/rojgar-app-logo.png" alt={t.appLogoAlt} width={56} height={56} className="size-14 rounded-full" />
        <span className="w-16 text-center text-[11px] font-bold leading-tight text-primary-dark">{t.appSideShort}</span>
        <button
          type="button"
          onClick={toggle}
          aria-label={radioOn ? t.radioStopLabel : t.radioTitle}
          className="flex w-[4.5rem] flex-col items-center gap-0.5 rounded-xl bg-red-600 px-1 py-1.5 text-center text-[11px] font-bold leading-tight text-white hover:bg-red-700"
        >
          <RadioPicture className="h-8 w-10 rounded-md bg-white p-0.5" />
          {radioOn ? t.radioStopLabel : t.radioShort}
        </button>
      </div>

      {/* Opens to the left on hover or keyboard focus. */}
      <div className="invisible absolute right-full top-1/2 mr-2 w-60 -translate-y-1/2 rounded-2xl border border-blue-200 bg-white p-4 opacity-0 shadow-xl transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
        <button
          type="button"
          onClick={() => setClosed(true)}
          aria-label={t.appSideClose}
          className="absolute right-2 top-2 flex size-7 items-center justify-center rounded-full text-muted hover:bg-black/5"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
        <p className="pr-6 font-bold leading-snug text-dark">{t.appSideTitle}</p>
        <p className="mt-1 text-xs text-dark/70">{t.appPromoText}</p>
        <div className="mt-3 flex flex-col gap-2">
          {stores.map((s) => (
            <a
              key={s.url}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-dark px-3 py-2 text-center text-sm font-bold text-white hover:bg-primary-dark"
            >
              {s.label} ↗
            </a>
          ))}
          <button
            type="button"
            onClick={toggle}
            className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-3 py-2 text-center text-sm font-bold leading-snug text-white hover:bg-red-700"
          >
            <RadioPicture className="h-8 w-10 shrink-0 rounded-md bg-white p-0.5" />
            {radioOn ? t.radioStopLabel : t.radioTitle}
          </button>
        </div>
      </div>
    </aside>
  );
}
