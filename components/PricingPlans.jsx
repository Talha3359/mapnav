"use client";

import { useState } from "react";

const PLANS = [
  {
    id: "starter_monthly",
    name: "Starter",
    price: "$29",
    period: "/mo",
    description: "For prototypes and small production apps.",
    features: ["Maps + Search", "Basic analytics", "Community support"],
  },
  {
    id: "pro_monthly",
    name: "Pro",
    price: "$99",
    period: "/mo",
    description: "For teams shipping at scale.",
    features: ["Everything in Starter", "Higher limits", "Priority support"],
    highlighted: true,
  },
  {
    id: "enterprise_monthly",
    name: "Enterprise",
    price: "$299",
    period: "/mo",
    description: "For regulated environments and advanced deployments.",
    features: ["SLA options", "Security review", "Dedicated onboarding"],
  },
];

export default function PricingPlans() {
  const [loadingId, setLoadingId] = useState(null);
  const [error, setError] = useState("");

  async function startCheckout(planId) {
    setLoadingId(planId);
    setError("");

    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ planId }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data?.message || "Unable to start checkout");
        return;
      }

      if (data?.url) {
        window.location.href = data.url;
        return;
      }

      setError("Stripe did not return a checkout URL");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoadingId(null);
    }
  }

  return (
    <section className="mx-auto max-w-6xl px-6 pb-10">
      {error ? (
        <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {error}
        </div>
      ) : null}

      <div className="grid gap-4 md:grid-cols-3">
        {PLANS.map((p) => (
          <div
            key={p.id}
            className={
              "rounded-2xl border p-6 " +
              (p.highlighted
                ? "border-white/30 bg-white/[0.08]"
                : "border-white/10 bg-white/5")
            }
          >
            <div className="text-sm font-semibold text-white/70">{p.name}</div>
            <div className="mt-3 flex items-end gap-2">
              <div className="text-4xl font-semibold tracking-tight">{p.price}</div>
              <div className="pb-1 text-sm text-white/60">{p.period}</div>
            </div>
            <div className="mt-3 text-sm text-white/70">{p.description}</div>

            <button
              type="button"
              onClick={() => startCheckout(p.id)}
              disabled={loadingId === p.id}
              className={
                "mt-6 w-full rounded-md px-4 py-2 text-sm font-semibold transition disabled:opacity-60 " +
                (p.highlighted
                  ? "bg-white text-black hover:bg-white/90"
                  : "border border-white/15 bg-white/5 text-white hover:bg-white/10")
              }
            >
              {loadingId === p.id ? "Redirecting…" : "Subscribe"}
            </button>

            <div className="mt-6 space-y-2">
              {p.features.map((f) => (
                <div key={f} className="text-sm text-white/70">
                  {f}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 text-xs text-white/50">
        Payments are processed by Stripe Checkout.
      </div>
    </section>
  );
}
