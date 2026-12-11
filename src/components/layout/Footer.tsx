import Link from "next/link";
import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";
import { brandConfig } from "@/config/brand";
import { navigationConfig } from "@/config/navigation";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="bg-forest-deep text-ivory border-t border-gold/25">
      {/* Upper Editorial Band */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-16 pb-12 border-b border-ivory/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold mb-3">
              International B2B Trade Desk
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-ivory leading-[1.12]">
              Specification-driven Indian spice procurement for global food
              manufacturing.
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-4">
            <Link
              href="/rfq"
              className="inline-flex items-center gap-2 bg-gold text-forest-deep px-6 py-3.5 text-xs uppercase tracking-[0.14em] font-semibold hover:bg-gold-light transition-colors"
            >
              <span>Initiate Multi-Product RFQ</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/sample-request"
              className="inline-flex items-center gap-2 border border-ivory/30 text-ivory px-6 py-3.5 text-xs uppercase tracking-[0.14em] font-medium hover:border-gold hover:text-gold transition-colors"
            >
              <span>Request Evaluation Sample</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation & Trade Desk Details */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 shrink-0 flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/golden-leaf-badge.png"
                  alt={`${brandConfig.name} Emblem`}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="font-serif text-2xl tracking-[0.14em] uppercase text-ivory font-semibold block leading-none">
                  {brandConfig.name}
                </span>
                <p className="text-[10px] text-gold tracking-[0.14em] uppercase mt-1.5">
                  {brandConfig.tagline}
                </p>
              </div>
            </div>
            <p className="text-sm text-ivory/70 leading-relaxed max-w-sm">
              {brandConfig.editorialDescriptor}
            </p>
            <div className="space-y-2.5 pt-2 text-xs text-ivory/80">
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
              <div className="flex items-start gap-2.5 text-ivory/70">
                <MapPin className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                <span>
                  {brandConfig.contact.headquartersCity},{" "}
                  {brandConfig.contact.headquartersCountry}
                </span>
              </div>
            </div>
          </div>

          {/* 3 Link Columns */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {navigationConfig.footerColumns.map((col) => (
              <div key={col.title}>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold mb-4">
                  {col.title}
                </h3>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-ivory/75 hover:text-ivory transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Legal & Commercial Accuracy Bar */}
      <div className="border-t border-ivory/10 bg-forest-deep/80">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 text-[11px] text-ivory/55">
          <p className="max-w-3xl leading-relaxed">
            © {currentYear} {brandConfig.legalName}. B2B Trade Only. All product
            specifications, target curcumin percentages, and origin availability
            are subject to confirmed supplier lot allocation, buyer technical
            agreement, and third-party Certificate of Analysis verification.
          </p>
          <div className="flex items-center gap-6 shrink-0">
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
