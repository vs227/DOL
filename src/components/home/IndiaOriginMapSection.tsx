"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import { indiaOriginRegions } from "@/data/india-origins";
import indiaStatesData from "@/data/india-states-paths.json";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

export function IndiaOriginMapSection() {
  const [selectedId, setSelectedId] = useState<string>(indiaOriginRegions[0].id);
  const activeRegion =
    indiaOriginRegions.find((r) => r.id === selectedId) ?? indiaOriginRegions[0];

  return (
    <section className="bg-ivory-light text-charcoal py-24 lg:py-32 border-b border-forest/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-forest/12">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-turmeric-deep mb-3">
              Agricultural Geography
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-forest">
              Regional Spice Belts{" "}
              <span className="italic text-turmeric-deep">Across India.</span>
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm text-charcoal-muted leading-relaxed">
            Explore India&apos;s primary spice-producing states and botanical
            terroirs. Regions shown represent established agricultural belts and
            potential sourcing zones for order-based procurement.
          </p>
        </Reveal>

        {/* Interactive 4K Vector Map + Active State Dossier */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-12 items-center">
          {/* Left High-Precision Cartographic Map of India */}
          <div className="lg:col-span-6 relative">
            <div className="relative bg-ivory border border-forest/15 p-5 sm:p-7 shadow-[0_20px_50px_rgba(20,45,37,0.05)]">
              {/* Map Header & Legend */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-4 border-b border-forest/10 text-[10px] font-mono uppercase tracking-[0.14em] text-charcoal-muted">
                <div className="flex flex-wrap items-center gap-5">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-turmeric ring-4 ring-turmeric/20" />
                    Primary Turmeric Belt
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-forest ring-4 ring-forest/15" />
                    Regional Spice Hub
                  </span>
                </div>
                <span className="text-forest/60">Mercator Projection</span>
              </div>

              {/* 4K-Crisp Vector Map of All Indian States */}
              <svg
                viewBox={`0 0 ${indiaStatesData.width} ${indiaStatesData.height}`}
                className="w-full h-auto max-h-[560px] select-none"
                role="img"
                aria-label="Cartographic map of Indian spice producing states and sourcing hubs"
              >
                {/* Subtle Coordinate Graticule */}
                <g stroke="rgba(20,45,37,0.06)" strokeWidth="0.8">
                  <line x1="160" y1="0" x2="160" y2="880" />
                  <line x1="320" y1="0" x2="320" y2="880" />
                  <line x1="480" y1="0" x2="480" y2="880" />
                  <line x1="640" y1="0" x2="640" y2="880" />
                  <line x1="0" y1="176" x2="800" y2="176" />
                  <line x1="0" y1="352" x2="800" y2="352" />
                  <line x1="0" y1="528" x2="800" y2="528" />
                  <line x1="0" y1="704" x2="800" y2="704" />
                </g>

                {/* All 35 State Polygons */}
                <g>
                  {indiaStatesData.states.map((st) => {
                    const matchedRegion = indiaOriginRegions.find((r) =>
                      r.mapStateNames.includes(st.name)
                    );
                    const isActiveState =
                      matchedRegion?.id === activeRegion.id;
                    const isSpiceState = Boolean(matchedRegion);

                    return (
                      <path
                        key={st.name}
                        d={st.d}
                        onMouseEnter={() => {
                          if (matchedRegion) setSelectedId(matchedRegion.id);
                        }}
                        onClick={() => {
                          if (matchedRegion) setSelectedId(matchedRegion.id);
                        }}
                        fill={
                          isActiveState
                            ? matchedRegion?.isPrimaryTurmericBelt
                              ? "rgba(195, 139, 35, 0.24)"
                              : "rgba(20, 45, 37, 0.16)"
                            : isSpiceState
                            ? "#EAE3D2"
                            : "#F3EFE5"
                        }
                        stroke={
                          isActiveState
                            ? matchedRegion?.isPrimaryTurmericBelt
                              ? "#9E6E16"
                              : "#142D25"
                            : "rgba(20, 45, 37, 0.28)"
                        }
                        strokeWidth={isActiveState ? "1.6" : "0.75"}
                        strokeLinejoin="round"
                        className={cn(
                          "transition-colors duration-200",
                          isSpiceState && "cursor-pointer hover:opacity-85"
                        )}
                      />
                    );
                  })}
                </g>

                {/* Exact Lat/Lon Projected City Pins */}
                {indiaOriginRegions.map((region) => {
                  const isActive = region.id === activeRegion.id;
                  const isLeft = region.labelSide === "left";
                  const pinColor = region.isPrimaryTurmericBelt
                    ? "#C38B23"
                    : "#142D25";

                  return (
                    <g
                      key={region.id}
                      transform={`translate(${region.coords.x}, ${region.coords.y})`}
                      onMouseEnter={() => setSelectedId(region.id)}
                      onClick={() => setSelectedId(region.id)}
                      className="cursor-pointer"
                    >
                      {isActive && (
                        <circle
                          r="18"
                          fill="none"
                          stroke={pinColor}
                          strokeWidth="1.6"
                          opacity="0.7"
                        />
                      )}
                      <circle
                        r={isActive ? "8.5" : "5.5"}
                        fill={pinColor}
                        stroke="#FAF8F3"
                        strokeWidth="2"
                      />
                      {/* Clean Label Pill Backing for 4K Legibility */}
                      <text
                        x={isLeft ? "-16" : "16"}
                        y="4.5"
                        textAnchor={isLeft ? "end" : "start"}
                        fontSize="14.5"
                        fontFamily="var(--font-mono)"
                        fontWeight={isActive ? "700" : "500"}
                        fill={isActive ? "#142D25" : "#4A4F4A"}
                        stroke="#FAF8F3"
                        strokeWidth="3.5"
                        paintOrder="stroke"
                      >
                        {region.hubCity}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Right State Selector & Dossier */}
          <div className="lg:col-span-6 space-y-6">
            {/* State Selector Buttons */}
            <div className="flex flex-wrap gap-2">
              {indiaOriginRegions.map((region) => {
                const isActive = region.id === activeRegion.id;
                return (
                  <button
                    key={region.id}
                    type="button"
                    onClick={() => setSelectedId(region.id)}
                    className={cn(
                      "px-3.5 py-2 text-[11px] font-mono uppercase tracking-[0.08em] border transition-colors cursor-pointer",
                      isActive
                        ? "bg-forest text-ivory border-forest font-semibold"
                        : "bg-ivory text-charcoal/80 border-forest/20 hover:border-forest hover:text-forest"
                    )}
                  >
                    {region.state}
                  </button>
                );
              })}
            </div>

            {/* Active Region Detail Panel */}
            <div className="bg-ivory border border-forest/15 p-7 sm:p-8 space-y-5">
              <div className="flex items-start justify-between gap-4 border-b border-forest/12 pb-5">
                <div>
                  <div className="flex items-center gap-2 text-turmeric-deep font-mono text-[10px] uppercase tracking-[0.16em]">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{activeRegion.state}</span>
                  </div>
                  <h3 className="font-serif text-3xl text-forest mt-1">
                    {activeRegion.regionName}
                  </h3>
                </div>
                {activeRegion.isPrimaryTurmericBelt && (
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] bg-turmeric/15 text-turmeric-deep border border-turmeric/35 px-2.5 py-1 shrink-0">
                    Turmeric Belt
                  </span>
                )}
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-charcoal-muted mb-2">
                  Associated Spices
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeRegion.spices.map((spice) => (
                    <span
                      key={spice}
                      className="text-xs text-forest border border-forest/20 px-3 py-1 bg-ivory-light"
                    >
                      {spice}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 pt-2 text-sm">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-gold-muted">
                    Agro-Climatic Profile
                  </p>
                  <p className="text-charcoal/85 mt-1">
                    {activeRegion.climateProfile}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-gold-muted">
                    Procurement Characteristics
                  </p>
                  <p className="text-charcoal-muted mt-1 leading-relaxed">
                    {activeRegion.agriculturalNote}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-forest/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-[11px] text-charcoal-muted">
                  *Sourcing subject to seasonal harvest &amp; partner lot
                  qualification.
                </p>
                <Link
                  href="/sourcing"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-semibold text-forest hover:text-turmeric-deep transition-colors shrink-0"
                >
                  <span>Full Origin Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Atmospheric Kerala Landscape Strip */}
            <div className="relative h-32 w-full overflow-hidden border border-forest/15">
              <Image
                src="/images/india-origin-landscape.jpg"
                alt="Misty spice plantation hills in Southern India Western Ghats"
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/45 to-transparent flex items-center px-6">
                <p className="font-serif text-lg italic text-ivory max-w-sm">
                  &ldquo;Authentic agricultural origin paired with disciplined
                  post-harvest laboratory verification.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
