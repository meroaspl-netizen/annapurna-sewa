// Notices: one JSON file per notice in content/notices/. Read at build time,
// so adding a file is all it takes to publish one. Server-only (uses fs).

import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { z } from "zod";
import { PATHS, type Lang } from "./i18n";

const NOTICES_DIR = path.join(process.cwd(), "content", "notices");

const text = z.object({ ne: z.string().min(1), en: z.string().min(1) });

export const NoticeSchema = z.object({
  date: z.iso.date(),
  important: z.boolean(),
  showOnHome: z.boolean(),
  title: text,
  body: text,
  items: z.object({ ne: z.array(z.string().min(1)), en: z.array(z.string().min(1)) }),
  /** One short line for the strip at the top of the home page. */
  headline: text.optional(),
  /** A page of this site with the details, such as "newShram". */
  link: z.enum(Object.keys(PATHS) as [keyof typeof PATHS, ...(keyof typeof PATHS)[]]).optional(),
  /** An official website for the notice. */
  external: z.object({ url: z.url({ protocol: /^https$/ }), label: text }).optional(),
  /**
   * News for workers abroad, in our own words (owner, 2027-01-02): labour approval, countries, visas, flights, safety, SSF, fraud.
   * No politics, no copied text or photos. `source` is shown by name only; `sourceUrls` are for our own checks.
   * It leaves the list after the day `until`, so old news misleads nobody.
   */
  update: z.object({ until: z.iso.date(), todo: text, source: text, sourceUrls: z.array(z.url()).min(1) }).optional(),
  /** A short version shown over the home page, up to and including the day `until`. */
  popup: z
    .object({
      until: z.iso.date(),
      flag: z.string().regex(/^[a-z]{2}$/),
      title: text,
      intro: text,
      rows: z.array(z.object({ label: text, value: text })).min(1),
      /** The WhatsApp message the visitor sends us. */
      message: text,
    })
    .optional(),
});

export type Notice = z.infer<typeof NoticeSchema> & { slug: string };

/** A notice in one language, safe to pass to client components. */
export interface NoticeView {
  slug: string;
  date: string;
  dateLabel: string;
  important: boolean;
  title: string;
  body: string;
  items: string[];
  headline: string;
  href?: string;
  external?: { url: string; label: string };
  update?: { until: string; todo: string; source: string };
}

export interface NoticePopupView {
  slug: string;
  until: string;
  flag: string;
  title: string;
  intro: string;
  rows: { label: string; value: string }[];
  message: string;
  external?: { url: string; label: string };
  /** The full notice on the notices page. */
  href: string;
}

export function parseNotice(fileName: string, json: string): Notice {
  try {
    return { slug: fileName.replace(/\.json$/, ""), ...NoticeSchema.parse(JSON.parse(json)) };
  } catch (error) {
    throw new Error(`content/notices/${fileName}: ${error instanceof Error ? error.message : String(error)}`);
  }
}

export function sortNewestFirst(notices: Notice[]): Notice[] {
  return [...notices].sort((a, b) => b.date.localeCompare(a.date) || b.slug.localeCompare(a.slug));
}

export function getNotices(): Notice[] {
  const files = readdirSync(NOTICES_DIR).filter((name) => name.endsWith(".json"));
  return sortNewestFirst(files.map((name) => parseNotice(name, readFileSync(path.join(NOTICES_DIR, name), "utf8"))));
}

export function getHomeNotice(notices: Notice[]): Notice | undefined {
  return notices.find((notice) => notice.showOnHome);
}

export function toNoticeView(notice: Notice, lang: Lang): NoticeView {
  return {
    slug: notice.slug,
    date: notice.date,
    dateLabel: new Date(`${notice.date}T00:00:00Z`).toLocaleDateString(lang === "ne" ? "ne-NP" : "en-GB", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    }),
    important: notice.important,
    title: notice.title[lang],
    body: notice.body[lang],
    items: notice.items[lang],
    headline: (notice.headline ?? notice.title)[lang],
    href: notice.link ? PATHS[notice.link][lang] : undefined,
    external: toExternal(notice, lang),
    update: notice.update && { until: notice.update.until, todo: notice.update.todo[lang], source: notice.update.source[lang] },
  };
}

function toExternal(notice: Notice, lang: Lang) {
  return notice.external && { url: notice.external.url, label: notice.external.label[lang] };
}

/** The newest notice that has a pop-up. The browser checks its last day. */
export function getPopupNotice(notices: Notice[], lang: Lang): NoticePopupView | undefined {
  const notice = sortNewestFirst(notices).find((n) => n.popup);
  if (!notice?.popup) return undefined;
  const { until, flag, title, intro, rows, message } = notice.popup;
  return {
    slug: notice.slug,
    until,
    flag,
    title: title[lang],
    intro: intro[lang],
    rows: rows.map((row) => ({ label: row.label[lang], value: row.value[lang] })),
    message: message[lang],
    external: toExternal(notice, lang),
    href: `${PATHS.notices[lang]}#${notice.slug}`,
  };
}
