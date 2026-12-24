"use client";

import { useMemo, useState } from "react";
import { tools, categories, categoryOrder, categoryShort, type ToolCategory } from "@/lib/tools";
import { Icon } from "./icons";
import { EmptySlot, ToolSlot } from "./ToolSlot";

const MIN_SLOTS = 24;

interface InventoryProps {
  /** Show a text filter above the grid. */
  withFilter?: boolean;
}

export function Inventory({ withFilter = false }: InventoryProps) {
  const [cat, setCat] = useState<ToolCategory | "all">("all");
  const [query, setQuery] = useState("");

  const tabs = useMemo(
    () =>
      categoryOrder
        .map((id) => ({ id, count: tools.filter((t) => t.category === id).length }))
        .filter((c) => c.count > 0),
    [],
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tools.filter(
      (t) =>
        (cat === "all" || t.category === cat) &&
        (!q || t.name.toLowerCase().includes(q) || t.description.toLowerCase().includes(q)),
    );
  }, [cat, query]);

  const showEmpty = cat === "all" && !query.trim();
  const totalSlots = tools.length < MIN_SLOTS ? MIN_SLOTS : Math.ceil(tools.length / 4) * 4;
  const empties = showEmpty ? totalSlots - tools.length : 0;

  return (
    <section id="inventory" className="panel tagged pb-[18px]" aria-labelledby="inv-h">
      <h2 id="inv-h" className="tag">
        Inventory
      </h2>
      <span className="meta">{showEmpty ? `${totalSlots} slots` : `${visible.length} shown`}</span>

      <div className="flex flex-wrap gap-2 px-3 pt-7 md:px-[18px]" role="group" aria-label="Categories">
        <button
          type="button"
          className="tab"
          aria-pressed={cat === "all"}
          onClick={() => setCat("all")}
        >
          All <b className="font-mono text-xs">{String(tools.length).padStart(2, "0")}</b>
        </button>
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            className="tab"
            aria-pressed={cat === t.id}
            onClick={() => setCat(t.id)}
            title={categories.find((c) => c.id === t.id)?.name}
          >
            {categoryShort[t.id]} <b className="font-mono text-xs">{String(t.count).padStart(2, "0")}</b>
          </button>
        ))}
      </div>

      {withFilter && (
        <div className="px-3 pt-4 md:px-[18px]">
          <label className="search-trigger cursor-text">
            <Icon name="search" className="text-[22px]" />
            <input
              type="search"
              aria-label="Filter tools"
              placeholder="Filter by name"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 bg-transparent outline-none placeholder:text-[color:var(--muted)]"
            />
          </label>
        </div>
      )}

      {visible.length === 0 ? (
        <p className="px-[18px] pb-2 pt-8 text-lg text-[color:var(--muted)]">
          No tool matches that filter. Try a shorter word.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-2.5 px-3 pt-4 md:grid-cols-[repeat(auto-fill,minmax(188px,1fr))] md:gap-3 md:px-[18px]">
          {visible.map((tool) => (
            <ToolSlot key={tool.slug} tool={tool} index={tools.indexOf(tool) + 1} />
          ))}
          {Array.from({ length: empties }, (_, i) => (
            <EmptySlot key={`e${i}`} index={tools.length + i + 1} />
          ))}
        </div>
      )}
    </section>
  );
}
