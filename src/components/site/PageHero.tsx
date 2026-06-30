export function PageHero({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <section className="bg-navy text-white">
      <div className="container-x py-16 sm:py-20">
        <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-brand">{eyebrow}</span>
        <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold max-w-3xl">{title}</h1>
        {lead && <p className="mt-4 text-lg text-white/75 max-w-2xl">{lead}</p>}
      </div>
    </section>
  );
}
