import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Platform | mapnav" };

export default function PlatformPage() {
  return (
    <main>
      <PageHeader
        title="Platform"
        description="Account management, tokens, usage, and developer tooling."
        actions={
          <a
            href="/dashboard"
            className="rounded-md border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10"
          >
            Dashboard
          </a>
        }
      />

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            "Tokens",
            "Usage & billing",
            "Organizations",
            "Access controls",
            "Webhooks",
            "Audit logs",
          ].map((s) => (
            <div
              key={s}
              className="rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <div className="text-base font-semibold">{s}</div>
              <div className="mt-2 text-sm text-white/70">
                Platform features and settings.
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
