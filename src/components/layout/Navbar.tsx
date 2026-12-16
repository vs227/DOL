"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { brandConfig } from "@/config/brand";
import { navigationConfig } from "@/config/navigation";
import { HashLink } from "@/components/ui/HashLink";
import { cn } from "@/lib/utils";

interface NavbarProps {
  forceSolid?: boolean;
}

export function Navbar({ forceSolid = false }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 32);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isSolid = forceSolid || scrolled || mobileOpen || pathname !== "/";
  const closeMobile = () => setMobileOpen(false);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-300",
        isSolid
          ? "bg-ivory-light/95 backdrop-blur-md border-b border-forest/12 text-forest py-4 shadow-[0_2px_16px_rgba(21,45,36,0.06)]"
          : "bg-gradient-to-b from-black/45 via-black/15 to-transparent text-ivory-light py-4 sm:py-5"
      )}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-10 flex items-center justify-between gap-4">
        {/* Brand Logo & Name */}
        <Link
          href="/"
          onClick={closeMobile}
          className="flex items-center gap-2.5 sm:gap-3 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
        >
          <Image
            src="/images/golden-leaf-badge.png"
            alt={`${brandConfig.name} Logo`}
            width={48}
            height={48}
            className="w-10 h-10 sm:w-11 sm:h-11 object-contain shrink-0"
          />
          <div className="flex flex-col">
            <span className="font-serif text-[19px] sm:text-xl lg:text-[1.35rem] tracking-[0.09em] sm:tracking-[0.13em] font-semibold uppercase leading-none whitespace-nowrap">
              {brandConfig.name}
            </span>
            <span
              className={cn(
                "text-[10px] sm:text-[11px] tracking-[0.06em] mt-0.5 transition-colors whitespace-nowrap",
                isSolid ? "text-charcoal-muted" : "text-ivory-light/80"
              )}
            >
              Maharashtra, India
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-7 text-[13px] xl:text-sm font-medium"
        >
          {navigationConfig.primary.map((item) => (
            <HashLink
              key={item.href}
              href={item.href}
              className={cn(
                "transition-colors duration-200 whitespace-nowrap py-1",
                isSolid
                  ? "text-charcoal/85 hover:text-burgundy"
                  : "text-ivory-light/90 hover:text-ivory-light"
              )}
            >
              {item.label}
            </HashLink>
          ))}
          <HashLink
            href={navigationConfig.cta.href}
            className={cn(
              "shrink-0 px-4 py-2.5 text-xs tracking-[0.04em] font-semibold transition-colors whitespace-nowrap border",
              isSolid
                ? "bg-forest text-ivory-light border-forest hover:bg-burgundy hover:border-burgundy"
                : "bg-ivory-light text-forest border-ivory-light hover:bg-burgundy hover:text-ivory-light hover:border-burgundy"
            )}
          >
            {navigationConfig.cta.label}
          </HashLink>
        </nav>

        {/* Mobile Actions: Compact Quote Link + Menu Toggle */}
        <div className="flex lg:hidden items-center gap-3 shrink-0">
          <HashLink
            href={navigationConfig.cta.href}
            onClick={closeMobile}
            className={cn(
              "px-3.5 py-2 text-xs font-semibold whitespace-nowrap border transition-colors",
              isSolid
                ? "bg-forest text-ivory-light border-forest"
                : "bg-ivory-light text-forest border-ivory-light"
            )}
          >
            Quote
          </HashLink>
          <button
            type="button"
            className="p-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden absolute left-0 top-full w-full bg-ivory-light text-forest border-b border-forest/15 shadow-lg max-h-[calc(100dvh-4rem)] overflow-y-auto"
          >
            <div className="px-5 py-4 flex flex-col text-sm font-medium">
              {navigationConfig.primary.map((item) => (
                <HashLink
                  key={item.href}
                  href={item.href}
                  onClick={closeMobile}
                  className="py-3.5 border-b border-forest/10 text-charcoal hover:text-burgundy transition-colors"
                >
                  {item.label}
                </HashLink>
              ))}
              <HashLink
                href={navigationConfig.cta.href}
                onClick={closeMobile}
                className="mt-5 mb-2 text-center px-5 py-3 bg-forest text-ivory-light hover:bg-burgundy transition-colors font-semibold"
              >
                {navigationConfig.cta.label}
              </HashLink>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
