// Annapurna AI Support on the website (/ai): the same answers as on WhatsApp, for a chat the browser keeps.
// Nothing the customer writes is stored here; only two counters are, to keep the AI cost under control.

import { createHash } from "node:crypto";
import { z } from "zod";
import { answer, type Ask, type Turn } from "./answer";
import { WANTS_TEAM } from "./handle";
import type { Memory } from "./memory";
import { WEB_TEAM_REPLY } from "./replies";

/** AI answers for one internet address in an hour. Workers in one camp can share an address, so it is not small. */
export const HOURLY_LIMIT = 60;
/** AI answers for the whole site in a day; AI_DAILY_LIMIT in Vercel changes it. */
export const DAILY_LIMIT = 500;
const MAX_TURNS = 10;
export const MAX_QUESTION = 500;

const Body = z.object({
  messages: z
    .array(
      z.discriminatedUnion("role", [
        z.object({ role: z.literal("user"), content: z.string().trim().min(1).max(MAX_QUESTION) }),
        z.object({ role: z.literal("assistant"), content: z.string().trim().min(1).max(5000) }),
      ]),
    )
    .min(1)
    .max(40),
});

export interface WebReply {
  text: string;
  /** Show the WhatsApp button with this answer. */
  team: boolean;
  /** Show the list of topics with this answer. */
  menu: boolean;
}

/** The chat from the browser: the newest turns, starting and ending with the customer. Null when it is not a chat. */
export function readChat(body: unknown): Turn[] | null {
  const parsed = Body.safeParse(body);
  if (!parsed.success || parsed.data.messages.at(-1)?.role !== "user") return null;
  const turns = parsed.data.messages.slice(-MAX_TURNS);
  return turns.slice(turns.findIndex((turn) => turn.role === "user"));
}

async function countUp(memory: Memory, key: string, seconds: number): Promise<number> {
  const count = Number((await memory.get(key)) ?? 0) + 1;
  await memory.set(key, count, seconds);
  return count;
}

/** False once a limit is reached, or when the counters cannot be read. The free answers still work then. */
async function mayUseAi(memory: Memory, address: string, now: number): Promise<boolean> {
  try {
    const time = new Date(now).toISOString();
    const visitor = createHash("sha256").update(`${time.slice(0, 10)}:${address}`).digest("hex").slice(0, 24);
    if ((await countUp(memory, `web:${visitor}:${time.slice(0, 13)}`, 3600)) > HOURLY_LIMIT) return false;
    const limit = Number(process.env.AI_DAILY_LIMIT) || DAILY_LIMIT;
    return (await countUp(memory, `web:all:${time.slice(0, 10)}`, 24 * 3600)) <= limit;
  } catch {
    return false;
  }
}

export async function webReply(
  chat: Turn[],
  { memory, address, ask, now = Date.now() }: { memory: Memory; address: string; ask: Ask | null; now?: number },
): Promise<WebReply & { source: string }> {
  if (WANTS_TEAM.test(chat.at(-1)!.content)) return { text: WEB_TEAM_REPLY, team: true, menu: false, source: "team-asked" };
  const allowed = ask !== null && (await mayUseAi(memory, address, now));
  const reply = await answer(chat, allowed ? ask : null, "web");
  return {
    text: reply.text,
    team: reply.source === "team" || reply.source === "menu",
    menu: reply.source === "menu",
    source: `${reply.source}${reply.problem ? `:${reply.problem}` : ""}${ask && !allowed ? ":limit" : ""}`,
  };
}
