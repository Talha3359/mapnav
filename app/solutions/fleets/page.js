import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Fleets | mapnav" };

export default function FleetsSolutionPage() {
  return (
    <main>
      <PageHeader
        title="Fleets"
        description="Dispatch, routing, and navigation for field operations and fleet efficiency."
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
          {["Optimized routing", "Accurate ETAs", "In-app navigation"].map((s) => (
            <div key={s} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="text-base font-semibold">{s}</div>
              <div className="mt-2 text-sm text-white/70">
                A solution template for fleet workflows.
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
