import { describe, expect, it } from "vitest";
import { expandQuery, normalize, searchEntries } from "./search";
import { getSearchEntries } from "./search-index";

describe("question search", () => {
  const ne = getSearchEntries("ne");
  const en = getSearchEntries("en");

  it("gathers every question and the service pages", () => {
    expect(ne.filter((e) => e.kind === "faq").length).toBe(27);
    expect(ne.filter((e) => e.kind === "page").length).toBe(24);
    expect(en.length).toBe(ne.length);
  });

  it("drops punctuation and common words", () => {
    expect(normalize("कति लाग्छ?।")).toBe("कति लाग्छ");
    expect(expandQuery("के हो?")).toEqual([]);
  });

  it("finds fees in Nepali, romanized Nepali and English", () => {
    for (const [entries, query] of [
      [ne, "श्रम नवीकरणमा कति लाग्छ?"],
      [ne, "shram kati lagcha"],
      [en, "how much does permit renewal cost"],
    ] as const) {
      const top = searchEntries(entries, query)[0];
      expect(top?.href, query).toMatch(/shram$/);
    }
  });

  it("sends SSF, police, passport and refund questions to the right page", () => {
    expect(searchEntries(ne, "SSF मा के सुविधा पाइन्छ?")[0]?.href).toBe("/ssf");
    expect(searchEntries(ne, "prahari report").slice(0, 2).every((e) => e.href === "/police")).toBe(true);
    expect(searchEntries(ne, "पासपोर्ट नवीकरण")[0]?.href).toBe("/passport");
    expect(searchEntries(ne, "पैसा फिर्ता हुन्छ?").some((e) => e.href === "/refund")).toBe(true);
  });

  it("returns nothing for an empty or unrelated query", () => {
    expect(searchEntries(ne, "")).toEqual([]);
    expect(searchEntries(ne, "xyzzy")).toEqual([]);
  });
});

describe("country names", () => {
  it("finds the renewal page for a newly added destination", () => {
    for (const q of ["माल्टा", "serbia", "न्यूजिल्याण्ड"]) {
      expect(searchEntries(getSearchEntries("ne"), q)[0]?.href).toBe("/shram");
    }
  });
});

describe("new guides", () => {
  it("finds the welfare claim and the reminder pages", () => {
    const ne = getSearchEntries("ne");
    expect(searchEntries(ne, "विदेशमा मृत्यु भयो")[0]?.href).toBe("/bima-dabi");
    expect(searchEntries(ne, "insurance claim")[0]?.href).toBe("/bima-dabi");
    expect(searchEntries(ne, "श्रम कहिले सकिन्छ")[0]?.href).toBe("/shram-myad");
  });

  it("finds the information pages", () => {
    const ne = getSearchEntries("ne");
    expect(searchEntries(ne, "म्यानपावर ठगी")[0]?.href).toBe("/thagi-ujuri");
    expect(searchEntries(ne, "नाता प्रमाणित")[0]?.href).toBe("/nepal-kagajat");
    expect(searchEntries(ne, "राष्ट्रिय परिचयपत्र")[0]?.href).toBe("/parichayapatra");
    expect(searchEntries(ne, "लाइसेन्स नवीकरण")[0]?.href).toBe("/license");
    expect(searchEntries(ne, "कतार दूतावास")[0]?.href).toBe("/dutawas");
    expect(searchEntries(ne, "भिसा नक्कली")[0]?.href).toBe("/visa-janch");
    expect(searchEntries(ne, "श्रम भेरिफाई")[0]?.href).toBe("/shram-janch");
    // How to apply first, then the IPO notices.
    expect(searchEntries(ne, "IPO").slice(0, 2).map((e) => e.href)).toEqual(["/bank-ipo", "/sarkari-suchana"]);
    expect(searchEntries(ne, "ओरिएन्टेसन")[0]?.href).toBe("/medical-orientation");
  });
});
