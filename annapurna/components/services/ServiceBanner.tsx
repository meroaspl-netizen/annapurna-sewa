"use client";

import Image from "next/image";
import { AlertTriangle, Info, MessageCircle } from "lucide-react";
import { cn } from "@/lib/cn";
import { BANNERS, type ServiceBanner as ServiceBannerData } from "@/lib/banners";
import { useLang } from "@/components/ui/LangProvider";
import { PictureSlider } from "@/components/ui/PictureSlider";
import { useSendWhatsApp } from "@/components/ui/useSendWhatsApp";
import type { Dictionary, Lang } from "@/lib/i18n";
import { PERMIT_DOCUMENTS } from "@/lib/site-content";
import { DOCS } from "@/lib/document-services";
import { SSF } from "@/lib/ssf";
import { documentLines } from "@/lib/whatsapp";

type Item = { ne: string; en: string };

/** Every document the service can need, the conditional ones marked, for the banner's request. */
function bannerDocuments(id: keyof typeof BANNERS, lang: Lang, t: Dictionary): string[] {
  const plain = (items: readonly Item[]) => items.map((item) => item[lang]);
  const marked = (items: readonly Item[], label: string) => items.map((item) => `${item[lang]} ${label}`);
  const extra = (all: readonly Item[], base: readonly Item[]) => all.filter((item) => !base.some((b) => b.en === item.en));
  if (id === "shram") {
    return [
      ...plain(PERMIT_DOCUMENTS.sameCompany),
      ...marked(extra(PERMIT_DOCUMENTS.changedCompany, PERMIT_DOCUMENTS.sameCompany), t.waIfChanged),
    ];
  }
  if (id === "police") {
    return [...plain(DOCS.police.common), ...marked(DOCS.police.married, t.waIfMarried), ...marked(DOCS.police.unmarried, t.waIfUnmarried)];
  }
  return [...plain(SSF.kyc.common), ...marked(SSF.kyc.married, t.waIfMarried), ...marked(SSF.kyc.unmarried, t.waIfUnmarried)];
}

/**
 * The owner's picture banner at the top of a service page (16:9, shown whole on a phone and a laptop),
 * a small notice that it is for information, and one WhatsApp button that sends every document.
 */
export function ServiceBanner({ id, className }: { id: keyof typeof BANNERS; className?: string }) {
  const { lang, t } = useLang();
  const send = useSendWhatsApp();
  const b: ServiceBannerData = BANNERS[id];

  return (
    <section className={cn("mx-auto max-w-3xl px-3 pt-4 sm:px-6 sm:pt-6", className)}>
      <div className="overflow-hidden rounded-2xl border border-sky-200 bg-white shadow-md">
        {b.moreImages ? (
          <PictureSlider
            slides={[
              { src: b.image, alt: `${b.title[lang]} – ${b.subtitle[lang]}` },
              ...b.moreImages.map((slide) => ({ src: slide.src, alt: slide.alt[lang] })),
            ]}
            label={b.title[lang]}
            width={1672}
            height={941}
            framed={false}
            sizes="(min-width: 768px) 720px, 100vw"
          />
        ) : (
          <Image
            src={b.image}
            alt={`${b.title[lang]} – ${b.subtitle[lang]}`}
            width={1672}
            height={941}
            sizes="(min-width: 768px) 720px, 100vw"
            className="h-auto w-full"
            priority
          />
        )}
        <div className="space-y-2 px-3 py-3 sm:px-4">
          <p className="flex items-start gap-1.5 text-[11px] leading-relaxed text-dark/70 sm:text-xs">
            <Info className="mt-0.5 size-3.5 shrink-0 text-sky-600" aria-hidden="true" />
            <span>
              {t.bannerInfoNotice} {t.bannerNotGovernment}
            </span>
          </p>
          {id === "shram" && (
            <p className="flex items-start gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-2 text-xs font-semibold leading-relaxed text-amber-900 sm:text-sm">
              <AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber-600" aria-hidden="true" />
              <span>{t.shramHolidayNotice}</span>
            </p>
          )}
          <button
            type="button"
            onClick={() => send([b.message[lang], ...documentLines(t.waDocsTitle, bannerDocuments(id, lang, t)), "", t.kycMessageEnd].join("\n"))}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-red-700 px-4 py-2.5 text-sm font-bold text-white shadow-md transition-transform hover:-translate-y-0.5"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            {b.button[lang]}
          </button>
        </div>
      </div>
    </section>
  );
}
