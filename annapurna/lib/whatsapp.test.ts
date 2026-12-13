import { describe, expect, it } from "vitest";
import { buildWhatsAppUrl, documentLines } from "./whatsapp";

describe("documentLines", () => {
  it("numbers each document under the title, after a blank line", () => {
    expect(documentLines("📎 Docs:", ["Passport", "Visa"])).toEqual(["", "📎 Docs:", "1. Passport", "2. Visa"]);
  });

  it("keeps Nepali text intact in the WhatsApp link", () => {
    const url = buildWhatsAppUrl(documentLines("📎 पठाउने कागजात:", ["पासपोर्टको फोटो"]).join("\n"));
    expect(decodeURIComponent(url.split("?text=")[1]!)).toBe("\n📎 पठाउने कागजात:\n1. पासपोर्टको फोटो");
  });
});
