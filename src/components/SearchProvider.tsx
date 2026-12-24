"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { SearchModal } from "./SearchModal";

const SearchContext = createContext<() => void>(() => {});

export const useSearch = () => useContext(SearchContext);

export function SearchProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const openSearch = useCallback(() => setOpen(true), []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen(true);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <SearchContext.Provider value={openSearch}>
      {children}
      <SearchModal open={open} onClose={() => setOpen(false)} />
    </SearchContext.Provider>
  );
}
