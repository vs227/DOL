import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { brandConfig } from "@/config/brand";

export function AnnouncementBar() {
  if (!brandConfig.announcement.enabled) return null;

  return (
    <div className="bg-charcoal text-ivory/90 border-b border-gold/20 text-[11px] tracking-[0.06em]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-2 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <span className="shrink-0 font-mono uppercase tracking-[0.14em] text-[10px] text-gold border border-gold/35 px-2 py-0.5">
            {brandConfig.announcement.badge}
          </span>
          <p className="truncate text-ivory/85 font-light">
            {brandConfig.announcement.message}
          </p>
        </div>
        <Link
          href={brandConfig.announcement.ctaHref}
          className="hidden md:inline-flex items-center gap-1 shrink-0 text-gold hover:text-gold-light transition-colors uppercase tracking-[0.12em] font-medium"
        >
          <span>{brandConfig.announcement.ctaLabel}</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
