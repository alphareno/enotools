import { describe, expect, it } from "vitest";
import { categoryOrder, tools } from "@/lib/tools";
import robots from "./robots";
import sitemap from "./sitemap";

const BASE = "https://enotools.dev";

describe("sitemap", () => {
  const urls = sitemap().map((e) => e.url);

  it("includes the static pages", () => {
    expect(urls).toContain(`${BASE}/`);
    expect(urls).toContain(`${BASE}/tools`);
    expect(urls).toContain(`${BASE}/categories`);
  });

  it("includes every tool and every category", () => {
    for (const t of tools) expect(urls).toContain(`${BASE}/tools/${t.slug}`);
    for (const c of categoryOrder) expect(urls).toContain(`${BASE}/category/${c}`);
  });

  it("has no duplicates and only absolute https URLs", () => {
    expect(new Set(urls).size).toBe(urls.length);
    expect(urls.every((u) => u.startsWith("https://"))).toBe(true);
    expect(urls.length).toBe(3 + tools.length + categoryOrder.length);
  });
});

describe("robots", () => {
  const r = robots();

  it("allows crawling and points to the sitemap", () => {
    expect(r.sitemap).toBe(`${BASE}/sitemap.xml`);
    const rule = Array.isArray(r.rules) ? r.rules[0] : r.rules;
    expect(rule.userAgent).toBe("*");
    expect(rule.allow).toBe("/");
  });
});
