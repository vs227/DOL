/**
 * Centralized Brand & Commercial Identity Configuration
 * ----------------------------------------------------
 * All brand names, taglines, verified contact details,
 * and SEO metadata are managed from this single source.
 */

export interface BrandConfig {
  name: string;
  monogram: string;
  legalName: string;
  tagline: string;
  editorialDescriptor: string;
  contact: {
    tradeEmail: string;
    phoneDisplay: string;
    phoneHref: string;
    whatsappDisplay: string;
    whatsappHref: string;
    headquartersCity: string;
    headquartersState: string;
    headquartersCountry: string;
    businessHours: string;
  };
  commercial: {
    businessModel: string;
    primaryExportMarket: string;
    flagshipProduct: string;
    incotermsSupported: readonly string[];
    exportGateway: string;
  };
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
  legalName: "Deccan Origin",
  tagline: "Indian Agricultural Supplier & Exporter",
  editorialDescriptor:
    "Indian supplier and exporter of fresh red and pink onions from Maharashtra. Bulk supply, export grading, mesh and jute bag packing as per buyer requirements.",
  contact: {
    tradeEmail: "vaishnavshinde186@gmail.com",
    phoneDisplay: "+91 9579437409",
    phoneHref: "tel:+919579437409",
    whatsappDisplay: "+91 9579437409",
    whatsappHref: "https://wa.me/919579437409",
    headquartersCity: "Wai, Satara",
    headquartersState: "Maharashtra",
    headquartersCountry: "India",
    businessHours: "Mon – Sat · 09:30 – 18:30 IST",
  },
  commercial: {
    businessModel: "Indian Agricultural Supplier & Merchant Exporter",
    primaryExportMarket: "Middle East & Asia Wholesale Markets",
    flagshipProduct: "Fresh Indian Onions (Red & Pink)",
    incotermsSupported: ["FOB", "CFR", "CIF"],
    exportGateway: "Nhava Sheva (JNPT), Maharashtra",
  },
  seo: {
    siteUrl: "https://deccanorigin.vercel.app",
    defaultTitle: "Deccan Origin | Fresh Indian Onion Supplier & Exporter",
    titleTemplate: "%s | Deccan Origin",
    defaultDescription:
      "Indian supplier and exporter of fresh red and pink onions from Maharashtra. Bulk supply, export grading, mesh and jute bag packing as per buyer requirements.",
  },
};
