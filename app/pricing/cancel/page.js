import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Checkout canceled | mapnav" };

export default function PricingCancelPage() {
  return (
    <main>
      <PageHeader
        title="Checkout canceled"
        description="No worries — you can try again anytime."
        actions={
          <a
            href="/pricing"
            className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-white/90"
          >
            Back to pricing
          </a>
        }
      />

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-sm text-white/70">
          If you had trouble paying, contact sales and we’ll help.
        </div>
      </section>
    </main>
  );
}
