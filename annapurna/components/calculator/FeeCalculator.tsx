"use client";

import { useState } from "react";
import { Button, Dialog, DialogTrigger, Heading, Modal } from "react-aria-components";
import { Calculator, X } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/constants";
import { ageInMonths, FEE_GROUPS, feeBreakdown, findFeeGroup, formatNpr, formatNprFor, GOVERNMENT, OUR_FEE_VALUES, type FeeGroup } from "@/lib/fees";
import { cn } from "@/lib/cn";
import { fill } from "@/lib/i18n";
import { useLang } from "@/components/ui/LangProvider";
import { Tab, TabList, TabPanel, Tabs } from "@/components/ui/Tabs";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

function FeeResult({ group, showLabel }: { group: FeeGroup; showLabel: boolean }) {
  const { lang, t } = useLang();
  const rows = [
    { title: t.calcSame, hint: t.calcSameHint, fee: feeBreakdown(group, "sameCompany") },
    { title: t.calcChanged, hint: t.calcChangedHint, fee: feeBreakdown(group, "changedCompany") },
  ];

  return (
    <div className="rounded-xl bg-light p-4">
      {showLabel && <p className="mb-2 text-xs font-semibold text-muted">{group.label[lang]}</p>}
      <dl className="space-y-3">
        {rows.map((row) => (
          <div key={row.title} className="flex items-center justify-between gap-4">
            <dt>
              <span className="block text-sm font-semibold text-dark">{row.title}</span>
              <span className="block text-xs text-muted">{row.hint}</span>
              <span className="mt-0.5 block text-xs text-dark/70">
                {t.splitGovernment} {formatNpr(row.fee.government)} + {t.splitOurs} {formatNpr(row.fee.ours)} +{" "}
                {t.splitOnline} {formatNpr(row.fee.online)}
              </span>
            </dt>
            <dd className="shrink-0 text-lg font-bold text-emerald-700">{formatNpr(row.fee.total)}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function FeeCalculator() {
  const { lang, t } = useLang();
  const [mode, setMode] = useState<"group" | "date">("group");
  const [groupId, setGroupId] = useState<string | null>(null);
  const [birthDate, setBirthDate] = useState("");

  const months = birthDate ? ageInMonths(birthDate, new Date()) : null;
  const group =
    mode === "group"
      ? FEE_GROUPS.find((option) => option.id === groupId)
      : months !== null
        ? findFeeGroup(months)
        : undefined;
  const isOutOfRange = mode === "date" && months !== null && !group;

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

              <Tabs selectedKey={mode} onSelectionChange={(key) => setMode(key === "date" ? "date" : "group")}>
                <TabList aria-label={t.calcBy}>
                  <Tab id="group">{t.calcByGroup}</Tab>
                  <Tab id="date">{t.calcByDate}</Tab>
                </TabList>

                <TabPanel id="group" className="pt-4">
                  <fieldset className="flex flex-col gap-2">
                    <legend className="mb-2 text-sm font-medium text-dark">{t.calcGroup}</legend>
                    {FEE_GROUPS.map((option) => (
                      <label
                        key={option.id}
                        className={cn(
                          "flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-4 py-2.5 text-sm font-semibold text-dark has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary",
                          option.id === groupId ? "border-primary-dark bg-primary/10" : "border-black/15 hover:bg-black/5",
                        )}
                      >
                        <input
                          type="radio"
                          name="feeGroup"
                          checked={option.id === groupId}
                          onChange={() => setGroupId(option.id)}
                          className="size-4 accent-primary-dark"
                        />
                        <span className="flex-1">{fill(t.permitAgeTitle, { range: option.short[lang] })}</span>
                        <span className="shrink-0 text-right text-[11px] font-medium leading-snug text-dark/65">
                          <span className="block">
                            {t.calcInsurance} <b className="font-semibold text-dark">{formatNprFor(option.insurance, lang)}</b>
                          </span>
                          <span className="block">
                            {t.calcWelfare} <b className="font-semibold text-dark">{formatNprFor(GOVERNMENT.welfareFund, lang)}</b>
                          </span>
                          <span className="block">
                            {t.calcSsf} <b className="font-semibold text-dark">{formatNprFor(GOVERNMENT.socialSecurity, lang)}</b>
                          </span>
                        </span>
                      </label>
                    ))}
                  </fieldset>
                </TabPanel>

                <TabPanel id="date" className="pt-4">
                  <label htmlFor="birthDate" className="block text-sm font-medium text-dark">
                    {t.calcDate}
                  </label>
                  <input
                    id="birthDate"
                    type="date"
                    value={birthDate}
                    onChange={(e) => setBirthDate(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-black/15 px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                  <p className="mt-1.5 text-xs text-muted">{t.calcDateHint}</p>
                </TabPanel>
              </Tabs>

              <div aria-live="polite" className="mt-4 space-y-3">
                {mode === "date" && months !== null && group && (
                  <p className="text-sm font-semibold text-dark">
                    {fill(t.calcYourAge, { years: Math.floor(months / 12), months: months % 12 })}
                  </p>
                )}
                {isOutOfRange && (
                  <p className="rounded-lg bg-accent/15 px-3 py-2 text-sm text-dark">{t.calcOutOfRange}</p>
                )}
                {group && <FeeResult group={group} showLabel={mode === "date"} />}
                {group && (
                  <p className="text-xs leading-relaxed text-muted">
                    {fill(t.feeIncluded, OUR_FEE_VALUES)}
                  </p>
                )}
                {(group || isOutOfRange) && (
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t.calcWhatsAppMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3 text-sm font-semibold text-white"
                  >
                    <WhatsAppIcon className="size-4" />
                    {t.whatsAppLabel}
                  </a>
                )}
              </div>
            </>
          )}
        </Dialog>
      </Modal>
    </DialogTrigger>
  );
}
