import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { brandConfig } from "@/config/brand";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Commercial terms and website conditions for ${brandConfig.legalName}.`,
};

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory-light text-charcoal">
      <Navbar forceSolid />
      <main className="flex-1 pt-28 pb-20">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-8">
          <div className="space-y-2 pb-6 border-b border-forest/15">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-burgundy">
              Legal
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl text-forest">
              Terms &amp; Conditions
            </h1>
          </div>

          <div className="space-y-6 text-sm text-charcoal-muted leading-relaxed">
            <section className="space-y-2">
              <h2 className="font-serif text-2xl text-forest">
                1. Indicative Product Information
              </h2>
              <p>
                All onion varieties, size grades, packing configurations, and crop descriptions displayed on this website are indicative only. Fresh agricultural produce is subject to seasonal availability, prevailing market conditions, and buyer confirmation.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-serif text-2xl text-forest">
                2. Quotations &amp; Trade Terms
              </h2>
              <p>
                Export pricing is provided on request. Any commercial transaction under FOB, CFR, or CIF terms is governed by the final written proforma invoice, sales contract, and applicable Indian and destination-country export regulations.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-serif text-2xl text-forest">
                3. B2B Wholesale Trade
              </h2>
              <p>
                This website is intended for commercial importers, wholesale traders, distributors, and bulk agricultural buyers. Content on this site does not constitute a binding offer to sell.
              </p>
            </section>
          </div>

          <div className="pt-4">
            <Link
              href="/"
              className="font-mono text-xs uppercase tracking-[0.14em] text-forest hover:text-burgundy transition-colors"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
