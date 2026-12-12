import Link from "next/link";
import { ArrowRight, FileCheck2 } from "lucide-react";
import { qualityPillars } from "@/data/homepage-data";
import { Reveal } from "@/components/ui/Reveal";

function QualitySchematic({ index }: { index: number }) {
  switch (index) {
    case 0:
      // Botanical Purity & Sieve/Mesh Grading Schematic
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12 shrink-0" aria-hidden="true">
          <circle cx="32" cy="32" r="28" stroke="#142D25" strokeWidth="1.1" strokeOpacity="0.25" />
          <circle cx="32" cy="32" r="19" stroke="#C38B23" strokeWidth="1.1" strokeDasharray="3 3" />
          <path d="M18 32H46M32 18V46" stroke="#142D25" strokeWidth="0.9" strokeOpacity="0.35" />
          <path d="M32 21C27.5 24.5 26.5 29 32 33.5C37.5 29 36.5 24.5 32 21Z" stroke="#C38B23" strokeWidth="1.3" />
          <circle cx="32" cy="39" r="2.2" fill="#142D25" />
        </svg>
      );
    case 1:
      // Contaminant & Residue Screening Schematic
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12 shrink-0" aria-hidden="true">
          <rect x="8" y="8" width="48" height="48" stroke="#142D25" strokeWidth="1.1" strokeOpacity="0.25" />
          <path d="M16 40L25 28L33 35L43 20L48 24" stroke="#C38B23" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="25" cy="28" r="2.2" fill="#142D25" />
          <circle cx="43" cy="20" r="2.2" fill="#C38B23" />
          <path d="M16 47H48" stroke="#142D25" strokeWidth="1" strokeOpacity="0.4" />
        </svg>
      );
    case 2:
      // Moisture-Barrier Packaging Integrity Schematic
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12 shrink-0" aria-hidden="true">
          <path d="M16 14H48L52 24V50H12V24L16 14Z" stroke="#142D25" strokeWidth="1.2" />
          <path d="M19 24H45V44H19V24Z" stroke="#C38B23" strokeWidth="1.1" strokeDasharray="3 2" />
          <path d="M12 24H52" stroke="#142D25" strokeWidth="1.1" />
          <path d="M32 29V39M27 34H37" stroke="#142D25" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    default:
      // Batch Traceability & Lot COA Schematic
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12 shrink-0" aria-hidden="true">
          <rect x="14" y="10" width="36" height="44" stroke="#142D25" strokeWidth="1.2" />
          <path d="M22 21H42M22 28H42M22 35H34" stroke="#142D25" strokeWidth="1.1" strokeOpacity="0.65" />
          <circle cx="40" cy="42" r="6" stroke="#C38B23" strokeWidth="1.3" />
          <path d="M37.5 42L39.5 44L43 40" stroke="#C38B23" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

const concisePillars = [
  {
    title: "Product Integrity",
    detail: "Spices selected against agreed quality specifications."
  },
  {
    title: "Quality Verification",
    detail: "Batch-specific testing and Certificates of Analysis, as agreed."
  },
  {
    title: "Food-Grade Packaging",
    detail: "Hygienic packaging suited to international bulk supply."
  },
  {
    title: "Export Documentation",
    detail: "Applicable documentation aligned with destination requirements."
  }
];

export function QualityAssuranceSection() {
  return (
    <section className="bg-ivory text-charcoal py-24 lg:py-32 border-b border-forest/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column */}
          <Reveal className="lg:col-span-5 space-y-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-turmeric-deep">
              Quality Assurance
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-forest leading-[1.1]">
              Quality You Can Verify.
            </h2>
            <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
              Clear product specifications, batch-level verification and documented quality requirements form the foundation of our supply approach.
            </p>

            <div className="pt-4">
              <Link
                href="/quality"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-semibold text-forest hover:text-turmeric-deep transition-colors"
              >
                <span>View Company Credentials</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          {/* Right 4 Concise Quality Pillars */}
          <div className="lg:col-span-7 divide-y divide-forest/15 border-t border-b border-forest/15">
            {concisePillars.map((pillar, idx) => (
              <Reveal
                key={pillar.title}
                delay={idx * 0.08}
                className="py-6 sm:py-8 flex items-start gap-6"
              >
                <div className="font-serif text-xl sm:text-2xl text-gold font-light shrink-0 w-8">
                  0{idx + 1}
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif text-xl sm:text-2xl text-forest">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-charcoal-muted leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
