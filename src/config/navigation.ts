export interface NavLinkItem {
  label: string;
  href: string;
}

export interface NavigationConfig {
  primary: NavLinkItem[];
  cta: NavLinkItem;
  footerLinks: NavLinkItem[];
  legalLinks: NavLinkItem[];
}

export const navigationConfig: NavigationConfig = {
  primary: [
    { label: "Home", href: "/#home" },
    { label: "Products", href: "/#products" },
    { label: "Quality & Packing", href: "/#quality-packing" },
    { label: "Export Markets", href: "/#export-markets" },
    { label: "About Us", href: "/#about" },
    { label: "Contact", href: "/#contact" },
  ],
  cta: {
    label: "Request a Quote",
    href: "/#enquire",
  },
  footerLinks: [
    { label: "Home", href: "/#home" },
    { label: "Products", href: "/#products" },
    { label: "Quality & Packing", href: "/#quality-packing" },
    { label: "Export Markets", href: "/#export-markets" },
    { label: "About Us", href: "/#about" },
    { label: "Request a Quote", href: "/#enquire" },
  ],
  legalLinks: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
  ],
};
