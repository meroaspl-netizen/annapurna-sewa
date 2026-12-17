import { describe, expect, it } from "vitest";
import { MENU_GROUPS } from "./menu";
import { PATHS } from "./i18n";

describe("the ☰ menu", () => {
  it("has the five journey parts, then the company", () => {
    expect(MENU_GROUPS).toHaveLength(6);
  });

  it("reaches every page of the site except home", () => {
    const inMenu = new Set(MENU_GROUPS.flatMap((g) => g.items.map((i) => i.page)));
    const pages = Object.keys(PATHS).filter((p) => p !== "home");
    expect(pages.filter((p) => !inMenu.has(p as keyof typeof PATHS))).toEqual([]);
  });

  it("lists each page and spot only once", () => {
    const keys = MENU_GROUPS.flatMap((g) => g.items.map((i) => i.page + (i.hash ?? "")));
    expect(new Set(keys).size).toBe(keys.length);
  });
});
