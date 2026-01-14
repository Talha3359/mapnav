import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Webinars | mapnav" };

export default function WebinarsPage() {
  return (
    <main>
      <PageHeader
        title="Webinars"
        description="Product walkthroughs and technical sessions."
      />

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <div className="text-base font-semibold">Coming soon</div>
          <div className="mt-2 text-sm text-white/70">
            Webinar listings will live here.
          </div>
        </div>
      </section>
    </main>
  );
}
