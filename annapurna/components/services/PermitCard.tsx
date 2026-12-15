"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, Clock, FileText, ShieldCheck } from "lucide-react";
import { fill, PATHS } from "@/lib/i18n";
import { FEE_GROUPS, feeBreakdown, formatNprFor } from "@/lib/fees";
import { cn } from "@/lib/cn";
import {
  PERMIT_DOCUMENTS,
  PROCESSING_TIME,
  SERVICES,
} from "@/lib/site-content";
import { ChoiceButton } from "@/components/ui/ChoiceButton";
import { DocsResponsibilityNote } from "@/components/ui/DocsResponsibilityNote";
import { useLang } from "@/components/ui/LangProvider";
import { useSendWhatsApp } from "@/components/ui/useSendWhatsApp";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { documentLines } from "@/lib/whatsapp";
import { SEND_BUTTON_CLASS, ServiceCardShell } from "./ServiceCardShell";

type Company = "same" | "changed";

export function PermitCard() {
  const { lang, t } = useLang();
  const send = useSendWhatsApp();
  const [groupId, setGroupId] = useState<string | null>(null);
  const [company, setCompany] = useState<Company | null>(null);
  const [showError, setShowError] = useState(false);

  const service = SERVICES.permit;
  const companies: { id: Company; label: string }[] = [
    { id: "same", label: t.calcSame },
    { id: "changed", label: t.calcChanged },
  ];

  const group = FEE_GROUPS.find((option) => option.id === groupId);
  const result =
    group && company
      ? {
          age: group.short[lang],
          company: company === "same" ? t.calcSame : t.calcChanged,
          group,
          kind:
            company === "same"
              ? ("sameCompany" as const)
              : ("changedCompany" as const),
          fee: feeBreakdown(
            group,
            company === "same" ? "sameCompany" : "changedCompany",
          ),
          time: (company === "same"
            ? PROCESSING_TIME.sameCompany
            : PROCESSING_TIME.changedCompanyOrNew)[lang],
        }
      : null;

  function handleSend() {
    setShowError(!result);
    if (!result) return;
    send(
      [
        t.permitMessage,
        "",
        `• ${t.waMyAge}: ${result.age}`,
        `• ${t.permitCompany}: ${result.company}`,
        `• ${t.permitTotalTitle}: ${formatNprFor(result.fee.total, lang)}`,
        `  (${t.permitTotalNote})`,
        `• ${t.permitTime}: ${result.time}`,
        ...documentLines(
          t.waDocsTitle,
          PERMIT_DOCUMENTS[result.kind].map((item) => item[lang]),
        ),
        "",
        t.permitMessageEnd,
      ].join("\n"),
    );
  }

  return (
    <ServiceCardShell
      Icon={FileText}
      title={service.title[lang]}
      subtitle={service.subtitle[lang]}
    >
      <fieldset className="mt-4">
        <legend className="mb-1.5 text-sm font-medium text-dark">
          {t.permitAge}
        </legend>
        <div className="grid gap-2">
          {FEE_GROUPS.map((option) => {
            const checked = option.id === groupId;
            return (
              <label
                key={option.id}
                className={cn(
                  "flex cursor-pointer items-center gap-3 rounded-xl border-2 px-3 py-2.5 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary",
                  checked ? "border-primary-dark bg-primary/10 shadow-sm" : "border-black/10 bg-white hover:border-primary/40",
                )}
              >
                <input type="radio" name="permitAge" checked={checked} onChange={() => setGroupId(option.id)} className="sr-only" />
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex size-5 shrink-0 items-center justify-center rounded-full border-2",
                    checked ? "border-primary-dark" : "border-black/30",
                  )}
                >
                  {checked && <span className="size-2.5 rounded-full bg-primary-dark" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-base font-bold text-dark">{fill(t.permitAgeTitle, { range: option.short[lang] })}</span>
                  <span className="flex items-center gap-1 text-xs text-dark/70">
                    <ShieldCheck className="size-3.5 shrink-0 text-emerald-700" aria-hidden="true" />
                    {fill(t.permitPackageSub, { amount: formatNprFor(option.insurance, lang) })}
                  </span>
                </span>
                <span className="shrink-0 text-right">
                  <span className="block text-sm font-extrabold text-primary-dark">{formatNprFor(option.sameCompany, lang)}</span>
                  <span className="block text-[11px] text-dark/60">{t.permitFrom}</span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="mt-4">
        <legend className="mb-1.5 text-sm font-medium text-dark">
          {t.permitCompany}
        </legend>
        <div className="grid grid-cols-2 gap-2">
          {companies.map((option) => (
            <ChoiceButton
              key={option.id}
              name="permitCompany"
              label={option.label}
              checked={option.id === company}
              onSelect={() => setCompany(option.id)}
            />
          ))}
        </div>
        {company && (
          <div
            aria-live="polite"
            className="mt-2 rounded-lg border border-black/10 bg-white px-3 py-2"
          >
            <p className="text-xs font-semibold text-dark">{t.permitDocs}</p>
            <ul className="mt-1 space-y-0.5 text-xs leading-relaxed text-dark/80">
              {PERMIT_DOCUMENTS[
                company === "same" ? "sameCompany" : "changedCompany"
              ].map((item) => (
                <li key={item.en} className="flex gap-1.5">
                  <CheckCircle2
                    className="mt-0.5 size-3.5 shrink-0 text-emerald-700"
                    aria-hidden="true"
                  />
                  {item[lang]}
                </li>
              ))}
            </ul>
          </div>
        )}
      </fieldset>

      <div aria-live="polite" className="my-4 rounded-xl bg-primary/5 p-4">
        {result ? (
          <>
            <p className="text-sm font-semibold text-dark">{t.permitTotalTitle}</p>
            <p className="mt-1 text-3xl font-extrabold text-primary-dark">{formatNprFor(result.fee.total, lang)}</p>
            <p className="mt-1 flex items-start gap-1.5 text-xs leading-relaxed text-dark/75">
              <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-emerald-700" aria-hidden="true" />
              {t.permitTotalNote}
            </p>
            <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-dark">
              <Clock
                className="size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              {t.permitTime}: {result.time}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-dark/70">
              {t.permitTimeNote}
            </p>
          </>
        ) : (
          <p className="text-sm leading-relaxed text-dark/80">
            {t.permitEmpty}
          </p>
        )}
      </div>

      <div className="mt-auto">
        <DocsResponsibilityNote lang={lang} className="mb-3" />
        {showError && !result && (
          <p role="alert" className="mb-2 text-sm text-secondary-dark">
            {t.permitError}
          </p>
        )}
        <button
          type="button"
          onClick={handleSend}
          className={SEND_BUTTON_CLASS}
        >
          <WhatsAppIcon className="size-5 shrink-0" />
          {service.button[lang]}
        </button>
        <Link
          href={PATHS.newShram[lang]}
          className="mt-3 block py-1 text-center text-sm font-semibold text-primary-dark underline"
        >
          {t.newApproval}
        </Link>
      </div>
    </ServiceCardShell>
  );
}
