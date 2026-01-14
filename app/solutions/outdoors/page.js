import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Outdoors | mapnav" };

export default function OutdoorsSolutionPage() {
  return (
    <main>
      <PageHeader
        title="Outdoors"
        description="Trail maps and navigation experiences built for exploration and safety."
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
          <div className="text-base font-semibold">Offline-friendly patterns</div>
          <div className="mt-2 text-sm text-white/70">
            Build resilient experiences for low-connectivity environments.
          </div>
        </div>
      </section>
    </main>
  );
}
