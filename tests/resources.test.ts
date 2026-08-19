import { describe, expect, it } from "vitest";
import lists from "@/content/resources/reading-lists.json";
import { getAllWorks } from "@/lib/research-works";

const VALID_STATIC = new Set([
  "/learn/what-is-inequality", "/learn/how-its-measured", "/learn/kuznets-curve",
  "/data/us-top-income-shares", "/data/country-comparison",
  "/perspectives/technology-vs-politics", "/perspectives/does-inequality-hurt-growth", "/perspectives/gilens-page-debate",
  "/about/how-we-verify-citations", "/library/bibliography.bib",
  ...getAllWorks().map((w) => `/library/${w.type === "paper" ? "papers" : "books"}/${w.id}`),
]);

describe("resources (P4.2)", () => {
  it("each list has 5–10 entries and every link resolves to a real site page", () => {
    expect(lists.lists).toHaveLength(3);
    for (const l of lists.lists) {
      expect(l.items.length).toBeGreaterThanOrEqual(5);
      expect(l.items.length).toBeLessThanOrEqual(10);
      for (const i of l.items) expect(VALID_STATIC.has(i.href), `${l.id}: ${i.href}`).toBe(true);
    }
  });
});
