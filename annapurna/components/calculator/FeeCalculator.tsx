"use client";

import { Button, Dialog, DialogTrigger, Heading, Modal } from "react-aria-components";
import { Calculator, X } from "lucide-react";
import { useLang } from "@/components/ui/LangProvider";
import { QuickFeeBox } from "@/components/services/QuickFeeBox";

export function FeeCalculator() {
  const { t } = useLang();
  return (
    <DialogTrigger>
      <Button className="fixed bottom-0 left-0 z-40 flex h-14 w-1/2 items-center justify-center gap-2 bg-primary-dark px-2 text-sm font-semibold text-white outline-none sm:bottom-6 sm:left-6 sm:h-auto sm:w-auto sm:rounded-full sm:px-5 sm:py-3.5 sm:shadow-brand sm:transition-transform sm:hover:scale-105 data-[focus-visible]:ring-2 data-[focus-visible]:ring-primary-dark data-[focus-visible]:ring-offset-2">
        <Calculator className="size-4" aria-hidden="true" />
        {t.calcButton}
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
