export default function FeatureGrid({ title, items }) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <div className="max-w-2xl">
        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
          {title}
        </h2>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {items.map((it) => (
          <div
            key={it.title}
            className="rounded-2xl border border-white/10 bg-white/5 p-6"
          >
            <div className="text-base font-semibold">{it.title}</div>
            <div className="mt-3 text-sm leading-6 text-white/70">
              {it.description}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
