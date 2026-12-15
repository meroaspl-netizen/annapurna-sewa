import { describe, expect, it } from "vitest";
import { quickAgeGroup, readNumber } from "./quick-fee";

describe("quick fee box", () => {
  it("reads Nepali and English digits", () => {
    expect(readNumber("३०")).toBe(30);
    expect(readNumber(" 42 ")).toBe(42);
    expect(readNumber("abc")).toBeNull();
  });

  it("uses the month-exact age groups", () => {
    const id = (y: string, m = "") => {
      const r = quickAgeGroup(y, m);
      return r.kind === "group" ? r.group.id : r.kind;
    };
    expect(id("")).toBe("empty");
    expect(id("17")).toBe("outside");
    expect(id("18")).toBe("first");
    expect(id("35", "4")).toBe("first");
    expect(id("35", "5")).toBe("second");
    expect(id("50", "4")).toBe("second");
    expect(id("50", "5")).toBe("third");
    expect(id("63", "11")).toBe("third");
    expect(id("64")).toBe("outside");
  });

  it("asks for the months at 35 and 50 when they are missing", () => {
    const r = quickAgeGroup("35", "");
    expect(r.kind === "group" && r.nearBoundary).toBe(true);
    const s = quickAgeGroup("35", "2");
    expect(s.kind === "group" && s.nearBoundary).toBe(false);
  });
});
