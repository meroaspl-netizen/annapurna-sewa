import { describe, expect, it } from "vitest";
import { isCurrent } from "./notice-date";
import { getHomeNotice, getNotices, parseNotice, sortNewestFirst, toNoticeView } from "./notices";

const base = {
  date: "2026-01-10",
  important: false,
  showOnHome: true,
  title: { ne: "शीर्षक", en: "Title" },
  body: { ne: "विवरण", en: "Body" },
  items: { ne: [], en: [] },
};
const make = (name: string, changes: object = {}) => parseNotice(name, JSON.stringify({ ...base, ...changes }));

describe("notices", () => {
  it("accepts every file in content/notices", () => {
    expect(() => getNotices()).not.toThrow();
  });

  it("names the file when a notice is malformed", () => {
    expect(() => make("bad.json", { date: "10/01/2026" })).toThrow(/bad\.json/);
    expect(() => make("untranslated.json", { title: { ne: "शीर्षक" } })).toThrow(/untranslated\.json/);
  });

  it("puts the newest first and shows the newest home notice", () => {
    const sorted = sortNewestFirst([
      make("old.json"),
      make("newest.json", { date: "2026-03-01", showOnHome: false }),
      make("new.json", { date: "2026-02-01" }),
    ]);
    expect(sorted.map((notice) => notice.slug)).toEqual(["newest", "new", "old"]);
    expect(getHomeNotice(sorted)?.slug).toBe("new");
  });

  it("gives the notices page the newest notice first, as its intro says", () => {
    const dates = getNotices().map((notice) => notice.date);
    expect(dates).toEqual([...dates].sort().reverse());
  });

  it("uses the headline and page link when given", () => {
    const view = toNoticeView(make("a.json", { headline: { ne: "छोटो", en: "Short" }, link: "newShram" }), "en");
    expect(view.headline).toBe("Short");
    expect(view.href).toBe("/en/naya-shram");
    expect(toNoticeView(make("b.json"), "ne").headline).toBe("शीर्षक");
    expect(() => make("c.json", { link: "nowhere" })).toThrow(/c\.json/);
  });

  it("drops a news update after its last day and keeps other notices", () => {
    const text = { ne: "क", en: "a" };
    const news = make("news.json", { update: { until: "2026-02-01", todo: text, source: text, sourceUrls: ["https://example.com"] } });
    expect(isCurrent(news, "2026-02-01")).toBe(true);
    expect(isCurrent(news, "2026-02-02")).toBe(false);
    expect(isCurrent(make("a.json"), "2030-01-01")).toBe(true);
    expect(toNoticeView(news, "en").update).toEqual({ until: "2026-02-01", todo: "a", source: "a" });
  });

  it("picks the language", () => {
    expect(toNoticeView(make("a.json"), "ne").title).toBe("शीर्षक");
    expect(toNoticeView(make("a.json"), "en").dateLabel).toBe("10 January 2026");
  });
});
