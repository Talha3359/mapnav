import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Atlas | mapnav" };

export default function AtlasPage() {
  return (
    <main>
      <PageHeader
        title="Atlas"
        description="Run location services on your infrastructure for compliance and offline scenarios."
        actions={
          <a
            href="/contact"
            className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-white/90"
          >
            Contact sales
          </a>
        }
      />

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <div className="text-base font-semibold">Private deployment</div>
          <div className="mt-3 text-sm leading-6 text-white/70">
            Deploy mapping and location primitives behind your firewall.
          </div>
        </div>
      </section>
    </main>
  );
}
