import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Quickstart | mapnav" };

export default function QuickstartPage() {
  return (
    <main>
      <PageHeader
        title="Quickstart"
        description="Get up and running with maps, search, and navigation building blocks."
        actions={
          <a
            href="/docs"
            className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-white/90"
          >
            Documentation
          </a>
        }
      />

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-4 md:grid-cols-2">
          {[
            "Create an access token",
            "Render your first map",
            "Add search to your UI",
            "Enable turn-by-turn navigation",
          ].map((s) => (
            <div
              key={s}
              className="rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <div className="text-base font-semibold">{s}</div>
              <div className="mt-2 text-sm text-white/70">
                Step-by-step guides and starter code.
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
