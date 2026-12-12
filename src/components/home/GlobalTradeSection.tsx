"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import worldMapData from "@/data/world-map-paths.json";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

interface TradeCorridor {
  id: string;
  region: string;
  ports: string;
  incoterms: string;
  targetPort: { x: number; y: number };
  /** Smooth SVG quadratic Bezier control point so arcs never clip map edges */
  ctrlOffset: { dx: number; dy: number };
  targetCountryIds: string[];
}

const indiaHub = worldMapData.ports.india;

const corridors: TradeCorridor[] = [
  {
    id: "us-east-gulf",
    region: "North America · East & Gulf",
    ports: "Newark / NY, Savannah & Houston",
    incoterms: "FOB · CIF · CFR",
    targetPort: worldMapData.ports.usEast,
    ctrlOffset: { dx: 0, dy: -65 },
    targetCountryIds: ["840", "124"],
  },
  {
    id: "us-west",
    region: "North America · West Coast",
    ports: "Los Angeles, Long Beach & Oakland",
    incoterms: "FOB · CIF · CFR",
    targetPort: worldMapData.ports.usWest,
    ctrlOffset: { dx: -20, dy: -95 },
    targetCountryIds: ["840"],
  },
  {
    id: "europe-uk",
    region: "Europe & United Kingdom",
    ports: "Rotterdam, Hamburg & Felixstowe",
    incoterms: "FOB · CIF · CFR",
    targetPort: worldMapData.ports.euNorth,
    ctrlOffset: { dx: 15, dy: -55 },
    targetCountryIds: ["528", "276", "826", "250", "056", "724", "380"],
  },
  {
    id: "mena-apac",
    region: "Middle East & Asia-Pacific",
    ports: "Jebel Ali, Singapore & Tokyo",
    incoterms: "FOB · CIF · CFR",
    targetPort: { x: 643, y: 215 }, // Jebel Ali / Gulf gateway
    ctrlOffset: { dx: 0, dy: -28 },
    targetCountryIds: ["784", "682", "702", "392", "036"],
  },
];

