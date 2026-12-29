"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/cn";
import { PATHS } from "@/lib/i18n";
import { useLang } from "@/components/ui/LangProvider";
import { isChatPage, isInfoOnlyPage } from "./FloatingWhatsApp";

/** Opens the AI chat from every page: the middle of the bottom bar on phones, above WhatsApp's button on computers. */
export function FloatingAi() {
  const { lang, t } = useLang();
  const pathname = usePathname();
  if (isChatPage(pathname)) return null;
  const withoutWhatsApp = isInfoOnlyPage(pathname);

  return (
    <Link
      href={PATHS.ai[lang]}
      className={cn(
        "fixed bottom-0 z-40 flex h-14 items-center justify-center gap-2 bg-indigo-700 px-1 text-white outline-none hover:bg-indigo-800",
        withoutWhatsApp ? "right-0 w-1/2 sm:bottom-6" : "left-1/3 w-1/3 sm:bottom-24",
        "sm:left-auto sm:right-6 sm:w-auto sm:rounded-full sm:px-5 sm:shadow-brand sm:transition-transform sm:hover:scale-105",
        "focus-visible:ring-2 focus-visible:ring-indigo-700 focus-visible:ring-offset-2",
      )}
    >
      <Sparkles className="size-5 shrink-0" aria-hidden="true" />
      <span className="flex flex-col items-start whitespace-nowrap leading-tight">
        <span className="text-sm font-semibold">{t.aiButton}</span>
        <span className="text-[11px] font-medium">{t.aiButtonHint}</span>
      </span>
    </Link>
  );
}
