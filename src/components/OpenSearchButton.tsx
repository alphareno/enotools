"use client";

import { useSearch } from "./SearchProvider";

export function OpenSearchButton() {
  const openSearch = useSearch();
  return (
    <button type="button" onClick={openSearch} className="btn-primary btn-lg">
      Open search <span className="kbd">Ctrl K</span>
    </button>
  );
}
