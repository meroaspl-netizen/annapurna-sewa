import { describe, expect, it } from "vitest";
import { centreProvinces, getCentres, KNOWN_DISTRICTS, NOTICE_ENTRIES, RAW_CENTRES, readPhones, TRAINING_GROUPS } from "./centres";

describe("medical and orientation centres", () => {
  it("puts every centre in a province, or in the group without an address", () => {
    for (const kind of ["medical", "orientation"] as const) {
      const centres = getCentres(kind, "ne");
      const without = centres.filter((c) => c.provinceId === null);
      expect(centreProvinces(centres, "ne").reduce((sum, p) => sum + p.count, 0) + without.length).toBe(centres.length);
      expect(without.every((c) => c.district === "")).toBe(true);
      expect(new Set(centres.map((c) => c.id)).size).toBe(centres.length);
      for (const c of centres) if (c.district) expect(KNOWN_DISTRICTS).toContain(c.district);
    }
  });

  it("matches every entry of the ministry's notice to an active institution, once", () => {
    const active = new Set(RAW_CENTRES.medical.map((c) => c.id));
    for (const entry of NOTICE_ENTRIES) expect(active.has(entry.id), entry.name).toBe(true);
    expect(new Set(NOTICE_ENTRIES.map((e) => e.no)).size).toBe(NOTICE_ENTRIES.length);
  });

  it("knows every country group", () => {
    const known = TRAINING_GROUPS.map((g) => g.source);
    for (const c of RAW_CENTRES.orientation) for (const group of c.groups) expect(known).toContain(group);
  });

  it("dials only complete numbers", () => {
    expect(readPhones("01-4620833, 4489050").phones.map((p) => p.href)).toEqual(["tel:+97714620833", "tel:+97714489050"]);
    expect(readPhones("+977-1-4358980,4352904").phones.map((p) => p.text)).toEqual(["01-4358980", "01-4352904"]);
    expect(readPhones("082-562234. 563610").phones.map((p) => p.href)).toEqual(["tel:+97782562234", "tel:+97782563610"]);
    expect(readPhones("01-4498996-7").phones[0]!.href).toBe("tel:+97714498996");
    expect(readPhones("025-5580621").phones[0]).toEqual({ text: "025-5580621" });
    expect(readPhones("9851050869").phones[0]!.href).toBe("tel:+9779851050869");
    expect(readPhones("").phones).toEqual([]);
  });
});
