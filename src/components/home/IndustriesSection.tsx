import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industrySegments } from "@/data/homepage-data";
import { Reveal } from "@/components/ui/Reveal";

export function IndustriesSection() {
  return (
    <section className="bg-ivory-light text-charcoal py-24 lg:py-32 border-b border-forest/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-turmeric-deep mb-3">
              Sectors Served
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-forest leading-[1.1]">
              Built Exclusively for B2B Food &amp; Ingredient Buyers.
            </h2>
          </div>
          <Link
            href="/industries"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-semibold text-forest hover:text-turmeric-deep transition-colors shrink-0"
          >
            <span>Explore Industries Served</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>

        {/* Architectural Hairline Grid (No SaaS Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-12">
          {industrySegments.map((segment, idx) => (
            <Reveal
              key={segment.name}
              delay={idx * 0.08}
              className="border-t border-forest/20 pt-7 space-y-3"
            >
              <span className="font-mono text-[11px] text-gold-muted uppercase tracking-[0.16em]">
                {segment.sector}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-forest">
                {segment.name}
              </h3>
              <p className="text-sm text-charcoal-muted leading-relaxed">
                {segment.detail}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
