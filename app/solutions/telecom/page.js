import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Telecommunications | mapnav" };

export default function TelecomSolutionPage() {
  return (
    <main>
      <PageHeader
        title="Telecommunications"
        description="Coverage maps and network planning with high-detail visualization and frequent updates."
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
          <div className="text-base font-semibold">Block-level detail</div>
          <div className="mt-2 text-sm text-white/70">
            Communicate coverage and performance clearly across devices.
          </div>
        </div>
      </section>
    </main>
  );
}
