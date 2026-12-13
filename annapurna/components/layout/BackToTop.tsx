"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { getDictionary, type Lang } from "@/lib/i18n";

/** Shows once the visitor is two screens down; sits above the bottom bar on phones. */
export function BackToTop({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 2);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label={t.backToTop}
      title={t.backToTop}
      className="fixed right-3 bottom-20 z-40 flex items-center gap-1 rounded-full border border-primary/30 bg-white/95 px-3 py-2 text-xs font-semibold text-primary-dark shadow-lg hover:bg-white sm:right-7 sm:bottom-24"
    >
      <ArrowUp className="size-4" aria-hidden="true" />
      {t.backToTop}
    </button>
  );
}
