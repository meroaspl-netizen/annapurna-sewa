import { AiChat } from "@/components/ai/AiChat";
import { Header } from "@/components/layout/Header";
import { TOPICS } from "@/lib/bot/topics";
import type { Lang } from "@/lib/i18n";

/** Annapurna AI Support: the chat fills the screen, so there is no footer and no floating button here. */
export function AiPage({ lang }: { lang: Lang }) {
  return (
    <div className="flex h-dvh flex-col">
      <Header lang={lang} page="ai" />
      <main className="min-h-0 flex-1">
        <AiChat topics={TOPICS.map((topic) => topic.name)} />
      </main>
    </div>
  );
}
