import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Travel | mapnav" };

export default function TravelSolutionPage() {
  return (
    <main>
      <PageHeader
        title="Travel"
        description="Help users explore destinations with beautiful maps, search, and navigation."
        actions={
          <a
            href="/products/search"
            className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-white/90"
          >
            Explore Search
          </a>
        }
      />

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-4 md:grid-cols-3">
          {["POI search", "Trip planning", "Local navigation"].map((s) => (
            <div key={s} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="text-base font-semibold">{s}</div>
              <div className="mt-2 text-sm text-white/70">
                A solution template for travel UX.
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
