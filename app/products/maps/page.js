import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Maps | mapnav" };

export default function MapsPage() {
  return (
    <main>
      <PageHeader
        title="Maps"
        description="Bring location to life with beautiful, customizable maps for web, mobile, and automotive."
        actions={
          <>
            <a
              href="/docs"
              className="rounded-md border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10"
            >
              View docs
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
            "Map rendering",
            "Styling & theming",
            "Live data layers",
            "Static maps",
            "Tiling service",
            "SDKs for web & mobile",
          ].map((t) => (
            <div
              key={t}
              className="rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <div className="text-base font-semibold">{t}</div>
              <div className="mt-3 text-sm leading-6 text-white/70">
                Production-ready building blocks for modern mapping experiences.
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
