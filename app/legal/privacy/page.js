import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Privacy | mapnav" };

export default function PrivacyPage() {
  return (
    <main>
      <PageHeader title="Privacy" description="Privacy policy." />
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-sm text-white/70">
          Privacy placeholder.
        </div>
      </section>
    </main>
  );
}
