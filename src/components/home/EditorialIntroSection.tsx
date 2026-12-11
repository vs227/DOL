import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { brandConfig } from "@/config/brand";

export function EditorialIntroSection() {
  return (
    <section
      id="company-intro"
      className="bg-ivory text-charcoal py-24 lg:py-32 border-b border-forest/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Oversized Editorial Statement */}
          <Reveal className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-turmeric-deep mb-5">
              Indian Own-Brand Bulk Supply
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[3.25rem] font-normal text-forest leading-[1.12] tracking-[-0.01em]">
              Authentic Indian spices, graded to specification and exported for
              global food brands.
            </h2>
          </Reveal>

          {/* Right Buyer-Centric Commercial Clarity */}
          <Reveal
            delay={0.12}
            className="lg:col-span-5 lg:border-l lg:border-forest/15 lg:pl-10 space-y-6"
          >
            <p className="text-base text-charcoal/85 leading-relaxed">
              {brandConfig.name} supplies bulk Indian spices—whole, ground,
              crushed, and custom-milled—to food manufacturers, seasoning
              houses, and ingredient importers. Every lot is delivered under
              clear technical parameters, food-grade export packaging, and
              batch-specific verification.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-forest/12">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-gold-muted">
                  Supply Formats
                </p>
                <p className="font-serif text-xl text-forest mt-1">
                  Whole · Ground · Crushed
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-gold-muted">
                  Evaluation &amp; Trust
                </p>
                <p className="font-serif text-xl text-forest mt-1">
                  Samples &amp; Lot COA
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-semibold text-forest hover:text-turmeric-deep transition-colors group"
              >
                <span>Browse All Spices</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/quality"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-medium text-charcoal-muted hover:text-forest transition-colors"
              >
                <span>Verify Credentials</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
