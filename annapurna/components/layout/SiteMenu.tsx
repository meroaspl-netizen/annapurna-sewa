"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { MapPin, Menu, Phone, X } from "lucide-react";
import { WHATSAPP_CHANNEL_URL, ADDRESS_DISPLAY, LANDLINE_DISPLAY, LANDLINE_E164, MAPS_URL, PHONE_DISPLAY, PHONE_E164, WHATSAPP_MESSAGES } from "@/lib/constants";
import { getDictionary, PATHS, type Lang } from "@/lib/i18n";
import { SERVICE_HUB } from "@/lib/service-hub";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";
import { onSevaLink } from "@/components/services/seva";
import { SERVICE_ICONS, SERVICE_TONES, toneOf } from "@/components/services/serviceLook";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

/** The ☰ button in the header: the same services, groups and three-step window as the home page cards. */
export function SiteMenu({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="site-menu"
        className="flex h-10 items-center gap-1.5 rounded-full bg-primary-dark px-3 text-sm font-bold text-white shadow-sm max-[359px]:gap-1 max-[359px]:px-2 max-[359px]:text-xs hover:bg-primary"
      >
        <Menu className="size-5" aria-hidden="true" />
        <span>{t.menuOpen}</span>
      </button>

      {/* The header's blur would trap a fixed panel inside it, so the panel is placed on <body>. */}
      {open && createPortal(
        <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label={t.menuOpen} id="site-menu">
          <button
            type="button"
            aria-label={t.menuClose}
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/40"
          />
          <nav className="absolute inset-y-0 right-0 flex w-[24rem] max-w-[92vw] flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-black/10 px-4 py-3">
              <p className="text-lg font-bold text-dark">{t.menuOpen}</p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t.menuClose}
                className="flex size-10 items-center justify-center rounded-full hover:bg-black/5"
              >
                <X className="size-6" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-3 py-3">
              <div className="flex flex-wrap items-baseline gap-x-1">
                <Link
                  href={PATHS.home[lang]}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-2 font-semibold text-primary-dark hover:bg-blue-50"
                >
                  🏠 {t.menuHome}
                </Link>
                <a
                  href={WHATSAPP_CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-1 text-xs font-semibold text-green-700 underline underline-offset-2 hover:text-green-800"
                >
                  ({t.channelJoin})
                </a>
              </div>
              {SERVICE_HUB.map((group) => {
                const tone = SERVICE_TONES[group.tone];
                return (
                  <div key={group.id} className="mt-3">
                    <p className="flex items-center gap-2 px-1 text-sm font-bold text-dark">
                      <span className={cn("h-4 w-1.5 rounded-full", tone.bar)} aria-hidden="true" />
                      {group.title[lang]}
                    </p>
                    <ul className="mt-1.5 grid grid-cols-2 gap-1.5">
                      {group.cards.map((card) => {
                        const Icon = SERVICE_ICONS[card.icon]!;
                        return (
                          <li key={card.id} className="last:odd:col-span-2">
                            <Link
                              href={PATHS[card.page][lang]}
                              prefetch={false}
                              aria-haspopup="dialog"
                              data-menu-seva={card.id}
                              onClick={(event) => {
                                onSevaLink(event, card.id);
                                setOpen(false);
                              }}
                              className={cn("flex h-full min-h-14 items-center gap-2 rounded-xl border px-2 py-1.5 text-dark", toneOf(card.id).card)}
                            >
                              <span className={cn("flex size-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br text-white", toneOf(card.id).badge)}>
                                <Icon className="size-4" aria-hidden="true" />
                              </span>
                              <span className="min-w-0 text-[12.5px] font-semibold leading-tight">{card.title[lang]}</span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}

              <div className="mt-4 rounded-2xl border border-green-200 bg-green-50 p-3">
                <p className="px-1 text-xs font-bold uppercase tracking-wide text-green-800">📞 {t.menuContact}</p>
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 flex items-center gap-2 rounded-xl bg-green-600 px-3 py-2.5 font-bold text-white hover:bg-green-700"
                >
                  <WhatsAppIcon className="size-5" />
                  WhatsApp · {PHONE_DISPLAY}
                </a>
                <a
                  href={WHATSAPP_CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 flex items-center gap-2 rounded-xl border-2 border-green-600 bg-white px-3 py-2 text-sm font-bold text-green-800 hover:bg-green-100"
                >
                  📢 {t.channelFollow}
                </a>
                <a href={`tel:${PHONE_E164}`} className="mt-2 flex items-center gap-2 px-2 py-1.5 text-sm font-semibold text-dark">
                  <Phone className="size-4 text-green-700" aria-hidden="true" />
                  {PHONE_DISPLAY}
                </a>
                <a href={`tel:${LANDLINE_E164}`} className="flex items-center gap-2 px-2 py-1.5 text-sm font-semibold text-dark">
                  <Phone className="size-4 text-green-700" aria-hidden="true" />
                  {t.landlineLabel}: {LANDLINE_DISPLAY}
                </a>
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 px-2 py-1.5 text-sm text-dark/80">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-green-700" aria-hidden="true" />
                  {ADDRESS_DISPLAY[lang]}
                </a>
              </div>
            </div>
          </nav>
        </div>,
        document.body,
      )}
    </>
  );
}
