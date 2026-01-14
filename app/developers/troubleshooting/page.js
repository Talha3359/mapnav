import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Troubleshooting | mapnav" };

export default function TroubleshootingPage() {
  return (
    <main>
      <PageHeader
        title="Troubleshooting"
        description="Guides for debugging tokens, requests, and common integration issues."
      />

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="space-y-4">
          {[
            "Invalid token",
            "CORS errors",
            "Rate limits",
            "Missing tiles",
            "Geocoding accuracy",
          ].map((s) => (
            <div
              key={s}
              className="rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <div className="text-base font-semibold">{s}</div>
              <div className="mt-2 text-sm text-white/70">
                Troubleshooting steps and recommended fixes.
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
