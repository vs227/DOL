"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { spicePortfolioItems } from "@/data/homepage-data";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

export function SpicePortfolioSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSpice = spicePortfolioItems[activeIndex];

  return (
    <section className="bg-charcoal text-ivory py-24 lg:py-32 relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-ivory/12">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold mb-3">
              Export Portfolio
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-ivory">
              Eighteen+ Indian Spices.{" "}
              <span className="italic text-gold-light">Five Core Pillars.</span>
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-semibold text-gold hover:text-gold-light transition-colors shrink-0"
          >
            <span>Explore Full 18+ Spice Catalogue</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>

        {/* Interactive Split Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-12 items-start">
          {/* Left Interactive Selector List */}
          <div className="lg:col-span-5 divide-y divide-ivory/10 border-b border-ivory/10">
            {spicePortfolioItems.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={cn(
                    "w-full text-left py-5 px-3 transition-colors flex items-center justify-between gap-4 cursor-pointer group",
                    isActive ? "bg-ivory/[0.04]" : "hover:bg-ivory/[0.02]"
                  )}
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className={cn(
                        "w-1.5 h-1.5 rounded-full self-center transition-colors shrink-0",
                        isActive ? "bg-turmeric" : "bg-ivory/25"
                      )}
                    />
                    <div>
                      <div className="flex items-center gap-3">
                        <span
                          className={cn(
                            "font-serif text-2xl sm:text-3xl transition-colors",
                            isActive
                              ? "text-ivory"
                              : "text-ivory/65 group-hover:text-ivory"
                          )}
                        >
                          {item.name}
                        </span>
                        {item.isFlagship && (
                          <span className="font-mono text-[9px] uppercase tracking-[0.14em] bg-turmeric/20 text-gold-light border border-turmeric/40 px-2 py-0.5">
                            Flagship
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-ivory/50 italic mt-0.5">
                        {item.botanicalName}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className={cn(
                      "w-4 h-4 shrink-0 transition-all duration-300",
                      isActive
                        ? "text-gold translate-x-0 opacity-100"
                        : "text-ivory/30 -translate-x-2 opacity-0 group-hover:opacity-60 group-hover:translate-x-0"
                    )}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Active Spice Dossier */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSpice.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start"
              >
                {/* Macro Photo */}
                <div className="md:col-span-6 relative aspect-[4/3] md:aspect-[4/5] w-full overflow-hidden bg-forest-deep">
                  <Image
                    src={activeSpice.image}
                    alt={`${activeSpice.name} (${activeSpice.botanicalName}) macro export photography`}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-ivory/85">
                    <span>HS {activeSpice.hsCode}</span>
                    <span>{activeSpice.origin}</span>
                  </div>
                </div>

                {/* Specification & Forms */}
                <div className="md:col-span-6 space-y-6">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-gold">
                      Technical Profile
                    </p>
                    <h3 className="font-serif text-3xl text-ivory mt-1">
                      {activeSpice.name}
                    </h3>
                    <p className="text-sm text-ivory/75 leading-relaxed mt-3">
                      {activeSpice.description}
                    </p>
                  </div>

                  {/* Available Forms */}
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ivory/50 mb-2.5">
                      Available Export Forms
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {activeSpice.forms.map((form) => (
                        <span
                          key={form}
                          className="text-[11px] text-ivory/85 border border-ivory/20 px-2.5 py-1 bg-ivory/[0.03]"
                        >
                          {form}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Target Specs Table */}
                  <div className="border-t border-ivory/15 pt-4 space-y-3">
                    {activeSpice.keySpecs.map((spec) => (
                      <div
                        key={spec.label}
                        className="flex items-baseline justify-between gap-4 text-xs"
                      >
                        <span className="text-ivory/55">{spec.label}</span>
                        <span className="font-mono text-gold-light text-right">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                    <p className="text-[10px] text-ivory/45 pt-2 leading-relaxed">
                      *Target parameters subject to harvest lot availability and
                      batch-specific third-party COA verification.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-4 pt-2">
                    <Link
                      href={
                        activeSpice.isFlagship
                          ? "/turmeric"
                          : `/products/${activeSpice.slug}`
                      }
                      className="inline-flex items-center gap-2 bg-gold text-forest-deep px-5 py-3 text-xs uppercase tracking-[0.12em] font-semibold hover:bg-gold-light transition-colors"
                    >
                      <span>View Specifications</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      href={`/rfq?product=${activeSpice.slug}`}
                      className="inline-flex items-center gap-2 border border-ivory/25 text-ivory px-5 py-3 text-xs uppercase tracking-[0.12em] font-medium hover:border-gold hover:text-gold transition-colors"
                    >
                      <span>Quote This Spice</span>
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
