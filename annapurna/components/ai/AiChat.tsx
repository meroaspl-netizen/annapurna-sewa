"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { RotateCcw, SendHorizontal } from "lucide-react";
import { useLang } from "@/components/ui/LangProvider";
import { useSendWhatsApp } from "@/components/ui/useSendWhatsApp";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { chatParts } from "@/lib/chat-text";
import { cn } from "@/lib/cn";
import { fill, PATHS } from "@/lib/i18n";

interface Message {
  role: "user" | "assistant";
  content: string;
  team?: boolean;
  menu?: boolean;
}

const MAX_QUESTION = 500;
/** One question more than the server answers in a chat, so it can see the end (MAX_QUESTIONS in lib/bot/web.ts). */
const KEPT_MESSAGES = 13;
const CHIP =
  "rounded-full border border-blue-200 bg-blue-50 px-3 py-2 text-left text-sm font-medium text-blue-900 transition-colors hover:border-blue-400 hover:bg-blue-100 disabled:opacity-50";

function Answer({ text }: { text: string }) {
  return chatParts(text).map((part, i) => {
    if (part.kind === "bold") return <strong key={i}>{part.text}</strong>;
    if (part.kind === "text") return part.text;
    return (
      <a key={i} href={part.href} target="_blank" rel="noopener noreferrer" className="break-all font-semibold text-primary-dark underline">
        {part.text}
      </a>
    );
  });
}

