"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { MapPin, Anchor } from "lucide-react";
import indiaStatesData from "@/data/india-states-paths.json";
import {
  maharashtraSourcingHubs,
  maharashtraExportPort,
} from "@/data/maharashtra-sourcing";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const INDIA_VIEWBOX = [0, 0, 800, 880];
const MH_VIEWBOX = [115, 445, 255, 198];

const neighborLabels = [
  { name: "ARABIAN SEA", x: 132, y: 585, italic: true },
  { name: "GUJARAT", x: 145, y: 465, italic: false },
  { name: "MADHYA PRADESH", x: 245, y: 462, italic: false },
  { name: "TELANGANA", x: 295, y: 590, italic: false },
  { name: "KARNATAKA", x: 225, y: 632, italic: false },
];

export function MaharashtraSourcingSection() {
  const [selectedHubId, setSelectedHubId] = useState<string>(
    maharashtraSourcingHubs[0].id
  );
  const [viewMode, setViewMode] = useState<"india" | "maharashtra">(
    "maharashtra"
  );
  const svgRef = useRef<SVGSVGElement>(null);
  const vbRef = useRef<{ x: number; y: number; w: number; h: number }>({
    x: MH_VIEWBOX[0],
    y: MH_VIEWBOX[1],
    w: MH_VIEWBOX[2],
    h: MH_VIEWBOX[3],
  });

  const activeHub =
    maharashtraSourcingHubs.find((h) => h.id === selectedHubId) ??
    maharashtraSourcingHubs[0];

  const isZoomed = viewMode === "maharashtra";

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const target = isZoomed ? MH_VIEWBOX : INDIA_VIEWBOX;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      vbRef.current = { x: target[0], y: target[1], w: target[2], h: target[3] };
      svg.setAttribute("viewBox", target.join(" "));
      return;
    }

    const tween = gsap.to(vbRef.current, {
      x: target[0],
      y: target[1],
      w: target[2],
      h: target[3],
      duration: 0.75,
      ease: "power3.inOut",
      onUpdate: () => {
        svg.setAttribute(
          "viewBox",
          `${vbRef.current.x.toFixed(1)} ${vbRef.current.y.toFixed(1)} ${vbRef.current.w.toFixed(1)} ${vbRef.current.h.toFixed(1)}`
        );
      },
    });

    return () => {
      tween.kill();
    };
  }, [isZoomed]);

  return (
    <section
      id="sourcing"
      className="scroll-mt-20 bg-ivory text-charcoal py-10 sm:py-16 lg:py-24 border-b border-forest/10"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-10 space-y-7 sm:space-y-10">
        {/* Header */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6">
          <div className="space-y-2 sm:space-y-2.5 max-w-xl">
            <h2 className="font-serif text-2xl sm:text-4xl lg:text-[2.75rem] font-normal text-forest leading-tight">
              Sourced from Maharashtra
            </h2>
            <p className="text-[13px] sm:text-base text-charcoal-muted leading-relaxed">
              We focus on sourcing onions from established growing regions of Maharashtra, with selection based on crop availability, quality and buyer requirements.
            </p>
          </div>

          {/* India <-> Maharashtra Transition Toggle */}
          <div className="inline-flex self-start lg:self-auto border border-forest/20 bg-ivory-light text-xs font-medium">
            <button
              type="button"
              onClick={() => setViewMode("india")}
              className={cn(
                "px-3.5 py-2 transition-colors cursor-pointer",
                viewMode === "india"
                  ? "bg-forest text-ivory-light"
                  : "text-charcoal-muted hover:text-forest"
              )}
            >
              Complete India View
            </button>
            <button
              type="button"
              onClick={() => setViewMode("maharashtra")}
              className={cn(
                "px-3.5 py-2 transition-colors cursor-pointer",
                viewMode === "maharashtra"
                  ? "bg-forest text-ivory-light"
                  : "text-charcoal-muted hover:text-forest"
              )}
            >
              Maharashtra Sourcing Belt
            </button>
          </div>
        </Reveal>

        {/* Map + Harvest Context */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Refined Cartographic Atlas */}
          <Reveal className="lg:col-span-7 bg-ivory-light border border-forest/12 p-4 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-charcoal-muted">
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-burgundy" />
                  Onion Sourcing Hub
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-forest" />
                  Nhava Sheva Port
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-4 border-t border-dashed border-burgundy/70" />
                  Export Corridor
                </span>
              </div>
              <span className="text-[11px] text-charcoal-muted">
                {isZoomed
                  ? "Nashik · Pune · Ahilyanagar (Double-click for India)"
                  : "Official India Boundaries (Double-click for Maharashtra)"}
              </span>
            </div>

            <div className="relative overflow-hidden bg-[#E5ECE9] border border-forest/10">
              <svg
                ref={svgRef}
                viewBox={MH_VIEWBOX.join(" ")}
                onDoubleClick={() =>
                  setViewMode(isZoomed ? "india" : "maharashtra")
                }
                className="w-full h-auto max-h-[460px] select-none"
                role="img"
                aria-label="Official map of India and Maharashtra onion-growing regions including Nashik, Lasalgaon, Pimpalgaon Baswant, Ahilyanagar, and Pune"
              >
                <defs>
                  <radialGradient id="mhGlow" cx="35%" cy="48%" r="48%">
                    <stop offset="0%" stopColor="#EFE3D2" />
                    <stop offset="100%" stopColor="#DFD3BE" />
                  </radialGradient>
                  <pattern
                    id="geoGrid"
                    width="40"
                    height="40"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 40 0 L 0 0 0 40"
                      fill="none"
                      stroke="rgba(21,45,36,0.05)"
                      strokeWidth="0.6"
                    />
                  </pattern>
                </defs>

                {/* Subtle Coordinate Graticule */}
                <rect x="0" y="0" width="800" height="880" fill="url(#geoGrid)" />

                {/* All 36 Indian States & UTs */}
                <g>
                  {indiaStatesData.states.map((st) => {
                    const isMaharashtra = st.name === "Maharashtra";
                    return (
                      <path
                        key={st.name}
                        d={st.d}
                        onClick={() => {
                          if (isMaharashtra && !isZoomed) {
                            setViewMode("maharashtra");
                          }
                        }}
                        fill={isMaharashtra ? "url(#mhGlow)" : "#F4F0E7"}
                        stroke={
                          isMaharashtra
                            ? "#152D24"
                            : "rgba(21, 45, 36, 0.24)"
                        }
                        strokeWidth={
                          isMaharashtra
                            ? isZoomed
                              ? "0.85"
                              : "1.25"
                            : isZoomed
                            ? "0.35"
                            : "0.55"
                        }
                        strokeLinejoin="round"
                        className={cn(
                          "transition-colors duration-200",
                          isMaharashtra &&
                            !isZoomed &&
                            "cursor-pointer hover:brightness-95"
                        )}
                      />
                    );
                  })}
                </g>

                {/* Composite Official National Boundary Outline */}
                <path
                  d={indiaStatesData.outline}
                  fill="none"
                  stroke="#152D24"
                  strokeWidth={isZoomed ? "0.55" : "0.95"}
                  strokeLinejoin="round"
                  pointerEvents="none"
                />

                {/* Subtle Regional Geographic Watermarks in Zoomed View */}
                {isZoomed && (
                  <g pointerEvents="none">
                    {neighborLabels.map((lbl) => (
                      <text
                        key={lbl.name}
                        x={lbl.x}
                        y={lbl.y}
                        textAnchor="middle"
                        fontSize="4.6"
                        letterSpacing="1.1"
                        fontStyle={lbl.italic ? "italic" : "normal"}
                        fill="rgba(21, 45, 36, 0.34)"
                      >
                        {lbl.name}
                      </text>
                    ))}
                  </g>
                )}

                {/* Subtle Dashed Freight Corridors to Nhava Sheva Port */}
                {isZoomed && (
                  <g pointerEvents="none">
                    {maharashtraSourcingHubs.map((hub) => {
                      const isActive = hub.id === activeHub.id;
                      const mx =
                        (hub.coords.x + maharashtraExportPort.coords.x) / 2 - 4;
                      const my =
                        (hub.coords.y + maharashtraExportPort.coords.y) / 2 - 3;
                      return (
                        <path
                          key={`route-${hub.id}`}
                          d={`M ${hub.coords.x} ${hub.coords.y} Q ${mx} ${my} ${maharashtraExportPort.coords.x} ${maharashtraExportPort.coords.y}`}
                          fill="none"
                          stroke={
                            isActive
                              ? "#7A263A"
                              : "rgba(122, 38, 58, 0.24)"
                          }
                          strokeWidth={isActive ? "0.85" : "0.45"}
                          strokeDasharray="2 1.8"
                        />
                      );
                    })}
                  </g>
                )}

                {/* Nhava Sheva Export Gateway Marker */}
                <g
                  transform={`translate(${maharashtraExportPort.coords.x}, ${maharashtraExportPort.coords.y})`}
                >
                  <rect
                    x={isZoomed ? -2.2 : -4}
                    y={isZoomed ? -2.2 : -4}
                    width={isZoomed ? 4.4 : 8}
                    height={isZoomed ? 4.4 : 8}
                    rx={isZoomed ? 0.6 : 1}
                    fill="#152D24"
                    stroke="#FAF8F4"
                    strokeWidth={isZoomed ? 0.7 : 1.4}
                  />
                  {isZoomed && (
                    <text
                      x={-5}
                      y={11}
                      textAnchor="end"
                      fontSize="5.4"
                      fontWeight="600"
                      fill="#152D24"
                      stroke="#E5ECE9"
                      strokeWidth="1.6"
                      paintOrder="stroke"
                    >
                      {maharashtraExportPort.name}
                    </text>
                  )}
                </g>

                {/* Maharashtra Sourcing Hubs */}
                {maharashtraSourcingHubs.map((hub) => {
                  const isActive = hub.id === activeHub.id;
                  const scale = isZoomed ? 0.44 : 0.9;
                  const lx = hub.coords.x + hub.labelOffset.dx;
                  const ly = hub.coords.y + hub.labelOffset.dy;

                  return (
                    <g
                      key={hub.id}
                      onMouseEnter={() => setSelectedHubId(hub.id)}
                      onClick={() => setSelectedHubId(hub.id)}
                      className="cursor-pointer"
                    >
                      {isZoomed && hub.hasLeaderLine && (
                        <line
                          x1={hub.coords.x}
                          y1={hub.coords.y}
                          x2={
                            lx +
                            (hub.textAnchor === "end"
                              ? 2
                              : hub.textAnchor === "start"
                              ? -2
                              : 0)
                          }
                          y2={ly - (hub.labelOffset.dy < 0 ? -2 : 2)}
                          stroke={isActive ? "#7A263A" : "rgba(21,45,36,0.42)"}
                          strokeWidth="0.55"
                        />
                      )}

                      {isActive && (
                        <circle
                          cx={hub.coords.x}
                          cy={hub.coords.y}
                          r={11 * scale}
                          fill="rgba(122, 38, 58, 0.14)"
                          stroke="#7A263A"
                          strokeWidth={1.1 * scale}
                        />
                      )}

                      <circle
                        cx={hub.coords.x}
                        cy={hub.coords.y}
                        r={(isActive ? 5.0 : 3.6) * scale}
                        fill={isActive ? "#7A263A" : "#152D24"}
                        stroke="#FAF8F4"
                        strokeWidth={1.3 * scale}
                      />

                      {isZoomed && (
                        <text
                          x={lx}
                          y={ly}
                          textAnchor={hub.textAnchor}
                          fontSize="6.2"
                          fontWeight={isActive ? "700" : "500"}
                          fill={isActive ? "#7A263A" : "#152D24"}
                          stroke="#FAF8F4"
                          strokeWidth="1.9"
                          paintOrder="stroke"
                        >
                          {hub.name}
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Hub Selection Pills */}
            <div className="flex flex-wrap gap-2">
              {maharashtraSourcingHubs.map((hub) => {
                const isActive = hub.id === activeHub.id;
                return (
                  <button
                    key={hub.id}
                    type="button"
                    onClick={() => {
                      setSelectedHubId(hub.id);
                      if (viewMode !== "maharashtra") setViewMode("maharashtra");
                    }}
                    className={cn(
                      "px-3 py-1.5 text-xs font-medium transition-colors border cursor-pointer",
                      isActive
                        ? "bg-burgundy text-ivory-light border-burgundy"
                        : "bg-ivory text-charcoal border-forest/15 hover:border-forest/40"
                    )}
                  >
                    {hub.name}
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Right: Active Hub Info + Harvest Photograph */}
          <Reveal delay={0.08} className="lg:col-span-5 space-y-6">
            <div className="relative aspect-[16/10] overflow-hidden bg-ivory-warm">
              <Image
                src="/images/maharashtra-onion-harvest.jpg"
                alt="Freshly harvested Indian red onions curing in Maharashtra farmland"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>

            <div className="space-y-3 pt-1">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 font-medium text-burgundy">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span>{activeHub.district}, Maharashtra</span>
                </span>
                <span className="inline-flex items-center gap-1 text-charcoal-muted">
                  <Anchor className="w-3.5 h-3.5 shrink-0" />
                  <span>Via Nhava Sheva</span>
                </span>
              </div>

              <h3 className="font-serif text-xl sm:text-3xl text-forest">
                {activeHub.name}
              </h3>

              <p className="text-xs font-medium text-charcoal">
                {activeHub.role}
              </p>

              <p className="text-[13px] sm:text-sm text-charcoal-muted leading-relaxed">
                {activeHub.note}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
