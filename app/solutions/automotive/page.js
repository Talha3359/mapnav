import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Automotive | mapnav" };

export default function AutomotiveSolutionPage() {
  return (
    <main>
      <PageHeader
        title="Automotive"
        description="In-vehicle navigation and map experiences built for performance, reliability, and brand differentiation."
        actions={
          <a
            href="/products/navigation"
            className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-white/90"
          >
            Explore Navigation
          </a>
        }
      />

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-4 md:grid-cols-3">
          {["EV features", "3D map styling", "Traffic-aware routing"].map((s) => (
            <div key={s} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="text-base font-semibold">{s}</div>
              <div className="mt-2 text-sm text-white/70">
                A solution template for automotive-grade experiences.
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
