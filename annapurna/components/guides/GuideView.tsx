"use client";

import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Info,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import type { Guide, GuideContact } from "@/lib/guides";
import { fill } from "@/lib/i18n";
import { useLang } from "@/components/ui/LangProvider";
import { useSendWhatsApp } from "@/components/ui/useSendWhatsApp";

export function ContactCard({
  contact,
  label,
  urgent = false,
}: {
  contact: GuideContact;
  label: string;
  urgent?: boolean;
}) {
  const Icon = contact.href.startsWith("mailto:") ? Mail : Phone;
  return (
    <a
      href={contact.href}
      className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm shadow-sm ${urgent ? "border border-red-300 bg-red-50" : "bg-white"}`}
    >
      <Icon
        className={`size-4 shrink-0 ${urgent ? "text-red-600" : "text-emerald-700"}`}
        aria-hidden="true"
      />
      <span className="min-w-0">
        <span
          className={`block text-xs ${urgent ? "font-semibold text-red-700" : "text-muted"}`}
        >
          {label}
        </span>
        <span className="block break-all font-bold text-dark">
          {contact.value}
        </span>
      </span>
    </a>
  );
}

/** Our own pages are linked in the reader's language; government sites open in a new tab. */
function GuideLink({ url, label, main }: { url: string; label: string; main?: boolean }) {
  const { lang } = useLang();
  const cls = main
    ? "flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary-dark px-4 py-2 text-center text-[15px] font-bold text-white shadow-sm hover:opacity-90"
    : "inline-flex items-center gap-1 rounded-lg bg-blue-50 px-3 py-1.5 text-sm font-semibold text-primary-dark underline-offset-2 hover:underline";
  if (url.startsWith("tel:")) {
    return (
      <a href={url} className={cls}>
        <Phone className="size-4" aria-hidden="true" /> {label}
      </a>
    );
  }
  if (url.startsWith("/")) {
    return (
      <Link href={lang === "en" ? `/en${url}` : url} className={cls}>
        {label} →
      </Link>
    );
  }
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className={cls}>
      {label} <ExternalLink className="size-3" aria-hidden="true" />
    </a>
  );
}

/** `after` holds page-specific parts, such as a list of centres, by the section (from 0) they follow. */
export function GuideView({
  guide,
  after,
  only,
}: {
  guide: Guide;
  after?: Record<number, ReactNode>;
  /** In the three-step window: only these sections (from 0), first, without the page margins. */
  only?: number[];
}) {
  const { lang, t } = useLang();
  const send = useSendWhatsApp();

  const sections = only ? guide.sections.filter((_, index) => only.includes(index)) : guide.sections;

  return (
    <div className={only ? "flex flex-col gap-4" : "mx-auto max-w-3xl space-y-6 px-4 py-6 sm:px-6"}>
      <div className="flex gap-3 rounded-2xl border-2 border-red-300 bg-red-50 p-4 text-dark">
        <AlertTriangle
          className="mt-0.5 size-6 shrink-0 text-red-600"
          aria-hidden="true"
        />
        <div>
          <p className="font-bold text-red-800">{guide.alert.title[lang]}</p>
          <p className="mt-1 text-sm">{guide.alert.text[lang]}</p>
        </div>
      </div>

      <div className={`rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 ${only ? "order-2" : ""}`}>
        <p className="font-bold text-dark">{guide.contactsTitle[lang]}</p>
        {!guide.help && (
          <p className="mt-1 flex gap-2 text-sm text-dark/80">
            <Info
              className="mt-0.5 size-4 shrink-0 text-emerald-700"
              aria-hidden="true"
            />
            {t.guideInfoOnly}
          </p>
        )}
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {guide.contacts.map((c) => (
            <li key={c.value}>
              <ContactCard contact={c} label={c.label[lang]} />
            </li>
          ))}
        </ul>
      </div>

      {sections.map((section, index) => (
        <Fragment key={section.title.en}>
          <section className="rounded-2xl border border-blue-200 bg-white/90 p-4 shadow-sm">
            <h2 className="font-bold leading-snug text-dark">
              {section.title[lang]}
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-dark/85">
              {section.points.map((point) => (
                <li key={point.en} className="flex gap-2">
                  <CheckCircle2
                    className="mt-0.5 size-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>{point[lang]}</span>
                </li>
              ))}
            </ul>
            {section.links && (
              <div className="mt-3 flex flex-wrap gap-2">
                {section.links.map((link) => (
                  <GuideLink
                    key={link.url}
                    url={link.url}
                    label={link.label[lang]}
                    main={link.main}
                  />
                ))}
              </div>
            )}
          </section>
          {!only && after?.[index]}
        </Fragment>
      ))}

      {guide.help && (
        <div className={`rounded-2xl border-2 border-green-300 bg-green-50 p-4 ${only ? "order-1" : ""}`}>
          <p className="font-bold text-dark">{guide.help.title[lang]}</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-dark/85">
            {guide.help.points.map((p) => (
              <li key={p.en}>{p[lang]}</li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => send(guide.help!.message[lang])}
            className="mt-3 inline-flex items-center gap-2 rounded-xl bg-green-600 px-4 py-2 font-bold text-white shadow-sm hover:bg-green-700"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            {t.guideHelpButton}
          </button>
        </div>
      )}

      <div className={`rounded-xl bg-amber-50 px-4 py-3 text-xs text-amber-900 ${only ? "order-3" : ""}`}>
        <p>{fill(t.guideSources, { date: guide.checked })}</p>
        <ul className="mt-1 space-y-0.5">
          {guide.sources.map((url) => (
            <li key={url}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="break-all font-semibold underline"
              >
                {url.replace(/^https:\/\//, "").replace(/\/$/, "")}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
