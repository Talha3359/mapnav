import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Status | mapnav" };

export default function StatusPage() {
  return (
    <main>
      <PageHeader
        title="Status"
        description="Service status and incident history."
      />

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <div className="text-base font-semibold">All systems operational</div>
          <div className="mt-2 text-sm text-white/70">
            This is a placeholder status page.
          </div>
        </div>
      </section>
    </main>
  );
}
