"use client";

import { useState, useMemo } from "react";
import { convertCase, type CaseType } from "@/lib/case";

const CASE_OPTIONS: { type: CaseType; label: string }[] = [
  { type: "upper", label: "UPPERCASE" },
  { type: "lower", label: "lowercase" },
  { type: "title", label: "Title Case" },
  { type: "sentence", label: "Sentence case" },
  { type: "camel", label: "camelCase" },
  { type: "pascal", label: "PascalCase" },
  { type: "snake", label: "snake_case" },
  { type: "kebab", label: "kebab-case" },
  { type: "constant", label: "CONSTANT_CASE" },
  { type: "dot", label: "dot.case" },
  { type: "path", label: "path/case" },
  { type: "html", label: "HTML Tags" },
];

export default function CaseConverter() {
  const [input, setInput] = useState("");
  const [selectedCase, setSelectedCase] = useState<CaseType>("upper");

  const output = useMemo(() => {
    if (!input.trim()) return "";
    return convertCase(input, selectedCase);
  }, [input, selectedCase]);

  const wordCount = useMemo(() => {
    const trimmed = input.trim();
    return trimmed ? trimmed.split(/\s+/).length : 0;
  }, [input]);

  const handleCopy = async () => {
    if (output) {
      await navigator.clipboard.writeText(output);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">
          Input Text
        </label>
        <textarea
          className="input-field w-full h-32 text-sm resize-y"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type or paste your text here..."
        />
        <div className="mt-1 text-xs text-surface-500 dark:text-surface-400">
          {input.length} characters | {wordCount} words
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
          Select Case
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
          {CASE_OPTIONS.map((option) => (
            <button
              key={option.type}
              onClick={() => setSelectedCase(option.type)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors border ${
                selectedCase === option.type
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white dark:bg-surface-800 text-surface-700 dark:text-surface-300 border-surface-300 dark:border-surface-600 hover:bg-surface-100 dark:hover:bg-surface-700"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-1">
          <label className="block text-sm font-medium text-surface-700 dark:text-surface-300">
            Output ({CASE_OPTIONS.find((o) => o.type === selectedCase)?.label})
          </label>
          <button onClick={handleCopy} className="btn-secondary text-xs" disabled={!output}>
            Copy
          </button>
        </div>
        <div className="rounded-lg border border-surface-300 dark:border-surface-600 bg-white dark:bg-surface-900 p-4 min-h-[8rem]">
          <pre className="font-mono text-sm whitespace-pre-wrap break-words text-surface-900 dark:text-surface-100">
            {output || (
              <span className="text-surface-400 dark:text-surface-500 italic">
                Output will appear here...
              </span>
            )}
          </pre>
        </div>
      </div>
    </div>
  );
}
