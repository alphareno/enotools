import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { formatWithTimezone, relativeTime } from "./timestamp";

describe("relativeTime", () => {
  const now = new Date("2024-06-01T12:00:00Z").getTime();

  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(now);
  });
  afterEach(() => vi.useRealTimers());

  it("says just now within 5 seconds", () => {
    expect(relativeTime(new Date(now - 2000))).toBe("just now");
  });

  it("formats the past", () => {
    expect(relativeTime(new Date(now - 30_000))).toBe("30 seconds ago");
    expect(relativeTime(new Date(now - 60_000))).toBe("1 minute ago");
    expect(relativeTime(new Date(now - 3 * 3_600_000))).toBe("3 hours ago");
    expect(relativeTime(new Date(now - 2 * 86_400_000))).toBe("2 days ago");
  });

  it("formats the future", () => {
    expect(relativeTime(new Date(now + 5 * 60_000))).toBe("in 5 minutes");
    expect(relativeTime(new Date(now + 400 * 86_400_000))).toBe("in 1 year");
  });
});

describe("formatWithTimezone", () => {
  it("applies the offset independent of the host timezone", () => {
    const d = new Date("2024-01-01T00:00:00Z");
    expect(formatWithTimezone(d, 0)).toBe("01/01/2024, 00:00:00");
    expect(formatWithTimezone(d, 9)).toBe("01/01/2024, 09:00:00");
    expect(formatWithTimezone(d, -5)).toBe("12/31/2023, 19:00:00");
  });
});
