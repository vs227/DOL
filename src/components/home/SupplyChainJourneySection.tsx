"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { supplyChainStages } from "@/data/homepage-data";
import { Reveal } from "@/components/ui/Reveal";

gsap.registerPlugin(ScrollTrigger);

export function SupplyChainJourneySection() {
  const containerRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (progressRef.current && containerRef.current) {
        gsap.fromTo(
          progressRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 65%",
              end: "bottom 75%",
              scrub: true,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="bg-charcoal text-ivory py-24 lg:py-32 relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal className="max-w-3xl mb-14">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold mb-3">
            Export Readiness
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-ivory leading-[1.1]">
            From Buyer Specification to{" "}
            <span className="italic text-gold-light">Port Clearance.</span>
          </h2>
          <p className="text-sm sm:text-base text-ivory/70 mt-4 leading-relaxed">
            A structured five-step export sequence built for repeatable
            specification compliance and transparent lot verification.
          </p>
        </Reveal>

        {/* Scroll-Driven Horizontal Progress Rail (Desktop) */}
        <div className="hidden lg:block relative h-[2px] bg-ivory/15 mb-12">
          <div
            ref={progressRef}
            className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-gold via-turmeric to-gold-light origin-left"
          />
        </div>

        {/* 5-Stage Horizontal / Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {supplyChainStages.map((stage, idx) => (
            <Reveal
              key={stage.step}
              delay={idx * 0.08}
              className="border-t border-ivory/15 lg:border-t-0 pt-6 lg:pt-0 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-turmeric tracking-[0.16em] uppercase">
                  {stage.step}
                </span>
                <span className="h-[1px] flex-1 bg-ivory/10 ml-3 lg:hidden" />
              </div>
              <h3 className="font-serif text-2xl text-ivory leading-snug">
                {stage.title}
              </h3>
              <p className="font-mono text-[11px] text-gold/85 uppercase tracking-[0.08em]">
                {stage.subtitle}
              </p>
              <p className="text-xs text-ivory/70 leading-relaxed pt-1">
                {stage.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
