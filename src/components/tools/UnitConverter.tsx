"use client";

import { useState, useMemo } from "react";
import { categories, convertUnit, formatNumber, type Category } from "@/lib/units";

export default function UnitConverter() {
  const [category, setCategory] = useState<Category>("Length");
  const [fromUnit, setFromUnit] = useState("km");
  const [toUnit, setToUnit] = useState("mi");
  const [inputValue, setInputValue] = useState("1");

  const cat = categories.find((c) => c.name === category)!;

  const handleCategoryChange = (newCat: Category) => {
    setCategory(newCat);
    const def = categories.find((c) => c.name === newCat)!;
    setFromUnit(def.popular[0][0]);
    setToUnit(def.popular[0][1]);
    setInputValue("1");
  };

  const convertedValue = useMemo(() => {
    const val = parseFloat(inputValue);
    if (isNaN(val)) return null;

    const from = cat.units.find((u) => u.abbr === fromUnit);
    const to = cat.units.find((u) => u.abbr === toUnit);
    if (!from || !to) return null;

    const result = convertUnit(val, from, to);

    return result;
  }, [inputValue, fromUnit, toUnit, cat]);

  const swap = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  const fromDef = cat.units.find((u) => u.abbr === fromUnit);
  const toDef = cat.units.find((u) => u.abbr === toUnit);

  const formula = useMemo(() => {
    if (!fromDef || !toDef) return "";
    if (fromDef.custom || toDef.custom) {
      return `Convert ${fromDef.name} to ${toDef.name} using conversion formula`;
    }
    const factor = fromDef.factor / toDef.factor;
    return `1 ${fromDef.abbr} = ${formatNumber(factor)} ${toDef.abbr}`;
  }, [fromDef, toDef]);

  const applyQuickConversion = (pair: [string, string]) => {
    setFromUnit(pair[0]);
    setToUnit(pair[1]);
  };

  return (
    <div className="space-y-6">
      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c.name}
            onClick={() => handleCategoryChange(c.name)}
            className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
              category === c.name
                ? "bg-blue-600 text-white"
                : "bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-300 hover:bg-surface-200 dark:hover:bg-surface-700"
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left: Controls */}
        <div className="flex-1 space-y-4">
          {/* From */}
          <div className="space-y-1">
            <label className="block text-sm font-medium text-surface-700 dark:text-surface-200">From</label>
            <div className="flex gap-2">
              <input
                type="number"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="input-field flex-1"
                placeholder="Enter value"
              />
              <select
                value={fromUnit}
                onChange={(e) => setFromUnit(e.target.value)}
                className="input-field !w-auto"
              >
                {cat.units.map((u) => (
                  <option key={u.abbr} value={u.abbr}>
                    {u.name} ({u.abbr})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Swap */}
          <div className="flex justify-center">
            <button
              onClick={swap}
              className="p-2 rounded-full bg-surface-100 dark:bg-surface-800 hover:bg-surface-200 dark:hover:bg-surface-700 transition-colors text-surface-600 dark:text-surface-300"
              title="Swap units"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
              </svg>
            </button>
          </div>

          {/* To */}
          <div className="space-y-1">
            <label className="block text-sm font-medium text-surface-700 dark:text-surface-200">To</label>
            <div className="flex gap-2">
              <div className="input-field flex-1 flex items-center font-mono min-h-[42px]">
                {convertedValue !== null ? formatNumber(convertedValue) : "—"}
              </div>
              <select
                value={toUnit}
                onChange={(e) => setToUnit(e.target.value)}
                className="input-field !w-auto"
              >
                {cat.units.map((u) => (
                  <option key={u.abbr} value={u.abbr}>
                    {u.name} ({u.abbr})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Formula */}
          <div className="p-3 rounded-lg bg-surface-50 dark:bg-surface-800 border border-surface-200 dark:border-surface-700">
            <div className="text-xs font-medium text-surface-500 dark:text-surface-400 mb-1">Formula</div>
            <div className="font-mono text-sm text-surface-700 dark:text-surface-200">{formula}</div>
          </div>

          {/* Popular Conversions */}
          <div>
            <label className="block text-sm font-medium text-surface-700 dark:text-surface-200 mb-2">
              Popular Conversions
            </label>
            <div className="flex flex-wrap gap-2">
              {cat.popular.map(([f, t]) => {
                const fDef = cat.units.find((u) => u.abbr === f);
                const tDef = cat.units.find((u) => u.abbr === t);
                return (
                  <button
                    key={`${f}-${t}`}
                    onClick={() => applyQuickConversion([f, t])}
                    className={`px-3 py-1.5 rounded-lg text-xs transition-colors ${
                      fromUnit === f && toUnit === t
                        ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-300 dark:border-blue-700"
                        : "bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-300 hover:bg-surface-200 dark:hover:bg-surface-700"
                    }`}
                  >
                    {fDef?.abbr} → {tDef?.abbr}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Result Display */}
        <div className="flex-1 space-y-4">
          {convertedValue !== null && (
            <div className="p-6 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 text-center">
              <div className="text-sm text-blue-600 dark:text-blue-400 mb-2">
                {parseFloat(inputValue).toLocaleString("en-US")} {fromDef?.name}
              </div>
              <div className="text-3xl font-bold text-blue-800 dark:text-blue-200 font-mono mb-1">
                {formatNumber(convertedValue)}
              </div>
              <div className="text-sm text-blue-600 dark:text-blue-400">{toDef?.name}</div>
            </div>
          )}

          {/* Conversion Table */}
          <div className="rounded-lg border border-surface-200 dark:border-surface-700 overflow-hidden">
            <div className="bg-surface-50 dark:bg-surface-800 px-4 py-2 text-sm font-medium text-surface-700 dark:text-surface-200">
              {fromDef?.abbr} to other {category.toLowerCase()} units
            </div>
            <div className="divide-y divide-surface-200 dark:divide-surface-700 max-h-64 overflow-y-auto">
              {cat.units
                .filter((u) => u.abbr !== fromUnit)
                .map((u) => {
                  const val = parseFloat(inputValue);
                  let result: number | null = null;
                  if (!isNaN(val) && fromDef) {
                    let baseVal: number;
                    if (fromDef.custom) {
                      baseVal = fromDef.custom.toBase(val);
                    } else {
                      baseVal = val * fromDef.factor;
                    }
                    if (u.custom) {
                      result = u.custom.fromBase(baseVal);
                    } else {
                      result = baseVal / u.factor;
                    }
                  }
                  return (
                    <div
                      key={u.abbr}
                      className="flex items-center justify-between px-4 py-2 text-sm cursor-pointer hover:bg-surface-50 dark:hover:bg-surface-800/50"
                      onClick={() => setToUnit(u.abbr)}
                    >
                      <span className="text-surface-600 dark:text-surface-300">
                        {u.name} ({u.abbr})
                      </span>
                      <span className="font-mono text-surface-800 dark:text-surface-100">
                        {result !== null ? formatNumber(result) : "—"}
                      </span>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
