import Link from "next/link";
import { type Tool, categoryShort } from "@/lib/tools";
import { Icon } from "./icons";

interface ToolSlotProps {
  tool: Tool;
  /** 1-based position in the inventory, shown as the slot number. */
  index: number;
}

export function ToolSlot({ tool, index }: ToolSlotProps) {
  return (
    <Link
      href={`/tools/${tool.slug}`}
      className="slot"
      style={{ "--i": index } as React.CSSProperties}
    >
      <div className="flex items-center justify-between font-mono text-xs font-bold text-[color:var(--muted)]">
        <span>{String(index).padStart(2, "0")}</span>
        <span className="uppercase tracking-[0.1em]">{categoryShort[tool.category]}</span>
      </div>
      <span className="sock h-16 w-16 text-[34px] transition-colors">
        <Icon name={tool.slug} />
      </span>
      <div>
        <h3 className="font-display text-[22px] font-extrabold uppercase leading-[1.05] tracking-[0.05em]">
          {tool.name}
        </h3>
        <p className="mt-1.5 text-[15px] leading-[1.3] text-[color:var(--muted)]">{tool.description}</p>
      </div>
      <span className="open" aria-hidden="true">
        OPEN <Icon name="arrow" />
      </span>
    </Link>
  );
}

export function EmptySlot({ index }: { index: number }) {
  return (
    <div
      className="slot slot-empty"
      style={{ "--i": index } as React.CSSProperties}
      aria-hidden="true"
    >
      <Icon name="empty" className="text-[40px]" strokeWidth={1.5} />
      <span className="font-mono text-xs font-bold uppercase tracking-[0.1em]">
        Slot {String(index).padStart(2, "0")} / empty
      </span>
    </div>
  );
}
