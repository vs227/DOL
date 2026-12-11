export interface NavLinkItem {
  label: string;
  href: string;
  description?: string;
}

export interface MegaMenuCategory {
  title: string;
  description: string;
  href: string;
  image: string;
  items: NavLinkItem[];
}

export interface NavigationConfig {
  primary: NavLinkItem[];
  megaMenu: {
    featuredTitle: string;
    featuredSubtitle: string;
    featuredHref: string;
    featuredImage: string;
    categories: MegaMenuCategory[];
  };
  footerColumns: {
    title: string;
    links: NavLinkItem[];
  }[];
}

export const navigationConfig: NavigationConfig = {
  primary: [
    { label: "Flagship Turmeric", href: "/turmeric" },
    { label: "Quality & Compliance", href: "/quality" },
    { label: "Sourcing & Origins", href: "/sourcing" },
    { label: "Global Trade", href: "/global-trade" },
    { label: "About", href: "/about" },
  ],
  megaMenu: {
    featuredTitle: "Flagship Indian Turmeric",
    featuredSubtitle:
      "Whole cured fingers & custom-milled powder targeting 4.0% and 4.5%+ curcumin with third-party COA verification.",
    featuredHref: "/turmeric",
    featuredImage: "/images/turmeric-flagship.jpg",
    categories: [
      {
        title: "Rhizomes & Ground Roots",
        description: "High-curcumin turmeric and aromatic ginger grades",
        href: "/products?category=rhizomes",
        image: "/images/turmeric-flagship.jpg",
        items: [
          { label: "Turmeric (Whole & Powder)", href: "/turmeric" },
          { label: "Dry Ginger (Whole & Ground)", href: "/products/ginger" },
        ],
      },
      {
        title: "Chillies & Peppercorns",
        description: "Calibrated heat, ASTA colour & volatile oil profiles",
        href: "/products?category=chillies-pepper",
        image: "/images/spice-chilli.jpg",
        items: [
          { label: "Red Chilli (Guntur & Byadgi)", href: "/products/red-chilli" },
          { label: "Malabar Black Pepper", href: "/products/black-pepper" },
          { label: "White Pepper", href: "/products/white-pepper" },
        ],
      },
      {
        title: "Seed Spices & Aromatics",
        description: "Machine-cleaned seeds, pods & bark for industrial blends",
        href: "/products?category=seeds-aromatics",
        image: "/images/spice-cumin.jpg",
        items: [
          { label: "Unjha Cumin Seeds", href: "/products/cumin" },
          { label: "Coriander Seeds", href: "/products/coriander" },
          { label: "Green & Black Cardamom", href: "/products/green-cardamom" },
          { label: "Fennel, Fenugreek & Mustard", href: "/products" },
        ],
      },
      {
        title: "Product Forms & Custom",
        description: "Tailored mesh sizes, steam sterilization & bulk formats",
        href: "/packaging",
        image: "/images/spice-cardamom.jpg",
        items: [
          { label: "Whole & Machine-Cleaned", href: "/products?form=whole" },
          { label: "Ground & Micro-Milled", href: "/products?form=ground" },
          { label: "Crushed & Granulated", href: "/products?form=crushed" },
          { label: "View All 18+ Spices", href: "/products" },
        ],
      },
    ],
  },
  footerColumns: [
    {
      title: "Portfolio",
      links: [
        { label: "Flagship Turmeric", href: "/turmeric" },
        { label: "All Spices Catalogue", href: "/products" },
        { label: "Product Categories", href: "/categories" },
        { label: "Packaging & Customization", href: "/packaging" },
        { label: "Request a Sample", href: "/sample-request" },
      ],
    },
    {
      title: "Sourcing & Quality",
      links: [
        { label: "Quality & Food Safety", href: "/quality" },
        { label: "Indian Sourcing Origins", href: "/sourcing" },
        { label: "Global Trade & Logistics", href: "/global-trade" },
        { label: "Industries Served", href: "/industries" },
        { label: "Resources & Guides", href: "/resources" },
      ],
    },
    {
      title: "Company & Trade",
      links: [
        { label: "About Us", href: "/about" },
        { label: "Request a Quotation (RFQ)", href: "/rfq" },
        { label: "Frequently Asked Questions", href: "/faq" },
        { label: "Contact Trade Desk", href: "/contact" },
      ],
    },
  ],
};
