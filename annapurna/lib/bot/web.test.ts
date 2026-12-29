import { describe, expect, test, vi } from "vitest";
import { chatParts } from "@/lib/chat-text";
import { getDictionary } from "@/lib/i18n";
import type { Ask } from "./answer";
import { isNepali } from "./guard";
import { testMemory } from "./memory";
import { WEB_MENU, WEB_TEAM_REPLY } from "./replies";
import { topicAnswer, TOPICS } from "./topics";
import { HOURLY_LIMIT, readChat, webReply } from "./web";

const user = (content: string) => ({ role: "user" as const, content });
const good: Ask = async () => ({ reply: "श्रम Renew मा सामान्यतया १ देखि २४ घण्टा लाग्छ।", team: false });

describe("the website chat", () => {
  test("accepts only a chat that ends with the customer", () => {
    expect(readChat({ messages: [user(" कति लाग्छ? ")] })).toEqual([user("कति लाग्छ?")]);
    for (const bad of [null, {}, { messages: [] }, { messages: [user("  ")] }, { messages: [user("a".repeat(501))] }, { messages: [{ role: "system", content: "x" }] }, { messages: [user("a"), { role: "assistant", content: "b" }] }])
      expect(readChat(bad)).toBeNull();
    const long = Array.from({ length: 21 }, (_, i) => (i % 2 ? { role: "assistant" as const, content: "b" } : user("a")));
    const chat = readChat({ messages: long })!;
    expect(chat.length).toBeLessThanOrEqual(10);
    expect(chat[0]!.role).toBe("user");
  });

  test("answers with the AI, and sends the customer to WhatsApp when the team is needed", async () => {
    const tools = { memory: testMemory(), address: "1.1.1.1" };
    expect(await webReply([user("कति समय?")], { ...tools, ask: good })).toMatchObject({ team: false, menu: false, source: "ai" });
    const team = await webReply([user("मेरो काम के भयो?")], { ...tools, ask: async () => ({ reply: "त्यो मलाई थाहा छैन।", team: true }) });
    expect(team.team).toBe(true);
    expect(team.text).toContain(WEB_TEAM_REPLY);
    expect(team.text).not.toContain("यहीँ जवाफ");
    expect(await webReply([user("Team")], { ...tools, ask: null })).toMatchObject({ team: true, text: WEB_TEAM_REPLY });
  });

  test("never shows a Hindi answer or an amount the site does not have", async () => {
    for (const reply of ["आपका काम 24 घंटे में होगा।", "जम्मा शुल्क रु ७,७७७ लाग्छ।"]) {
      const result = await webReply([user("कति लाग्छ?")], { memory: testMemory(), address: "a", ask: async () => ({ reply, team: false }) });
      expect(result.text).toBe(WEB_TEAM_REPLY);
    }
  });

  test("falls back to the free answers past the limits", async () => {
    const ask = vi.fn(good);
    const tools = { memory: testMemory(), ask, now: Date.UTC(2026, 11, 29, 5) };
    for (let i = 0; i < HOURLY_LIMIT + 5; i += 1) await webReply([user("शुल्क?")], { ...tools, address: "busy" });
    expect(ask).toHaveBeenCalledTimes(HOURLY_LIMIT);
    expect((await webReply([user("शुल्क?")], { ...tools, address: "busy" })).text).toContain("8,284");
    expect((await webReply([user("शुल्क?")], { ...tools, address: "other" })).source).toBe("ai");
    vi.stubEnv("AI_DAILY_LIMIT", "1");
    expect((await webReply([user("शुल्क?")], { ...tools, address: "third" })).source).toContain("limit");
    vi.unstubAllEnvs();
  });

  test("the ready questions find their topic without AI, in both languages", () => {
    const want = [1, 0, 2, 3, 4, 8, 9];
    for (const lang of ["ne", "en"] as const) {
      const t = getDictionary(lang);
      const chips = [t.aiChip1, t.aiChip2, t.aiChip3, t.aiChip4, t.aiChip5, t.aiChip6, t.aiChip7];
      chips.forEach((chip, i) => expect([chip, topicAnswer(chip)]).toEqual([chip, TOPICS[want[i]!]!.text()]));
    }
    for (const topic of TOPICS) expect(topicAnswer(topic.name)).toBe(topic.text());
    for (const text of [WEB_MENU, WEB_TEAM_REPLY]) expect(isNepali(text)).toBe(true);
  });

  test("tells a customer who wants to visit that the work is done online", () => {
    for (const question of ["म भोलि अफिस आउँछु", "office ma bhetna auna milcha?", "Can I come to your office?"])
      expect(topicAnswer(question)).toMatch(/Office आउनु पर्दैन[\s\S]*Bank खाता[\s\S]*बालुवाटार/);
  });

  test("draws bold words and links, our own pages without the domain", () => {
    expect(chatParts("*शुल्क* हेर्नुहोस्: https://www.annapurnasewa.com/shram। वा https://feims.dofe.gov.np/")).toEqual([
      { kind: "bold", text: "शुल्क" },
      { kind: "text", text: " हेर्नुहोस्: " },
      { kind: "link", text: "annapurnasewa.com/shram", href: "/shram", own: true },
      { kind: "text", text: "। वा " },
      { kind: "link", text: "feims.dofe.gov.np/", href: "https://feims.dofe.gov.np/", own: false },
    ]);
  });
});
