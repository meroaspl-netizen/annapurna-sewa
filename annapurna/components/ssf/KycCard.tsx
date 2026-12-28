"use client";

import { useState } from "react";
import { CheckCircle2, IdCard, ShieldCheck } from "lucide-react";
import { getKycDocuments, type MaritalStatus } from "@/lib/ssf";
import { ChoiceButton } from "@/components/ui/ChoiceButton";
import { useLang } from "@/components/ui/LangProvider";
import { useHash } from "@/components/ui/useHash";
import { useSendWhatsApp } from "@/components/ui/useSendWhatsApp";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { documentLines } from "@/lib/whatsapp";
import { SEND_BUTTON_CLASS, ServiceCardShell } from "@/components/services/ServiceCardShell";

export function KycCard({ only }: { only?: MaritalStatus }) {
  const { lang, t } = useLang();
  const send = useSendWhatsApp();
  const [picked, setStatus] = useState<MaritalStatus | null>(null);
  // The home page card can arrive with the choice already made: /ssf#married.
  const hash = useHash();
  const status = only ?? picked ?? (hash === "married" || hash === "unmarried" ? hash : null);
  const [showError, setShowError] = useState(false);

  const options: { id: MaritalStatus; label: string }[] = [
    { id: "married", label: t.kycMarried },
    { id: "unmarried", label: t.kycUnmarried },
  ];
  const documents = status ? getKycDocuments(status, lang) : null;

  function handleSend() {
    setShowError(!status);
    if (!status || !documents) return;
    send(
      [
        t.kycMessage,
        "",
        `• ${t.kycMessageStatus}: ${status === "married" ? t.kycMarried : t.kycUnmarried}`,
        ...documentLines(t.waDocsTitle, [...documents.common, ...documents.extra]),
        "",
        t.kycMessageEnd,
      ].join("\n"),
    );
  }

  return (
    <ServiceCardShell Icon={IdCard} title={t.kycTitle} subtitle={t.kycSubtitle} bare={Boolean(only)}>
      {!only && <fieldset className="relative mt-4">
        {options.map((option) => (
          <span key={option.id} id={option.id} className="absolute -top-28 scroll-mt-28" aria-hidden="true" />
        ))}
        <legend className="mb-1.5 text-sm font-medium text-dark">{t.kycStatus}</legend>
        <div className="grid grid-cols-2 gap-2">
          {options.map((option) => (
            <ChoiceButton
              key={option.id}
              name="kycStatus"
              label={option.label}
              checked={option.id === status}
              onSelect={() => {
                setStatus(option.id);
                setShowError(false);
              }}
            />
          ))}
        </div>
      </fieldset>}

      <div aria-live="polite" className="my-4 rounded-xl bg-primary/5 p-4">
        {documents ? (
          <>
            <p className="text-sm font-bold text-dark">{t.kycDocsTitle}</p>
            <ul className="mt-2 space-y-1.5 text-sm text-dark">
              {[...documents.common, ...documents.extra].map((item) => (
                <li key={item} className="flex gap-2">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-700" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs leading-relaxed text-dark/70">{t.kycMatch}</p>
          </>
        ) : (
          <p className="text-sm leading-relaxed text-dark/80">{t.kycEmpty}</p>
        )}
      </div>

      <div className="mt-auto">
        {showError && (
          <p role="alert" className="mb-2 text-sm text-secondary-dark">
            {t.kycError}
          </p>
        )}
        <button type="button" onClick={handleSend} className={SEND_BUTTON_CLASS}>
          <WhatsAppIcon className="size-5 shrink-0" />
          {t.kycButton}
        </button>
        <p className="mt-2 text-center text-xs text-dark/70">{t.kycSendNote}</p>
        <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-dark/70">
          <ShieldCheck className="size-4 shrink-0 text-primary" aria-hidden="true" />
          {t.kycPrivacy}
        </p>
      </div>
    </ServiceCardShell>
  );
}
