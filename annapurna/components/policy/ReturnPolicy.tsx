import { Info } from "lucide-react";
import { RETURN_POLICY } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
import { FaqAccordion } from "@/components/ui/Disclosure";
import { DocsResponsibilityNote } from "@/components/ui/DocsResponsibilityNote";
import { FacilitationNotice } from "@/components/ui/FacilitationNotice";

/** The refund policy, one part per row: tap a row to read it. */
export function ReturnPolicy({ lang }: { lang: Lang }) {
  const items = [
    { question: RETURN_POLICY.before.title[lang], answer: RETURN_POLICY.before.text[lang] },
    ...RETURN_POLICY.cards.map((card) => ({ question: card.badge[lang], answer: card.text[lang] })),
    {
      question: RETURN_POLICY.afterGovernmentPayment.title[lang],
      answer: RETURN_POLICY.afterGovernmentPayment.text[lang],
    },
  ];

  return (
    <section id="refund" className="mx-auto max-w-3xl scroll-mt-24 px-4 pb-16 sm:px-6">
      <p className="mt-4 text-center text-sm text-muted">{RETURN_POLICY.subtitle[lang]}</p>
      <FaqAccordion items={items} groupId="refund" className="mt-4" />
      <FacilitationNotice lang={lang} className="mt-6" />
      <DocsResponsibilityNote lang={lang} className="mt-3" />
      <p className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-muted">
        <Info className="size-3.5 shrink-0" aria-hidden="true" />
        {RETURN_POLICY.note[lang]}
      </p>
    </section>
  );
}
