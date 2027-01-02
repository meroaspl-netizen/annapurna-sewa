"use client";

import Link from "next/link";
import { cn } from "@/lib/cn";
import { PATHS } from "@/lib/i18n";
import { SERVICE_HUB } from "@/lib/service-hub";
import { useLang } from "@/components/ui/LangProvider";
import { onSevaLink } from "./seva";
import { SERVICE_ICONS, SERVICE_TONES, toneOf } from "./serviceLook";
import { preloadSteps } from "./ServiceWorkspace";

/**
 * Step 1 on the home page: every service as a small box with a round picture, three in a row on a phone and five on a laptop.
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
            {/* Wrapping boxes, so a last row that is not full stands in the middle. */}
            <div className="mt-2 flex flex-wrap justify-center gap-2 sm:gap-3">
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
                      "glow-border flex w-[calc((100%-1rem)/3)] flex-col items-center gap-1.5 rounded-2xl border-2 px-1 py-2.5 text-center shadow-sm transition hover:shadow-md active:scale-[0.98] sm:w-[calc((100%-1.5rem)/3)] sm:px-3 sm:py-3.5 lg:w-[calc((100%-3rem)/5)] lg:px-2",
                      "outline-none focus-visible:ring-2 focus-visible:ring-primary-dark focus-visible:ring-offset-2",
                      toneOf(card.id).card,
                    )}
                  >
                    <span className={cn("flex size-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-white shadow-sm ring-4 ring-white sm:size-12", toneOf(card.id).badge)}>
                      <Icon className="size-5 sm:size-6" aria-hidden="true" />
                    </span>
                    <span className="flex w-full flex-1 items-center justify-center text-balance break-words text-[12.5px] font-bold leading-[1.3] text-dark max-[359px]:text-[11.5px] sm:flex-none sm:text-[15px]">
                      {card.title[lang]}
                    </span>
                    {/* Three in a row leaves no room for it on a phone; the window tells the same. */}
                    <span className="text-balance text-[13px] leading-[1.35] text-dark/75 max-sm:sr-only">{card.text[lang]}</span>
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
