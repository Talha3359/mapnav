import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Real Estate | mapnav" };

export default function RealEstateSolutionPage() {
  return (
    <main>
      <PageHeader
        title="Real Estate"
        description="Visualize properties and neighborhoods with rich map styling and data overlays."
        actions={
          <a
            href="/products/maps"
            className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-white/90"
          >
            Explore Maps
          </a>
        }
      />

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <div className="text-base font-semibold">Neighborhood context</div>
          <div className="mt-2 text-sm text-white/70">
            Add contextual layers to improve exploration and decision-making.
          </div>
        </div>
      </section>
    </main>
  );
}
