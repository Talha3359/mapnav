import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Weather | mapnav" };

export default function WeatherSolutionPage() {
  return (
    <main>
      <PageHeader
        title="Weather"
        description="Visualize forecasts and real-time conditions with smooth, high-performance maps."
        actions={
          <a
            href="/products/visualization"
            className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-white/90"
          >
            Explore Visualization
          </a>
        }
      />

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <div className="text-base font-semibold">Built for real-time</div>
          <div className="mt-2 text-sm text-white/70">
            Render fast-updating layers with interactive controls.
          </div>
        </div>
      </section>
    </main>
  );
}
