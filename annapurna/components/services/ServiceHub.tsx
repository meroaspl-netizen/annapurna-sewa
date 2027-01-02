"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { PATHS } from "@/lib/i18n";
import { SERVICE_HUB } from "@/lib/service-hub";
import { useLang } from "@/components/ui/LangProvider";
import { onSevaLink } from "./seva";
import { SERVICE_ICONS, SERVICE_TONES, toneOf } from "./serviceLook";
import { preloadSteps } from "./ServiceWorkspace";

/**
 * Step 1 on the home page: every service as a small card, two in a row on a phone and four on a laptop.
 * A tap opens the three-step window over the page (components/services/ServiceWorkspace.tsx). Each card is
 * also a real link to the service's page, for search engines and "open in a new tab".
 */
export function ServiceHub() {
  const { lang, t } = useLang();

  return (
    <section id="services" aria-labelledby="services-title" className="mx-auto max-w-5xl scroll-mt-28 px-3 pt-4 sm:px-6">
      <h2 id="services-title" className="text-center text-xl font-extrabold text-dark sm:text-2xl">
        {t.tilesTitle}
      </h2>
      {SERVICE_HUB.map((group) => {
        const tone = SERVICE_TONES[group.tone];
        return (
          <section key={group.id} aria-labelledby={`hub-${group.id}`} className="mt-4 first-of-type:mt-2">
            <h3 id={`hub-${group.id}`} className="flex items-center gap-2 text-[15px] font-bold text-dark sm:text-lg">
              <span className={cn("h-5 w-1.5 rounded-full", tone.bar)} aria-hidden="true" />
              {group.title[lang]}
            </h3>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
              {group.cards.map((card) => {
                const Icon = SERVICE_ICONS[card.icon]!;
                return (
                  <Link
                    key={card.id}
                    href={PATHS[card.page][lang]}
                    prefetch={false}
                    aria-haspopup="dialog"
                    data-seva={card.id}
                    onPointerDown={preloadSteps}
                    onClick={(event) => onSevaLink(event, card.id)}
                    className={cn(
                      // An odd last card takes two places, so no row ends in a gap on a phone.
                      "last:odd:col-span-2 relative flex h-[6.75rem] w-full flex-col justify-center gap-1.5 rounded-2xl border-2 px-2.5 py-2 text-left shadow-sm transition-colors sm:h-28 sm:px-3.5",
                      "outline-none focus-visible:ring-2 focus-visible:ring-primary-dark focus-visible:ring-offset-2",
                      toneOf(card.id).card,
                    )}
                  >
                    <span className="flex items-center gap-2 sm:gap-2.5">
                      <span
                        className={cn(
                          "flex size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm max-[359px]:size-8 sm:size-10",
                          toneOf(card.id).badge,
                        )}
                      >
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 text-[13.5px] font-bold leading-[1.3] text-dark max-[359px]:text-xs sm:text-[15px]">
                        {card.title[lang]}
                      </span>
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="min-w-0 flex-1 text-[11.5px] leading-[1.35] text-dark/75 sm:text-[13px]">{card.text[lang]}</span>
                      <ChevronRight className="size-4 shrink-0 text-dark/50" aria-hidden="true" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}
    </section>
  );
}
