import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, MessageSquare } from "lucide-react";
import { brandConfig } from "@/config/brand";
import { navigationConfig } from "@/config/navigation";
import { HashLink } from "@/components/ui/HashLink";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="bg-forest-deep text-ivory-light border-t border-forest/20">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-7 sm:gap-10 pb-7 sm:pb-10 border-b border-ivory-light/10">
          {/* Brand Identity */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src="/images/golden-leaf-badge.png"
                alt={`${brandConfig.name} Logo`}
                width={40}
                height={40}
                className="w-10 h-10 object-contain"
              />
              <div>
                <span className="font-serif text-lg tracking-[0.14em] uppercase text-ivory-light font-semibold block leading-none">
                  {brandConfig.name}
                </span>
                <p className="text-[11px] text-ivory-light/70 tracking-[0.12em] uppercase mt-1">
                  {brandConfig.tagline}
                </p>
              </div>
            </div>
            <p className="text-xs text-ivory-light/65 leading-relaxed max-w-sm">
              Supplier and merchant exporter of fresh Indian red and pink onions sourced from Maharashtra for wholesale importers and distributors.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-light/50 mb-4">
              Navigation
            </p>
            <ul className="space-y-2.5 text-xs">
              {navigationConfig.footerLinks.map((link) => (
                <li key={link.href}>
                  <HashLink
                    href={link.href}
                    className="text-ivory-light/75 hover:text-ivory-light transition-colors"
                  >
                    {link.label}
                  </HashLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Contact Details */}
          <div className="md:col-span-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-light/50 mb-4">
              Export Desk
            </p>
            <div className="space-y-3 text-xs text-ivory-light/75">
              <a
                href={`mailto:${brandConfig.contact.tradeEmail}`}
                className="flex items-center gap-2.5 hover:text-ivory-light transition-colors break-all"
              >
                <Mail className="w-3.5 h-3.5 text-burgundy-soft shrink-0" />
                <span>{brandConfig.contact.tradeEmail}</span>
              </a>
              <a
                href={brandConfig.contact.phoneHref}
                className="flex items-center gap-2.5 hover:text-ivory-light transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-burgundy-soft shrink-0" />
                <span>{brandConfig.contact.phoneDisplay}</span>
              </a>
              <a
                href={brandConfig.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-ivory-light transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5 text-burgundy-soft shrink-0" />
                <span>WhatsApp: {brandConfig.contact.whatsappDisplay}</span>
              </a>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-burgundy-soft shrink-0 mt-0.5" />
                <span>
                  {brandConfig.contact.headquartersCity},{" "}
                  {brandConfig.contact.headquartersState},{" "}
                  {brandConfig.contact.headquartersCountry}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-ivory-light/55">
          <p className="leading-relaxed">
            © {currentYear} {brandConfig.legalName}. B2B Wholesale Export. All grades, sizes, and seasonal availability are indicative and subject to buyer confirmation.
          </p>
          <div className="flex items-center gap-5 shrink-0">
            {navigationConfig.legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-ivory-light transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