/** The chat lives only in this open page: closing or reloading it removes everything. */
export function AiChat({ topics }: { topics: string[] }) {
  const { lang, t } = useLang();
  const send = useSendWhatsApp();
  const [messages, setMessages] = useState<Message[]>([]);
  const [question, setQuestion] = useState("");
  const [waiting, setWaiting] = useState(false);
  const [failed, setFailed] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const newest = useRef<HTMLDivElement>(null);

  // A long answer is shown from its first line; while waiting, the end of the chat.
  useEffect(() => {
    const box = list.current;
    if (!box || (!messages.length && !waiting)) return;
    const top = messages.at(-1)?.role === "assistant" && newest.current ? newest.current.offsetTop - 12 : box.scrollHeight;
    box.scrollTo({ top, behavior: "smooth" });
  }, [messages, waiting, failed]);

  async function getAnswer(chat: Message[]) {
    setWaiting(true);
    setFailed(false);
    try {
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lang, messages: chat.slice(-KEPT_MESSAGES).map(({ role, content }) => ({ role, content })) }),
      });
      if (!response.ok) throw new Error(String(response.status));
      const reply = (await response.json()) as { text: string; team: boolean; menu: boolean };
      setMessages([...chat, { role: "assistant", content: reply.text, team: reply.team, menu: reply.menu }]);
    } catch {
      setFailed(true);
    } finally {
      setWaiting(false);
    }
  }

  function ask(text: string) {
    const content = text.trim().slice(0, MAX_QUESTION);
    if (!content || waiting) return;
    // After a failed try the unanswered question stays above the new one.
    const chat: Message[] = [...messages, { role: "user", content }];
    setMessages(chat);
    setQuestion("");
    void getAnswer(chat);
  }

  const lastQuestion = messages.findLast((m) => m.role === "user")?.content;
  const askTeam = () => send(lastQuestion ? fill(t.askMessage, { question: lastQuestion }) : t.askMessageEmpty);
  const chips = [t.aiChip1, t.aiChip2, t.aiChip3, t.aiChip4, t.aiChip5, t.aiChip6, t.aiChip7];

  const teamButton = (
    <button
      type="button"
      onClick={askTeam}
      className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#128C4B] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0f7a41]"
    >
      <WhatsAppIcon className="size-5" />
      {t.aiTeamButton}
    </button>
  );

  return (
    <section aria-label={t.aiTitle} className="mx-auto flex h-full max-w-3xl flex-col border-black/10 bg-white/95 sm:border-x">
      <div className="flex items-center gap-3 border-b border-black/10 px-4 py-2.5">
        <Image src="/logo.jpg" alt="" width={40} height={40} className="size-10 rounded-full" />
        <div className="min-w-0 flex-1">
          <h1 className="text-lg font-bold leading-snug text-dark">{t.aiTitle}</h1>
          <p className="text-xs leading-snug text-dark/70">{t.aiSubtitle}</p>
        </div>
        <button
          type="button"
          onClick={askTeam}
          className="flex shrink-0 items-center gap-1.5 rounded-full border border-green-700/30 bg-green-50 px-3 py-2 text-sm font-semibold text-green-800 hover:bg-green-100"
        >
          <WhatsAppIcon className="size-4" />
          {t.aiTeamShort}
        </button>
      </div>

      <div ref={list} role="log" aria-live="polite" aria-busy={waiting} className="relative min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4">
        <div className="max-w-[90%] rounded-2xl rounded-tl-sm bg-slate-100 px-4 py-3 text-[15px] leading-relaxed text-dark">{t.aiHello}</div>
        {messages.length === 0 && (
          <div className="flex flex-wrap gap-2">
            {chips.map((chip) => (
              <button key={chip} type="button" onClick={() => ask(chip)} className={CHIP}>
                {chip}
              </button>
            ))}
          </div>
        )}

        {messages.map((message, i) => (
          <div key={i} ref={i === messages.length - 1 ? newest : undefined} className={cn("flex", message.role === "user" && "justify-end")}>
            <div
              className={cn(
                "max-w-[90%] whitespace-pre-line rounded-2xl px-4 py-3 text-[15px] leading-relaxed [overflow-wrap:anywhere]",
                message.role === "user" ? "rounded-tr-sm bg-primary-dark text-white" : "rounded-tl-sm bg-slate-100 text-dark",
              )}
            >
              {message.role === "user" ? message.content : <Answer text={message.content} />}
              {message.menu && (
                <span className="mt-3 flex flex-wrap gap-2">
                  {topics.map((topic) => (
                    <button key={topic} type="button" disabled={waiting} onClick={() => ask(topic)} className={CHIP}>
                      {topic}
                    </button>
                  ))}
                </span>
              )}
              {message.team && <span className="block">{teamButton}</span>}
            </div>
          </div>
        ))}

        {waiting && (
          <p className="w-fit animate-pulse rounded-2xl rounded-tl-sm bg-slate-100 px-4 py-3 text-[15px] text-dark/70 motion-reduce:animate-none">
            {t.aiWaiting}
          </p>
        )}
        {failed && (
          <div role="alert" className="max-w-[90%] rounded-2xl rounded-tl-sm border border-amber-300 bg-amber-50 px-4 py-3 text-[15px] text-dark">
            {t.aiFailed}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => void getAnswer(messages)}
                className="mt-3 inline-flex items-center gap-2 rounded-full border border-black/20 bg-white px-4 py-2.5 text-sm font-semibold text-dark hover:bg-black/5"
              >
                <RotateCcw className="size-4" aria-hidden="true" />
                {t.aiRetry}
              </button>
              {teamButton}
            </div>
          </div>
        )}
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          ask(question);
        }}
        className="border-t border-black/10 px-3 pt-2.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:px-4"
      >
        <div className="flex items-center gap-2">
          <input
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            aria-label={t.askLabel}
            placeholder={t.aiPlaceholder}
            autoComplete="off"
            enterKeyHint="send"
            maxLength={MAX_QUESTION}
            className="h-12 min-w-0 flex-1 rounded-full border-2 border-blue-200 bg-white px-4 text-base text-dark outline-none placeholder:text-dark/55 focus:border-primary-dark"
          />
          <button
            type="submit"
            disabled={waiting || !question.trim()}
            aria-label={t.aiSend}
            className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary-dark text-white hover:bg-primary disabled:opacity-40"
          >
            <SendHorizontal className="size-5" aria-hidden="true" />
          </button>
        </div>
        <p className="mt-1.5 text-center text-xs leading-snug text-dark/65">
          {t.aiNote}{" "}
          <Link href={PATHS.privacy[lang]} target="_blank" className="font-semibold underline">
            {t.privacyTitle}
          </Link>
        </p>
      </form>
    </section>
  );
}
