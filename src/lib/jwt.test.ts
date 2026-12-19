import { describe, expect, it } from "vitest";
import { parseJwt, syntaxHighlight } from "./jwt";

describe("syntaxHighlight", () => {
  it("escapes HTML tags inside string values", () => {
    const json = JSON.stringify({ name: "<img src=x onerror=alert(1)>" });
    const out = syntaxHighlight(json);
    expect(out).not.toContain("<img");
    expect(out).toContain("&lt;img");
  });

  it("escapes HTML tags inside keys", () => {
    const json = JSON.stringify({ "<script>alert(1)</script>": 1 });
    const out = syntaxHighlight(json);
    expect(out).not.toContain("<script");
  });

  it("escapes ampersands so entities cannot be injected", () => {
    const out = syntaxHighlight(JSON.stringify({ a: "&lt;b&gt;" }));
    expect(out).toContain("&amp;lt;b&amp;gt;");
  });

  it("still wraps keys, strings, numbers, booleans, and null in spans", () => {
    const out = syntaxHighlight('{"a": "x", "b": 1, "c": true, "d": null}');
    expect(out).toContain('<span class="text-blue-600 dark:text-blue-400">"a":</span>');
    expect(out).toContain('<span class="text-emerald-600 dark:text-emerald-400">"x"</span>');
    expect(out).toContain('<span class="text-amber-600 dark:text-amber-400">1</span>');
    expect(out).toContain('<span class="text-purple-600 dark:text-purple-400">true</span>');
    expect(out).toContain('<span class="text-surface-400">null</span>');
  });
});

describe("parseJwt", () => {
  const b64url = (o: object) =>
    Buffer.from(JSON.stringify(o)).toString("base64url");

  it("decodes header and payload", () => {
    const token = `${b64url({ alg: "HS256", typ: "JWT" })}.${b64url({ sub: "123" })}.sig`;
    const r = parseJwt(token);
    expect(r.isValid).toBe(true);
    expect(r.header).toEqual({ alg: "HS256", typ: "JWT" });
    expect(r.payload).toEqual({ sub: "123" });
    expect(r.signature).toBe("sig");
  });

  it("returns no error for empty input", () => {
    const r = parseJwt("   ");
    expect(r.isValid).toBe(false);
    expect(r.error).toBeNull();
  });

  it("rejects tokens without three parts", () => {
    const r = parseJwt("a.b");
    expect(r.isValid).toBe(false);
    expect(r.error).toMatch(/3 parts/);
  });

  it("rejects tokens with invalid base64 or JSON", () => {
    const r = parseJwt("###.###.sig");
    expect(r.isValid).toBe(false);
    expect(r.error).toMatch(/Failed to decode/);
  });
});
