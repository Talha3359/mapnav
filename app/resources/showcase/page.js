import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Customer Showcases | mapnav" };

export default function ShowcasePage() {
  return (
    <main>
      <PageHeader
        title="Customer showcases"
        description="Story-driven examples of products built with mapnav."
        actions={
          <a
            href="/blog"
            className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-white/90"
          >
            Read the blog
          </a>
        }
      />

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-4 md:grid-cols-3">
          {["Automotive", "Weather", "Logistics"].map((s) => (
            <div key={s} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="text-base font-semibold">{s}</div>
              <div className="mt-2 text-sm text-white/70">Showcase placeholder.</div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
