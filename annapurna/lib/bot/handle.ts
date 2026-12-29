// What to do with each WhatsApp message: answer, stay quiet, or leave it to the team.

import { answer, TEAM_REPLY, type Reply, type Turn } from "./answer";
import type { BotEvent, Incoming } from "./meta";
import type { Memory } from "./memory";

const HOUR = 3600;
/** After our team writes to a customer, the assistant stays out of that chat this long. */
export const TEAM_PAUSE = 6 * HOUR;
const CHAT_KEPT = 6 * HOUR;
const MAX_TURNS = 10;
const MAX_REPLIES_PER_DAY = 30;
const MAX_LENGTH = 1500;

export const HELLO =
  "नमस्कार 🙏 म अन्नपूर्ण सेवाको AI सहायक हुँ। वेबसाइटको आधिकारिक जानकारीबाट जवाफ दिन्छु। हाम्रो Team सँग कुरा गर्न *Team* लेख्नुहोस्।";
export const FILE_REPLY =
  "तपाईंले पठाउनुभएको Photo वा File आइपुग्यो। हाम्रो Team ले हेरेर यहीँ जवाफ दिनेछ। 🙏\nकृपया Password, OTP वा Bank को PIN नपठाउनुहोस्।";
export const VOICE_REPLY = "Voice Message हाम्रो Team ले सुनेर जवाफ दिनेछ। छिटो जवाफ चाहिए आफ्नो प्रश्न लेखेर पठाउनुहोस्। 🙏";

const FILES = ["image", "document", "video"];
export const WANTS_TEAM = /^[\s\p{P}]*(team|टिम|टीम|agent|human|staff|मान्छे|मान्छेसँग कुरा गर्ने|manche)[\s\p{P}]*$/iu;

export interface Tools {
  memory: Memory;
  send: (customer: string, text: string) => Promise<void>;
  reply?: (history: Turn[]) => Promise<Reply>;
  /** Wait for a customer who writes one question in several short messages. */
  wait?: () => Promise<void>;
  now?: () => number;
  /** When set, only these numbers get answers: for the trial period. */
  onlyFor?: string[];
}

export async function handle(event: BotEvent, tools: Tools): Promise<string> {
  const { memory } = tools;
  if (event.kind === "team") {
    for (const customer of event.customers) await memory.set(`pause:${customer}`, true, TEAM_PAUSE);
    return "team-wrote";
  }

  const now = (tools.now ?? Date.now)();
  if (tools.onlyFor?.length && !tools.onlyFor.includes(event.customer)) return "not-in-trial";
  // Meta repeats calls it thinks were lost, and old chats can arrive after connecting the number.
  if (now - event.sentAt > 10 * 60_000) return "too-old";
  if (await memory.get(`seen:${event.id}`)) return "repeat";
  await memory.set(`seen:${event.id}`, true, 24 * HOUR);
  if (await memory.get(`pause:${event.customer}`)) return "team-has-chat";

  if (!event.text) return handleFile(event, tools);
  if (WANTS_TEAM.test(event.text)) {
    await tools.send(event.customer, TEAM_REPLY);
    await memory.set(`pause:${event.customer}`, true, TEAM_PAUSE);
    return "team-asked";
  }

  const chatKey = `chat:${event.customer}`;
  const chat = ((await memory.get(chatKey)) as Turn[] | undefined) ?? [];
  const last = chat.at(-1);
  const text = event.text.slice(0, MAX_LENGTH);
  // Two customer messages in a row become one turn.
  const history: Turn[] =
    last?.role === "user" ? [...chat.slice(0, -1), { role: "user", content: `${last.content}\n${text}` }] : [...chat, { role: "user", content: text }];
  await memory.set(chatKey, history, CHAT_KEPT);
  await memory.set(`latest:${event.customer}`, event.id, HOUR);

  await tools.wait?.();
  if ((await memory.get(`latest:${event.customer}`)) !== event.id) return "newer-message";

  const countKey = `count:${event.customer}:${new Date(now).toISOString().slice(0, 10)}`;
  const count = Number((await memory.get(countKey)) ?? 0);
  if (count >= MAX_REPLIES_PER_DAY) return "daily-limit";
  await memory.set(countKey, count + 1, 24 * HOUR);

  const reply = await (tools.reply ?? answer)(history);
  // The team may have answered while the AI was writing.
  if (await memory.get(`pause:${event.customer}`)) return "team-has-chat";

  await tools.send(event.customer, chat.length === 0 ? `${HELLO}\n\n${reply.text}` : reply.text);
  // Keep the chat starting with the customer, as the AI needs.
  const next: Turn[] = [...history, { role: "assistant", content: reply.text }];
  const kept = next.slice(-MAX_TURNS);
  await memory.set(chatKey, kept[0]?.role === "assistant" ? kept.slice(1) : kept, CHAT_KEPT);
  return `${reply.source}${reply.problem ? `:${reply.problem}` : ""}`;
}

/** Photos, files and voice messages are never opened or sent to the AI. */
async function handleFile(event: Incoming, { memory, send }: Tools): Promise<string> {
  const text = FILES.includes(event.type) ? FILE_REPLY : event.type === "audio" ? VOICE_REPLY : null;
  if (!text) return "ignored";
  // One answer for a whole set of photos.
  if (await memory.get(`file:${event.customer}`)) return "file-answered";
  await memory.set(`file:${event.customer}`, true, HOUR / 2);
  await send(event.customer, text);
  return "file";
}
