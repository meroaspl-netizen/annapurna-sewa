"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Languages } from "lucide-react";
import { LANGS, PATHS, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

const LANG_NAMES = { ne: "नेपाली", en: "English" } as const;

/** "Language ▾" in the header: a tap opens the two languages by their full names (owner, 2027-01-01). */
export function LanguageMenu({ lang, page }: { lang: Lang; page: keyof typeof PATHS }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const onDown = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <nav ref={root} aria-label={lang === "ne" ? "भाषा (Language)" : "Language"} className="relative">
      {/* On phones the icon sits above the word, so the brand name keeps its room. */}
      <button
        ref={button}
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="language-menu"
        className="flex h-10 flex-col items-center justify-center rounded-xl px-1 font-semibold text-dark hover:bg-black/5 sm:flex-row sm:gap-1.5 sm:rounded-full sm:border sm:border-black/10 sm:bg-white sm:px-3"
      >
        <span className="flex items-center gap-0.5 text-primary-dark">
          <Languages className="size-[18px] sm:size-4" aria-hidden="true" />
          <ChevronDown className={cn("size-3.5 transition-transform sm:hidden", open && "rotate-180")} aria-hidden="true" />
        </span>
        <span className="text-[10.5px] leading-tight max-[359px]:text-[9.5px] sm:text-sm">Language</span>
        <ChevronDown className={cn("hidden size-4 transition-transform sm:block", open && "rotate-180")} aria-hidden="true" />
      </button>

      {/* Always in the page, so search engines find the other language. */}
      <ul
        id="language-menu"
        hidden={!open}
        className="absolute right-0 top-full z-10 mt-1.5 w-40 rounded-xl border border-black/10 bg-white p-1 shadow-xl"
      >
        {LANGS.map((option) => (
          <li key={option}>
            <Link
              href={PATHS[page][option]}
              hrefLang={option}
              lang={option}
              aria-current={option === lang ? "true" : undefined}
              onClick={() => setOpen(false)}
              className={cn(
                "flex min-h-11 items-center justify-between rounded-lg px-3 text-[15px] font-semibold",
                option === lang ? "bg-blue-50 text-primary-dark" : "text-dark hover:bg-black/5",
              )}
            >
              {LANG_NAMES[option]}
              {option === lang && <Check className="size-4" aria-hidden="true" />}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
