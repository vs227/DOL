"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { supplyChainStages } from "@/data/homepage-data";
import { Reveal } from "@/components/ui/Reveal";

gsap.registerPlugin(ScrollTrigger);

const conciseSteps = [
  {
    num: "01",
    title: "Share Your Requirements",
    desc: "Tell us what spices, grades, and quantities you require."
  },
  {
    num: "02",
    title: "Sample & Quality Evaluation",
    desc: "Evaluate product samples and review technical parameters."
  },
  {
    num: "03",
    title: "Commercial Agreement",
    desc: "Finalize pricing, packaging, and shipping terms."
  },
  {
    num: "04",
    title: "Supply & Shipment",
    desc: "Order processing, quality verification, and export dispatch."
  }
];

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
      className="bg-charcoal text-ivory py-24 lg:py-32 relative overflow-hidden border-b border-ivory/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal className="max-w-3xl mb-14">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold mb-3">
            Supply Process
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-ivory leading-[1.1]">
            From Requirement to Delivery
          </h2>
        </Reveal>

        {/* Scroll-Driven Horizontal Progress Rail (Desktop) */}
        <div className="hidden lg:block relative h-[2px] bg-ivory/15 mb-12">
          <div
            ref={progressRef}
            className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-gold via-turmeric to-gold-light origin-left"
          />
        </div>

        {/* 4-Stage Horizontal / Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {conciseSteps.map((step, idx) => (
            <Reveal
              key={step.num}
              delay={idx * 0.08}
              className="border-t border-ivory/15 pt-6 space-y-3"
            >
              <span className="font-serif text-2xl text-gold block">
                {step.num}
              </span>
              <h3 className="font-serif text-xl sm:text-2xl text-ivory leading-snug">
                {step.title}
              </h3>
              <p className="text-xs text-ivory/70 leading-relaxed pt-1">
                {step.desc}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
