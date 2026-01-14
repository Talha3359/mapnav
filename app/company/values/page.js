import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Values | mapnav" };

export default function ValuesPage() {
  return (
    <main>
      <PageHeader
        title="What we value"
        description="Reliability, developer experience, and performance at scale."
      />

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-4 md:grid-cols-3">
          {["Clarity", "Quality", "Trust"].map((s) => (
            <div key={s} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="text-base font-semibold">{s}</div>
              <div className="mt-2 text-sm text-white/70">Values placeholder.</div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
