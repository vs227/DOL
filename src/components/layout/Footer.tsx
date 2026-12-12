import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { brandConfig } from "@/config/brand";
import { cn } from "@/lib/utils";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="bg-forest-deep text-ivory border-t border-gold/25">
      {/* Compact Brand Header */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-8 border-b border-ivory/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/golden-leaf-badge.png"
                alt={`${brandConfig.name} Emblem`}
                className="w-10 h-10 object-contain"
              />
              <div>
                <span className="font-serif text-lg tracking-[0.14em] uppercase text-ivory font-semibold block leading-none">
                  {brandConfig.name}
                </span>
                <p className="text-[10px] text-gold tracking-[0.14em] uppercase mt-0.5">
                  {brandConfig.tagline}
                </p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-8">
            <div className="flex flex-col lg:flex-row justify-end gap-4">
              <Link
                href="/spices"
                className="text-ivory/75 hover:text-gold transition-colors text-xs uppercase tracking-[0.12em]"
              >
                Products
              </Link>
              <Link
                href="/quality"
                className="text-ivory/75 hover:text-gold transition-colors text-xs uppercase tracking-[0.12em]"
              >
                Quality
              </Link>
              <Link
                href="/sourcing"
                className="text-ivory/75 hover:text-gold transition-colors text-xs uppercase tracking-[0.12em]"
              >
                Origins
              </Link>
              <Link
                href="/global-trade"
                className="text-ivory/75 hover:text-gold transition-colors text-xs uppercase tracking-[0.12em]"
              >
                Global Trade
              </Link>
              <Link
                href="/about"
                className="text-ivory/75 hover:text-gold transition-colors text-xs uppercase tracking-[0.12em]"
              >
                About
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Information Bar */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-4 border-t border-ivory/10">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.14em] text-gold mb-2">
              Contact
            </p>
            <div className="space-y-2.5 text-ivory/70">
              <a
                href={`mailto:${brandConfig.contact.tradeEmail}`}
                className="flex items-center gap-2.5 hover:text-gold transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-gold shrink-0" />
                <span>{brandConfig.contact.tradeEmail}</span>
              </a>
              <a
                href={brandConfig.contact.phoneHref}
                className="flex items-center gap-2.5 hover:text-gold transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-gold shrink-0" />
                <span>{brandConfig.contact.phoneDisplay}</span>
              </a>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                <span>
                  {brandConfig.contact.headquartersCity}, {" "}
                  {brandConfig.contact.headquartersCountry}
                </span>
              </div>
            </div>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.14em] text-gold mb-2">
              Follow
            </p>
            {/* Social links would go here, kept minimal */}
          </div>
        </div>
      </div>

      {/* Bottom Legal & Commercial Accuracy Bar */}
      <div className="border-t border-ivory/10 bg-forest-deep/80">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-4 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3 text-[11px] text-ivory/55">
          <p className="leading-relaxed">
            © {currentYear} {brandConfig.legalName}. B2B Trade Only. All product specifications, target curcumin percentages, and origin availability are subject to confirmed supplier lot allocation, buyer technical agreement, and third-party Certificate of Analysis verification.
          </p>
          <div className="flex items-center gap-4 shrink-0">
            <Link href="/privacy" className="hover:text-ivory transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-ivory transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}