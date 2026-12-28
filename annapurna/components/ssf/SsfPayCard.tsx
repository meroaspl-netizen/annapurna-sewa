import { ExternalLink, Info, LogIn, Wallet } from "lucide-react";
import type { Lang } from "@/lib/i18n";

/** Both pages are in the "वैदेशिक रोजगारी" and contributor menus of sosys.ssf.gov.np (opened 2026-12-25). */
const SSF_PAY_URL = "https://sosys.ssf.gov.np/Modules/Collection/MigrantReCollection.aspx";
const SSF_LOGIN_URL = "https://sosys.ssf.gov.np/Modules/REGISTRATION/ContributorLogin.aspx";

const TEXT = {
  title: {
    ne: "सामाजिक सुरक्षा कोषको Website मा सिधै गएर आफ्नो पैसा जम्मा गर्नुहोस्",
    en: "Pay your contribution directly on the Social Security Fund website",
  },
  need: {
    ne: "चाहिने कुरा: SSID Number, Passport Number र जन्म मिति (B.S.)",
    en: "You need: SSID number, passport number and date of birth (B.S.)",
  },
  pay: { ne: "पैसा जम्मा गर्नुहोस्", en: "Pay contribution" },
  login: { ne: "जम्मा भएको रकम हेर्नुहोस्", en: "See your balance" },
  note: {
    ne: "यहाँ पैसा जम्मा गर्दा आउने Submission Number ले श्रम स्वीकृति लिन वा Renew गर्न मिल्दैन। दुवै Link सामाजिक सुरक्षा कोषको Official Website मा खुल्छन्।",
    en: "The submission number you get here cannot be used for a new or renewed labour approval. Both links open the Social Security Fund's official website.",
  },
} as const;

const BUTTON = "flex min-h-12 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-center font-bold transition-colors";

/** Sends contributors straight to the SSF's own payment and login pages. */
export function SsfPayCard({ lang }: { lang: Lang }) {
  return (
    <section
      id="jamma"
      aria-labelledby="ssf-pay-title"
      className="scroll-mt-40 rounded-2xl border-2 border-primary/30 bg-white p-4 shadow-sm sm:p-5"
    >
      <div className="flex items-start gap-3 sm:gap-4">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary-dark text-white">
          <Wallet className="size-6" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h2 id="ssf-pay-title" className="font-bold leading-snug text-dark sm:text-lg">
            {TEXT.title[lang]}
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-dark/75">{TEXT.need[lang]}</p>
        </div>
      </div>
      <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
        <a
          href={SSF_PAY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`${BUTTON} bg-primary-dark text-white hover:bg-primary`}
        >
          {TEXT.pay[lang]}
          <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
        </a>
        <a
          href={SSF_LOGIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`${BUTTON} border-2 border-primary/30 text-primary-dark hover:bg-primary/5`}
        >
          <LogIn className="size-4 shrink-0" aria-hidden="true" />
          {TEXT.login[lang]}
        </a>
      </div>
      <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-dark/75">
        <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
        {TEXT.note[lang]}
      </p>
    </section>
  );
}
