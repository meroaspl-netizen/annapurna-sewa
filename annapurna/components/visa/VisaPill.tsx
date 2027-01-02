import { KeyRound, Landmark, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Lang } from "@/lib/i18n";
import { VISA_STATUS_LABEL, type VisaStatus } from "@/lib/visa-check";

/** One look per answer, the same in the list, the country and the full page. */
export const VISA_LOOK: Record<VisaStatus, { icon: typeof ShieldCheck; pill: string; option: string; title: string }> = {
  open: {
    icon: ShieldCheck,
    pill: "bg-emerald-700 text-white",
    option: "border-emerald-400 bg-emerald-50 hover:border-emerald-700 hover:bg-emerald-100",
    title: "bg-emerald-100 text-emerald-900",
  },
  login: {
    icon: KeyRound,
    pill: "bg-orange-700 text-white",
    option: "border-orange-300 bg-orange-50 hover:border-orange-600 hover:bg-orange-100",
    title: "bg-orange-100 text-orange-900",
  },
  embassy: {
    icon: Landmark,
    pill: "bg-slate-200 text-slate-800",
    option: "border-slate-300 bg-white hover:border-slate-500 hover:bg-slate-50",
    title: "bg-slate-200 text-slate-800",
  },
};

export function VisaPill({ status, lang, className }: { status: VisaStatus; lang: Lang; className?: string }) {
  const Icon = VISA_LOOK[status].icon;
  return (
    <span className={cn("mt-1 flex w-fit items-center whitespace-nowrap gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold leading-snug", VISA_LOOK[status].pill, className)}>
      <Icon className="size-3 shrink-0" aria-hidden="true" />
      {VISA_STATUS_LABEL[status][lang]}
    </span>
  );
}
