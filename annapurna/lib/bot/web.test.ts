import { describe, expect, test, vi } from "vitest";
import { chatParts } from "@/lib/chat-text";
import { getDictionary } from "@/lib/i18n";
import type { Ask } from "./answer";
import { isNepali } from "./guard";
import { replyLanguage } from "./language";
import { testMemory } from "./memory";
import { END_REPLY, WEB_MENU, WEB_TEAM_REPLY, WEB_TEAM_REPLY_EN } from "./replies";
import { topicAnswer, TOPICS } from "./topics";
import { HOURLY_LIMIT, MAX_QUESTIONS, readChat, webReply } from "./web";

const user = (content: string) => ({ role: "user" as const, content });
const good: Ask = async () => ({ reply: "श्रम Renew मा सामान्यतया १ देखि २४ घण्टा लाग्छ।", team: false });

describe("the website chat", () => {
  test("accepts only a chat that ends with the customer", () => {
    expect(readChat({ messages: [user(" कति लाग्छ? ")] })).toEqual({ turns: [user("कति लाग्छ?")], page: "ne" });
    for (const bad of [null, {}, { messages: [] }, { messages: [user("  ")] }, { messages: [user("a".repeat(501))] }, { messages: [{ role: "system", content: "x" }] }, { messages: [user("a"), { role: "assistant", content: "b" }] }])
      expect(readChat(bad)).toBeNull();
    const long = Array.from({ length: 21 }, (_, i) => (i % 2 ? { role: "assistant" as const, content: "b" } : user("a")));
    const chat = readChat({ messages: long })!.turns;
    expect(chat.length).toBe(13);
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
    for (const reply of ["आपका काम 24 घंटे में होगा।", "जम्मा शुल्क रु ७,७७७ लाग्छ।", "Passport को Photo चाहिन्छ।\nHamilai WhatsApp ma Photo pathaunuhos, hami jachera garidinchhau.", "माफ गर्नुहोस्, यो कुरा Team लाई पठाइएको छ।", "थप सहयोगका लागि Team लाई खबर गरिएको छ।", "Team लाई तपाईंको कुरा बुझाउँछु।", "तपाईंको गुनासो टिपिएको छ।", "Status मसँग छैन, त्यसैले Team ले हेरेर जवाफ दिनेछ।", "उहाँहरूले तपाईंसँग सम्पर्क गर्नुहुनेछ।"]) {
      const result = await webReply([user("कति लाग्छ?")], { memory: testMemory(), address: "a", ask: async () => ({ reply, team: false }) });
      expect(result.text).toBe(WEB_TEAM_REPLY);
    }
  });

  test("lets names in English letters and advice to write to the team through", async () => {
    for (const reply of ["यी Document चाहिन्छ:\n- Passport Size Photo\n- Visa Card", "कृपया Team लाई WhatsApp मा आफ्नो नाम पठाउनुहोस्।", "हाम्रो Team ले Document जाँचेर कम्पनीको आधिकारिक Bank खाता WhatsApp मै दिन्छ।", "Team लाई सम्पर्क गर्नुहोस्।"]) {
      const result = await webReply([user("के चाहिन्छ?")], { memory: testMemory(), address: "a", ask: async () => ({ reply, team: false }) });
      expect(result.text).toBe(reply);
    }
  });

  test("answers English in English, everything else in Nepali", async () => {
    for (const [message, lang] of [
      ["How much does the renewal cost?", "en"], ["Can I pay by card?", "en"], ["shram renew garna kati lagcha", "ne"], ["ticket kitna paisa hai", "ne"],
      ["feims ko password birse k garne", "ne"], ["श्रम रिन्यू का कितना", "ne"], ["Passport?", "ne"],
    ] as const) expect([message, replyLanguage([message])]).toEqual([message, lang]);
    expect(replyLanguage(["What is the fee?", "29, Qatar"])).toBe("en");
    expect(replyLanguage(["Passport?"], "en")).toBe("en");

    const tools = { memory: testMemory(), address: "a" };
    const english: Ask = async () => ({ reply: "The total is Rs 8,284.\n- Same company\nSee https://www.annapurnasewa.com/shram", team: false });
    expect((await webReply([user("How much is the renewal?")], { ...tools, ask: english })).text).toContain("annapurnasewa.com/en/shram");
    expect((await webReply([user("शुल्क कति?")], { ...tools, ask: english })).text).toBe(WEB_TEAM_REPLY);
    expect((await webReply([user("How much is the renewal?")], { ...tools, ask: good })).text).toBe(WEB_TEAM_REPLY_EN);
    expect((await webReply([user("How much does the renewal cost?")], { ...tools, ask: null })).text).toContain("/en/shram");
  });

  test("without the AI, a complaint or the customer's own case goes to the team", async () => {
    const tools = { memory: testMemory(), address: "a", ask: null };
    for (const message of ["mero paisa pathako 3 din bhayo kei khabar chaina", "मेरो काम कहिले हुन्छ? रिस उठ्यो"])
      expect(await webReply([user(message)], tools)).toMatchObject({ text: expect.stringContaining(WEB_TEAM_REPLY), team: true });
    expect((await webReply([user("I want to complain about the fee")], tools)).text).toContain(WEB_TEAM_REPLY_EN);
    const promises: Ask = async () => ({ reply: "Our Team will look into it.", team: true });
    expect((await webReply([user("I want to complain")], { ...tools, ask: promises })).text).not.toContain("look into");
    expect((await webReply([user("पैसा कति लाग्छ?")], tools)).text).toContain("8,284");
  });

  test("the trust question gets the checked facts without the AI", async () => {
    const tools = { memory: testMemory(), address: "a", ask: good };
    for (const message of ["timi haru lai kasari biswas garne", "तपाईंहरूलाई कसरी विश्वास गर्ने?"])
      expect((await webReply([user(message)], tools)).text).toContain("356252/81/82");
    expect((await webReply([user("अर्को कम्पनीले ठग्यो")], tools)).text).not.toContain("356252/81/82");
    expect(topicAnswer("office kaha cha")).toContain("बिहान ८");
  });

  test("after six questions the team takes over, with thanks", async () => {
    const chat = (questions: number) => readChat({ messages: Array.from({ length: 2 * questions - 1 }, (_, i) => (i % 2 ? { role: "assistant", content: "छ" } : user("कति लाग्छ?"))) })!.turns;
    const tools = { memory: testMemory(), address: "a", ask: good };
    expect((await webReply(chat(MAX_QUESTIONS), tools)).source).toBe("ai");
    for (const questions of [MAX_QUESTIONS + 1, 12]) expect(await webReply(chat(questions), tools)).toMatchObject({ text: END_REPLY, team: true });
    expect(END_REPLY).toContain("हस्त, धन्यवाद");
  });

  test("asks once for a shorter answer, and keeps the long one if that fails", async () => {
    const long = "श्रम स्वीकृति Renew सामान्यतया छिटो हुन्छ। ".repeat(8).trim();
    const short = "श्रम Renew छिटो हुन्छ।";
    const run = (second: string) => {
      const ask = vi.fn<Ask>().mockResolvedValueOnce({ reply: long, team: false }).mockResolvedValueOnce({ reply: second, team: false });
      return webReply([user("कति छिटो?")], { memory: testMemory(), address: "a", ask });
    };
    expect((await run(short)).text).toBe(short);
    expect((await run("है")).text).toBe(long);
  });

  test("explains the payment steps, never an account number", () => {
    for (const question of ["payment kasari garne", "मैले पैसा कसरी तिर्ने?", "esewa number dinus"])
      expect(topicAnswer(question)).toMatch(/Payment भएपछि मात्र प्रक्रिया सुरु हुन्छ[\s\S]*तुरुन्तै/);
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
    const want = [1, 0, 2, 3, 4, 9, 10];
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
