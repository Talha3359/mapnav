import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Retail | mapnav" };

export default function RetailSolutionPage() {
  return (
    <main>
      <PageHeader
        title="Retail"
        description="Store locators, delivery experiences, and customer journeys powered by location."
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
          {["Store locator", "Address autofill", "Delivery coverage"].map((s) => (
            <div key={s} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="text-base font-semibold">{s}</div>
              <div className="mt-2 text-sm text-white/70">
                A solution template for retail conversion flows.
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
