export type Category = "Length" | "Weight" | "Temperature" | "Area" | "Volume" | "Speed" | "Time" | "Data";

export interface UnitDef {
  name: string;
  abbr: string;
  // factor to convert FROM this unit TO the base unit
  factor: number;
  // optional custom conversion (for temperature)
  custom?: {
    toBase: (v: number) => number;
    fromBase: (v: number) => number;
  };
}

export interface CategoryDef {
  name: Category;
  baseUnit: string;
  units: UnitDef[];
  popular: [string, string][];
}

export const categories: CategoryDef[] = [
  {
    name: "Length",
    baseUnit: "m",
    units: [
      { name: "Millimeter", abbr: "mm", factor: 0.001 },
      { name: "Centimeter", abbr: "cm", factor: 0.01 },
      { name: "Meter", abbr: "m", factor: 1 },
      { name: "Kilometer", abbr: "km", factor: 1000 },
      { name: "Inch", abbr: "in", factor: 0.0254 },
      { name: "Foot", abbr: "ft", factor: 0.3048 },
      { name: "Yard", abbr: "yd", factor: 0.9144 },
      { name: "Mile", abbr: "mi", factor: 1609.344 },
    ],
    popular: [["km", "mi"], ["cm", "in"], ["m", "ft"]],
  },
  {
    name: "Weight",
    baseUnit: "kg",
    units: [
      { name: "Milligram", abbr: "mg", factor: 0.000001 },
      { name: "Gram", abbr: "g", factor: 0.001 },
      { name: "Kilogram", abbr: "kg", factor: 1 },
      { name: "Pound", abbr: "lb", factor: 0.453592 },
      { name: "Ounce", abbr: "oz", factor: 0.0283495 },
      { name: "Metric Ton", abbr: "ton", factor: 1000 },
    ],
    popular: [["kg", "lb"], ["g", "oz"], ["kg", "ton"]],
  },
  {
    name: "Temperature",
    baseUnit: "C",
    units: [
      {
        name: "Celsius",
        abbr: "C",
        factor: 1,
        custom: {
          toBase: (v) => v,
          fromBase: (v) => v,
        },
      },
      {
        name: "Fahrenheit",
        abbr: "F",
        factor: 1,
        custom: {
          toBase: (v) => (v - 32) * (5 / 9),
          fromBase: (v) => v * (9 / 5) + 32,
        },
      },
      {
        name: "Kelvin",
        abbr: "K",
        factor: 1,
        custom: {
          toBase: (v) => v - 273.15,
          fromBase: (v) => v + 273.15,
        },
      },
    ],
    popular: [["C", "F"], ["C", "K"], ["F", "K"]],
  },
  {
    name: "Area",
    baseUnit: "sqm",
    units: [
      { name: "Square Meter", abbr: "sqm", factor: 1 },
      { name: "Square Foot", abbr: "sqft", factor: 0.092903 },
      { name: "Square Kilometer", abbr: "sqkm", factor: 1e6 },
      { name: "Square Mile", abbr: "sqmi", factor: 2.59e6 },
      { name: "Acre", abbr: "acre", factor: 4046.86 },
      { name: "Hectare", abbr: "ha", factor: 10000 },
    ],
    popular: [["sqm", "sqft"], ["ha", "acre"], ["sqkm", "sqmi"]],
  },
  {
    name: "Volume",
    baseUnit: "l",
    units: [
      { name: "Milliliter", abbr: "ml", factor: 0.001 },
      { name: "Liter", abbr: "l", factor: 1 },
      { name: "Gallon (US)", abbr: "gal", factor: 3.78541 },
      { name: "Quart", abbr: "qt", factor: 0.946353 },
      { name: "Pint", abbr: "pt", factor: 0.473176 },
      { name: "Cup", abbr: "cup", factor: 0.236588 },
      { name: "Fluid Ounce", abbr: "fl oz", factor: 0.0295735 },
    ],
    popular: [["l", "gal"], ["ml", "fl oz"], ["cup", "ml"]],
  },
  {
    name: "Speed",
    baseUnit: "m/s",
    units: [
      { name: "Meters per Second", abbr: "m/s", factor: 1 },
      { name: "Kilometers per Hour", abbr: "km/h", factor: 1 / 3.6 },
      { name: "Miles per Hour", abbr: "mph", factor: 0.44704 },
      { name: "Knots", abbr: "kn", factor: 0.514444 },
    ],
    popular: [["km/h", "mph"], ["m/s", "km/h"], ["kn", "km/h"]],
  },
  {
    name: "Time",
    baseUnit: "s",
    units: [
      { name: "Millisecond", abbr: "ms", factor: 0.001 },
      { name: "Second", abbr: "s", factor: 1 },
      { name: "Minute", abbr: "min", factor: 60 },
      { name: "Hour", abbr: "hr", factor: 3600 },
      { name: "Day", abbr: "day", factor: 86400 },
      { name: "Week", abbr: "wk", factor: 604800 },
      { name: "Month", abbr: "mo", factor: 2629800 },
      { name: "Year", abbr: "yr", factor: 31557600 },
    ],
    popular: [["hr", "min"], ["day", "hr"], ["wk", "day"]],
  },
  {
    name: "Data",
    baseUnit: "B",
    units: [
      { name: "Byte", abbr: "B", factor: 1 },
      { name: "Kilobyte", abbr: "KB", factor: 1024 },
      { name: "Megabyte", abbr: "MB", factor: 1048576 },
      { name: "Gigabyte", abbr: "GB", factor: 1073741824 },
      { name: "Terabyte", abbr: "TB", factor: 1099511627776 },
    ],
    popular: [["GB", "MB"], ["TB", "GB"], ["MB", "KB"]],
  },
];

export function convertUnit(val: number, from: UnitDef, to: UnitDef): number {
  const baseVal = from.custom ? from.custom.toBase(val) : val * from.factor;
  return to.custom ? to.custom.fromBase(baseVal) : baseVal / to.factor;
}

export function formatNumber(n: number): string {
  if (Math.abs(n) < 0.000001 && n !== 0) return n.toExponential(6);
  if (Math.abs(n) >= 1e12) return n.toExponential(6);
  // remove trailing zeros
  const s = n.toLocaleString("en-US", { maximumFractionDigits: 10 });
  return s;
}
