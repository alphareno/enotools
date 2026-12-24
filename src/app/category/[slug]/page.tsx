import { notFound } from "next/navigation";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { Icon } from "@/components/icons";
import { PageHead } from "@/components/PageHead";
import { ToolSlot } from "@/components/ToolSlot";
import { categories, categoryOrder, getToolsByCategory } from "@/lib/tools";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return categoryOrder.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = categories.find((c) => c.id === slug);
  if (!category) return {};
  return {
    title: category.name,
    description: category.description,
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const category = categories.find((c) => c.id === slug);
  if (!category) notFound();

  const catTools = getToolsByCategory(slug as (typeof categoryOrder)[number]);

  return (
    <div className="grid gap-3.5">
      <PageHead tag="Category" title={category.name} description={category.description}>
        <Link href="/categories" className="btn-secondary mt-5">
          <Icon name="back" className="text-xl" />
          All categories
        </Link>
      </PageHead>
      <section className="panel tagged px-3 pb-[18px] pt-8 md:px-[18px]" aria-label={category.name}>
        <span className="tag">Tools</span>
        <span className="meta">{catTools.length} shown</span>
        <div className="grid grid-cols-2 gap-2.5 md:grid-cols-[repeat(auto-fill,minmax(188px,1fr))] md:gap-3">
          {catTools.map((tool, i) => (
            <ToolSlot key={tool.slug} tool={tool} index={i + 1} />
          ))}
        </div>
      </section>
      <AdSlot size="leader" />
    </div>
  );
}
