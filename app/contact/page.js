import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Contact | mapnav" };

export default function ContactPage() {
  return (
    <main>
      <PageHeader
        title="Contact"
        description="Talk to us about pricing, enterprise deployments, or technical help."
      />

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="text-base font-semibold">Sales</div>
            <div className="mt-2 text-sm text-white/70">
              Enterprise pricing and architecture guidance.
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="text-base font-semibold">Support</div>
            <div className="mt-2 text-sm text-white/70">
              Help with your integration and account.
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
