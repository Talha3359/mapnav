import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Payment successful | mapnav" };

export default function PricingSuccessPage() {
  return (
    <main>
      <PageHeader
        title="Payment successful"
        description="Thanks — your subscription checkout completed successfully."
        actions={
          <a
            href="/dashboard"
            className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-white/90"
          >
            Go to dashboard
          </a>
        }
      />

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-sm text-white/70">
          If you don’t see your subscription reflected yet, refresh in a moment.
        </div>
      </section>
    </main>
  );
}
