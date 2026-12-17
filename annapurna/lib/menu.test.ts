import { describe, expect, it } from "vitest";
import { COMPANY_GROUP, JOURNEY_GROUPS, MENU_GROUPS, POPULAR_GROUP } from "./menu";
import { PATHS } from "./i18n";

describe("the ☰ menu", () => {
  it("has the most searched first, the five journey parts, then the company", () => {
    expect(JOURNEY_GROUPS).toHaveLength(5);
    expect(MENU_GROUPS).toEqual([POPULAR_GROUP, ...JOURNEY_GROUPS, COMPANY_GROUP]);
  });

  it("reaches every page of the site except home through the journey and company groups", () => {
    const inMenu = new Set([...JOURNEY_GROUPS, COMPANY_GROUP].flatMap((g) => g.items.map((i) => i.page)));
    const pages = Object.keys(PATHS).filter((p) => p !== "home");
    expect(pages.filter((p) => !inMenu.has(p as keyof typeof PATHS))).toEqual([]);
  });

  it("lists each page and spot only once outside the most-searched shortcut", () => {
    const keys = [...JOURNEY_GROUPS, COMPANY_GROUP].flatMap((g) => g.items.map((i) => i.page + (i.hash ?? "")));
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("calls the Social Security Fund by its full name, not just SSF", () => {
    const labels = MENU_GROUPS.flatMap((g) => g.items.map((i) => i.label.ne));
    expect(labels.filter((l) => l.includes("SSF") && !l.includes("सामाजिक सुरक्षा कोष"))).toEqual([]);
  });
});
