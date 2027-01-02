"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { createElement, useEffect, useRef, type MouseEvent } from "react";
import { Dialog, Heading, Modal } from "react-aria-components";
import { ArrowLeft, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { fill } from "@/lib/i18n";
import type { NoticeView } from "@/lib/notices";
import { cardForPath, isRenewalFee, parseSevaHash } from "@/lib/service-hub";
import { useLang } from "@/components/ui/LangProvider";
import { useHash } from "@/components/ui/useHash";
import { backSeva, closeSeva, openSeva, sevaDepth } from "./seva";
import { SERVICE_ICONS, toneOf } from "./serviceLook";

/** Loaded only when someone opens a service, so the pages stay light. */
const loadSteps = () => import("./ServiceSteps");
export const preloadSteps = () => void loadSteps();
const ServiceSteps = dynamic(() => loadSteps().then((m) => m.ServiceSteps), { ssr: false, loading: Loading });

function Loading() {
  const { t } = useLang();
  return <p className="py-10 text-center text-sm text-dark/70">{t.stepLoading}</p>;
}

const STEP = { ne: ["१", "२", "३", "४", "५"], en: ["1", "2", "3", "4", "5"] } as const;

/** The step before a province (none) or a district (its province), for a link opened straight from a message. */
const beforePlace = (optionId?: string, place?: string) =>
  place ? [optionId, ...place.split("-").slice(0, -1)].join("-") : undefined;

/**
 * The one window for every service: step 2 asks, step 3 answers, both in this same place (owner, 2026-12-28).
 * The step is in the address (#seva-police-married), so the phone's Back button goes one step back,
 * and the link can be sent to a customer. The page behind never grows or moves.
 */
export function ServiceWorkspace({ notices }: { notices: NoticeView[] }) {
  const { lang, t } = useLang();
  // Read the address again after moving to another page.
  const pathname = usePathname();
  const target = parseSevaHash(useHash());
  const body = useRef<HTMLDivElement>(null);
  const place = target?.place;
  // The medical and orientation lists go on: 4 is the district, 5 the institutions (owner, 2026-12-28).
  // The renewal has two steps of its own: what it needs, then the total (owner, 2027-01-02).
  const renewal = target?.card.id === "shram-calculator";
  const step = renewal
    ? isRenewalFee(target.optionId) ? 2 : 1
    : place ? (place === "0" || place.includes("-") ? 5 : 4) : target?.optionId ? 3 : 2;
  const total = renewal ? 2 : target?.card.id === "medical" && target.optionId !== "3" ? 5 : 3;
  const key = target ? `${target.card.id}/${target.optionId ?? ""}/${place ?? ""}` : "";

  useEffect(() => {
    body.current?.scrollTo(0, 0);
  }, [key]);

  // A link to another service of this site opens in the window too; a link to this very page just closes it.
  function onLink(event: MouseEvent) {
    const link = (event.target as HTMLElement).closest("a");
    if (!link || link.target === "_blank" || link.origin !== window.location.origin || event.ctrlKey || event.metaKey) return;
    const card = link.dataset.full === undefined ? cardForPath(link.pathname) : undefined;
    if (card) {
      event.preventDefault();
      openSeva(card.id, link.hash.slice(1) || undefined);
    } else if (link.pathname === pathname) {
      event.preventDefault();
      closeSeva();
    }
  }

  return (
    <Modal
      isDismissable
      isOpen={target !== null}
      onOpenChange={(open) => !open && closeSeva()}
      className="fixed inset-0 z-[110] flex items-end justify-center sm:items-center sm:p-4 data-[entering]:animate-modal-in"
    >
      <div className="fixed inset-0 -z-10 bg-black/50" aria-hidden="true" />
      {/* A panel from the bottom on phones, a box in the middle on computers. */}
      <Dialog className="flex max-h-[94dvh] min-h-[62dvh] w-full flex-col overflow-hidden rounded-t-3xl bg-white shadow-brand outline-none sm:max-h-[88dvh] sm:min-h-[26rem] sm:max-w-2xl sm:rounded-3xl">
        {target && (
          <>
            <div className="flex items-center gap-2 border-b border-black/10 px-3 py-2.5 sm:px-4">
              {/* A saved permit date has no question to go back to. */}
              {((target.optionId && target.card.id !== "shram-myad" && !(renewal && step === 1)) || sevaDepth() > 1) && (
                <button
                  type="button"
                  onClick={() => backSeva(target.card.id, beforePlace(target.optionId, place))}
                  aria-label={t.stepBack}
                  className="flex size-11 shrink-0 items-center justify-center rounded-full bg-black/5 text-dark hover:bg-black/10"
                >
                  <ArrowLeft className="size-5" aria-hidden="true" />
                </button>
              )}
              <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-white", toneOf(target.card.id).badge)}>
                {createElement(SERVICE_ICONS[target.card.icon]!, { className: "size-5", "aria-hidden": true })}
              </span>
              <div className="min-w-0 flex-1">
                <Heading slot="title" className="text-[15px] font-bold leading-tight text-dark sm:text-lg">
                  {target.card.title[lang]}
                </Heading>
                {/* The folder only leads to a service; the steps are counted there. */}
                <p className={cn("mt-0.5 flex items-center gap-1.5 text-xs font-semibold text-dark/65", target.card.folder && !target.optionId && "hidden")} aria-live="polite">
                  <span className="flex gap-1" aria-hidden="true">
                    {Array.from({ length: total }, (_, i) => i + 1).map((n) => (
                      <span key={n} className={cn("h-1.5 w-5 rounded-full", n <= step ? toneOf(target.card.id).bar : "bg-black/10")} />
                    ))}
                  </span>
                  {fill(t.stepOf, { n: STEP[lang][step - 1]!, total: STEP[lang][total - 1]! })}
                </p>
              </div>
              <button
                type="button"
                onClick={closeSeva}
                aria-label={t.stepClose}
                className="flex size-11 shrink-0 items-center justify-center rounded-full text-dark/70 hover:bg-black/5"
              >
                <X className="size-6" aria-hidden="true" />
              </button>
            </div>
            <div ref={body} onClickCapture={onLink} className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-6">
              <ServiceSteps key={target.card.id} card={target.card} optionId={target.optionId} place={place} notices={notices} />
            </div>
          </>
        )}
      </Dialog>
    </Modal>
  );
}
