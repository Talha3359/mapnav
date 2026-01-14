import HeroSection from "@/components/HeroSection";
import ProductCard from "@/components/ProductCard";
import FeatureGrid from "@/components/FeatureGrid";
import UseCasesSection from "@/components/UseCasesSection";

export default function Home() {
  return (
    <main>
      <HeroSection />

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold uppercase tracking-wider text-white/60">
                Trusted by teams building with mapnav
              </div>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
                Maps, navigation, and location intelligence for modern products
              </h2>
              <p className="mt-3 text-sm leading-6 text-white/70">
                Build customizable map experiences, routing, and search features with a
                platform designed for performance and reliability.
              </p>
            </div>

            <div className="grid grid-cols-3 items-center gap-x-6 gap-y-3 sm:grid-cols-6 md:justify-items-end">
              <div className="flex items-center justify-start sm:justify-center md:justify-end">
                <img
                  src="/brands/northwind.svg"
                  alt="Northwind"
                  className="h-5 w-auto opacity-80 invert"
                  loading="lazy"
                />
              </div>
              <div className="flex items-center justify-start sm:justify-center md:justify-end">
                <img
                  src="/brands/contoso.svg"
                  alt="Contoso"
                  className="h-5 w-auto opacity-80 invert"
                  loading="lazy"
                />
              </div>
              <div className="flex items-center justify-start sm:justify-center md:justify-end">
                <img
                  src="/brands/globex.svg"
                  alt="Globex"
                  className="h-5 w-auto opacity-80 invert"
                  loading="lazy"
                />
              </div>
              <div className="flex items-center justify-start sm:justify-center md:justify-end">
                <img
                  src="/brands/initech.svg"
                  alt="Initech"
                  className="h-5 w-auto opacity-80 invert"
                  loading="lazy"
                />
              </div>
              <div className="flex items-center justify-start sm:justify-center md:justify-end">
                <img
                  src="/brands/umbrella.svg"
                  alt="Umbrella"
                  className="h-5 w-auto opacity-80 invert"
                  loading="lazy"
                />
              </div>
              <div className="flex items-center justify-start sm:justify-center md:justify-end">
                <img
                  src="/brands/stark.svg"
                  alt="Stark"
                  className="h-5 w-auto opacity-80 invert"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
          <ProductCard
            title="Maps"
            description="Build beautiful, customizable maps for web, mobile, and automotive with fast rendering and flexible styling."
            href="/products/maps"
          />
          <ProductCard
            title="Navigation"
            description="Optimize routing with traffic-aware ETAs and turn-by-turn navigation experiences for mobile and in-vehicle systems."
            href="/products/navigation"
          />
          <ProductCard
            title="Search"
            description="Ship precise geocoding, place search, and address autofill with APIs and SDKs designed for production scale."
            href="/products/search"
          />
          <ProductCard
            title="Data"
            description="Generate insights with location datasets for boundaries, movement, and traffic to power analytics and automation."
            href="/products/data"
          />
          <ProductCard
            title="Atlas"
            description="Explore a global basemap and rich layers designed for high-detail cartography across industries."
            href="/products/atlas"
          />
          <ProductCard
            title="Visualization"
            description="Create interactive map visualizations with layers, styling, and rendering built for complex datasets."
            href="/products/visualization"
          />
          <ProductCard
            title="Developer platform"
            description="Build with SDKs, APIs, and tools designed for production workflows across web and mobile."
            href="/developers/platform"
          />
          <ProductCard
            title="Quickstart"
            description="Start building in minutes with guided setup steps and ready-to-run examples."
            href="/developers/quickstart"
          />
          <ProductCard
            title="Showcase"
            description="Explore real-world customer experiences and inspiration built with mapnav."
            href="/resources/showcase"
          />
          </div>
        </div>
      </section>

      <FeatureGrid
        title="Build faster with a platform designed for production"
        items={[
          {
            title: "Modern SDKs and APIs",
            description:
              "Developer-first tools for web and mobile with stable interfaces and clear upgrade paths.",
          },
          {
            title: "Performance at scale",
            description:
              "Smooth map rendering, optimized tiles, and predictable latency for high-traffic apps.",
          },
          {
            title: "Custom styling",
            description:
              "Fine-grained control over basemaps and layers to match your brand and product UX.",
          },
        ]}
      />

      <UseCasesSection />

      <FeatureGrid
        title="Developer tools"
        items={[
          {
            title: "Documentation",
            description:
              "Examples, tutorials, and API references to help you ship quickly.",
          },
          {
            title: "Quickstart",
            description:
              "Get up and running with map rendering, search, and navigation building blocks.",
          },
          {
            title: "Troubleshooting",
            description:
              "Guides for debugging tokens, requests, and common integration issues.",
          },
        ]}
      />

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="rounded-3xl border border-white/10 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.10),transparent_55%)] p-8 md:p-12">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
              Pricing that scales with you
            </h2>
            <p className="mt-3 text-sm leading-6 text-white/70">
              Start building with a free tier, then grow with usage-based pricing.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="/pricing"
                className="inline-flex items-center justify-center rounded-md bg-white px-5 py-3 text-sm font-semibold text-black hover:bg-white/90"
              >
                View pricing
              </a>
              <a
                href="/signup"
                className="inline-flex items-center justify-center rounded-md border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                Get started
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
