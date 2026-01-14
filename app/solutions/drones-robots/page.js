import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Drones & Robots | mapnav" };

export default function DronesRobotsSolutionPage() {
  return (
    <main>
      <PageHeader
        title="Drones & Robots"
        description="Location intelligence for autonomy, routing, and real-world operations."
        actions={
          <a
            href="/products/data"
            className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-white/90"
          >
            Explore Data
          </a>
        }
      />

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <div className="text-base font-semibold">Operational awareness</div>
          <div className="mt-2 text-sm text-white/70">
            Build reliability with high-quality maps and location context.
          </div>
        </div>
      </section>
    </main>
  );
}
