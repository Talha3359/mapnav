import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Careers | mapnav" };

export default function CareersPage() {
  return (
    <main>
      <PageHeader
        title="Careers"
        description="Join us to build the next generation of location technology."
        actions={
          <a
            href="/contact"
            className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-white/90"
          >
            Get in touch
          </a>
        }
      />

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <div className="text-base font-semibold">Open roles</div>
          <div className="mt-2 text-sm text-white/70">Roles placeholder.</div>
        </div>
      </section>
    </main>
  );
}
