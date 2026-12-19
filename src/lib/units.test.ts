import { describe, expect, it } from "vitest";
import { categories, convertUnit, formatNumber } from "./units";

function unit(category: string, abbr: string) {
  const u = categories.find((c) => c.name === category)!.units.find((x) => x.abbr === abbr)!;
  return u;
}

describe("convertUnit", () => {
  it("converts linear units", () => {
    expect(convertUnit(1, unit("Length", "km"), unit("Length", "m"))).toBe(1000);
    expect(convertUnit(1, unit("Length", "mi"), unit("Length", "m"))).toBeCloseTo(1609.344, 6);
    expect(convertUnit(1, unit("Data", "GB"), unit("Data", "MB"))).toBe(1024);
  });

  it("converts temperature through custom functions", () => {
    expect(convertUnit(0, unit("Temperature", "C"), unit("Temperature", "F"))).toBeCloseTo(32, 6);
    expect(convertUnit(100, unit("Temperature", "C"), unit("Temperature", "F"))).toBeCloseTo(212, 6);
    expect(convertUnit(0, unit("Temperature", "C"), unit("Temperature", "K"))).toBeCloseTo(273.15, 6);
  });

  it("round-trips between two units", () => {
    const kg = unit("Weight", "kg");
    const lb = unit("Weight", "lb");
    expect(convertUnit(convertUnit(5, kg, lb), lb, kg)).toBeCloseTo(5, 9);
  });
});

describe("formatNumber", () => {
  it("formats normal numbers with separators", () => {
    expect(formatNumber(1234.5)).toBe("1,234.5");
  });

  it("uses exponent form for tiny and huge numbers", () => {
    expect(formatNumber(0.0000001)).toMatch(/e-7$/);
    expect(formatNumber(1e13)).toMatch(/e\+13$/);
  });

  it("formats zero as 0", () => {
    expect(formatNumber(0)).toBe("0");
  });
});
