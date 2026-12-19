import { describe, expect, it } from "vitest";
import { decodeBase64, encodeBase64 } from "./base64";

describe("base64", () => {
  it("encodes ASCII", () => {
    expect(encodeBase64("Hello", false)).toBe("SGVsbG8=");
  });

  it("encodes UTF-8", () => {
    expect(encodeBase64("é", false)).toBe("w6k=");
  });

  it("uses the URL-safe alphabet without padding", () => {
    expect(encodeBase64(">>>???", false)).toBe("Pj4+Pz8/");
    expect(encodeBase64(">>>???", true)).toBe("Pj4-Pz8_");
    expect(encodeBase64("a", true)).toBe("YQ");
  });

  it("round-trips UTF-8 text in both modes", () => {
    const text = "Halo dunia, héllo € 日本語 🚀";
    expect(decodeBase64(encodeBase64(text, false), false)).toBe(text);
    expect(decodeBase64(encodeBase64(text, true), true)).toBe(text);
  });

  it("restores padding when decoding URL-safe input", () => {
    expect(decodeBase64("YQ", true)).toBe("a");
  });

  it("throws on invalid base64", () => {
    expect(() => decodeBase64("***", false)).toThrow();
  });
});
