"use client";

import { useState } from "react";
import { Calculator, ChevronDown, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/cn";
import { useLang } from "@/components/ui/LangProvider";
import { SsfContributionCalculator } from "@/components/ssf/SsfContributionCalculator";
import { QuickFeeBox } from "./QuickFeeBox";

const CARDS = [
  {
    id: "shram",
    icon: Calculator,
    title: { ne: "श्रम Renew Calculator", en: "Permit Renewal Calculator" },
    text: { ne: "श्रम नवीकरणको खर्च र समय हेर्नुहोस्।", en: "See the cost and time of a renewal." },
    tone: "border-blue-200 bg-blue-50 hover:border-blue-400",
    active: "border-primary-dark bg-blue-100",
    badge: "bg-primary-dark",
  },
  {
    id: "ssf",
    icon: ShieldCheck,
    title: { ne: "SSF Calculator", en: "SSF Calculator" },
    text: { ne: "कति महिनाको योगदान गर्ने हो?", en: "How many months will you pay for?" },
    tone: "border-emerald-200 bg-emerald-50 hover:border-emerald-400",
    active: "border-emerald-600 bg-emerald-100",
    badge: "bg-emerald-600",
  },
] as const;

type CardId = (typeof CARDS)[number]["id"];

/**
 * Two cards side by side; tapping one opens its calculator under them at full width, and closes the other.
 * Both calculators are the same ones used on the service pages. They stay mounted while closed,
 * so what a customer typed is still there when they open it again.
 */
export function CalculatorCards() {
  const { lang } = useLang();
  const [open, setOpen] = useState<CardId | null>(null);

  return (
    <div className="px-3 sm:px-6">
      <div className="mx-auto grid max-w-3xl grid-cols-2 gap-2.5 sm:gap-4">
        {CARDS.map(({ id, icon: Icon, title, text, tone, active, badge }) => {
          const isOpen = open === id;
          return (
            <button
              key={id}
              type="button"
              aria-expanded={isOpen}
              aria-controls={`calculator-${id}`}
              onClick={() => setOpen(isOpen ? null : id)}
              className={cn(
                "flex flex-col gap-2 rounded-2xl border-2 p-3 text-left shadow-md transition-colors sm:flex-row sm:items-center sm:gap-4 sm:p-4",
                "outline-none focus-visible:ring-2 focus-visible:ring-primary-dark focus-visible:ring-offset-2",
                isOpen ? active : tone,
              )}
            >
              <span className="flex items-center justify-between">
                <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-xl text-white sm:size-12", badge)}>
                  <Icon className="size-5 sm:size-6" aria-hidden="true" />
                </span>
                <ChevronDown className={cn("size-5 text-dark/60 transition-transform sm:hidden", isOpen && "rotate-180")} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-extrabold leading-snug text-dark sm:text-lg">{title[lang]}</span>
                <span className="mt-0.5 block text-xs leading-snug text-dark/75 sm:text-sm">{text[lang]}</span>
              </span>
              <ChevronDown className={cn("hidden size-6 shrink-0 text-dark/60 transition-transform sm:block", isOpen && "rotate-180")} aria-hidden="true" />
            </button>
          );
        })}
      </div>

      <div className="mx-auto max-w-3xl">
        <div id="calculator-shram" hidden={open !== "shram"} className="pt-3">
          <QuickFeeBox className="max-w-none px-0" />
        </div>
        <div id="calculator-ssf" hidden={open !== "ssf"} className="pt-3">
          <SsfContributionCalculator className="max-w-none px-0" />
        </div>
      </div>
    </div>
  );
}
