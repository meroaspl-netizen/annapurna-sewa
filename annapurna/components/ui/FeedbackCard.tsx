import { Lightbulb, Mail, MessageSquareWarning } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import { EMAIL } from "@/lib/constants";

/** The owner's complaints and suggestions notice (2026-12-25). Both buttons start an email to us with a short form to fill in (owner: email, not WhatsApp). */
const TEXT = {
  title: { ne: "📢 तपाईंको गुनासो र सुझाव, हाम्रो प्राथमिकता!", en: "📢 Your complaints and suggestions come first" },
  points: [
    {
      ne: "अन्नपूर्ण सेवामार्फत सेवा लिने क्रममा हाम्रा कर्मचारी वा संस्थाको तर्फबाट कुनै त्रुटि, कमजोरी वा असुविधा भएमा कृपया निःसंकोच आफ्नो गुनासो तथा सुझाव राख्नुहोला।",
      en: "If our staff or our company made a mistake, fell short or caused you trouble, please tell us freely.",
    },
    {
      ne: "तपाईंका प्रत्येक गुनासो र सुझावलाई हाम्रो टिमले गम्भीरतापूर्वक पुनरावलोकन गरी यथाशीघ्र समाधान गर्ने प्रतिबद्धता व्यक्त गर्दछ।",
      en: "Our team is committed to reviewing every complaint and suggestion seriously and resolving it as soon as possible.",
    },
    {
      ne: "हाम्रो सेवालाई अझ राम्रो बनाउन यहाँहरूको साथ, सहयोग र रचनात्मक सुझावको अपेक्षा गर्दछौँ।",
      en: "We look forward to your support and constructive suggestions to make our service better.",
    },
  ],
  complaint: { ne: "गुनासो पठाउनुहोस्", en: "Send a complaint" },
  suggestion: { ne: "सुझाव दिनुहोस्", en: "Give a suggestion" },
  note: { ne: "थिच्दा तपाईंको इमेल खुल्छ। नखुले यो ठेगानामा पठाउनुहोस्:", en: "Each button opens your email. If it does not, write to:" },
  tagline: { ne: "अन्नपूर्ण सेवा: तपाईंको विश्वास, हाम्रो जिम्मेवारी!", en: "Annapurna Sewa: your trust, our responsibility!" },
  complaintMail: {
    ne: { subject: "गुनासो: अन्नपूर्ण सेवा", body: "मेरो नाम: \r\nफोन वा WhatsApp नम्बर: \r\nकुन सेवा: \r\nके समस्या भयो: " },
    en: { subject: "Complaint: Annapurna Sewa", body: "My name: \r\nPhone or WhatsApp number: \r\nWhich service: \r\nWhat went wrong: " },
  },
  suggestionMail: {
    ne: { subject: "सुझाव: अन्नपूर्ण सेवा", body: "मेरो नाम: \r\nफोन वा WhatsApp नम्बर: \r\nमेरो सुझाव: " },
    en: { subject: "Suggestion: Annapurna Sewa", body: "My name: \r\nPhone or WhatsApp number: \r\nMy suggestion: " },
  },
} as const;

const mailto = (mail: { subject: string; body: string }) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(mail.subject)}&body=${encodeURIComponent(mail.body)}`;

const BUTTON = "flex min-h-12 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-center font-bold transition-colors";

export function FeedbackCard({ lang }: { lang: Lang }) {
  return (
    <section
      id="gunaso"
      aria-labelledby="feedback-title"
      className="scroll-mt-40 rounded-2xl border-2 border-green-200 bg-white/95 p-5 shadow-sm"
    >
      <h2 id="feedback-title" className="text-lg font-bold leading-snug text-dark">
        {TEXT.title[lang]}
      </h2>
      <div className="mt-2 space-y-2 leading-relaxed text-dark/85">
        {TEXT.points.map((point) => (
          <p key={point.en}>{point[lang]}</p>
        ))}
      </div>
      <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
        <a
          href={mailto(TEXT.complaintMail[lang])}
          className={`${BUTTON} bg-green-700 text-white hover:bg-green-800`}
        >
          <MessageSquareWarning className="size-5 shrink-0" aria-hidden="true" />
          {TEXT.complaint[lang]}
        </a>
        <a
          href={mailto(TEXT.suggestionMail[lang])}
          className={`${BUTTON} border-2 border-green-700 text-green-800 hover:bg-green-50`}
        >
          <Lightbulb className="size-5 shrink-0" aria-hidden="true" />
          {TEXT.suggestion[lang]}
        </a>
      </div>
      <p className="mt-3 text-sm text-dark/75">
        {TEXT.note[lang]}{" "}
        <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-1 font-semibold break-all text-green-800 underline">
          <Mail className="size-4 shrink-0" aria-hidden="true" />
          {EMAIL}
        </a>
      </p>
      <p className="mt-3 border-t border-green-200 pt-3 font-semibold text-green-800">{TEXT.tagline[lang]}</p>
    </section>
  );
}
