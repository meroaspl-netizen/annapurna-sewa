"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Dialog, Heading, Modal } from "react-aria-components";
import { X } from "lucide-react";
import type { NoticePopupView } from "@/lib/notices";
import { useLang } from "@/components/ui/LangProvider";
import { useSendWhatsApp } from "@/components/ui/useSendWhatsApp";

const STORAGE_KEY = "annapurna-notice-popup";
/** Computers show the welcome screen first (about 2 seconds). */
const DELAY_MS = 2400;
/** A tab left open this long counts as a new visit when the page loads again. */
const NEW_VISIT_MS = 30 * 60 * 1000;

/** One important notice over the home page: once each time the site is opened (owner, 2026-12-27), never after its last day. */
export function NoticePopup({ notice }: { notice: NoticePopupView }) {
  const { t } = useLang();
  const send = useSendWhatsApp();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // The day in Nepal, as YYYY-MM-DD.
    const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kathmandu" });
    if (today > notice.until) return;
    try {
      // Kept for this tab only, so moving between our pages does not bring it back.
      const [slug, shownAt] = (sessionStorage.getItem(STORAGE_KEY) ?? "").split("|");
      if (slug === notice.slug && Date.now() - Number(shownAt) < NEW_VISIT_MS) return;
    } catch {
      return; // Without storage it would come back on every page change.
    }
    const timer = setTimeout(() => {
      // Do not interrupt someone who already opened the menu or another box.
      if (document.querySelector('[role="dialog"]')) return;
      try {
        sessionStorage.setItem(STORAGE_KEY, `${notice.slug}|${Date.now()}`);
      } catch {
        return;
      }
      setOpen(true);
    }, DELAY_MS);
    return () => clearTimeout(timer);
  }, [notice.slug, notice.until]);

  return (
    <Modal
      isDismissable
      isOpen={open}
      onOpenChange={setOpen}
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 data-[entering]:animate-modal-in"
    >
      <div className="fixed inset-0 -z-10 bg-black/50" aria-hidden="true" />
      <Dialog className="max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-2xl bg-white shadow-brand outline-none">
        <div className="sticky top-0 flex items-center gap-3 bg-primary-dark px-4 py-3 text-white">
          <Image
            src={`/flags/${notice.flag}.svg`}
            alt=""
            width={36}
            height={36}
            unoptimized
            className="size-9 shrink-0 rounded-full object-cover ring-2 ring-white/80"
          />
          <Heading slot="title" className="flex-1 text-base font-extrabold leading-snug sm:text-lg">
            {notice.title}
          </Heading>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={t.popupClose}
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/20 hover:bg-white/30"
          >
            <X className="size-6" aria-hidden="true" />
          </button>
        </div>

        <div className="p-4">
          <p className="text-sm font-semibold text-dark/80">{notice.intro}</p>
          <dl className="mt-3 space-y-2">
            {notice.rows.map((row) => (
              <div key={row.label} className="rounded-xl border border-amber-300 bg-amber-50 px-3 py-2">
                <dt className="text-sm text-dark/80">{row.label}</dt>
                <dd className="font-bold leading-snug text-primary-dark">{row.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-4 grid gap-2">
            {notice.external && (
              <a
                href={notice.external.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-primary-dark px-4 py-2.5 text-center text-sm font-bold text-white"
              >
                🌐 {notice.external.label}
              </a>
            )}
            <button
              type="button"
              onClick={() => send(notice.message)}
              className="rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-bold text-white"
            >
              💬 {t.popupAsk}
            </button>
            <Link
              href={notice.href}
              onClick={() => setOpen(false)}
              className="py-1 text-center text-sm font-semibold text-primary-dark underline"
            >
              {t.popupMore}
            </Link>
          </div>
        </div>
      </Dialog>
    </Modal>
  );
}
