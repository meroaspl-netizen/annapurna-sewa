// The chat on /ai asks here. Without ANTHROPIC_API_KEY it gives the free fixed answers.
// Settings: docs/ai-support.md

import { defaultAsk } from "@/lib/bot/answer";
import { vercelMemory } from "@/lib/bot/memory";
import { readChat, webReply } from "@/lib/bot/web";

export const maxDuration = 120;
const MAX_BODY = 60_000;

export async function POST(request: Request) {
  // Only our own page may ask, so another website cannot spend the AI credit from its visitors' browsers.
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin") return new Response("Forbidden", { status: 403 });

  const body = await request.text();
  if (body.length > MAX_BODY) return new Response("Too large", { status: 413 });
  let parsed: unknown;
  try {
    parsed = JSON.parse(body);
  } catch {
    return new Response("Bad request", { status: 400 });
  }
  const chat = readChat(parsed);
  if (!chat) return new Response("Bad request", { status: 400 });

  const address = request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const { source, ...reply } = await webReply(chat.turns, { page: chat.page, memory: vercelMemory(), address, ask: defaultAsk() });
  // No address and no text in the log.
  console.log(JSON.stringify({ bot: "web", result: source }));
  return Response.json(reply, { headers: { "Cache-Control": "no-store" } });
}
