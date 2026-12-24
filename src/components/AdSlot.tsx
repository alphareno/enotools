interface AdSlotProps {
  /** rect is 300x250, leader is 728x90 */
  size: "rect" | "leader";
}

const sizes = {
  rect: { w: 300, h: 250 },
  leader: { w: 728, h: 90 },
};

/** Reserved space for an advertisement. Fixed size keeps the layout from shifting. */
export function AdSlot({ size }: AdSlotProps) {
  const { w, h } = sizes[size];
  const id = `ad-${size}`;

  return (
    <section
      aria-labelledby={id}
      className={`panel tagged ${size === "leader" ? "mx-auto w-full max-w-[760px]" : ""}`}
    >
      <h2 id={id} className="tag">
        Sponsored
      </h2>
      <span className="meta">Ad slot</span>
      <div
        className="ad mx-4 mb-4 mt-8"
        style={{ height: h, maxWidth: "100%" }}
        role="img"
        aria-label={`Advertisement space, ${w} by ${h}`}
      >
        <div>
          <strong className="block font-mono text-[22px] text-[color:var(--text)]">
            {w} &times; {h}
          </strong>
          <span className="font-mono text-xs uppercase tracking-[0.1em]">Reserved, fixed size</span>
        </div>
      </div>
    </section>
  );
}
