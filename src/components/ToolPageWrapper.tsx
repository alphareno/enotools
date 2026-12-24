import Link from "next/link";
import { type Tool, categories } from "@/lib/tools";
import { AdSlot } from "./AdSlot";
import { Icon } from "./icons";

interface ToolPageWrapperProps {
  tool: Tool;
  children: React.ReactNode;
}

export function ToolPageWrapper({ tool, children }: ToolPageWrapperProps) {
  const category = categories.find((c) => c.id === tool.category);
  const crumb = "text-[color:var(--muted)] transition-colors hover:text-[color:var(--text)]";

  return (
    <div className="grid gap-3.5">
      <section className="panel panel-hi tagged px-5 pb-6 pt-10 md:px-[34px]">
        <span className="tag">{category?.name ?? "Tool"}</span>
        <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-2 text-sm">
          <Link href="/" className={crumb}>
            Home
          </Link>
          <span aria-hidden="true" className="text-[color:var(--muted)]">/</span>
          {category && (
            <>
              <Link href={`/category/${tool.category}`} className={crumb}>
                {category.name}
              </Link>
              <span aria-hidden="true" className="text-[color:var(--muted)]">/</span>
            </>
          )}
          <span aria-current="page" className="font-semibold">
            {tool.name}
          </span>
        </nav>
        <div className="flex items-start gap-5">
          <span className="sock hidden h-[72px] w-[72px] text-[38px] sm:grid">
            <Icon name={tool.slug} />
          </span>
          <div className="min-w-0 flex-1">
            <h1 className="font-display text-4xl font-black uppercase leading-[0.95] md:text-5xl">{tool.name}</h1>
            <p className="mt-2 max-w-2xl text-lg text-[color:var(--muted)]">{tool.description}</p>
          </div>
          <Link href="/tools" className="btn-secondary hidden shrink-0 md:inline-flex">
            <Icon name="back" className="text-xl" />
            All tools
          </Link>
        </div>
      </section>

      <section className="panel tagged px-4 pb-6 pt-9 md:px-6" aria-label={`${tool.name} tool`}>
        <span className="tag">Workbench</span>
        {children}
      </section>

      <AdSlot size="leader" />
    </div>
  );
}
