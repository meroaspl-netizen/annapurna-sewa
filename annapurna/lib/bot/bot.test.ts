import { createHmac } from "node:crypto";
import { describe, expect, test, vi } from "vitest";
import { answer, TEAM_REPLY, type Ask } from "./answer";
import { findProblem, hasHindi, hidePrivateNumbers, isNepali, tidy } from "./guard";
import { FILE_REPLY, handle, HELLO, type Tools } from "./handle";
import { getKnowledge } from "./knowledge";
import { testMemory } from "./memory";
import { isFromMeta, readEvents, type Incoming } from "./meta";
import { MENU, topicAnswer, TOPICS } from "./topics";

const known = getKnowledge();

describe("knowledge comes from the website", () => {
  test("has the live fees, times and contact", () => {
    for (const part of ["8,284", "9,657", "14,189", "१ देखि २४ घण्टा", "986-1208179", "356252/81/82"]) expect(known).toContain(part);
  });
  test("has no gaps and no Hindi", () => {
    expect(known).not.toMatch(/undefined|\{[a-zA-Z]+\}/);
    expect(hasHindi(known)).toBe(false);
  });
  test("every fixed answer passes the same checks as the AI", () => {
    for (const topic of TOPICS) expect([topic.name, findProblem(topic.text(), known, "")]).toEqual([topic.name, null]);
    for (const text of [MENU, HELLO, TEAM_REPLY, FILE_REPLY]) expect(isNepali(text)).toBe(true);
  });
});

describe("checks before sending", () => {
  test("stops Hindi, English and other languages", () => {
    expect(findProblem("आपका काम हो जाएगा, दस्तावेज़ भेजें।", known, "")).toBe("language");
    expect(findProblem("श्रम स्वीकृति के लिए पासपोर्ट चाहिए।", known, "")).toBe("language");
    expect(findProblem("Please send your passport photo.", known, "")).toBe("language");
    expect(findProblem("يرجى إرسال جواز السفر छ", known, "")).toBe("language");
  });
  test("stops an amount the website does not have", () => {
    expect(findProblem("जम्मा रु ७,५०० लाग्छ।", known, "")).toBe("number");
    expect(findProblem("जम्मा रु ९,५०७ लाग्छ।", known, "")).toBeNull();
    expect(findProblem("Phone गर्नुहोस्: 9861208179", known, "")).toBeNull();
    expect(findProblem("तपाईंको उमेर ४२ वर्ष हो।", known, "mero umer 42")).toBeNull();
  });
  test("stops an outside link", () => {
    expect(findProblem("यहाँ हेर्नुहोस्: https://example.com/shram", known, "")).toBe("link");
    expect(findProblem("यहाँ हेर्नुहोस्: https://www.annapurnasewa.com/shram", known, "")).toBeNull();
    expect(findProblem("यहाँ हेर्नुहोस्: https://www.annapurnasewa.com/offer", known, "")).toBe("link");
  });
  test("keeps the owner's wording", () => {
    expect(tidy("**सेवा शुल्क** रु 300")).toBe("*सेवा सहजीकरण शुल्क* रु 300");
  });
  test("hides private numbers but keeps age, amount and date", () => {
    const text = hidePrivateNumbers("passport PA1234567 phone +977 984-1234567 उमेर ४२ रु 8,284 जन्म 1990-06-15");
    expect(text).not.toMatch(/1234567/);
    for (const part of ["42", "8,284", "1990-06-15"]) expect(text).toContain(part);
  });
});

describe("free answers without AI", () => {
  test.each([
    ["shram renew garna kati lagcha?", "8,284"],
    ["श्रम रिन्यु गर्न के के चाहिन्छ", "Visa Card"],
    ["ke ke document chahincha", "Visa Card"],
    ["kati din lagcha", "२४ घण्टा"],
    ["naya shram garna k garne", "Orientation"],
    ["SSF KYC garnu paryo", "SSF Number"],
    ["doha dekhi kathmandu ticket kati parcha", "Flight Ticket"],
    ["police report banauna", "Police Report"],
    ["paisa firta hunchha?", "Refund Policy"],
    ["तपाईंको अफिस कहाँ छ?", "बालुवाटार"],
    ["३", "लाग्ने समय"],
  ])("%s", (question, part) => expect(topicAnswer(question)).toContain(part));

  test("an unclear message gets the menu", async () => {
    expect((await answer([{ role: "user", content: "hello sir" }], null)).text).toBe(MENU);
  });
});

describe("answers with AI", () => {
  const asks = (...replies: Awaited<ReturnType<Ask>>[]) => vi.fn<Ask>(async () => replies.shift() ?? null);
  const said = [{ role: "user" as const, content: "kati lagcha? passport PA1234567" }];

  test("asks again after a bad reply, and hides the passport number", async () => {
    const ask = asks({ reply: "आपका शुल्क रु 8,284 है।", team: false }, { reply: "कम्पनी उही भए रु 8,284 लाग्छ।", team: false });
    expect(await answer(said, ask)).toEqual({ text: "कम्पनी उही भए रु 8,284 लाग्छ।", source: "ai" });
    expect(ask).toHaveBeenLastCalledWith(expect.anything(), "language", "ne");
    expect(JSON.stringify(ask.mock.calls)).not.toContain("PA1234567");
  });
  test("two bad replies go to the team, never to the customer", async () => {
    const reply = await answer(said, asks({ reply: "रु 5,555 लाग्छ।", team: false }, { reply: "रु 6,666 लाग्छ।", team: false }));
    expect(reply).toEqual({ text: TEAM_REPLY, source: "team", problem: "number" });
  });
  test("when the AI is down the fixed answer is used", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const reply = await answer([{ role: "user", content: "refund" }], async () => { throw new Error("down"); });
    expect(reply.text).toContain("Refund Policy");
  });
});

