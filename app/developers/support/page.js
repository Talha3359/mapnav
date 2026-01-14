import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Support | mapnav" };

export default function SupportPage() {
  return (
    <main>
      <PageHeader
        title="Support"
        description="Get help with your integration, billing, or technical issues."
        actions={
          <a
            href="/contact"
            className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-white/90"
          >
            Contact
          </a>
        }
      />

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="text-base font-semibold">Documentation</div>
            <div className="mt-2 text-sm text-white/70">
              Start with guides and API references.
            </div>
            <a href="/docs" className="mt-4 inline-flex text-sm font-semibold">
              Go to docs →
            </a>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="text-base font-semibold">Ticket support</div>
            <div className="mt-2 text-sm text-white/70">
              Open a request and track progress.
            </div>
            <a href="/contact" className="mt-4 inline-flex text-sm font-semibold">
              Contact support →
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
