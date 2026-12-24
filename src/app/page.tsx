import Link from "next/link";
import { getFeaturedTools } from "@/lib/tools";
import { AdSlot } from "@/components/AdSlot";
import { Icon } from "@/components/icons";
import { Inventory } from "@/components/Inventory";
import { OpenSearchButton } from "@/components/OpenSearchButton";

export default function HomePage() {
  const featured = getFeaturedTools().slice(0, 3);

  return (
    <div className="grid gap-3.5">
      <section className="grid gap-[22px] lg:grid-cols-[1.55fr_1fr]">
        <div className="panel panel-hi tagged flex min-h-[340px] flex-col justify-between gap-7 px-5 pb-6 pt-11 md:px-[34px] md:pb-[30px]">
          <span className="tag">Workbench</span>
          <div>
            <h1 className="font-display text-[clamp(3.2rem,6.4vw,5.6rem)] font-black uppercase leading-[0.9] [text-wrap:balance]">
              Grab a tool.
              <br />
              <em className="not-italic text-[color:var(--accent)]">Get it done.</em>
            </h1>
            <p className="mt-[18px] max-w-[46ch] text-[19px] leading-normal text-[color:var(--muted)]">
              Free browser tools for developers and office work. What you type stays in your tab.
            </p>
          </div>
          <div className="flex flex-wrap gap-3.5">
            <OpenSearchButton />
            <Link href="#inventory" className="btn-secondary btn-lg">
              Browse inventory <Icon name="arrow" className="text-[22px]" />
            </Link>
          </div>
        </div>

        <aside className="panel tagged pb-4" aria-labelledby="feat-h">
          <h2 id="feat-h" className="tag">
            Featured
          </h2>
          <span className="meta">{featured.length} picks</span>
          <ul className="grid gap-2.5 px-4 pt-9">
            {featured.map((t) => (
              <li key={t.slug}>
                <Link
                  href={`/tools/${t.slug}`}
                  className="group grid grid-cols-[60px_1fr_auto] items-center gap-3.5 rounded-[14px] border-[3px] border-[color:var(--edge)] bg-[color:var(--socket)] p-2.5 transition-[border-color,transform] hover:translate-x-[3px] hover:border-[color:var(--accent)]"
                >
                  <span className="sock h-[60px] w-[60px] text-[30px]">
                    <Icon name={t.slug} />
                  </span>
                  <span>
                    <strong className="block font-display text-[19px] font-extrabold uppercase leading-[1.1] tracking-[0.05em]">
                      {t.name}
                    </strong>
                    <small className="mt-0.5 block text-sm leading-[1.3] text-[color:var(--muted)]">
                      {t.description}
                    </small>
                  </span>
                  <Icon name="arrow" className="text-[22px] text-[color:var(--accent)]" />
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </section>

      <div className="grid items-start gap-[22px] lg:grid-cols-[1fr_316px]">
        <Inventory />
        <aside className="grid gap-3.5">
          <AdSlot size="rect" />
          <section className="panel tagged px-5 pb-5 pt-7" aria-labelledby="priv-h">
            <h2 id="priv-h" className="tag">
              Your input
            </h2>
            <p className="text-base text-[color:var(--muted)]">
              <b className="font-semibold text-[color:var(--text)]">Stays in this tab.</b> Tools run in your
              browser and do not upload what you type. Ads load in a separate frame and cannot read it.
            </p>
          </section>
          <section className="panel tagged" aria-labelledby="key-h">
            <h2 id="key-h" className="tag">
              Shortcuts
            </h2>
            <ul className="grid gap-2.5 px-5 pb-[18px] pt-8">
              <li className="flex items-center justify-between text-[15px] text-[color:var(--muted)]">
                Search <span className="kbd">Ctrl K</span>
              </li>
              <li className="flex items-center justify-between text-[15px] text-[color:var(--muted)]">
                Close <span className="kbd">Esc</span>
              </li>
            </ul>
          </section>
        </aside>
      </div>

      <AdSlot size="leader" />
    </div>
  );
}
