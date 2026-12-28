"use client";

import { useState, type ReactNode } from "react";
import { CheckCircle2, ShieldCheck, type LucideIcon } from "lucide-react";
import { ChoiceButton } from "@/components/ui/ChoiceButton";
import { useLang } from "@/components/ui/LangProvider";
import { useHash } from "@/components/ui/useHash";
import { useSendWhatsApp } from "@/components/ui/useSendWhatsApp";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { documentLines } from "@/lib/whatsapp";
import { SEND_BUTTON_CLASS, ServiceCardShell } from "./ServiceCardShell";

interface DocsCardProps<T extends string> {
  name: string;
  Icon: LucideIcon;
  title: string;
  subtitle: string;
  legend: string;
  /** Label for the choice in the WhatsApp message, in the customer's voice. */
  messageLabel: string;
  options: { id: T; label: string }[];
  documents: (choice: T) => string[];
  /** Small text under the document list. */
  note?: string;
  /** A highlighted line above the documents, for the chosen option. */
  before?: (choice: T) => string | undefined;
  message: string;
  button: string;
  /** Small text at the bottom, such as how to do it yourself. */
  footer?: ReactNode;
  /** The choice was already made in the three-step window: show only its answer. */
  only?: T;
}

/** Choose one option, see the documents needed, then send the request on WhatsApp. */
export function DocsCard<T extends string>(props: DocsCardProps<T>) {
  const { t } = useLang();
  const send = useSendWhatsApp();
  const [picked, setChoice] = useState<T | null>(null);
  // A home page card can arrive with the choice already made, e.g. /police#married.
  const hash = useHash();
  const choice = props.only ?? picked ?? props.options.find((option) => option.id === hash)?.id ?? null;
  const [showError, setShowError] = useState(false);
  const chosen = props.options.find((option) => option.id === choice);

  function handleSend() {
    setShowError(!chosen);
    if (!chosen) return;
    send(
      [
        props.message,
        "",
        `• ${props.messageLabel}: ${chosen.label}`,
        ...documentLines(t.waDocsTitle, props.documents(chosen.id)),
        "",
        t.kycMessageEnd,
      ].join("\n"),
    );
  }

  return (
    <ServiceCardShell
      Icon={props.Icon}
      title={props.title}
      subtitle={props.subtitle}
      bare={Boolean(props.only)}
    >
      {!props.only && <fieldset className="relative mt-4">
        {props.options.map((option) => (
          <span key={option.id} id={option.id} className="absolute -top-28 scroll-mt-28" aria-hidden="true" />
        ))}
        <legend className="mb-1.5 text-sm font-medium text-dark">
          {props.legend}
        </legend>
        <div className="grid grid-cols-2 gap-2">
          {props.options.map((option) => (
            <ChoiceButton
              key={option.id}
              name={props.name}
              label={option.label}
              checked={option.id === choice}
              onSelect={() => {
                setChoice(option.id);
                setShowError(false);
              }}
            />
          ))}
        </div>
      </fieldset>}

      <div aria-live="polite" className="my-4 rounded-xl bg-primary/5 p-4">
        {choice ? (
          <>
            {props.before?.(choice) && (
              <p className="mb-3 whitespace-pre-line rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm leading-relaxed text-dark">
                {props.before(choice)}
              </p>
            )}
            <p className="text-sm font-bold text-dark">{t.kycDocsTitle}</p>
            <ul className="mt-2 space-y-1.5 text-sm text-dark">
              {props.documents(choice).map((item) => (
                <li key={item} className="flex gap-2">
                  <CheckCircle2
                    className="mt-0.5 size-4 shrink-0 text-emerald-700"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
            {props.note && (
              <p className="mt-3 text-xs leading-relaxed text-dark/70">
                {props.note}
              </p>
            )}
          </>
        ) : (
          <p className="text-sm leading-relaxed text-dark/80">{t.docsEmpty}</p>
        )}
      </div>

      <div className="mt-auto">
        {showError && (
          <p role="alert" className="mb-2 text-sm text-secondary-dark">
            {t.docsError}
          </p>
        )}
        <button
          type="button"
          onClick={handleSend}
          className={SEND_BUTTON_CLASS}
        >
          <WhatsAppIcon className="size-5 shrink-0" />
          {props.button}
        </button>
        <p className="mt-2 text-center text-xs text-dark/70">{t.kycSendNote}</p>
        <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-dark/70">
          <ShieldCheck
            className="size-4 shrink-0 text-primary"
            aria-hidden="true"
          />
          {t.kycPrivacy}
        </p>
        {props.footer}
      </div>
    </ServiceCardShell>
  );
}

/** "You can do this yourself online" note with the official website. */
export function SelfHelpNote({
  text,
  href,
  linkLabel,
}: {
  text: string;
  href: string;
  linkLabel: string;
}) {
  return (
    <p className="mt-3 rounded-lg border border-black/10 bg-white px-3 py-2 text-xs leading-relaxed text-dark/75">
      {text}{" "}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-primary-dark underline"
      >
        {linkLabel} ↗
      </a>
    </p>
  );
}
