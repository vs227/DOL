"use client";

import { useState } from "react";
import worldMapData from "@/data/world-map-paths.json";
import {
  globalExportRegions,
  indiaOriginGateway,
  type GlobalRegionId,
} from "@/data/export-markets";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function ExportMarketsSection() {
  const [selectedRegion, setSelectedRegion] = useState<GlobalRegionId>("all");

  const activeRegionObj =
    selectedRegion === "all"
      ? null
      : globalExportRegions.find((r) => r.id === selectedRegion) ?? null;

  const highlightedCountryIds = new Set(
    activeRegionObj
      ? activeRegionObj.countryIds
      : globalExportRegions.flatMap((r) => r.countryIds)
  );

  return (
    <section
      id="export-markets"
      className="scroll-mt-20 bg-forest-deep text-ivory-light py-10 sm:py-16 lg:py-24 border-b border-ivory-light/10"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-10 space-y-6 sm:space-y-10">
        {/* Header */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6">
          <div className="space-y-2 sm:space-y-2.5 max-w-2xl">
            <h2 className="font-serif text-2xl sm:text-4xl lg:text-[2.75rem] font-normal text-ivory-light leading-tight">
              Export Markets
            </h2>
            <p className="text-[13px] sm:text-base text-ivory-light/75 leading-relaxed">
              We welcome enquiries from international importers and wholesale buyers across global markets, with shipment arrangements subject to destination regulations and commercial agreement under FOB, CFR, or CIF terms.
            </p>
          </div>
          <div className="text-left lg:text-right shrink-0">
            <span className="text-xs font-medium text-ivory-light block">
              Origin Gateway: Nhava Sheva (JNPT), India
            </span>
            <span className="text-xs text-ivory-light/60 block mt-0.5">
              Potential International Enquiry Regions
            </span>
          </div>
        </Reveal>

        {/* Regional Filter Strip */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedRegion("all")}
            className={cn(
              "px-3.5 py-1.5 text-xs font-medium transition-colors border cursor-pointer",
              selectedRegion === "all"
                ? "bg-ivory-light text-forest-deep border-ivory-light"
                : "border-ivory-light/20 text-ivory-light/80 hover:border-ivory-light/45"
            )}
          >
            Worldwide
          </button>
          {globalExportRegions.map((region) => {
            const isActive = selectedRegion === region.id;
            return (
              <button
                key={region.id}
                type="button"
                onClick={() =>
                  setSelectedRegion(isActive ? "all" : region.id)
                }
                className={cn(
                  "px-3.5 py-1.5 text-xs font-medium transition-colors border cursor-pointer",
                  isActive
                    ? "bg-burgundy text-ivory-light border-burgundy"
                    : "border-ivory-light/20 text-ivory-light/80 hover:border-ivory-light/45"
                )}
              >
                {region.name}
              </button>
            );
          })}
        </div>

        {/* Full World Map (Default Worldwide View) */}
        <div className="bg-forest/30 border border-ivory-light/12 p-3 sm:p-6 space-y-5">
          <svg
            viewBox={`0 0 ${worldMapData.width} ${worldMapData.height}`}
            className="w-full h-auto select-none"
            role="img"
            aria-label="Global export map showing India as origin and potential international onion import regions across Asia, Middle East, Africa, Europe, North America, South America, and Oceania"
          >
            {/* All World Countries (India uses official composite boundaries) */}
            <g>
              {worldMapData.countries.map((country, idx) => {
                const isIndia = country.id === "356";
                const isHighlighted = country.id
                  ? highlightedCountryIds.has(country.id)
                  : false;
                return (
                  <path
                    key={country.id ?? `c-${idx}`}
                    d={country.d}
                    fill={
                      isIndia
                        ? "#963B50"
                        : isHighlighted
                        ? "rgba(246, 243, 236, 0.22)"
                        : "rgba(246, 243, 236, 0.09)"
                    }
                    stroke={
                      isIndia
                        ? "#F6F3EC"
                        : isHighlighted
                        ? "rgba(246, 243, 236, 0.35)"
                        : "rgba(246, 243, 236, 0.14)"
                    }
                    strokeWidth={isIndia ? "0.8" : "0.35"}
                    className="transition-colors duration-300"
                  />
                );
              })}
            </g>

            {/* Illustrative Trade Corridors Across All 7 Regions */}
            {globalExportRegions.map((region) => {
              const isRegionVisible =
                selectedRegion === "all" || selectedRegion === region.id;
              const isSpotlight = selectedRegion === region.id;
              const mx =
                (indiaOriginGateway.coords.x + region.targetCoords.x) / 2 +
                region.ctrlOffset.dx;
              const my =
                (indiaOriginGateway.coords.y + region.targetCoords.y) / 2 +
                region.ctrlOffset.dy;
              const pathD = `M ${indiaOriginGateway.coords.x} ${indiaOriginGateway.coords.y} Q ${mx} ${my} ${region.targetCoords.x} ${region.targetCoords.y}`;

              return (
                <g
                  key={region.id}
                  onClick={() =>
                    setSelectedRegion(isSpotlight ? "all" : region.id)
                  }
                  className="cursor-pointer"
                  opacity={isRegionVisible ? 1 : 0.2}
                >
                  <path
                    d={pathD}
                    fill="none"
                    stroke={isSpotlight ? "#F6F3EC" : "rgba(246, 243, 236, 0.52)"}
                    strokeWidth={isSpotlight ? "1.6" : "1.0"}
                    strokeDasharray="4 4"
                  >
                    <animate
                      attributeName="stroke-dashoffset"
                      from="24"
                      to="0"
                      dur="2.8s"
                      repeatCount="indefinite"
                    />
                  </path>

                  <circle
                    cx={region.targetCoords.x}
                    cy={region.targetCoords.y}
                    r={isSpotlight ? "5" : "3.6"}
                    fill={isSpotlight ? "#F6F3EC" : "#963B50"}
                    stroke="#0E1F19"
                    strokeWidth="1.2"
                  />

                  <text
                    x={region.targetCoords.x + region.labelOffset.dx}
                    y={region.targetCoords.y + region.labelOffset.dy}
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight={isSpotlight ? "700" : "500"}
                    fill="#F6F3EC"
                    stroke="#0E1F19"
                    strokeWidth="2.5"
                    paintOrder="stroke"
                  >
                    {region.name}
                  </text>
                </g>
              );
            })}

            {/* India Origin Marker */}
            <g>
              <circle
                cx={indiaOriginGateway.coords.x}
                cy={indiaOriginGateway.coords.y}
                r="8"
                fill="none"
                stroke="#F6F3EC"
                strokeWidth="1"
                opacity="0.65"
              />
              <circle
                cx={indiaOriginGateway.coords.x}
                cy={indiaOriginGateway.coords.y}
                r="4.5"
                fill="#F6F3EC"
                stroke="#0E1F19"
                strokeWidth="1.2"
              />
              <text
                x={indiaOriginGateway.coords.x}
                y={indiaOriginGateway.coords.y + 16}
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="700"
                fill="#F6F3EC"
                stroke="#0E1F19"
                strokeWidth="2.5"
                paintOrder="stroke"
              >
                India
              </text>
            </g>
          </svg>

          {/* Active Region Summary Bar */}
          <div className="pt-3 border-t border-ivory-light/12 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <div>
              <span className="font-semibold text-ivory-light">
                {activeRegionObj
                  ? `${activeRegionObj.name}: ${activeRegionObj.markets}`
                  : "Global Enquiry Scope: Asia, Middle East, Africa, Europe, North America, South America & Oceania"}
              </span>
              <p className="text-ivory-light/65 mt-0.5">
                {activeRegionObj
                  ? activeRegionObj.notes
                  : "Illustrative trade corridors from India. All export arrangements are subject to destination import regulations, seasonal availability, and commercial agreement."}
              </p>
            </div>
            <span className="font-mono text-[11px] text-ivory-light/70 shrink-0">
              FOB · CFR · CIF
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
