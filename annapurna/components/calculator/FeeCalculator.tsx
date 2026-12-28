"use client";

import { Button, Dialog, DialogTrigger, Heading, Modal } from "react-aria-components";
import { usePathname } from "next/navigation";
import { Calculator, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { isInfoOnlyPage } from "@/components/layout/FloatingWhatsApp";
import { useLang } from "@/components/ui/LangProvider";
import { QuickFeeBox } from "@/components/services/QuickFeeBox";

export function FeeCalculator() {
  const { t } = useLang();
  // On phones it shares the bottom bar with WhatsApp, or fills it on pages without that button.
  const alone = isInfoOnlyPage(usePathname());
  return (
    <DialogTrigger>
      <Button
        aria-label={t.calcButton}
        className={cn(
          "fixed bottom-0 left-0 z-40 flex h-14 items-center justify-center gap-2 bg-primary-dark px-2 text-sm font-semibold text-white outline-none",
          alone ? "w-full" : "w-1/2",
          // Tablets: a round button like WhatsApp's. Laptops: a small two-line one that fits beside the page, never over it.
          "sm:bottom-6 sm:left-4 sm:size-14 sm:rounded-full sm:shadow-brand sm:transition-transform sm:hover:scale-105",
          "xl:h-auto xl:w-28 xl:flex-col xl:gap-1 xl:rounded-2xl xl:py-2.5 xl:text-xs xl:leading-snug",
          "data-[focus-visible]:ring-2 data-[focus-visible]:ring-primary-dark data-[focus-visible]:ring-offset-2",
        )}
      >
        <Calculator className="size-4 shrink-0 sm:size-6 xl:size-5" aria-hidden="true" />
        <span className="sm:hidden xl:inline">{t.calcButton}</span>
      </Button>
      <Modal
        isDismissable
        className="fixed inset-0 z-[110] flex items-center justify-center p-4 data-[entering]:animate-modal-in"
      >
        <div className="fixed inset-0 -z-10 bg-black/40" aria-hidden="true" />
        <Dialog className="max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-5 shadow-brand outline-none sm:p-6">
          {({ close }) => (
            <>
              <div className="mb-4 flex items-start justify-between gap-3">
                <Heading slot="title" className="text-lg font-bold text-dark">
                  {t.calcTitle}
                </Heading>
                <button
                  type="button"
                  onClick={close}
                  aria-label={t.calcClose}
                  className="rounded-full p-2 text-muted hover:bg-black/5"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>

              <QuickFeeBox detailed />
            </>
          )}
        </Dialog>
      </Modal>
    </DialogTrigger>
  );
}
