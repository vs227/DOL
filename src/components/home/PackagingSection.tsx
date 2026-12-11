import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { packagingFormats } from "@/data/homepage-data";
import { Reveal } from "@/components/ui/Reveal";

export function PackagingSection() {
  return (
    <section className="bg-ivory-warm text-charcoal py-24 lg:py-32 border-b border-forest/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Heading */}
          <Reveal className="lg:col-span-5 space-y-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-turmeric-deep">
              Packaging &amp; Ocean Freight
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-forest leading-[1.1]">
              Bulk Export Formats{" "}
              <span className="italic text-turmeric-deep">
                Built for Ocean Freight.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
              Moisture-barrier liners, food-grade sacks, and clear lot
              stenciling configured for container loading and international
              receiving warehouse standards.
            </p>
            <div className="pt-2">
              <Link
                href="/packaging"
                className="inline-flex items-center gap-2 bg-forest text-ivory px-6 py-3.5 text-xs uppercase tracking-[0.14em] font-semibold hover:bg-forest-deep transition-colors"
              >
                <span>Packaging &amp; Mesh Capabilities</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          {/* Right Minimal Architectural Format List */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="divide-y divide-forest/15 border-t border-b border-forest/15">
              {packagingFormats.map((item) => (
                <div
                  key={item.format}
                  className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                >
                  <div className="sm:col-span-6">
                    <h3 className="font-serif text-xl sm:text-2xl text-forest font-medium">
                      {item.format}
                    </h3>
                    <p className="text-xs text-charcoal-muted mt-1">
                      {item.useCase}
                    </p>
                  </div>
                  <div className="sm:col-span-6 sm:text-right">
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-turmeric-deep">
                      {item.liner}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-charcoal-muted font-mono">
              <span>20ft &amp; 40ft FCL · Consolidated Palletized LCL</span>
              <span>ISPM-15 Heat-Treated Pallets &amp; Slip Sheets</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
