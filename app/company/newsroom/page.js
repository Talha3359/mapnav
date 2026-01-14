import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Newsroom | mapnav" };

export default function NewsroomPage() {
  return (
    <main>
      <PageHeader
        title="Newsroom"
        description="Company announcements and press."
      />

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <div className="text-base font-semibold">Latest updates</div>
          <div className="mt-2 text-sm text-white/70">News placeholder.</div>
        </div>
      </section>
    </main>
  );
}
