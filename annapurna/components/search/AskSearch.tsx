"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle, Search } from "lucide-react";
import { useLang } from "@/components/ui/LangProvider";
import { useSendWhatsApp } from "@/components/ui/useSendWhatsApp";
import { fill } from "@/lib/i18n";
import { searchEntries, type SearchEntry } from "@/lib/search";

/** A search box over the site's own questions and service pages. Nothing leaves the browser. */
export function AskSearch({ entries }: { entries: SearchEntry[] }) {
  const { t } = useLang();
  const send = useSendWhatsApp();
  const [query, setQuery] = useState("");
  const results = useMemo(() => searchEntries(entries, query), [entries, query]);
  const searching = query.trim().length > 0;
  const chips = [t.askChip1, t.askChip2, t.askChip3, t.askChip4];

  const ask = () =>
    send(query.trim() ? fill(t.askMessage, { question: query.trim() }) : t.askMessageEmpty);

  return (
    <section className="mx-auto max-w-3xl px-4 pt-6 sm:px-6">
      <form role="search" onSubmit={(event) => event.preventDefault()}>
        <label htmlFor="ask-input" className="mb-1.5 block text-sm font-semibold text-dark">
          {t.askLabel}
        </label>
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-teal-700"
            aria-hidden="true"
          />
          <input
            id="ask-input"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t.askPlaceholder}
            autoComplete="off"
            enterKeyHint="search"
            maxLength={200}
            className="w-full rounded-2xl border-2 border-teal-300 bg-white py-3.5 pr-4 pl-11 text-base text-dark shadow-sm outline-none placeholder:text-dark/45 focus:border-teal-600 focus:ring-4 focus:ring-teal-100"
          />
        </div>
      </form>

      <div className="mt-3">
        <p className="text-xs font-semibold text-dark/60">{t.askPopular}</p>
        <div className="mt-1.5 flex flex-wrap gap-2">
          {chips.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => setQuery(chip)}
              className="rounded-full border border-teal-200 bg-teal-50 px-3 py-1.5 text-sm font-medium text-teal-900 transition-colors hover:border-teal-400 hover:bg-teal-100"
            >
              {chip}
            </button>
          ))}
        </div>
      </div>

      <div aria-live="polite" className="mt-6">
        {searching && (
          <p className="mb-3 text-sm font-semibold text-dark/70">
            {results.length > 0 ? fill(t.askResults, { count: results.length }) : t.askNone}
          </p>
        )}
        <ul className="flex flex-col gap-3">
          {results.map((entry) => (
            <li
              key={`${entry.kind}-${entry.href}-${entry.title}`}
              className="rounded-2xl border border-black/10 bg-white/85 p-4 shadow-sm"
            >
              <span className="inline-block rounded-full bg-teal-100 px-2.5 py-0.5 text-xs font-semibold text-teal-900">
                {entry.topic}
              </span>
              <h2 className="mt-2 text-base font-bold leading-snug text-dark">{entry.title}</h2>
              {entry.kind === "faq" && (
                <p className="mt-1.5 text-sm leading-relaxed whitespace-pre-line text-dark/80">
                  {entry.body}
                </p>
              )}
              <Link
                href={entry.href}
                className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-primary-dark underline"
              >
                {t.askReadMore}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 rounded-2xl border border-green-200 bg-green-50/90 p-4 text-center">
        <p className="font-semibold text-dark">{t.askStillNeed}</p>
        <button
          type="button"
          onClick={ask}
          className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 font-semibold text-white shadow-md transition-transform hover:scale-[1.02]"
        >
          <MessageCircle className="size-5" aria-hidden="true" />
          {t.askWhatsApp}
        </button>
      </div>

      <p className="mt-4 text-center text-xs leading-relaxed text-dark/60">{t.askNote}</p>
    </section>
  );
}
