"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";

const USE_CASES = [
  {
    key: "automotive",
    label: "Automotive",
    cards: [
      {
        title: "Immersive in-vehicle navigation",
        description:
          "Deliver premium map experiences with fast rendering, rich styling, and EV-aware guidance.",
        href: "/solutions/automotive",
      },
    ],
  },
  {
    key: "weather",
    label: "Weather",
    cards: [
      {
        title: "Real-time weather visualization",
        description:
          "Visualize large-scale forecasts and radar layers with smooth, high-performance maps.",
        href: "/solutions/weather",
      },
    ],
  },
  {
    key: "fleets",
    label: "Fleets",
    cards: [
      {
        title: "Fleet routing and dispatch",
        description:
          "Reduce costs with optimized routing, accurate ETAs, and in-app navigation.",
        href: "/solutions/fleets",
      },
    ],
  },
  {
    key: "telecom",
    label: "Telecom",
    cards: [
      {
        title: "Coverage and network planning",
        description:
          "Communicate coverage clearly with up-to-date data and high-detail visual layers.",
        href: "/solutions/telecom",
      },
    ],
  },
  {
    key: "odl",
    label: "On-Demand Logistics",
    cards: [
      {
        title: "Delivery at scale",
        description:
          "Improve on-time performance with traffic-aware routing and robust navigation.",
        href: "/solutions/on-demand-logistics",
      },
    ],
  },
];

export default function UseCasesSection() {
  const [active, setActive] = useState(USE_CASES[0].key);

  const selected = useMemo(
    () => USE_CASES.find((u) => u.key === active) || USE_CASES[0],
    [active]
  );

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
            Customer stories
          </h2>
          <p className="mt-3 text-sm leading-6 text-white/70">
            Build location experiences for industries that demand reliability,
            performance, and beautiful UI.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {USE_CASES.map((u) => {
            const isActive = u.key === active;
            return (
              <button
                key={u.key}
                type="button"
                onClick={() => setActive(u.key)}
                className={
                  "rounded-full px-4 py-2 text-sm transition " +
                  (isActive
                    ? "bg-white text-black"
                    : "border border-white/15 bg-white/5 text-white hover:bg-white/10")
                }
              >
                {u.label}
              </button>
            );
          })}
        </div>
      </div>

      <motion.div
        key={selected.key}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="mt-10 grid gap-4 md:grid-cols-3"
      >
        {selected.cards.map((c) => (
          <a
            key={c.title}
            href={c.href}
            className="rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:bg-white/[0.08]"
          >
            <div className="text-lg font-semibold">{c.title}</div>
            <div className="mt-3 text-sm leading-6 text-white/70">
              {c.description}
            </div>
            <div className="mt-6 text-sm font-semibold text-white/90 hover:text-white">
              Discover →
            </div>
          </a>
        ))}

        <a
          href="/resources/showcase"
          className="md:col-span-2 rounded-2xl border border-white/10 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.10),transparent_55%)] p-6 transition hover:bg-white/[0.06]"
        >
          <div className="text-sm font-semibold text-white/70">Resources</div>
          <div className="mt-2 text-lg font-semibold">View customer showcases</div>
          <div className="mt-3 text-sm leading-6 text-white/70">
            Browse story-driven examples of real-world products built with mapnav.
          </div>
          <div className="mt-6 text-sm font-semibold text-white/90 hover:text-white">
            View showcases →
          </div>
        </a>
      </motion.div>
    </section>
  );
}
