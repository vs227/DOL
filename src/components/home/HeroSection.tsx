"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowDown } from "lucide-react";
import { brandConfig } from "@/config/brand";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (bgRef.current && sectionRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 14,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (headlineRef.current) {
        gsap.fromTo(
          headlineRef.current.querySelectorAll(".hero-line"),
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.95,
            stagger: 0.12,
            ease: "power3.out",
            delay: 0.1,
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[94vh] lg:min-h-screen flex flex-col justify-between bg-charcoal text-ivory overflow-hidden"
    >
      {/* Parallax Background Photography */}
      <div
        ref={bgRef}
        className="absolute inset-0 -top-10 -bottom-10 pointer-events-none"
      >
        <Image
          src="/images/hero-spices.jpg"
          alt="Whole Indian turmeric rhizomes, golden turmeric powder, black peppercorns and green cardamom on dark slate"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-75"
        />
        {/* Editorial Directional Vignettes for High Contrast (Warm Charcoal, not green) */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#141614]/95 via-[#141614]/70 to-[#141614]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141614] via-transparent to-[#141614]/65" />
      </div>

      {/* Top Spacer for Transparent Nav */}
      <div className="h-24 shrink-0" />

      {/* Main Editorial Hero Content */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="h-[1px] w-10 bg-gold" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold">
                {brandConfig.commercial.businessModel} · India to Global Markets
              </span>
            </div>

            <h1
              ref={headlineRef}
              className="font-serif text-[2.75rem] sm:text-[4rem] lg:text-[5.25rem] xl:text-[5.85rem] font-normal leading-[0.98] tracking-[-0.015em] text-ivory"
            >
              <span className="hero-line block">Indian Bulk Spices.</span>
              <span className="hero-line block italic text-gold-light">
                Supplied to Specification.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base sm:text-lg text-ivory/80 font-light leading-relaxed">
              Own-brand Indian whole, ground, and custom-milled spices—led by
              <strong className="font-medium text-ivory">
                Alleppey &amp; Erode Turmeric
              </strong>
              —exported in bulk to international food manufacturers,
              seasoning blenders, and bulk spice importers worldwide.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/rfq"
                className="inline-flex items-center gap-2.5 bg-gold text-forest-deep px-7 py-4 text-xs uppercase tracking-[0.14em] font-semibold hover:bg-gold-light transition-colors"
              >
                <span>Request Bulk Quotation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/turmeric"
                className="inline-flex items-center gap-2.5 border border-ivory/35 text-ivory px-7 py-4 text-xs uppercase tracking-[0.14em] font-medium hover:border-gold hover:text-gold transition-colors"
              >
                <span>Explore Flagship Turmeric</span>
              </Link>
            </div>
          </div>

          {/* Right Editorial Specification Block */}
          <div className="lg:col-span-4 lg:border-l lg:border-ivory/15 lg:pl-8 space-y-5">
            <div className="border-t border-ivory/15 pt-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold">
                Flagship Program
              </p>
              <p className="font-serif text-2xl text-ivory mt-1">
                4.0% &amp; 4.5%+ Target Curcumin
              </p>
              <p className="text-xs text-ivory/65 mt-1 leading-relaxed">
                Whole cured fingers &amp; custom-milled powder, verified by
                lot-specific third-party COA.
              </p>
            </div>
            <div className="border-t border-ivory/15 pt-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold">
                Commercial Scope
              </p>
              <p className="text-sm text-ivory/90 mt-1">
                FCL &amp; Palletized LCL · FOB / CIF / CFR
              </p>
              <p className="text-xs text-ivory/65 mt-1">
                International import &amp; lot-COA documentation ready.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Cue & Commercial Index */}
      <div className="relative z-10 border-t border-ivory/12 bg-[#141614]/65 backdrop-blur-xs">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-4 flex items-center justify-between gap-4 text-[11px] font-mono uppercase tracking-[0.14em] text-ivory/65">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <span>HS 0910.30 · Turmeric</span>
            <span className="hidden sm:inline text-gold/50">/</span>
            <span className="hidden sm:inline">HS 0904 · Chilli &amp; Pepper</span>
            <span className="hidden md:inline text-gold/50">/</span>
            <span className="hidden md:inline">HS 0909 · Cumin &amp; Coriander</span>
          </div>
          <a
            href="#company-intro"
            className="inline-flex items-center gap-2 text-gold hover:text-gold-light transition-colors shrink-0"
          >
            <span>Scroll to Explore</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}