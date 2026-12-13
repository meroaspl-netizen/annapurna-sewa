"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, Clock, FileText } from "lucide-react";
import { PATHS } from "@/lib/i18n";
import { FEE_GROUPS, feeBreakdown, formatNpr } from "@/lib/fees";
import { FeeBreakdown } from "@/components/calculator/FeeBreakdown";
import {
  PERMIT_DOCUMENTS,
  PROCESSING_TIME,
  SERVICES,
} from "@/lib/site-content";
import { ChoiceButton } from "@/components/ui/ChoiceButton";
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
          age: group.label[lang],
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
        `• ${t.permitAge}: ${result.age}`,
        `• ${t.permitCompany}: ${result.company}`,
        `• ${t.permitTotal}: ${formatNpr(result.fee.total)}`,
        `  (${t.splitGovernment} ${formatNpr(result.fee.government)}, ${t.splitOurs} ${formatNpr(result.fee.ours)}, ${t.splitOnline} ${formatNpr(result.fee.online)})`,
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
          {FEE_GROUPS.map((option) => (
            <ChoiceButton
              key={option.id}
              name="permitAge"
              label={option.label[lang]}
              checked={option.id === groupId}
              onSelect={() => setGroupId(option.id)}
            />
          ))}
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
            <FeeBreakdown group={result.group} company={result.kind} />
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
