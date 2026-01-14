"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/lib/LanguageContext";

export default function AppShell({ children }) {
  const pathname = usePathname();
  const hideChrome =
    pathname === "/login" || pathname === "/signup" || pathname === "/admin/login";

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-black text-white">
        {hideChrome ? null : <Navbar />}
        <div className={hideChrome ? "min-h-screen" : "pt-16"}>{children}</div>
        {hideChrome ? null : <Footer />}
      </div>
    </LanguageProvider>
  );
}
