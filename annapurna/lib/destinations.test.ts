import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { DESTINATION_REGIONS, DESTINATION_TOTAL, matchesCountry } from "./destinations";
import { DESTINATIONS } from "./countries";

const all = DESTINATION_REGIONS.flatMap((r) => r.countries);
const count = (id: string) => DESTINATION_REGIONS.find((r) => r.id === id)!.countries.length;

describe("labour-approval destinations (owner's list, 2026-12-17)", () => {
  it("has the owner's counts: Asia 35, Europe 35, Africa 29, Americas 9, Oceania 6 = 114", () => {
    expect(count("asia")).toBe(35);
    expect(count("europe")).toBe(35);
    expect(count("africa")).toBe(29);
    expect(count("americas")).toBe(9);
    expect(count("oceania")).toBe(6);
    expect(DESTINATION_TOTAL).toBe(114);
  });

  it("counts each destination once", () => {
    expect(new Set(all.map((c) => c.code)).size).toBe(all.length);
    expect(new Set(all.map((c) => c.en)).size).toBe(all.length);
  });

  it("keeps the six Gulf (GCC) countries inside Asia", () => {
    const gcc = all.filter((c) => c.gcc).map((c) => c.code).sort();
    expect(gcc).toEqual(["ae", "bh", "kw", "om", "qa", "sa"]);
    const asia = DESTINATION_REGIONS.find((r) => r.id === "asia")!.countries;
    expect(asia.filter((c) => c.gcc)).toHaveLength(6);
  });

  it("puts the Cook Islands in Oceania", () => {
    expect(DESTINATION_REGIONS.find((r) => r.id === "oceania")!.countries.some((c) => c.code === "ck")).toBe(true);
  });

  it("has a flag picture for every destination", () => {
    for (const c of all) {
      expect(existsSync(path.join(process.cwd(), "public", "flags", `${c.code}.svg`)), c.code).toBe(true);
    }
  });

  it("includes every country of the home page strip", () => {
    const codes = new Set(all.map((c) => c.code));
    for (const d of DESTINATIONS) expect(codes.has(d.code), d.code).toBe(true);
  });

  it("finds a country by its Nepali name, English name or code", () => {
    const qatar = all.find((c) => c.code === "qa")!;
    expect(matchesCountry(qatar, "कतार")).toBe(true);
    expect(matchesCountry(qatar, "QATAR")).toBe(true);
    expect(matchesCountry(qatar, "japan")).toBe(false);
    expect(matchesCountry(qatar, "  ")).toBe(true);
  });
});

describe("embassy links on the destination cards", async () => {
  const { MISSION_WEBSITES } = await import("./mission-websites");
  const { EMBASSIES } = await import("./embassies");
  const codes = DESTINATION_REGIONS.flatMap((r) => r.countries.map((c) => c.code));

  it("adds website links only for destinations without an existing embassy entry", () => {
    for (const code of Object.keys(MISSION_WEBSITES)) {
      expect(codes).toContain(code);
      expect(EMBASSIES[code]).toBeUndefined();
    }
  });

  it("links only to official Nepali government mission websites", () => {
    for (const site of Object.values(MISSION_WEBSITES)) {
      expect(site.url).toMatch(/^https:\/\/[a-z]+\.nepal(embassy|mission|consulate)\.gov\.np\/$/);
    }
  });

  it("leaves out only the destinations with no confirmed mission", () => {
    const missing = codes.filter((c) => !EMBASSIES[c] && !MISSION_WEBSITES[c]);
    expect(missing.sort()).toEqual(["bm", "cf", "cg", "ck", "km", "ky", "tc", "vg", "xk"]);
  });
});
