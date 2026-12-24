"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "./icons";
import { useSearch } from "./SearchProvider";

export function Topbar() {
  const [dark, setDark] = useState<boolean | null>(null);
  const openSearch = useSearch();

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const setTheme = (next: boolean) => {
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <header className="panel sticky top-3 z-20 flex items-center gap-4 rounded-[20px] p-2 md:top-6 md:gap-[18px] md:py-2.5 md:pl-[22px] md:pr-3">
      <Link
        href="/"
        className="hidden whitespace-nowrap font-display text-[30px] font-black uppercase leading-none tracking-[0.02em] md:block"
      >
        Eno<span className="text-[color:var(--accent)]">Tools</span>
      </Link>
      <button
        type="button"
        onClick={openSearch}
        aria-label="Search tools"
        className="search-trigger"
      >
        <Icon name="search" className="text-[22px]" />
        <span className="flex-1">Search tools</span>
        <span className="kbd hidden sm:inline-block">Ctrl K</span>
      </button>
      <div className="seg hidden md:flex" role="group" aria-label="Theme">
        <button type="button" aria-pressed={dark === true} onClick={() => setTheme(true)}>
          Dark
        </button>
        <button type="button" aria-pressed={dark === false} onClick={() => setTheme(false)}>
          Light
        </button>
      </div>
    </header>
  );
}
