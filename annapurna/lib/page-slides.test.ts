import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { PAGE_SLIDES } from "./page-slides";

describe("page sliders", () => {
  it("only list pictures that exist, with text in both languages", () => {
    for (const slides of Object.values(PAGE_SLIDES)) {
      for (const slide of slides) {
        expect(existsSync(path.join("public", slide.src))).toBe(true);
        expect(slide.alt.ne && slide.alt.en).toBeTruthy();
      }
    }
  });
});
