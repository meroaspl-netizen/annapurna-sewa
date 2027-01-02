"use client";

import { usePathname } from "next/navigation";
import { Calculator } from "lucide-react";
import { cn } from "@/lib/cn";
import { isChatPage, isInfoOnlyPage } from "@/components/layout/FloatingWhatsApp";
import { openSeva } from "@/components/services/seva";
import { RENEWAL_FEE } from "@/lib/service-hub";
import { useLang } from "@/components/ui/LangProvider";

/** The fixed button on every page: opens the renewal calculator at the birth date. */
export function FeeCalculator() {
  const { t } = useLang();
  // On phones it shares the bottom bar with the AI chat and WhatsApp.
  const pathname = usePathname();
  const withoutWhatsApp = isInfoOnlyPage(pathname);
  if (isChatPage(pathname)) return null;
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => openSeva("shram-calculator", RENEWAL_FEE)}
      className={cn(
        "fixed bottom-0 left-0 z-40 flex h-14 items-center justify-center gap-2 bg-primary-dark px-2 text-sm font-semibold text-white outline-none",
        withoutWhatsApp ? "w-1/2" : "w-1/3",
        // Tablets: a round button like WhatsApp's. Laptops: a small two-line one that fits beside the page, never over it.
        "sm:bottom-6 sm:left-4 sm:size-14 sm:rounded-full sm:shadow-brand sm:transition-transform sm:hover:scale-105",
        "xl:h-auto xl:w-28 xl:flex-col xl:gap-1 xl:rounded-2xl xl:py-2.5 xl:text-xs xl:leading-snug",
        "focus-visible:ring-2 focus-visible:ring-primary-dark focus-visible:ring-offset-2",
      )}
    >
      <Calculator className="size-4 shrink-0 sm:size-6 xl:size-5" aria-hidden="true" />
      <span className="text-xs leading-tight sm:hidden xl:inline">{t.calcButton}</span>
    </button>
  );
}
