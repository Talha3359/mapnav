import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Data | mapnav" };

export default function DataPage() {
  return (
    <main>
      <PageHeader
        title="Data"
        description="Generate insights with comprehensive location data for boundaries, movement, and traffic."
        actions={
          <>
            <a
              href="/pricing"
              className="rounded-md border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10"
            >
              Pricing
            </a>
            <a
              href="/signup"
              className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-white/90"
            >
              Get started
            </a>
          </>
        }
      />

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            "Traffic data",
            "Movement data",
            "Boundaries",
            "Tilesets",
            "Data pipelines",
            "Analytics-ready exports",
          ].map((t) => (
            <div
              key={t}
              className="rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <div className="text-base font-semibold">{t}</div>
              <div className="mt-3 text-sm leading-6 text-white/70">
                High-quality datasets to power insights and automation.
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
