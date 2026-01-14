import PageHeader from "@/components/PageHeader";

export const metadata = { title: "What we do | mapnav" };

export default function AboutCompanyPage() {
  return (
    <main>
      <PageHeader
        title="What we do"
        description="We build developer tools for mapping, navigation, search, and geospatial data." 
      />

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <div className="text-base font-semibold">Location platform</div>
          <div className="mt-2 text-sm text-white/70">
            A modern platform for location-based products.
          </div>
        </div>
      </section>
    </main>
  );
}
