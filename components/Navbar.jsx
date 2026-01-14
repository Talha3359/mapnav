"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/lib/LanguageContext";
import { translations } from "@/lib/translations";

const LANGUAGES = [
  { code: "en", name: "English", flag: "🇬🇧" },
  { code: "es", name: "Spanish", flag: "🇪🇸" },
  { code: "fr", name: "French", flag: "🇫🇷" },
  { code: "de", name: "German", flag: "🇩🇪" },
  { code: "it", name: "Italian", flag: "🇮🇹" },
  { code: "pt", name: "Portuguese", flag: "🇵🇹" },
  { code: "ru", name: "Russian", flag: "🇷🇺" },
  { code: "zh", name: "Chinese", flag: "🇨🇳" },
  { code: "ja", name: "Japanese", flag: "🇯🇵" },
  { code: "ko", name: "Korean", flag: "🇰🇷" },
  { code: "ar", name: "Arabic", flag: "🇸🇦" },
  { code: "hi", name: "Hindi", flag: "🇮🇳" },
  { code: "nl", name: "Dutch", flag: "🇳🇱" },
  { code: "pl", name: "Polish", flag: "🇵🇱" },
  { code: "tr", name: "Turkish", flag: "🇹🇷" },
  { code: "sv", name: "Swedish", flag: "🇸🇪" },
  { code: "no", name: "Norwegian", flag: "🇳🇴" },
  { code: "da", name: "Danish", flag: "🇩🇰" },
  { code: "fi", name: "Finnish", flag: "🇫🇮" },
  { code: "th", name: "Thai", flag: "🇹🇭" },
];

function Dropdown({ label, items }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function onDocClick(e) {
      if (!ref.current) return;
      if (!ref.current.contains(e.target)) setOpen(false);
    }

    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-sm text-white/85 hover:text-white"
      >
        {label}
        <span className="text-white/50">▾</span>
      </button>

      {open ? (
        <div className="absolute left-0 top-full z-50 mt-2 w-64 rounded-xl border border-white/10 bg-black/95 p-2 shadow-2xl">
          {items.map((it) => (
            <a
              key={it.href}
              href={it.href}
              className="block rounded-lg px-3 py-2 text-sm text-white/80 hover:bg-white/5 hover:text-white"
            >
              {it.label}
            </a>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function LanguageSelector() {
  const [open, setOpen] = useState(false);
  const { language, changeLanguage } = useLanguage();
  const selected = LANGUAGES.find((l) => l.code === language) || LANGUAGES[0];
  const ref = useRef(null);

  useEffect(() => {
    function onDocClick(e) {
      if (!ref.current) return;
      if (!ref.current.contains(e.target)) setOpen(false);
    }

    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const handleSelect = (lang) => {
    changeLanguage(lang.code);
    setOpen(false);
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-3 py-2 text-sm text-white/85 hover:bg-white/10 hover:text-white"
      >
        <span className="text-base">{selected.flag}</span>
        <span className="hidden sm:inline">{selected.name}</span>
        <span className="text-white/50">▾</span>
      </button>

      {open ? (
        <div className="absolute right-0 top-full z-50 mt-2 max-h-96 w-48 overflow-y-auto rounded-xl border border-white/10 bg-black/95 p-2 shadow-2xl">
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleSelect(lang)}
              className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-white/5 ${
                selected.code === lang.code
                  ? "bg-white/10 text-white"
                  : "text-white/80 hover:text-white"
              }`}
            >
              <span className="text-base">{lang.flag}</span>
              <span>{lang.name}</span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export default function Navbar() {
  const { language } = useLanguage();
  const t = translations[language]?.navbar || translations.en.navbar;

  const NAV = [
    {
      label: t.products,
      items: [
        { label: t.maps, href: "/products/maps" },
        { label: t.navigation, href: "/products/navigation" },
        { label: t.search, href: "/products/search" },
        { label: t.data, href: "/products/data" },
        { label: t.visualization, href: "/products/visualization" },
      ],
    },
    {
      label: t.solutions,
      items: [
        { label: t.automotive, href: "/solutions/automotive" },
        { label: t.weather, href: "/solutions/weather" },
        { label: t.fleets, href: "/solutions/fleets" },
        { label: t.telecommunications, href: "/solutions/telecom" },
        { label: t.onDemandLogistics, href: "/solutions/on-demand-logistics" },
      ],
    },
    {
      label: t.developers,
      items: [
        { label: t.docs, href: "/docs" },
        { label: t.quickstart, href: "/developers/quickstart" },
        { label: t.troubleshooting, href: "/developers/troubleshooting" },
        { label: t.platform, href: "/developers/platform" },
        { label: t.status, href: "/developers/status" },
        { label: t.support, href: "/developers/support" },
      ],
    },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-black/70 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <div className="flex items-center gap-6">
          <a href="/" className="inline-flex items-center gap-2">
            <Image
              src="/logo.jpg"
              alt="MapNav Logo"
              width={40}
              height={40}
              className="h-10 w-10 rounded-full object-cover"
              unoptimized
            />
            {/* <span className="text-lg font-semibold tracking-tight">mapnav</span>
            <span className="text-white/50">tech</span> */}
          </a>

          <nav className="hidden items-center gap-3 md:flex">
            {NAV.map((n) => (
              <Dropdown key={n.label} label={n.label} items={n.items} />
            ))}
            <a
              href="/pricing"
              className="rounded-md px-2 py-1 text-sm text-white/85 hover:text-white"
            >
              {t.pricing}
            </a>
            <a
              href="/docs"
              className="rounded-md px-2 py-1 text-sm text-white/85 hover:text-white"
            >
              {t.docs}
            </a>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <LanguageSelector />
          <a
            href="/admin"
            className="hidden rounded-md p-2 text-white/75 hover:bg-white/5 hover:text-white md:inline-flex"
            title="Admin portal"
            aria-label="Admin portal"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 2L20 6V12C20 17 16.5 20.5 12 22C7.5 20.5 4 17 4 12V6L12 2Z"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path
                d="M12 7.5C10.6 7.5 9.5 8.6 9.5 10V11.2C8.8 11.5 8.3 12.2 8.3 13V16C8.3 17.1 9.2 18 10.3 18H13.7C14.8 18 15.7 17.1 15.7 16V13C15.7 12.2 15.2 11.5 14.5 11.2V10C14.5 8.6 13.4 7.5 12 7.5Z"
                stroke="currentColor"
                strokeWidth="1.6"
              />
            </svg>
          </a>
          <a
            href="/login"
            className="hidden rounded-md px-3 py-2 text-sm text-white/85 hover:text-white md:inline-flex"
          >
            {t.login}
          </a>
          <a
            href="/signup"
            className="inline-flex rounded-md bg-white px-3 py-2 text-sm font-semibold text-black hover:bg-white/90"
          >
            {t.getStarted}
          </a>
        </div>
      </div>
    </header>
  );
}
