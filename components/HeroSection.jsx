"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";
import { translations } from "@/lib/translations";

export default function HeroSection() {
  const { language } = useLanguage();
  const t = translations[language]?.hero || translations.en.hero;

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.12),transparent_55%)]" />
      <div className="mx-auto max-w-6xl px-6 pb-16 pt-14 md:pb-24 md:pt-24">
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl text-4xl font-semibold tracking-tight md:text-6xl"
        >
          {t.title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="mt-6 max-w-2xl text-lg leading-8 text-white/70"
        >
          {t.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <a
            href="/signup"
            className="inline-flex items-center justify-center rounded-md bg-white px-5 py-3 text-sm font-semibold text-black hover:bg-white/90"
          >
            {t.getStartedFree}
          </a>
          <a
            href="/contact"
            className="inline-flex items-center justify-center rounded-md border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
          >
            {t.contactUs}
          </a>
        </motion.div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="text-xs font-semibold text-white/60">{t.productUpdate}</div>
            <div className="mt-2 text-lg font-semibold">{t.newMapStyling}</div>
            <div className="mt-2 text-sm text-white/70">
              {t.newMapStylingDesc}
            </div>
            <a
              href="/blog"
              className="mt-4 inline-flex text-sm font-semibold text-white/90 hover:text-white"
            >
              {t.exploreLatest}
            </a>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="text-xs font-semibold text-white/60">{t.new}</div>
            <div className="mt-2 text-lg font-semibold">{t.aiLocation}</div>
            <div className="mt-2 text-sm text-white/70">
              {t.aiLocationDesc}
            </div>
            <a
              href="/docs"
              className="mt-4 inline-flex text-sm font-semibold text-white/90 hover:text-white"
            >
              {t.learnMore}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
