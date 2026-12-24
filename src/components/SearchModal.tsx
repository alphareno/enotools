"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "./icons";
import { trapTab } from "@/lib/focus-trap";
import { searchTools, type Tool } from "@/lib/tools";

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Tool[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (open) {
      setQuery("");
      setResults([]);
      setSelectedIndex(0);
      const previous = document.activeElement as HTMLElement | null;
      setTimeout(() => inputRef.current?.focus(), 100);
      return () => previous?.focus();
    }
  }, [open]);

  useEffect(() => {
    if (query.length > 0) {
      setResults(searchTools(query));
      setSelectedIndex(0);
    } else {
      setResults([]);
    }
  }, [query]);

  const handleSelect = (tool: Tool) => {
    router.push(`/tools/${tool.slug}`);
    onClose();
  };

  const handleDialogKeyDown = (e: React.KeyboardEvent) => {
    if (dialogRef.current) trapTab(e, dialogRef.current);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && results[selectedIndex]) {
      handleSelect(results[selectedIndex]);
    }
  };

  if (!open) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Search tools"
      onKeyDown={handleDialogKeyDown}
      className="fixed inset-0 z-[100] animate-fade-in"
    >
      <div className="absolute inset-0 bg-black/70" onClick={onClose} />
      <div className="relative mx-auto mt-[12vh] max-w-xl px-4">
        <div className="panel tagged animate-scale-in">
          <h2 className="tag">Search</h2>
          <div className="flex items-center gap-3 px-4 pb-3 pt-4">
            <div className="search-trigger cursor-text">
              <Icon name="search" className="text-[22px]" />
              <input
                ref={inputRef}
                type="text"
                aria-label="Search tools"
                placeholder="Type a tool name"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-transparent text-lg outline-none placeholder:text-[color:var(--muted)]"
              />
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="btn-secondary h-[52px] px-3"
            >
              <Icon name="back" className="text-xl" />
            </button>
          </div>

          <div className="max-h-[22rem] space-y-2 overflow-y-auto px-4 pb-4">
            {query.length === 0 && (
              <p className="px-1 py-6 text-center text-[color:var(--muted)]">
                Start typing to find a tool.
              </p>
            )}
            {query.length > 0 && results.length === 0 && (
              <p className="px-1 py-6 text-center text-[color:var(--muted)]">
                No tools found for &quot;{query}&quot;
              </p>
            )}
            {results.map((tool, i) => (
              <button
                key={tool.slug}
                type="button"
                onClick={() => handleSelect(tool)}
                className={`grid w-full grid-cols-[48px_1fr_auto] items-center gap-3 rounded-xl border-[3px] bg-[color:var(--socket)] p-2 text-left transition-colors ${
                  i === selectedIndex ? "border-[color:var(--accent)]" : "border-[color:var(--edge)]"
                }`}
              >
                <span className="sock h-12 w-12 text-2xl">
                  <Icon name={tool.slug} />
                </span>
                <span>
                  <span className="block font-display text-lg font-extrabold uppercase leading-tight tracking-[0.05em]">
                    {tool.name}
                  </span>
                  <span className="block text-sm text-[color:var(--muted)]">{tool.description}</span>
                </span>
                <Icon
                  name="arrow"
                  className={`text-xl ${i === selectedIndex ? "text-[color:var(--accent)]" : "text-[color:var(--muted)]"}`}
                />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4 border-t-2 border-[color:var(--bevel)] px-4 py-3 text-xs text-[color:var(--muted)]">
            <span className="flex items-center gap-1.5"><kbd className="kbd">Up Down</kbd>navigate</span>
            <span className="flex items-center gap-1.5"><kbd className="kbd">Enter</kbd>open</span>
            <span className="flex items-center gap-1.5"><kbd className="kbd">Esc</kbd>close</span>
          </div>
        </div>
      </div>
    </div>
  );
}
