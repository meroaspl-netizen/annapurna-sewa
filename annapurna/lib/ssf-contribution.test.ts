import { describe, expect, it } from "vitest";
import { findSsfContribution, formatPaisa, SSF_CONTRIBUTIONS } from "./ssf-contribution";

// The owner's SSF Collection figures, as rupee strings (months, total, discount, net pay).
const REFERENCE: [number, string, string, string][] = [
  [1, "2,595.86", "0.00", "2,595.86"],
  [3, "7,787.58", "0.00", "7,787.58"],
  [6, "15,575.17", "0.00", "15,575.17"],
  [7, "18,171.03", "637.22", "17,533.81"],
  [10, "25,958.61", "910.32", "25,048.29"],
  [12, "31,150.33", "1,092.38", "30,057.95"],
  [15, "38,937.92", "1,365.47", "37,572.45"],
  [20, "51,917.22", "1,820.63", "50,096.59"],
  [24, "62,300.66", "2,184.76", "60,115.90"],
];

describe("SSF contribution table", () => {
  it("has exactly the nine periods, in order", () => {
    expect(SSF_CONTRIBUTIONS.map((option) => option.months)).toEqual([1, 3, 6, 7, 10, 12, 15, 20, 24]);
  });

  it.each(REFERENCE)("%i months matches the Collection screen", (months, total, discount, net) => {
    const option = findSsfContribution(months)!;
    expect(formatPaisa(option.total, "en")).toBe(`Rs. ${total}`);
    expect(formatPaisa(option.discount, "en")).toBe(`Rs. ${discount}`);
    expect(formatPaisa(option.net, "en")).toBe(`Rs. ${net}`);
    expect(option.extra + option.dues + option.penalty).toBe(0);
    expect(option.total + option.extra - option.discount + option.dues + option.penalty).toBe(option.net);
  });

  it("writes Nepali digits", () => {
    expect(formatPaisa(1753381, "ne")).toBe("रु. १७,५३३.८१");
  });
});
