interface PageHeadProps {
  tag: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
}

/** Title panel shared by listing pages. */
export function PageHead({ tag, title, description, children }: PageHeadProps) {
  return (
    <section className="panel panel-hi tagged px-5 pb-6 pt-10 md:px-[34px]">
      <span className="tag">{tag}</span>
      <h1 className="font-display text-5xl font-black uppercase leading-[0.95] md:text-6xl">{title}</h1>
      {description && (
        <p className="mt-3 max-w-[60ch] text-lg leading-normal text-[color:var(--muted)]">{description}</p>
      )}
      {children}
    </section>
  );
}
