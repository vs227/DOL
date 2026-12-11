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
    setMegaMenuOpen(false);
  }, [pathname]);

  const isSolid = forceSolid || scrolled || mobileOpen || megaMenuOpen;

  const openMegaMenu = () => {
    if (megaMenuTimeoutRef.current) clearTimeout(megaMenuTimeoutRef.current);
    setMegaMenuOpen(true);
  };

  const closeMegaMenu = () => {
    megaMenuTimeoutRef.current = setTimeout(() => setMegaMenuOpen(false), 150);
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
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo & Brand */}
        <div className="flex items-center gap-2">
          <Link href="/" className="hover:outline-none">
            <img src="/images/golden-leaf-badge.png" alt="Logo" className="w-8 h-8 object-contain" />
            <span className="text-xl font-serif tracking-widest uppercase">{brandConfig.name}</span>
          </Link>
        </div>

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
        <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mega Menu */}
      <AnimatePresence>
        {megaMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            onMouseEnter={openMegaMenu}
            onMouseLeave={closeMegaMenu}
            className="absolute left-0 w-full bg-ivory text-forest border-b border-forest/10 shadow-xl z-50 top-full"
          >
            <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-12 gap-8">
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