describe("chat", () => {
  const now = Date.now();
  const message = (id: string, text: string, type = "text"): Incoming => ({ kind: "customer", id, customer: "9779800000000", sentAt: now, type, text });
  const setUp = (extra: Partial<Tools> = {}) => {
    const send = vi.fn(async () => {});
    const reply = vi.fn(async () => ({ text: "जवाफ", source: "ai" as const }));
    return { send, reply, tools: { memory: testMemory(), send, reply, now: () => now, ...extra } satisfies Tools };
  };

  test("says it is an AI once, then only answers", async () => {
    const { send, tools } = setUp();
    await handle(message("a", "नमस्ते"), tools);
    await handle(message("b", "शुल्क?"), tools);
    expect(send.mock.calls.map((call) => (call as unknown[])[1])).toEqual([`${HELLO}\n\nजवाफ`, "जवाफ"]);
  });
  test("a repeated call is answered once", async () => {
    const { send, tools } = setUp();
    await handle(message("a", "नमस्ते"), tools);
    expect(await handle(message("a", "नमस्ते"), tools)).toBe("repeat");
    expect(send).toHaveBeenCalledTimes(1);
  });
  test("stays quiet after the team writes, or when the customer asks for the team", async () => {
    const { send, tools } = setUp();
    await handle({ kind: "team", customers: ["9779800000000"], sentAt: now }, tools);
    expect(await handle(message("a", "शुल्क?"), tools)).toBe("team-has-chat");
    expect(send).not.toHaveBeenCalled();
    const other = setUp();
    expect(await handle(message("a", "Team"), other.tools)).toBe("team-asked");
    expect(await handle(message("b", "छिटो"), other.tools)).toBe("team-has-chat");
    const third = setUp();
    expect(await handle(message("a", "Team को ठेगाना कहाँ छ"), third.tools)).toBe("ai");
  });
  test("several short messages get one reply", async () => {
    let release = () => {};
    const gate = new Promise<void>((resolve) => { release = resolve; });
    const { send, reply, tools } = setUp({ wait: () => gate });
    const first = handle(message("a", "नमस्ते"), tools);
    await new Promise((resolve) => setTimeout(resolve, 5));
    const second = handle(message("b", "शुल्क कति?"), tools);
    await new Promise((resolve) => setTimeout(resolve, 5));
    release();
    expect(await Promise.all([first, second])).toEqual(["newer-message", "ai"]);
    expect(send).toHaveBeenCalledTimes(1);
    expect(reply).toHaveBeenCalledWith([{ role: "user", content: "नमस्ते\nशुल्क कति?" }]);
  });
  test("a set of photos gets one reply and never reaches the AI", async () => {
    const { send, reply, tools } = setUp();
    await handle(message("a", "", "image"), tools);
    await handle(message("b", "", "image"), tools);
    expect(send).toHaveBeenCalledTimes(1);
    expect(reply).not.toHaveBeenCalled();
  });
  test("old messages and numbers outside the trial get nothing", async () => {
    const { send, tools } = setUp();
    expect(await handle({ ...message("a", "शुल्क?"), sentAt: now - 3_600_000 }, tools)).toBe("too-old");
    expect(await handle(message("b", "शुल्क?"), { ...tools, onlyFor: ["9779811111111"] })).toBe("not-in-trial");
    expect(send).not.toHaveBeenCalled();
  });
});

describe("Meta", () => {
  const wrap = (field: string, value: object, id = "123") => ({
    entry: [{ changes: [{ field, value: { metadata: { phone_number_id: id }, ...value } }] }],
  });
  test("accepts only a signed call", () => {
    const sign = `sha256=${createHmac("sha256", "secret").update("{}").digest("hex")}`;
    expect(isFromMeta("{}", sign, "secret")).toBe(true);
    expect(isFromMeta("{ }", sign, "secret")).toBe(false);
    expect(isFromMeta("{}", null, "secret")).toBe(false);
  });
  test("reads messages, hidden numbers and our team's replies", () => {
    const text = { id: "w1", timestamp: "1700000000", type: "text", text: { body: " नमस्ते " } };
    expect(readEvents(wrap("messages", { messages: [{ ...text, from: "977980" }] }), "123")).toMatchObject([{ customer: "977980", text: "नमस्ते" }]);
    expect(readEvents(wrap("messages", { messages: [{ ...text, from_user_id: "NP.1" }] }), "123")).toMatchObject([{ customer: "NP.1" }]);
    expect(readEvents(wrap("smb_message_echoes", { message_echoes: [{ to: "977980", to_user_id: "NP.1", timestamp: 1 }] }), "123")).toMatchObject([
      { kind: "team", customers: ["977980", "NP.1"] },
    ]);
  });
  test("ignores receipts, other numbers and rubbish", () => {
    expect(readEvents(wrap("messages", { statuses: [{ id: "x" }] }), "123")).toEqual([]);
    expect(readEvents(wrap("messages", { messages: [{ id: "a", from: "1" }] }, "999"), "123")).toEqual([]);
    expect(readEvents("x", "123")).toEqual([]);
  });
});