export function GlobalTradeSection() {
  const [activeId, setActiveId] = useState<string>(corridors[0].id);
  const activeCorridor =
    corridors.find((c) => c.id === activeId) ?? corridors[0];
  const indiaFeature = worldMapData.countries.find((c) => c.id === "356");

  return (
    <section className="bg-[#181A18] text-ivory py-20 lg:py-28">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Clean Editorial Header */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-ivory/10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold mb-2.5">
              Global Supply
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-ivory">
              From India to the World.
            </h2>
            <p className="text-sm text-ivory/70 mt-3 max-w-xl">
              Bulk spice supply for international markets, with shipment arrangements tailored to buyer requirements.
            </p>
          </div>
          <div className="shrink-0 text-right">
            <span className="text-xs text-gold font-mono block">
              Bulk shipments · FOB / CFR / CIF
            </span>
            <span className="text-[11px] text-ivory/50">
              Destination-specific requirements
            </span>
          </div>
        </Reveal>

        {/* Simplified Interactive Split: Hoverable Corridor List + Clean Vector Atlas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-10 items-center">
          {/* Left Hoverable Corridor List */}
          <div className="lg:col-span-4 divide-y divide-ivory/10 border-t border-b border-ivory/10">
            {corridors.map((corridor) => {
              const isActive = corridor.id === activeCorridor.id;
              return (
                <button
                  key={corridor.id}
                  type="button"
                  onMouseEnter={() => setActiveId(corridor.id)}
                  onFocus={() => setActiveId(corridor.id)}
                  onClick={() => setActiveId(corridor.id)}
                  className={cn(
                    "w-full text-left py-5 px-3 transition-all duration-300 cursor-pointer flex items-center justify-between gap-4 group",
                    isActive ? "bg-ivory/[0.04]" : "hover:bg-ivory/[0.02]"
                  )}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={cn(
                          "w-1.5 h-1.5 rounded-full transition-colors",
                          isActive ? "bg-turmeric" : "bg-ivory/25"
                        )}
                      />
                      <h3
                        className={cn(
                          "font-serif text-xl sm:text-2xl transition-colors",
                          isActive
                            ? "text-ivory"
                            : "text-ivory/65 group-hover:text-ivory"
                        )}
                      >
                        {corridor.region}
                      </h3>
                    </div>
                    <p className="text-xs text-ivory/60 pl-4">
                      {corridor.ports}
                    </p>
                  </div>
                  <span
                    className={cn(
                      "font-mono text-[10px] uppercase tracking-[0.12em] shrink-0 transition-colors",
                      isActive ? "text-gold" : "text-ivory/35"
                    )}
                  >
                    {corridor.incoterms}
                  </span>
                </button>
              );
            })}
            <div className="py-4 px-3 text-[11px] text-ivory/45">
              Indian Gateways: Nhava Sheva (JNPT) · Mundra · Cochin. Hover a
              corridor or port to preview route.
            </div>
          </div>

          {/* Right Uncluttered Natural Earth Vector Atlas */}
          <div className="lg:col-span-8">
            <svg
              viewBox={`0 0 ${worldMapData.width} ${worldMapData.height}`}
              className="w-full h-auto select-none"
              role="img"
              aria-label="Interactive global spice export corridor map from India"
            >
              {/* Subtle Continent Landmasses (No heavy outer box) */}
              <g>
                {worldMapData.countries.map((country, idx) => {
                  const cid = country.id ?? `c-${idx}`;
                  if (cid === "356") return null;
                  const isTarget =
                    activeCorridor.targetCountryIds.includes(cid);
                  return (
                    <path
                      key={cid}
                      d={country.d}
                      fill={isTarget ? "#2B312A" : "#222522"}
                      stroke={
                        isTarget
                          ? "rgba(185,154,96,0.48)"
                          : "rgba(245,241,232,0.08)"
                      }
                      strokeWidth={isTarget ? "0.75" : "0.4"}
                      className="transition-colors duration-300"
                    />
                  );
                })}
              </g>

              {/* Official Full India Boundary Rendered On Top (Complete J&K + Ladakh) */}
              {indiaFeature && (
                <path
                  d={indiaFeature.d}
                  fill="#1D4437"
                  stroke="#C38B23"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
              )}

              {/* Smooth Quadratic Bezier Trade Arcs */}
              {corridors.map((corridor) => {
                const isActive = corridor.id === activeCorridor.id;
                const midX =
                  (indiaHub.x + corridor.targetPort.x) / 2 +
                  corridor.ctrlOffset.dx;
                const midY =
                  Math.min(indiaHub.y, corridor.targetPort.y) +
                  corridor.ctrlOffset.dy;
                const arcPath = `M ${indiaHub.x} ${indiaHub.y} Q ${midX} ${midY} ${corridor.targetPort.x} ${corridor.targetPort.y}`;

                return (
                  <g
                    key={corridor.id}
                    onMouseEnter={() => setActiveId(corridor.id)}
                    className="cursor-pointer"
                  >
                    <path
                      d={arcPath}
                      fill="none"
                      stroke={
                        isActive ? "#C38B23" : "rgba(185,154,96,0.22)"
                      }
                      strokeWidth={isActive ? "2" : "0.9"}
                      strokeDasharray={isActive ? "5 4" : "2 4"}
                      className="transition-all duration-300"
                    />
                    {/* Invisible wider hit-target for easy hover */}
                    <circle
                      cx={corridor.targetPort.x}
                      cy={corridor.targetPort.y}
                      r="14"
                      fill="transparent"
                    />
                    <circle
                      cx={corridor.targetPort.x}
                      cy={corridor.targetPort.y}
                      r={isActive ? "5" : "3.2"}
                      fill={isActive ? "#D2B987" : "#8F7443"}
                      stroke="#181A18"
                      strokeWidth="1.4"
                      className="transition-all duration-300"
                    />
                    {isActive && (
                      <circle
                        cx={corridor.targetPort.x}
                        cy={corridor.targetPort.y}
                        r="11"
                        fill="none"
                        stroke="#D2B987"
                        strokeWidth="1"
                        opacity="0.55"
                      />
                    )}
                  </g>
                );
              })}

              {/* India Gateway Node */}
              <circle
                cx={indiaHub.x}
                cy={indiaHub.y}
                r="5.5"
                fill="#C38B23"
                stroke="#181A18"
                strokeWidth="1.5"
              />
              <circle
                cx={indiaHub.x}
                cy={indiaHub.y}
                r="11.5"
                fill="none"
                stroke="#C38B23"
                strokeWidth="1"
                opacity="0.65"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
