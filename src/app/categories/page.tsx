import Link from "next/link";
import type { Metadata } from "next";
import { categories, categoryOrder, getToolsByCategory } from "@/lib/tools";
import { Icon } from "@/components/icons";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = {
  title: "Categories",
  description: "Browse EnoTools by purpose: encoding, text, developer, CSS, and math tools.",
};

export default function CategoriesPage() {
  const list = categoryOrder
    .map((id) => ({ cat: categories.find((c) => c.id === id), tools: getToolsByCategory(id) }))
    .filter((x) => x.cat && x.tools.length > 0);

  return (
    <div className="grid gap-3.5">
      <PageHead tag="Categories" title="Pick a shelf" description="Tools grouped by what you are trying to do." />
      <section className="panel tagged px-3 pb-[18px] pt-8 md:px-[18px]" aria-label="All categories">
        <span className="tag">Shelves</span>
        <span className="meta">{list.length} categories</span>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {list.map(({ cat, tools }, i) => (
            <Link
              key={cat!.id}
              href={`/category/${cat!.id}`}
              className="slot min-h-[180px]"
              style={{ "--i": i } as React.CSSProperties}
            >
              <span className="sock h-16 w-16 font-display text-4xl font-black">
                {String(tools.length).padStart(2, "0")}
              </span>
              <div>
                <h2 className="font-display text-[22px] font-extrabold uppercase leading-[1.05] tracking-[0.05em]">
                  {cat!.name}
                </h2>
                <p className="mt-1.5 text-[15px] leading-[1.3] text-[color:var(--muted)]">{cat!.description}</p>
              </div>
              <span className="open" aria-hidden="true">
                OPEN <Icon name="arrow" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
