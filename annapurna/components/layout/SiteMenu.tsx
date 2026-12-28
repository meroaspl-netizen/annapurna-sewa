"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { MapPin, Menu, Phone, X } from "lucide-react";
import { WHATSAPP_CHANNEL_URL, ADDRESS_DISPLAY, LANDLINE_DISPLAY, LANDLINE_E164, MAPS_URL, PHONE_DISPLAY, PHONE_E164, WHATSAPP_MESSAGES } from "@/lib/constants";
import { getDictionary, PATHS, type Lang } from "@/lib/i18n";
import { MENU_GROUPS } from "@/lib/menu";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

/** The ☰ button in the header and the panel of every page it opens. */
const NEPALI_DIGITS = "०१२३४५६७८९";

/** Menu items are numbered within each group, in Nepali digits on the Nepali site. */
function menuNumber(n: number, lang: Lang): string {
  const digits = String(n);
  return lang === "ne" ? digits.replace(/\d/g, (d) => NEPALI_DIGITS.charAt(Number(d))) : digits;
}

export function SiteMenu({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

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
          <nav className="absolute inset-y-0 right-0 flex w-[22rem] max-w-[88vw] flex-col bg-white shadow-2xl">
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
              {MENU_GROUPS.map((group) => (
                <div key={group.title.en} className="mt-3">
                  <p className="px-3 text-xs font-bold uppercase tracking-wide text-muted">{group.title[lang]}</p>
                  <ul className="mt-1">
                    {group.items.map((item, index) => {
                      const href = PATHS[item.page][lang] + (item.hash ?? "");
                      const current = !item.hash && pathname === href;
                      return (
                        <li key={item.page + (item.hash ?? "")}>
                          <Link
                            href={href}
                            onClick={() => setOpen(false)}
                            aria-current={current ? "page" : undefined}
                            className={cn(
                              "flex items-center gap-3 rounded-xl px-3 py-2.5 text-dark hover:bg-blue-50",
                              current && "bg-blue-100 font-bold text-primary-dark",
                            )}
                          >
                            <span className="w-6 shrink-0 text-right text-xs font-semibold text-muted tabular-nums">
                              {menuNumber(index + 1, lang)}.
                            </span>
                            <span aria-hidden="true" className="w-6 text-center">{item.icon}</span>
                            <span>{item.label[lang]}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}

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
