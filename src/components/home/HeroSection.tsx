"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { HashLink } from "@/components/ui/HashLink";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (imageWrapRef.current) {
        gsap.fromTo(
          imageWrapRef.current,
          { scale: 1.05, opacity: 0.85 },
          { scale: 1, opacity: 1, duration: 1.05, ease: "power2.out" }
        );

        gsap.to(imageWrapRef.current, {
          yPercent: 7,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current.children,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: "power3.out",
            delay: 0.12,
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[82svh] sm:min-h-[100svh] flex items-center overflow-hidden bg-[#10211A] text-ivory-light"
    >
      {/* Full-Width Photographic Backdrop */}
      <div
        ref={imageWrapRef}
        className="absolute inset-0 will-change-transform"
      >
        <Image
          src="/images/hero-onions.jpg"
          alt="Fresh Indian red onions harvested in Maharashtra"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[70%_center] sm:object-center"
        />
        {/* Neutral warm-dark directional scrim behind left text—preserves natural onion & burlap colors without green tint */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#11100E]/82 via-[#11100E]/38 to-transparent" />
        {/* Soft neutral top scrim for navbar legibility */}
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#11100E]/50 via-[#11100E]/18 to-transparent" />
      </div>

      {/* Vertically Centered Editorial Copy */}
      <div className="relative z-10 w-full max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-10 pt-20 pb-10 sm:pt-24 sm:pb-12">
        <div ref={contentRef} className="max-w-xl space-y-3.5 sm:space-y-5">
          <p className="text-[11px] sm:text-[13px] font-medium tracking-[0.06em] text-ivory-light/85">
            Indian Onion Supplier &amp; Exporter
          </p>

          <h1 className="font-display text-[2rem] sm:text-5xl lg:text-[4rem] font-semibold leading-[1.08] sm:leading-[1.06] tracking-[-0.025em] text-[#FAF8F4]">
            Fresh from India.
            <br />
            Supplied Worldwide.
          </h1>

          <p className="text-[13px] sm:text-base text-ivory-light/88 leading-relaxed max-w-md">
            Fresh red and pink onions from Maharashtra, graded and packed for international wholesale markets.
          </p>

          <div className="pt-1.5 sm:pt-2 flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3">
            <HashLink
              href="/#enquire"
              className="inline-flex items-center justify-center gap-2 bg-[#F7F4EC] text-forest px-5 py-3 sm:px-6 sm:py-3.5 text-[13px] sm:text-sm font-semibold hover:bg-white transition-colors"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </HashLink>
            <HashLink
              href="/#products"
              className="inline-flex items-center justify-center gap-2 border border-[#F7F4EC]/55 text-[#F7F4EC] px-5 py-3 sm:px-6 sm:py-3.5 text-[13px] sm:text-sm font-medium hover:bg-[#F7F4EC]/12 transition-colors"
            >
              <span>View Products</span>
            </HashLink>
          </div>
        </div>
      </div>
    </section>
  );
}
