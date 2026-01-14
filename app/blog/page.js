import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Blog | mapnav" };

const POSTS = [
  {
    title: "New styling system: faster iteration, better defaults",
    desc: "A modern baseline for map design with deep customization.",
  },
  {
    title: "Give AI agents location context",
    desc: "Patterns for integrating geospatial APIs into AI workflows.",
  },
  {
    title: "Console improvements for teams",
    desc: "Simplified account management and development workflows.",
  },
];

export default function BlogPage() {
  return (
    <main>
      <PageHeader
        title="Blog"
        description="Product updates, technical deep dives, and customer stories."
        actions={
          <a
            href="/signup"
            className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-white/90"
          >
            Get started
          </a>
        }
      />

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-4 md:grid-cols-3">
          {POSTS.map((p) => (
            <a
              key={p.title}
              href="#"
              className="rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:bg-white/[0.08]"
            >
              <div className="text-lg font-semibold">{p.title}</div>
              <div className="mt-3 text-sm leading-6 text-white/70">{p.desc}</div>
              <div className="mt-6 text-sm font-semibold text-white/90">
                Read more →
              </div>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
