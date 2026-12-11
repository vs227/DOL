"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const turmericGrades = [
  {
    id: "curcumin-45",
    label: "4.5%+ High-Curcumin",
    origin: "Alleppey / Selected Erode & Lakadong Lots",
    curcumin: "4.5%+ Target (HPLC / Spectrophotometric)",
    moisture: "≤ 10.0% Max",
    mesh: "60 – 100 Mesh (Custom Milling) or Whole Fingers",
    colour: "Deep Amber-Orange",
    useCase:
      "Nutraceuticals, functional beverages, natural colour extraction, and clean-label food formulations worldwide.",
  },
  {
    id: "curcumin-40",
    label: "4.0% Standard Export Grade",
    origin: "Erode, Salem & Sangli Commercial Belts",
    curcumin: "4.0% Target (Lot-Verified)",
    moisture: "≤ 10.0% Max",
    mesh: "40 – 80 Mesh Powder or Single/Double Polished Whole",
    colour: "Bright Golden-Yellow",
    useCase:
      "Industrial seasoning blends, curry powders, prepared sauces, snacks, and bulk wholesale distribution.",
  },
];

export function FlagshipTurmericSection() {
  const [selectedGrade, setSelectedGrade] = useState(turmericGrades[0]);

  return (
    <section className="bg-ivory-warm text-charcoal py-24 lg:py-32 border-b border-forest/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Macro Visual */}
          <Reveal className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-forest-deep">
              <Image
                src="/images/turmeric-flagship.jpg"
                alt="Flagship Indian turmeric fingers halved to show deep golden interior beside fine turmeric powder"
                fill
                sizes="(max-width: 1024px) 100vw, 680px"
                className="object-cover"
              />
              <div className="absolute top-5 left-5 bg-forest-deep/90 text-ivory px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] border border-gold/40">
                Flagship Focus · Curcuma longa
              </div>
            </div>
          </Reveal>

          {/* Right Editorial Spec Switcher */}
          <Reveal delay={0.1} className="lg:col-span-6 space-y-7">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-turmeric-deep mb-3">
                Flagship Botanical · Curcuma longa
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-forest leading-[1.1]">
                Whole Fingers &amp; Custom-Milled Powder,{" "}
                <span className="italic text-turmeric-deep">
                  Calibrated by Curcumin.
                </span>
              </h2>
              <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed mt-4">
                Turmeric is our commercial cornerstone. We procure single-origin
                and blended harvest lots across Erode, Sangli, and Alleppey
                belts to meet buyer curcumin, colour, and microbiology targets.
              </p>
            </div>

            {/* Grade Selector Tabs */}
            <div className="flex flex-wrap gap-2 border-b border-forest/15 pb-4">
              {turmericGrades.map((grade) => {
                const active = grade.id === selectedGrade.id;
                return (
                  <button
                    key={grade.id}
                    type="button"
                    onClick={() => setSelectedGrade(grade)}
                    className={cn(
                      "px-4 py-2.5 text-xs uppercase tracking-[0.12em] font-semibold border transition-colors cursor-pointer",
                      active
                        ? "bg-forest text-ivory border-forest"
                        : "bg-transparent text-forest border-forest/25 hover:border-forest"
                    )}
                  >
                    {grade.label}
                  </button>
                );
              })}
            </div>

            {/* Active Grade Specification Matrix */}
            <div className="space-y-3 text-sm">
              <div className="flex justify-between gap-4 py-2 border-b border-forest/10">
                <span className="text-charcoal-muted">Primary Origin</span>
                <span className="font-medium text-forest text-right">
                  {selectedGrade.origin}
                </span>
              </div>
              <div className="flex justify-between gap-4 py-2 border-b border-forest/10">
                <span className="text-charcoal-muted">Target Curcumin</span>
                <span className="font-mono text-xs text-turmeric-deep font-medium text-right">
                  {selectedGrade.curcumin}
                </span>
              </div>
              <div className="flex justify-between gap-4 py-2 border-b border-forest/10">
                <span className="text-charcoal-muted">Mesh / Form</span>
                <span className="font-mono text-xs text-forest text-right">
                  {selectedGrade.mesh}
                </span>
              </div>
              <div className="flex justify-between gap-4 py-2 border-b border-forest/10">
                <span className="text-charcoal-muted">Moisture Limit</span>
                <span className="font-mono text-xs text-forest text-right">
                  {selectedGrade.moisture}
                </span>
              </div>
              <p className="text-xs text-charcoal-muted leading-relaxed pt-2">
                <strong className="text-forest font-medium">Applications:</strong>{" "}
                {selectedGrade.useCase} All specifications remain subject to
                confirmed supplier availability and batch-specific testing.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/turmeric"
                className="inline-flex items-center gap-2 bg-forest text-ivory px-6 py-3.5 text-xs uppercase tracking-[0.14em] font-semibold hover:bg-forest-deep transition-colors"
              >
                <span>Explore Turmeric Program</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/sample-request?product=turmeric"
                className="inline-flex items-center gap-2 border border-forest/35 text-forest px-6 py-3.5 text-xs uppercase tracking-[0.14em] font-semibold hover:border-forest transition-colors"
              >
                <span>Request Turmeric Sample</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
