import { describe, expect, it } from "vitest";
import { MAX_FILE_BYTES, fileTooLargeMessage } from "./limits";

describe("fileTooLargeMessage", () => {
  it("accepts files up to the limit", () => {
    expect(fileTooLargeMessage({ size: 0 })).toBeNull();
    expect(fileTooLargeMessage({ size: MAX_FILE_BYTES })).toBeNull();
  });

  it("rejects files over the limit with the sizes in the message", () => {
    const msg = fileTooLargeMessage({ size: MAX_FILE_BYTES + 1 });
    expect(msg).toContain("too large");
    expect(msg).toContain("10 MB");
  });

  it("reports the file size in MB", () => {
    expect(fileTooLargeMessage({ size: 25 * 1024 * 1024 })).toContain("25.0 MB");
  });

  it("supports a custom limit", () => {
    expect(fileTooLargeMessage({ size: 2 * 1024 * 1024 }, 1024 * 1024)).toContain("1 MB");
  });
});
