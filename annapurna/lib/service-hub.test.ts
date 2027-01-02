import { describe, expect, it } from "vitest";
import { PATHS } from "./i18n";
import { UAE_POLICE_GUIDE } from "./online-form";
import { FLOWS } from "./service-flows";
import { cardForPath, HUB_CARDS, parseSevaHash, POLICE_FOLDER, SERVICE_HUB, sevaHash, SHRAM_FOLDER, SSF_FOLDER } from "./service-hub";

describe("the service cards and menu", () => {
  it("cover every page of the site; about, refund and FAQ are choices of Support, privacy is in the footer, the AI chat has its own link", () => {
    const covered = new Set(HUB_CARDS.map((c) => c.page));
    expect(Object.keys(PATHS).filter((p) => !covered.has(p as keyof typeof PATHS))).toEqual(["home", "faq", "refund", "ai", "privacy", "about"]);
    expect(FLOWS.support!.options!.map((o) => o.id)).toEqual(expect.arrayContaining(["faq-permit", "refund", "about", "gunaso"]));
  });

  it("never repeat a service", () => {
    expect(new Set(HUB_CARDS.map((c) => c.id)).size).toBe(HUB_CARDS.length);
    expect(new Set(HUB_CARDS.map((c) => c.title.ne)).size).toBe(HUB_CARDS.length);
  });

  it("reach every labour approval and SSF service from their two folders", () => {
    expect([SHRAM_FOLDER, SSF_FOLDER].flatMap((id) => FLOWS[id]!.options!.map((o) => o.go))).toEqual(SERVICE_HUB[0]!.inside!.map((c) => c.id));
  });

  it("reach the Nepal police report and both UAE papers from the police folder", () => {
    expect(SERVICE_HUB[1]!.inside!.map((c) => c.id)).toEqual(FLOWS[POLICE_FOLDER]!.options!.flatMap((o) => o.go ?? []));
    expect(FLOWS[POLICE_FOLDER]!.options!.filter((o) => !o.go)).toHaveLength(UAE_POLICE_GUIDE.sections.length);
  });

  it("each have one step 2 question with their own options or a form", () => {
    expect(Object.keys(FLOWS).sort()).toEqual(HUB_CARDS.map((c) => c.id).sort());
    for (const [id, flow] of Object.entries(FLOWS)) {
      expect(Boolean(flow.options) !== Boolean(flow.form), id).toBe(true);
      const ids = flow.options?.map((o) => o.id) ?? [];
      expect(new Set(ids).size, id).toBe(ids.length);
      if (id !== "suchana" && flow.options) expect(ids.length, id).toBeGreaterThan(1);
      for (const o of flow.options ?? []) if (o.go) expect(FLOWS[o.go], o.go).toBeDefined();
    }
  });

  it("open from the address at the right step", () => {
    for (const card of HUB_CARDS) {
      expect(parseSevaHash(sevaHash(card.id).slice(1))).toEqual({ card, optionId: undefined });
      for (const o of FLOWS[card.id]!.options ?? [])
        expect(parseSevaHash(sevaHash(card.id, o.id).slice(1))).toEqual({ card, optionId: o.id });
    }
    const medical = HUB_CARDS.find((c) => c.id === "medical")!;
    expect(parseSevaHash("seva-medical-1-3")).toEqual({ card: medical, optionId: "1", place: "3" });
    expect(parseSevaHash("seva-medical-2-3-Kathmandu")).toEqual({ card: medical, optionId: "2", place: "3-Kathmandu" });
    expect(parseSevaHash("seva-medical-1-0")).toEqual({ card: medical, optionId: "1", place: "0" });
    expect(parseSevaHash("married")).toBeNull();
    for (const old of ["samaya", "shulka", "result"]) expect(parseSevaHash(`seva-shram-calculator-${old}`)?.card.id).toBe("shram-calculator");
    expect(cardForPath("/shram")?.id).toBe("shram-calculator");
    expect(cardForPath("/en/police")?.id).toBe("police");
    expect(cardForPath("/ssf")).toBeUndefined();
  });
});
