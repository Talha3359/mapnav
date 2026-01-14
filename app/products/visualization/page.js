import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Visualization | mapnav" };

export default function VisualizationPage() {
  return (
    <main>
      <PageHeader
        title="Visualization"
        description="High-performance geospatial visualization for dashboards, analytics, and real-time systems."
        actions={
          <a
            href="/docs"
            className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-white/90"
          >
            View docs
          </a>
        }
      />

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <div className="text-base font-semibold">Built for performance</div>
          <div className="mt-3 text-sm leading-6 text-white/70">
            Render large datasets smoothly with responsive interactions, filtering,
            and layer controls.
          </div>
        </div>
      </section>
    </main>
  );
}
