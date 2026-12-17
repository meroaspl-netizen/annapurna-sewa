"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Dialog, Heading, Modal } from "react-aria-components";
import { CheckCircle2, X } from "lucide-react";
import { DESTINATIONS, type Destination } from "@/lib/countries";
import { fill, PATHS } from "@/lib/i18n";
import { cn } from "@/lib/cn";
import { useLang } from "@/components/ui/LangProvider";
import { useSendWhatsApp } from "@/components/ui/useSendWhatsApp";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { documentLines } from "@/lib/whatsapp";

/**
 * The moving strip of destination countries, first on the home page right under the header (owner, 2026-12-17). Tapping one opens the main
 * renewal documents for that country. The strip stops while a finger, the
 * mouse or the keyboard is on it, and while a country is open.
 */
export function FlagsMarquee() {
  const { lang, t } = useLang();
  const send = useSendWhatsApp();
  const [chosen, setChosen] = useState<Destination | null>(null);
  // Doubled once on purpose, for a seamless CSS loop.
  const looped = [...DESTINATIONS, ...DESTINATIONS];

  return (
    <div className="border-b border-black/5 bg-dark pt-3 pb-2.5">
      <div className="px-4 text-center">
        <p className="text-[15px] leading-snug font-bold text-white sm:text-lg">
          {t.countryAsk}
        </p>
        <p className="mt-0.5 text-[11px] text-white/70 sm:text-xs">{t.countryHint}</p>
      </div>
      <div className="group mt-2.5 overflow-hidden">
        <div
          className={cn(
            "flex w-max animate-marquee gap-3 motion-reduce:animate-none group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] group-active:[animation-play-state:paused]",
            chosen && "[animation-play-state:paused]",
          )}
        >
          {looped.map((destination, index) => (
            <button
              type="button"
              key={`${destination.name.en}-${index}`}
              // The second copy is only there for the loop.
              tabIndex={index >= DESTINATIONS.length ? -1 : undefined}
              aria-hidden={index >= DESTINATIONS.length ? true : undefined}
              onClick={() => setChosen(destination)}
              className="flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-semibold text-white/90 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Image
                src={`/flags/${destination.code}.svg`}
                alt=""
                width={24}
                height={24}
                unoptimized
                loading="eager"
                className="size-6 shrink-0 rounded-full object-cover ring-2 ring-white/80"
              />
              <span>{destination.name[lang]}</span>
            </button>
          ))}
        </div>
      </div>

      <Modal
        isDismissable
        isOpen={chosen !== null}
        onOpenChange={(open) => !open && setChosen(null)}
        className="fixed inset-0 z-[110] flex items-center justify-center p-4 data-[entering]:animate-modal-in"
      >
        <div className="fixed inset-0 -z-10 bg-black/40" aria-hidden="true" />
        <Dialog className="max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-5 shadow-brand outline-none sm:p-6">
          {chosen && (
            <>
              <div className="flex items-start justify-between gap-3">
                <Heading
                  slot="title"
                  className="flex items-center gap-2 text-lg font-bold text-dark"
                >
                  <Image
                    src={`/flags/${chosen.code}.svg`}
                    alt=""
                    width={28}
                    height={28}
                    unoptimized
                    loading="eager"
                    className="size-7 shrink-0 rounded-full object-cover ring-2 ring-black/10"
                  />
                  {fill(t.countryTitle, { country: chosen.name[lang] })}
                </Heading>
                <button
                  type="button"
                  onClick={() => setChosen(null)}
                  aria-label={t.calcClose}
                  className="rounded-full p-2 text-muted hover:bg-black/5"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>

              <ul className="mt-4 space-y-2 text-sm text-dark">
                {[t.countryPassport, chosen.card[lang], t.countryChanged].map(
                  (item) => (
                    <li key={item} className="flex gap-2">
                      <CheckCircle2
                        className="mt-0.5 size-4 shrink-0 text-emerald-700"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ),
                )}
              </ul>

              <p className="mt-4 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-dark">
                {t.countryNewNote}{" "}
                <Link
                  href={PATHS.newShram[lang]}
                  className="font-semibold text-primary-dark underline"
                >
                  {t.countryNewLink}
                </Link>
              </p>

              <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                <Link
                  href={PATHS.shram[lang]}
                  className="flex min-h-12 flex-1 items-center justify-center rounded-xl border-2 border-primary-dark px-4 text-sm font-bold text-primary-dark hover:bg-primary/5"
                >
                  {t.countryFees}
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    send(
                      [
                        fill(t.countryMessage, { country: chosen.name[lang] }),
                        ...documentLines(t.waDocsTitle, [
                          t.countryPassport,
                          chosen.card[lang],
                          t.countryChanged,
                        ]),
                        "",
                        t.kycMessageEnd,
                      ].join("\n"),
                    )
                  }
                  className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 text-sm font-bold text-white hover:brightness-95"
                >
                  <WhatsAppIcon className="size-5" />
                  {t.countrySend}
                </button>
              </div>
            </>
          )}
        </Dialog>
      </Modal>
    </div>
  );
}
