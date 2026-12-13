"use client";

import Image from "next/image";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { BANNERS } from "@/lib/banners";
import { useLang } from "@/components/ui/LangProvider";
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

/** Photo banner at the top of a service page, with one WhatsApp button. */
export function ServiceBanner({ id }: { id: keyof typeof BANNERS }) {
  const { lang, t } = useLang();
  const send = useSendWhatsApp();
  const b = BANNERS[id];
  const slogan = "slogan" in b ? b.slogan[lang] : null;

  return (
    <section className="mx-auto max-w-5xl px-4 pt-6 sm:px-6">
      <div className="relative grid overflow-hidden rounded-3xl border border-sky-200 bg-gradient-to-br from-sky-100 via-white to-blue-100 shadow-md sm:grid-cols-[minmax(0,300px)_1fr]">
        <div className="relative h-80 sm:h-auto sm:min-h-[400px]">
          <Image
            src={b.image}
            alt=""
            fill
            sizes="(min-width: 640px) 300px, 100vw"
            className="object-cover object-top"
            priority
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white via-white/0 to-white/0 sm:bg-gradient-to-r sm:from-white/0 sm:via-white/0 sm:to-sky-50" />
        </div>
        <div className="relative px-5 pb-6 pt-1 sm:py-7 sm:pr-8">
          <p className="inline-block rounded-full bg-amber-300 px-3 py-1 text-xs font-bold text-dark sm:text-sm">
            {b.kicker[lang]}
          </p>
          <h2 className="mt-3 inline-block -rotate-1 rounded-xl bg-gradient-to-r from-red-600 to-red-700 px-4 py-2 text-2xl font-extrabold leading-snug text-white shadow-lg sm:text-3xl">
            {b.title[lang]}
          </h2>
          <p className="mt-3 font-semibold text-primary-dark">{b.subtitle[lang]}</p>

          <div className="mt-4 rounded-2xl border border-blue-200 bg-white/90 p-4">
            <p className="text-sm font-bold text-blue-900">{b.pointsTitle[lang]}</p>
            <ul className="mt-2 space-y-1.5">
              {b.points.map((point) => (
                <li key={point.en} className="flex gap-2 text-sm text-dark">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  <span>{point[lang]}</span>
                </li>
              ))}
            </ul>
          </div>

          {slogan && <p className="mt-4 text-lg font-extrabold text-blue-900">{slogan}</p>}

          <button
            type="button"
            onClick={() => send([b.message[lang], ...documentLines(t.waDocsTitle, bannerDocuments(id, lang, t)), "", t.kycMessageEnd].join("\n"))}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-red-700 px-5 py-3 font-bold text-white shadow-md transition-transform hover:-translate-y-0.5 sm:w-auto"
          >
            <MessageCircle className="size-5" aria-hidden="true" />
            {b.button[lang]}
          </button>
          <p className="mt-2 text-xs text-muted">{t.bannerNotGovernment}</p>
        </div>
      </div>
    </section>
  );
}
