"use client";

import { AlertTriangle, ChevronDown, ExternalLink, FileCheck2, MessageCircle, Phone } from "lucide-react";
import { WELFARE_BENEFITS, WELFARE_CONTACTS, WELFARE_OTHER, WELFARE_SOURCE } from "@/lib/welfare";
import { fill } from "@/lib/i18n";
import { useLang } from "@/components/ui/LangProvider";
import { useSendWhatsApp } from "@/components/ui/useSendWhatsApp";

export function WelfareGuide() {
  const { lang, t } = useLang();
  const send = useSendWhatsApp();

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-6 sm:px-6">
      <div className="flex gap-3 rounded-2xl border-2 border-red-300 bg-red-50 p-4 text-dark">
        <AlertTriangle className="mt-0.5 size-6 shrink-0 text-red-600" aria-hidden="true" />
        <div>
          <p className="font-bold text-red-800">{t.welfareDeadlineTitle}</p>
          <p className="mt-1 text-sm">{t.welfareDeadlineText}</p>
        </div>
      </div>

      <div className="space-y-3">
        {WELFARE_BENEFITS.map((benefit) => (
          <details key={benefit.id} className="group overflow-hidden rounded-2xl border border-blue-200 bg-white/90 shadow-sm">
            <summary className="flex cursor-pointer list-none items-center gap-3 p-4 [&::-webkit-details-marker]:hidden">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 text-white">
                <FileCheck2 className="size-5" aria-hidden="true" />
              </span>
              <span className="flex-1 font-bold leading-snug text-dark">{benefit.title[lang]}</span>
              <ChevronDown className="size-5 shrink-0 text-primary-dark transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <div className="space-y-3 border-t border-blue-100 p-4 text-sm text-dark/85">
              <p>{benefit.who[lang]}</p>
              {benefit.deadline && (
                <p className="rounded-lg bg-amber-50 px-3 py-2 font-semibold text-amber-900">⏰ {benefit.deadline[lang]}</p>
              )}
              <div>
                <p className="font-bold text-dark">{t.welfareDocuments}</p>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  {benefit.documents.map((doc) => (
                    <li key={doc.en}>{doc[lang]}</li>
                  ))}
                </ul>
                <p className="mt-2 text-xs text-muted">{t.welfareNotary}</p>
              </div>
              <button
                type="button"
                onClick={() => send(fill(t.welfareMessage, { topic: benefit.title[lang] }))}
                className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-4 py-2 font-bold text-white shadow-sm hover:bg-green-700"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                {t.welfareHelpButton}
              </button>
            </div>
          </details>
        ))}
      </div>

      <div className="rounded-2xl border border-black/10 bg-white/80 p-4">
        <p className="font-bold text-dark">{t.welfareOtherTitle}</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-dark/85">
          {WELFARE_OTHER.map((item) => (
            <li key={item.en}>{item[lang]}</li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4">
        <p className="font-bold text-dark">{t.welfareContactsTitle}</p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {WELFARE_CONTACTS.map((c) => (
            <li key={c.value}>
              <a href={c.href} className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-sm shadow-sm">
                <Phone className="size-4 shrink-0 text-emerald-700" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block text-xs text-muted">{c.label[lang]}</span>
                  <span className="block break-all font-bold text-dark">{c.value}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <p className="rounded-xl bg-amber-50 px-4 py-3 text-xs text-amber-900">
        {fill(t.welfareSource, { date: WELFARE_SOURCE.checked })}{" "}
        <a href={WELFARE_SOURCE.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold underline">
          feb.gov.np <ExternalLink className="size-3" aria-hidden="true" />
        </a>
      </p>
    </div>
  );
}
