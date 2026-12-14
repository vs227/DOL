/**
 * Centralized Configurable Brand & Company Identity System
 * ---------------------------------------------------------
 * All brand names, taglines, legal entity details, contact endpoints,
 * and commercial metadata are defined here so the entire application
 * can be rebranded from a single configuration source (and overridden
 * via the Administration Panel in Phase 4/5).
 */

export interface BrandConfig {
  /** Primary display brand name */
  name: string;
  /** Short monogram / mark text for compact headers & favicons */
  monogram: string;
  /** Legal entity name (configurable once finalized) */
  legalName: string;
  /** Primary corporate positioning tagline */
  tagline: string;
  /** Editorial sub-tagline for metadata & hero */
  editorialDescriptor: string;
  /** Announcement bar message */
  announcement: {
    enabled: boolean;
    badge: string;
    message: string;
    ctaLabel: string;
    ctaHref: string;
  };
  /** Contact & trade desk details */
  contact: {
    tradeEmail: string;
    qualityEmail: string;
    phoneDisplay: string;
    phoneHref: string;
    whatsappDisplay: string;
    headquartersCity: string;
    headquartersCountry: string;
    registeredAddress: string;
    businessHours: string;
  };
  /** Commercial & regulatory positioning */
  commercial: {
    businessModel: string;
    primaryExportMarket: string;
    flagshipProduct: string;
    incotermsSupported: readonly string[];
    defaultCurrency: string;
  };
  /** SEO & domain defaults */
  seo: {
    siteUrl: string;
    defaultTitle: string;
    titleTemplate: string;
    defaultDescription: string;
  };
}

export const brandConfig: BrandConfig = {
  name: "DECCAN ORIGIN",
  monogram: "DO",
  legalName: "Deccan Origin Spice Exports Pvt. Ltd.",
  tagline: "Indian Bulk Spice Supplier & Exporter",
  editorialDescriptor:
    "Own-brand Indian bulk spices—whole, ground, and custom-milled—supplied to specification for international importers, distributors, and food manufacturers.",
  announcement: {
    enabled: false,
    badge: "GLOBAL B2B",
    message:
      "Flagship Alleppey & Erode Turmeric (4.0%–4.5%+ Target Curcumin) — Bulk Container & Palletized Enquiries Open",
    ctaLabel: "Request Specification & Quote",
    ctaHref: "/rfq",
  },
  contact: {
    tradeEmail: "vaishnavshinde186@gmail.com",
    qualityEmail: "vaishnavshinde186@gmail.com",
    phoneDisplay: "+91 9579437409",
    phoneHref: "tel:+919579437409",
    whatsappDisplay: "+91 9579437409",
    headquartersCity: "Wai, Satara",
    headquartersCountry: "India",
    registeredAddress:
      "Commercial Trade Desk, Pune, Maharashtra, India (Full Registered Address Configurable)",
    businessHours: "Mon – Sat · 09:30 – 18:30 IST (US Trade Desk Overlap Available)",
  },
  commercial: {
    businessModel: "Indian Bulk Spice Supplier & Exporter",
    primaryExportMarket: "Global International Markets",
    flagshipProduct: "Indian Turmeric (Whole & Ground)",
    incotermsSupported: ["FOB", "CIF", "CFR", "DDP (Select Ports)"],
    defaultCurrency: "USD",
  },
  seo: {
    siteUrl: "https://www.deccanoriginspices.com",
    defaultTitle: "Deccan Origin | Indian Bulk Spice Supplier & Global Exporter",
    titleTemplate: "%s | Deccan Origin — Indian Bulk Spices",
    defaultDescription:
      "Indian own-brand bulk spice supplier and exporter delivering turmeric (4% & 4.5%+ target curcumin), red chilli, cumin, black pepper, and whole or ground spices to international food businesses and importers worldwide.",
  },
};
