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

export function QualityAssuranceSection() {
  return (
    <section className="bg-ivory text-charcoal py-24 lg:py-32 border-b border-forest/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Left Column */}
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-turmeric-deep">
              Quality, Hygiene &amp; Credentials
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-forest leading-[1.1]">
              Documented Purity.{" "}
              <span className="italic text-turmeric-deep">
                Verifiable Lot Credentials.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
              International buyers require clear technical evidence before
              committing to bulk supply. We provide evaluation samples,
              lot-specific third-party Certificates of Analysis, and verifiable
              Indian export registrations through our compliance centre.
            </p>

            {/* US Regulatory & Credential Clarity Box */}
            <div className="border-l-2 border-turmeric bg-ivory-warm/70 p-5 space-y-2">
              <div className="flex items-center gap-2 text-forest font-medium text-xs uppercase tracking-[0.12em]">
                <FileCheck2 className="w-4 h-4 text-turmeric-deep shrink-0" />
                <span>Global Compliance &amp; Document Verification</span>
              </div>
              <p className="text-xs text-charcoal-muted leading-relaxed">
                Access applicable company registrations, export licences, and
                technical specification sheets—structured to support international
                import requirements including US FDA/FSVP, EU MRLs, and ASTA/ESA
                cleanliness limits.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/quality"
                className="inline-flex items-center gap-2 bg-forest text-ivory px-6 py-3.5 text-xs uppercase tracking-[0.14em] font-semibold hover:bg-forest-deep transition-colors"
              >
                <span>Open Compliance Centre</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/sample-request"
                className="inline-flex items-center gap-2 border border-forest/35 text-forest px-6 py-3.5 text-xs uppercase tracking-[0.14em] font-semibold hover:border-forest transition-colors"
              >
                <span>Request Evaluation Sample</span>
              </Link>
            </div>
          </Reveal>

          {/* Right 4 Custom Technical Schematic Blocks */}
          <div className="lg:col-span-7 divide-y divide-forest/15 border-t border-b border-forest/15">
            {qualityPillars.map((pillar, idx) => (
              <Reveal
                key={pillar.code}
                delay={idx * 0.08}
                className="py-8 sm:py-9 flex items-start gap-6"
              >
                <QualitySchematic index={idx} />
                <div className="space-y-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-turmeric-deep font-medium block">
                    {pillar.code}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-forest">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-charcoal-muted leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              </Reveal>
            ))}

            {/* Testing Parameters Matrix */}
            <div className="py-8 grid grid-cols-2 sm:grid-cols-3 gap-y-4 gap-x-6 text-xs">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-gold-muted">
                  Chemical Screening
                </p>
                <p className="text-forest font-medium mt-1">
                  Pesticide MRLs &amp; Heavy Metals
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-gold-muted">
                  Mycotoxin &amp; Dye
                </p>
                <p className="text-forest font-medium mt-1">
                  Aflatoxins (B1/B2/G1/G2) &amp; Sudan Dyes
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-gold-muted">
                  Microbiology
                </p>
                <p className="text-forest font-medium mt-1">
                  Salmonella, E. coli, TPC, Yeast &amp; Mold
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
