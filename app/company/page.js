import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Company | mapnav" };

export default function CompanyPage() {
  return (
    <main>
      <PageHeader
        title="Company"
        description="Learn about mapnav: who we are, what we do, and what we value."
      />

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { t: "Who we are", h: "/company" },
            { t: "What we do", h: "/company/about" },
            { t: "What we value", h: "/company/values" },
          ].map((x) => (
            <a
              key={x.t}
              href={x.h}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 hover:bg-white/[0.08]"
            >
              <div className="text-base font-semibold">{x.t}</div>
              <div className="mt-2 text-sm text-white/70">Read more →</div>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
