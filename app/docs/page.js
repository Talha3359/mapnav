import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Docs | mapnav" };

const CATEGORIES = [
  {
    title: "Maps",
    description: "Map rendering, styles, tilesets, and SDKs.",
    links: ["GL JS", "Mobile SDKs", "Tiling Service", "Static Images API"],
  },
  {
    title: "Navigation",
    description: "Routing, guidance, and navigation SDKs.",
    links: ["Navigation SDK", "Directions API", "Matrix API", "Isochrone API"],
  },
  {
    title: "Search",
    description: "Place search, geocoding, and autocomplete.",
    links: ["Search JS", "Geocoding API", "Search Box API", "Address Autofill"],
  },
  {
    title: "Data",
    description: "Traffic, movement, boundaries, and tilesets.",
    links: ["Traffic", "Movement", "Boundaries", "Tilesets"],
  },
];

const SUPPORT = [
  "Getting Started",
  "Dive Deeper",
  "Tutorials",
  "Glossary",
  "Troubleshooting",
];

export default function DocsPage() {
  return (
    <main>
      <PageHeader
        title="Documentation"
        description="Examples, tutorials, and API references for building with mapnav."
        actions={
          <a
            href="/developers/quickstart"
            className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-white/90"
          >
            Quickstart
          </a>
        }
      />

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-4 md:grid-cols-2">
          {CATEGORIES.map((c) => (
            <div
              key={c.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <div className="text-lg font-semibold">{c.title}</div>
              <div className="mt-2 text-sm text-white/70">{c.description}</div>
              <div className="mt-4 flex flex-wrap gap-2">
                {c.links.map((l) => (
                  <span
                    key={l}
                    className="rounded-full border border-white/10 bg-black/40 px-3 py-1 text-xs text-white/70"
                  >
                    {l}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-6">
          <div className="text-lg font-semibold">Help & Support</div>
          <div className="mt-2 text-sm text-white/70">
            Find resources to help you build with mapnav.
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {SUPPORT.map((s) => (
              <a
                key={s}
                href="/developers/troubleshooting"
                className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white/80 hover:bg-white/5 hover:text-white"
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
