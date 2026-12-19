import { describe, expect, it } from "vitest";
import { generateSlug } from "./slug";

const base = {
  separator: "-" as const,
  lowercase: true,
  removeSpecial: true,
  removeNumbers: false,
  trimWhitespace: true,
  maxLength: 0,
};

describe("generateSlug", () => {
  it("builds a slug from a title", () => {
    expect(generateSlug("Hello World! This is a Test", base)).toBe("hello-world-this-is-a-test");
  });

  it("drops special characters and trims spaces", () => {
    expect(generateSlug("  Special Characters: @#$%^&*  ", base)).toBe("special-characters");
  });

  it("collapses repeated separators", () => {
    expect(generateSlug("a   b---c", base)).toBe("a-b-c");
  });

  it("supports other separators", () => {
    expect(generateSlug("one two", { ...base, separator: "_" })).toBe("one_two");
    expect(generateSlug("one two", { ...base, separator: "." })).toBe("one.two");
  });

  it("removes numbers when asked", () => {
    expect(generateSlug("Post 2024 Title", { ...base, removeNumbers: true })).toBe("post-title");
  });

  it("keeps case when lowercase is off", () => {
    expect(generateSlug("Hello World", { ...base, lowercase: false })).toBe("Hello-World");
  });

  it("cuts to maxLength without a trailing separator", () => {
    expect(generateSlug("hello world foo", { ...base, maxLength: 6 })).toBe("hello");
  });

  it("returns an empty string for empty input", () => {
    expect(generateSlug("", base)).toBe("");
  });
});
