"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Icon } from "./icons";
import { useSearch } from "./SearchProvider";

const items = [
  { href: "/", label: "Home", icon: "home", match: (p: string) => p === "/" },
  {
    href: "/tools",
    label: "All tools",
    icon: "list",
    match: (p: string) => p === "/tools" || p.startsWith("/tools/"),
  },
  {
    href: "/categories",
    label: "Categories",
    icon: "layers",
    match: (p: string) => p === "/categories" || p.startsWith("/category/"),
  },
];

export function Dock() {
  const pathname = usePathname();
  const openSearch = useSearch();

  return (
    <aside className="fixed inset-x-3 bottom-3 z-30 grid gap-[18px] md:sticky md:inset-auto md:top-6 md:z-10">
      <Link
        href="/"
        aria-label="EnoTools home"
        className="panel hidden h-[84px] place-items-center md:grid"
      >
        <Image src="/logo.png" alt="" width={52} height={52} priority className="h-[52px] w-[52px]" />
      </Link>
      <nav
        aria-label="Main"
        className="panel flex items-center justify-around gap-2 rounded-[20px] p-2 md:flex-col md:justify-start md:gap-2.5 md:rounded-[22px] md:px-0 md:py-3.5"
      >
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-label={item.label}
            aria-current={item.match(pathname) ? "page" : undefined}
            className="rail-item"
          >
            <Icon name={item.icon} />
          </Link>
        ))}
        <button type="button" aria-label="Search tools" onClick={openSearch} className="rail-item">
          <Icon name="search" />
        </button>
      </nav>
    </aside>
  );
}
