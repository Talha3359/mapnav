import PageHeader from "@/components/PageHeader";
import PricingPlans from "@/components/PricingPlans";

export const metadata = { title: "Pricing | mapnav" };

const SECTIONS = [
  "Navigation",
  "Maps",
  "Search",
  "Tilesets",
  "Vision",
  "Commercial Application License",
  "Support",
];

export default function PricingPage() {
  return (
    <main>
      <PageHeader
        title="mapnav pricing"
        description="Start building today with self-serve APIs and SDKs. Preview free tiers and usage-based pricing by product."
        actions={
          <a
            href="/signup"
            className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-white/90"
          >
            Get started
          </a>
        }
      />

      <PricingPlans />

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="text-base font-semibold">Pay-as-you-go</div>
            <div className="mt-2 text-sm text-white/70">
              Predictable usage-based pricing with a free tier.
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="text-base font-semibold">Volume discounts</div>
            <div className="mt-2 text-sm text-white/70">
              Save more at higher volumes.
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="text-base font-semibold">Commit savings</div>
            <div className="mt-2 text-sm text-white/70">
              Commit to usage and save when you scale.
            </div>
          </div>
        </div>

        <div className="mt-10 space-y-4">
          {SECTIONS.map((s) => (
            <div
              key={s}
              className="rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <div className="text-lg font-semibold">{s}</div>
              <div className="mt-2 text-sm text-white/70">
                Pricing details and calculators will live here.
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-6">
          <div className="text-lg font-semibold">Need help choosing?</div>
          <div className="mt-2 text-sm text-white/70">
            Contact sales for enterprise pricing and architecture guidance.
          </div>
          <a
            href="/contact"
            className="mt-5 inline-flex rounded-md bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-white/90"
          >
            Contact sales
          </a>
        </div>
      </section>
    </main>
  );
}
