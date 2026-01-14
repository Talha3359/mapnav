import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Business Intelligence | mapnav" };

export default function BISolutionPage() {
  return (
    <main>
      <PageHeader
        title="Business Intelligence"
        description="Turn geospatial datasets into insights with visualization-ready maps and data layers."
        actions={
          <a
            href="/products/data"
            className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-white/90"
          >
            Explore Data
          </a>
        }
      />

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <div className="text-base font-semibold">Analytics-ready</div>
          <div className="mt-2 text-sm text-white/70">
            Build dashboards and reporting with high-performance map layers.
          </div>
        </div>
      </section>
    </main>
  );
}
