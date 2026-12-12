"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { brandConfig } from "@/config/brand";
import { navigationConfig } from "@/config/navigation";
import { cn } from "@/lib/utils";

interface NavbarProps {
  forceSolid?: boolean;
}

export function Navbar({ forceSolid = false }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSpicesOpen, setMobileSpicesOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const megaMenuTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMobileSpicesOpen(false);
    setMegaMenuOpen(false);
  }, [pathname]);

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isSolid = forceSolid || scrolled || mobileOpen || megaMenuOpen;

  const openMegaMenu = () => {
    if (megaMenuTimeoutRef.current) clearTimeout(megaMenuTimeoutRef.current);
    setMegaMenuOpen(true);
  };

  const closeMegaMenu = () => {
    megaMenuTimeoutRef.current = setTimeout(() => setMegaMenuOpen(false), 150);
  };

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileSpicesOpen(false);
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
      {/* Match the hero container so logo lines up with hero text */}
      <div className="max-w-[1400px] mx-auto px-6 min-[1448px]:px-0 flex items-center justify-between">
        {/* Logo & Brand Name */}
        <Link href="/" className="flex items-center gap-2 hover:outline-none" onClick={closeMobile}>
          <img src="/images/golden-leaf-badge.png" alt="Logo" className="w-10 h-10 object-contain" />
          <span className="font-serif text-lg sm:text-xl tracking-[0.14em] font-semibold uppercase leading-none">
            {brandConfig.name}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-[11px] uppercase tracking-[0.2em] font-medium">
          <div className="relative group" onMouseEnter={openMegaMenu} onMouseLeave={closeMegaMenu}>
            <button className="flex items-center gap-1 opacity-80 hover:opacity-100 transition-opacity">
              Spices <ChevronDown className="w-3 h-3" />
            </button>
          </div>
          {navigationConfig.primary.map((item) => (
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
            Quote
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
              {/* Spices accordion */}
              <button
                className="flex items-center justify-between py-4 border-b border-forest/10 text-left"
                aria-expanded={mobileSpicesOpen}
                onClick={() => setMobileSpicesOpen(!mobileSpicesOpen)}
              >
                Spices
                <ChevronDown
                  className={cn("w-4 h-4 transition-transform", mobileSpicesOpen && "rotate-180")}
                />
              </button>

              <AnimatePresence initial={false}>
                {mobileSpicesOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden border-b border-forest/10"
                  >
                    <div className="py-4 space-y-6 normal-case tracking-normal">
                      {navigationConfig.megaMenu.categories.map((cat) => (
                        <div key={cat.title}>
                          <h5 className="font-serif text-base mb-2">{cat.title}</h5>
                          <ul className="space-y-2 pl-3 border-l border-forest/15 text-sm opacity-80">
                            {cat.items.map((item) => (
                              <li key={item.href}>
                                <Link href={item.href} onClick={closeMobile} className="block py-1">
                                  {item.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {navigationConfig.primary.map((item) => (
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

      {/* Desktop Mega Menu */}
      <AnimatePresence>
        {megaMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            onMouseEnter={openMegaMenu}
            onMouseLeave={closeMegaMenu}
            className="hidden md:block absolute left-0 w-full bg-ivory text-forest border-b border-forest/10 shadow-xl z-50 top-full"
          >
            <div className="max-w-[1400px] mx-auto px-6 min-[1448px]:px-0 py-10 grid grid-cols-12 gap-8">
              {/* Featured Card */}
              <div className="col-span-4 border-r border-forest/10 pr-8">
                <Link href={navigationConfig.megaMenu.featuredHref} className="group block">
                  <div className="relative aspect-video bg-forest-deep mb-4 overflow-hidden">
                    <Image src={navigationConfig.megaMenu.featuredImage} alt="Featured" fill className="object-cover group-hover:scale-105 transition-transform" />
                  </div>
                  <h4 className="font-serif text-xl group-hover:text-forest-deep">{navigationConfig.megaMenu.featuredTitle}</h4>
                  <p className="text-xs mt-2 opacity-70">{navigationConfig.megaMenu.featuredSubtitle}</p>
                </Link>
              </div>

              {/* Categories */}
              <div className="col-span-8 grid grid-cols-2 gap-8">
                {navigationConfig.megaMenu.categories.map((cat) => (
                  <div key={cat.title} className="flex gap-4">
                    <div className="relative w-16 h-16 shrink-0 overflow-hidden">
                      <Image src={cat.image} alt={cat.title} fill className="object-cover" />
                    </div>
                    <div>
                      <h5 className="font-serif text-lg">{cat.title}</h5>
                      <ul className="mt-2 space-y-1 opacity-70 text-xs">
                        {cat.items.map((item) => (
                          <li key={item.href}><Link href={item.href} className="hover:underline">{item.label}</Link></li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}