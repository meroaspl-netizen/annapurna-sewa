import Link from "next/link";
import { Newspaper } from "lucide-react";
import { getDictionary, PATHS, type Lang } from "@/lib/i18n";
import { getNotices, sortImportantFirst, toNoticeView } from "@/lib/notices";
import { WHATSAPP_CHANNEL_URL } from "@/lib/constants";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { Footer } from "@/components/footer/Footer";
import { Header } from "@/components/layout/Header";

export function NoticesPage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const notices = sortImportantFirst(getNotices()).map((notice) => toNoticeView(notice, lang));

  return (
    <div className="flex min-h-screen flex-col">
      <Header lang={lang} page="notices" />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6">
        <Link
          href={PATHS.home[lang]}
          className="text-sm font-semibold text-primary-dark underline"
        >
          {t.backHome}
        </Link>
        <h1 className="mt-4 text-2xl font-bold text-dark sm:text-3xl">
          {t.noticesTitle}
        </h1>
        <p className="mt-2 text-dark/70">{t.noticesIntro}</p>
        <Link
          href={PATHS.official[lang]}
          className="mt-5 flex items-center gap-3 rounded-2xl border-2 border-cyan-200 bg-cyan-50/90 p-3 font-semibold text-dark shadow-sm hover:border-cyan-400"
        >
          <Newspaper className="size-6 shrink-0 text-cyan-700" aria-hidden="true" />
          <span className="flex-1">{t.officialLinkTitle}</span>
          <span aria-hidden="true">→</span>
        </Link>
        <a
          href={WHATSAPP_CHANNEL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 flex items-center gap-3 rounded-2xl border-2 border-green-200 bg-green-50/90 p-3 text-dark shadow-sm hover:border-green-400"
        >
          <WhatsAppIcon className="size-6 shrink-0 text-green-700" />
          <span className="flex-1">
            <span className="block font-semibold">{t.channelFollow}</span>
            <span className="block text-sm text-dark/70">{t.channelText}</span>
          </span>
          <span aria-hidden="true">→</span>
        </a>

        {notices.length === 0 && (
          <p className="mt-8 text-muted">{t.noNotices}</p>
        )}

        <div className="mt-8 flex flex-col gap-5">
          {notices.map((notice) => (
            <article
              key={notice.slug}
              id={notice.slug}
              className="scroll-mt-24 rounded-2xl border border-black/8 bg-white p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <time dateTime={notice.date} className="text-muted">
                  {notice.dateLabel}
                </time>
                {notice.important && (
                  <span className="rounded-full bg-secondary-dark px-2.5 py-0.5 font-bold text-white">
                    {t.important}
                  </span>
                )}
              </div>
              <h2 className="mt-2 text-lg font-bold text-dark">
                {notice.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed whitespace-pre-line text-dark/80">
                {notice.body}
              </p>
              {notice.items.length > 0 && (
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed text-dark/80">
                  {notice.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {notice.external && (
                <a
                  href={notice.external.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-sm font-semibold text-primary-dark underline"
                >
                  🌐 {notice.external.label} →
                </a>
              )}
              {notice.href && (
                <Link href={notice.href} className="mt-3 inline-block text-sm font-semibold text-primary-dark underline">
                  {t.noticeDetails} →
                </Link>
              )}
            </article>
          ))}
        </div>
      </main>
      <Footer lang={lang} />
    </div>
  );
}
