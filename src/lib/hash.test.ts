import { describe, expect, it } from "vitest";
import { md5, shaDigest } from "./hash";

describe("md5", () => {
  it("hashes the empty string", () => {
    expect(md5("")).toBe("d41d8cd98f00b204e9800998ecf8427e");
  });

  it("matches known vectors", () => {
    expect(md5("abc")).toBe("900150983cd24fb0d6963f7d28e17f72");
    expect(md5("The quick brown fox jumps over the lazy dog")).toBe(
      "9e107d9d372bb6826bd81d3542a419d6"
    );
  });
});

describe("shaDigest", () => {
  it("matches known SHA-1 and SHA-256 vectors", async () => {
    expect(await shaDigest("SHA-1", "abc")).toBe("a9993e364706816aba3e25717850c26c9cd0d89d");
    expect(await shaDigest("SHA-256", "abc")).toBe(
      "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad"
    );
  });
});
