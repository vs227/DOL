"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { brandConfig } from "@/config/brand";
import { cn } from "@/lib/utils";

interface NavbarProps {
  forceSolid?: boolean;
}

export function Navbar({ forceSolid = false }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isSolid = forceSolid || scrolled || mobileOpen;

  const closeMobile = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        isSolid
          ? "bg-ivory/95 backdrop-blur-sm border-b border-forest/10 text-forest py-4"
          : "bg-transparent text-ivory py-6"
      )}
    >
      <div className="max-w-[1400px] mx-auto px-6 min-[1448px]:px-0 flex items-center justify-between">
        {/* Logo & Brand Name */}
        <Link href="/" className="flex items-center gap-2 hover:outline-none" onClick={closeMobile}>
          <img src="/images/golden-leaf-badge.png" alt="Logo" className="w-10 h-10 object-contain" />
          <span className="font-serif text-lg sm:text-xl tracking-[0.14em] font-semibold uppercase leading-none">
            {brandConfig.name}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-4 text-[11px] uppercase tracking-[0.2em] font-medium">
          {[{ label: "Products", href: "/spices" }, { label: "Quality", href: "/quality" }, { label: "Origins", href: "/sourcing" }, { label: "Global Trade", href: "/global-trade" }, { label: "About", href: "/about" }].map((item) => (
            <Link key={item.href} href={item.href} className="opacity-80 hover:opacity-100 transition-opacity">
              {item.label}
            </Link>
          ))}
          <Link
            href="/rfq"
            className={cn(
              "px-4 py-2 border transition-all",
              isSolid ? "border-forest hover:bg-forest hover:text-ivory" : "border-ivory/30 hover:bg-ivory hover:text-forest"
            )}
          >
            Request a Quote
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-1"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute left-0 top-full w-full bg-ivory text-forest border-b border-forest/10 shadow-xl max-h-[calc(100dvh-4.5rem)] overflow-y-auto"
          >
            <div className="px-6 py-4 flex flex-col text-[13px] uppercase tracking-[0.18em] font-medium">
              {[{ label: "Products", href: "/spices" }, { label: "Quality", href: "/quality" }, { label: "Origins", href: "/sourcing" }, { label: "Global Trade", href: "/global-trade" }, { label: "About", href: "/about" }].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMobile}
                  className="py-4 border-b border-forest/10"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/rfq"
                onClick={closeMobile}
                className="mt-6 mb-2 text-center px-4 py-3 border border-forest hover:bg-forest hover:text-ivory transition-colors"
              >
                Request Quote
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}