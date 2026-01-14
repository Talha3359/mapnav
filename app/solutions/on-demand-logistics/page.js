import PageHeader from "@/components/PageHeader";

export const metadata = { title: "On-Demand Logistics | mapnav" };

export default function OdlSolutionPage() {
  return (
    <main>
      <PageHeader
        title="On-Demand Logistics"
        description="Deliver reliable ETAs and on-time arrivals with scalable routing and navigation."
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
          {["ETAs", "Dispatch", "Delivery routing"].map((s) => (
            <div key={s} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="text-base font-semibold">{s}</div>
              <div className="mt-2 text-sm text-white/70">
                A solution template for logistics at scale.
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
