import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Terms | mapnav" };

export default function TermsPage() {
  return (
    <main>
      <PageHeader title="Terms" description="Terms of service." />
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-sm text-white/70">
          Terms placeholder.
        </div>
      </section>
    </main>
  );
}
