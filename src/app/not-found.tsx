import Link from "next/link";
import { Icon } from "@/components/icons";

export default function NotFound() {
  return (
    <section className="panel panel-hi tagged mx-auto max-w-2xl px-6 pb-8 pt-11 text-center">
      <span className="tag">Error 404</span>
      <p className="font-display text-8xl font-black uppercase leading-none text-[color:var(--accent)]">404</p>
      <h1 className="mt-3 font-display text-3xl font-extrabold uppercase tracking-[0.04em]">Page not found</h1>
      <p className="mx-auto mt-2 max-w-[44ch] text-lg text-[color:var(--muted)]">
        This page does not exist or has moved. Check the address or pick a tool from the inventory.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
        <Link href="/" className="btn-primary btn-lg">
          Go home
        </Link>
        <Link href="/tools" className="btn-secondary btn-lg">
          <Icon name="list" className="text-[22px]" />
          Browse tools
        </Link>
      </div>
    </section>
  );
}
