// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { themeScript } from "./theme-script";

function setSystemDark(matches: boolean) {
  window.matchMedia = vi.fn().mockReturnValue({ matches }) as unknown as typeof window.matchMedia;
}

function run() {
  new Function(themeScript)();
}

describe("themeScript", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove("dark");
  });
  afterEach(() => vi.restoreAllMocks());

  it("applies dark when the stored theme is dark", () => {
    setSystemDark(false);
    localStorage.setItem("theme", "dark");
    run();
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });

  it("stays light when the stored theme is light, even if the system is dark", () => {
    setSystemDark(true);
    localStorage.setItem("theme", "light");
    run();
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });

  it("follows the system when nothing is stored", () => {
    setSystemDark(true);
    run();
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });

  it("does not throw when localStorage is unavailable", () => {
    setSystemDark(true);
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("denied");
    });
    expect(() => run()).not.toThrow();
  });
});
