import { feeBreakdown, formatNpr, type Company, type FeeGroup } from "@/lib/fees";
import { fill } from "@/lib/i18n";
import { useLang } from "@/components/ui/LangProvider";

/** The total, then what goes to the government system and what is ours. */
export function FeeBreakdown({ group, company }: { group: FeeGroup; company: Company }) {
  const { t, lang } = useLang();
  const fee = feeBreakdown(group, company);
  const row = "flex items-baseline justify-between gap-3";

  return (
    <div>
      <p className="text-sm text-dark/80">{t.permitTotal}</p>
      <p className="text-3xl font-bold text-emerald-700">{formatNpr(fee.total, lang)}</p>
      <dl className="mt-3 space-y-1.5 border-t border-black/10 pt-3 text-sm text-dark">
        <div className={row}>
          <dt>{t.splitGovernment}</dt>
          <dd className="font-semibold whitespace-nowrap">{formatNpr(fee.government, lang)}</dd>
        </div>
        <div>
          <div className={row}>
            <dt>{t.splitOurs}</dt>
            <dd className="font-semibold whitespace-nowrap">{formatNpr(fee.ours, lang)}</dd>
          </div>
          <p className="text-xs text-dark/65">{fill(t.splitPartsLine, fee)}</p>
        </div>
        <div className={row}>
          <dt>{t.splitOnline}</dt>
          <dd className="font-semibold whitespace-nowrap">{formatNpr(fee.online, lang)}</dd>
        </div>
      </dl>
    </div>
  );
}
