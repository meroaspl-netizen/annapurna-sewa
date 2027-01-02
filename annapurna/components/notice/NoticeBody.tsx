import Link from "next/link";
import type { NoticeView } from "@/lib/notices";

/** The text, list and links of one notice. On the notices page and in the three-step window. */
export function NoticeBody({ notice, details, labels }: { notice: NoticeView; details: string; labels: { todo: string; source: string; date: string; more: string } }) {
  return (
    <>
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
              {notice.update && (
                <>
                  <p className="mt-3 rounded-xl bg-green-50 px-3 py-2 text-sm leading-relaxed text-dark ring-1 ring-green-200">
                    <b>✅ {labels.todo}</b> {notice.update.todo}
                  </p>
                  <p className="mt-2 text-xs text-muted">
                    {labels.source}: {notice.update.source} · {labels.date}: {notice.dateLabel}
                  </p>
                </>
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
                  {notice.update ? labels.more : details} →
                </Link>
              )}
    </>
  );
}
