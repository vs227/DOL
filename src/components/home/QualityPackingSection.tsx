"use client";

import Image from "next/image";
import { activeOnionConfig } from "@/config/products";
import { Reveal } from "@/components/ui/Reveal";

const qualitySteps = [
  {
    step: "01",
    title: "Selection",
    description:
      "Fresh onions selected according to agreed quality requirements.",
  },
  {
    step: "02",
    title: "Sorting & Grading",
    description: "Size-wise grading and removal of unsuitable bulbs.",
  },
  {
    step: "03",
    title: "Quality Inspection",
    description:
      "Checks for firmness, skin condition, sprouting, rot and physical damage.",
  },
  {
    step: "04",
    title: "Packing",
    description:
      "Mesh and jute bag packing according to destination and buyer requirements.",
  },
];

export function QualityPackingSection() {
  return (
    <section
      id="quality-packing"
      className="scroll-mt-20 bg-ivory-light text-charcoal py-10 sm:py-16 lg:py-24 border-b border-forest/10"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-10 space-y-8 sm:space-y-12">
        {/* Header + Packing Image Side-by-Side */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
          <Reveal className="lg:col-span-6 space-y-3 sm:space-y-4">
            <h2 className="font-serif text-2xl sm:text-4xl lg:text-[2.75rem] font-normal text-forest leading-tight">
              Quality &amp; Packing
            </h2>
            <p className="text-[13px] sm:text-base text-charcoal-muted leading-relaxed max-w-lg">
              Sorted, size-graded and packed in breathable mesh or jute bags according to destination requirements and container loading plans.
            </p>

            {/* Common Bag Configurations */}
            <div className="pt-3 space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-forest">
                Common Bag Configurations
              </p>
              <div className="flex flex-wrap gap-2">
                {activeOnionConfig.bagWeightOptions.map((weight) => (
                  <span
                    key={weight}
                    className="px-3 py-1.5 border border-forest/20 bg-ivory text-xs font-medium text-charcoal"
                  >
                    {weight}
                  </span>
                ))}
              </div>
              <p className="text-xs text-charcoal-muted">
                Mesh Bag Packing &amp; Jute Bag Packing for bulk supply and container loads.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden bg-ivory-warm">
              <Image
                src="/images/onion-grading-packing.jpg"
                alt="Sorted fresh Indian onions packed in breathable mesh bags and jute sacks"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        {/* 4-Step Horizontal Editorial Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8 pt-5 sm:pt-6 border-t border-forest/12">
          {qualitySteps.map((item, idx) => (
            <Reveal
              key={item.step}
              delay={idx * 0.05}
              className="space-y-1.5 sm:space-y-2"
            >
              <span className="text-[11px] sm:text-xs font-mono text-burgundy block">
                {item.step}
              </span>
              <h3 className="font-serif text-lg sm:text-2xl text-forest">{item.title}</h3>
              <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed">
                {item.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
