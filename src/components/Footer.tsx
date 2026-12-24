import Link from "next/link";
import Image from "next/image";
import { categories, categoryOrder, getFeaturedTools, getToolsByCategory } from "@/lib/tools";

const linkClass = "text-[15px] text-[color:var(--muted)] hover:text-[color:var(--text)] transition-colors";

export function Footer() {
  const popular = getFeaturedTools().slice(0, 4);
  const cats = categoryOrder
    .map((id) => categories.find((c) => c.id === id))
    .filter((c): c is (typeof categories)[number] => !!c && getToolsByCategory(c.id).length > 0);

  return (
    <footer className="panel rounded-[18px] px-6 py-7">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href="/" className="mb-3 flex items-center gap-3">
            <Image src="/logo.png" alt="" width={36} height={36} className="h-9 w-9" />
            <span className="font-display text-2xl font-black uppercase tracking-[0.02em]">
              Eno<span className="text-[color:var(--accent)]">Tools</span>
            </span>
          </Link>
          <p className="max-w-xs text-[15px] text-[color:var(--muted)]">
            Free tools for developers and office work. What you type stays in your tab.
          </p>
        </div>

        <div>
          <h2 className="mb-3 font-display text-lg font-extrabold uppercase tracking-[0.08em]">Popular</h2>
          <ul className="space-y-2">
            {popular.map((t) => (
              <li key={t.slug}>
                <Link href={`/tools/${t.slug}`} className={linkClass}>
                  {t.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-3 font-display text-lg font-extrabold uppercase tracking-[0.08em]">Categories</h2>
          <ul className="space-y-2">
            {cats.map((c) => (
              <li key={c.id}>
                <Link href={`/category/${c.id}`} className={linkClass}>
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-7 border-t-2 border-[color:var(--bevel)] pt-5 text-sm text-[color:var(--muted)]">
        &copy; {new Date().getFullYear()} EnoTools. Tools run in your browser and do not upload your input.
      </p>
    </footer>
  );
}
