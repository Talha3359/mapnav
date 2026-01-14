const GROUPS = [
  {
    title: "Maps",
    links: [
      { label: "Maps Overview", href: "/products/maps" },
      { label: "Map Rendering", href: "/products/maps" },
      { label: "Mobile Maps SDK", href: "/products/maps" },
      { label: "Studio", href: "/products/maps" },
      { label: "Static Maps", href: "/products/maps" },
      { label: "Tiling Service", href: "/products/maps" },
    ],
  },
  {
    title: "Search",
    links: [
      { label: "Search Overview", href: "/products/search" },
      { label: "Search Box", href: "/products/search" },
      { label: "Geocoding", href: "/products/search" },
      { label: "Address Autofill", href: "/products/search" },
    ],
  },
  {
    title: "Other",
    links: [{ label: "Atlas", href: "/products/atlas" }],
  },
  {
    title: "Navigation",
    links: [
      { label: "Navigation Overview", href: "/products/navigation" },
      { label: "Navigation for Automotive", href: "/products/navigation" },
      { label: "Navigation for Mobile", href: "/products/navigation" },
      { label: "Matrix API", href: "/products/navigation" },
      { label: "Mapnav for EV", href: "/products/navigation" },
      { label: "ADAS SDK", href: "/products/navigation" },
    ],
  },
  {
    title: "Data",
    links: [
      { label: "Data Overview", href: "/products/data" },
      { label: "Traffic Data", href: "/products/data" },
      { label: "Movement Data", href: "/products/data" },
      { label: "Boundaries", href: "/products/data" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Automotive", href: "/solutions/automotive" },
      { label: "Business Intelligence", href: "/solutions/business-intelligence" },
      { label: "On-Demand Logistics", href: "/solutions/on-demand-logistics" },
      { label: "Weather", href: "/solutions/weather" },
      { label: "Telecommunications", href: "/solutions/telecom" },
      { label: "Outdoors", href: "/solutions/outdoors" },
      { label: "Retail", href: "/solutions/retail" },
      { label: "Real Estate", href: "/solutions/real-estate" },
      { label: "Travel", href: "/solutions/travel" },
      { label: "Drones & Robots", href: "/solutions/drones-robots" },
    ],
  },
  {
    title: "Developers",
    links: [
      { label: "Documentation", href: "/docs" },
      { label: "Quickstart", href: "/developers/quickstart" },
      { label: "Troubleshooting", href: "/developers/troubleshooting" },
      { label: "Platform", href: "/developers/platform" },
      { label: "Status", href: "/developers/status" },
      { label: "Support", href: "/developers/support" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Customer Showcases", href: "/resources/showcase" },
      { label: "Blog", href: "/blog" },
      { label: "Webinars", href: "/resources/webinars" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Who we are", href: "/company" },
      { label: "What we do", href: "/company/about" },
      { label: "What we value", href: "/company/values" },
      { label: "Newsroom", href: "/company/newsroom" },
      { label: "Careers", href: "/company/careers" },
    ],
  },
];

import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="mb-10">
          <Image
            src="/logo.jpg"
            alt="MapNav Logo"
            width={50}
            height={50}
            className="h-12 w-12 rounded-full object-cover"
            unoptimized
          />
        </div>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {GROUPS.map((g) => (
            <div key={g.title}>
              <div className="text-sm font-semibold text-white">{g.title}</div>
              <div className="mt-4 space-y-2">
                {g.links.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    className="block text-sm text-white/70 hover:text-white"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
          <div className="text-sm text-white/60">
            © {new Date().getFullYear()} mapnav.tech
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <a href="/legal/terms" className="text-white/60 hover:text-white">
              Terms
            </a>
            <a href="/legal/privacy" className="text-white/60 hover:text-white">
              Privacy
            </a>
            <a href="/legal/security" className="text-white/60 hover:text-white">
              Security
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
