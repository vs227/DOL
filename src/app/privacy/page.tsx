import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { brandConfig } from "@/config/brand";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for B2B commercial enquiries submitted to ${brandConfig.legalName}.`,
};

export default function PrivacyPolicyPage() {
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
              Privacy Policy
            </h1>
          </div>

          <div className="space-y-6 text-sm text-charcoal-muted leading-relaxed">
            <section className="space-y-2">
              <h2 className="font-serif text-2xl text-forest">
                1. Commercial Enquiry Information
              </h2>
              <p>
                {brandConfig.legalName} collects business contact details and product requirements solely when you voluntarily send an enquiry by email, WhatsApp, or telephone.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-serif text-2xl text-forest">
                2. Use of Information
              </h2>
              <p>
                Information shared with us (such as your name, company name, country, contact details, required onion grade, size, and packing requirements) is used exclusively to respond to commercial enquiries, prepare export quotations, and coordinate trade communication.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-serif text-2xl text-forest">
                3. Data Sharing
              </h2>
              <p>
                We do not sell or rent buyer contact information to third parties. Information may only be shared where necessary for freight forwarding, port clearance, or export documentation agreed between buyer and supplier.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-serif text-2xl text-forest">
                4. Contact
              </h2>
              <p>
                For questions regarding your enquiry data, contact{" "}
                <a
                  href={`mailto:${brandConfig.contact.tradeEmail}`}
                  className="text-burgundy underline"
                >
                  {brandConfig.contact.tradeEmail}
                </a>
                .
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
