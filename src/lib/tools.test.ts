import { describe, expect, it } from "vitest";
import { getToolBySlug, searchTools, tools } from "./tools";

describe("tools registry", () => {
  it("has unique slugs", () => {
    const slugs = tools.map((t) => t.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("finds a tool by slug", () => {
    const first = tools[0];
    expect(getToolBySlug(first.slug)).toBe(first);
  });

  it("returns undefined for an unknown slug", () => {
    expect(getToolBySlug("does-not-exist")).toBeUndefined();
  });

  it("returns no results for a query that matches nothing", () => {
    expect(searchTools("zzzz-no-match-zzzz")).toEqual([]);
  });
});
