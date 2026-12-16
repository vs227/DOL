/**
 * Central Agricultural Product Configuration
 * ------------------------------------------
 * Extensible product catalog, specifications, trade grades, and packing options.
 * Structured so additional produce categories (e.g. potatoes, garlic) can be
 * added without redesigning page components.
 */

export type ProductCategoryId = "onions" | "potatoes" | "garlic";

export interface ProductVariety {
  id: string;
  name: string;
  tradeTerms: string;
  description: string;
  image: string;
  alt: string;
  highlights: string[];
}

export interface ProductSpecificationRow {
  label: string;
  value: string;
}

export interface MarketGradeConfig {
  id: string;
  gradeName: string;
  size: string;
  packing: string;
  notes?: string;
}

export interface AgriculturalProductConfig {
  id: ProductCategoryId;
  active: boolean;
  name: string;
  sectionHeading: string;
  sectionDescription: string;
  varieties: ProductVariety[];
  specifications: ProductSpecificationRow[];
  specificationNote: string;
  gradesSectionHeading: string;
  marketGrades: MarketGradeConfig[];
  marketGradesNote: string;
  sizeOptions: string[];
  bagWeightOptions: string[];
  packingMaterialOptions: string[];
}

export const productsConfig: Record<"onions", AgriculturalProductConfig> &
  Partial<Record<ProductCategoryId, AgriculturalProductConfig>> = {
  onions: {
    id: "onions",
    active: true,
    name: "Fresh Indian Onions",
    sectionHeading: "Our Onions",
    sectionDescription:
      "Fresh Indian onions supplied in different sizes, grades and packing configurations according to market requirements.",
    varieties: [
      {
        id: "nashik-red",
        name: "Nashik Red Onion",
        tradeTerms: "Garwa Onion · New Crop",
        description:
          "Deep red outer skin with firm, pungent bulbs suitable for Middle East and Asian wholesale markets. Graded by diameter and packed for containerised export.",
        image: "/images/red-onion.jpg",
        alt: "Fresh Indian Nashik Red Onions (Garwa variety) with deep purplish-red papery skin",
        highlights: [
          "Export Quality Onion",
          "Size Grading: 25mm+ to 55mm+",
          "Mesh Bag / Jute Bag Packing",
        ],
      },
      {
        id: "fresh-pink",
        name: "Fresh Pink Onion",
        tradeTerms: "Export Quality · Size Graded",
        description:
          "Light rose-pink skin with balanced pungency and uniform bulb shape, supplied across seasonal crop windows as per destination market preference.",
        image: "/images/pink-onion.jpg",
        alt: "Fresh Indian Pink Onions with light rose-pink dry papery skin",
        highlights: [
          "Export Quality Onion",
          "Regular Dubai & Gulf Super Grades",
          "Bulk Supply / Container Load",
        ],
      },
    ],
    specifications: [
      { label: "Product", value: "Fresh Indian Onion" },
      { label: "Variety", value: "Red Onion / Pink Onion" },
      { label: "Origin", value: "Maharashtra, India" },
      { label: "Crop", value: "Seasonal availability" },
      {
        label: "Size",
        value: "25mm+, 35mm+, 40mm+, 45mm+, 50mm+, 55mm+",
      },
      { label: "Quality", value: "Export Quality" },
      { label: "Packing", value: "Mesh Bags / Jute Bags" },
      { label: "Bag Weight", value: "As per buyer requirements" },
      { label: "Supply", value: "Bulk / Container Load" },
      { label: "Price", value: "On Request" },
      { label: "Trade Terms", value: "FOB / CFR / CIF" },
    ],
    specificationNote:
      "All specifications are indicative and subject to availability and buyer confirmation.",
    gradesSectionHeading: "Onion Grades & Packing",
    marketGrades: [
      {
        id: "regular-dubai",
        gradeName: "Regular Dubai",
        size: "As per requirement",
        packing: "20 kg Mesh Bag",
      },
      {
        id: "gulf-super",
        gradeName: "Gulf Super",
        size: "As per requirement",
        packing: "20 kg Mesh Bag",
      },
      {
        id: "vietnam",
        gradeName: "Vietnam",
        size: "25mm+",
        packing: "10 kg Mesh Bag",
      },
      {
        id: "sri-lanka",
        gradeName: "Sri Lanka",
        size: "40mm+",
        packing: "25 kg Jute Bag",
      },
      {
        id: "malaysia",
        gradeName: "Malaysia",
        size: "45mm+",
        packing: "9 kg Mesh Bag",
      },
    ],
    marketGradesNote:
      "Other sizes, grades and packing options can be arranged as per buyer requirements, subject to availability.",
    sizeOptions: ["25mm+", "35mm+", "40mm+", "45mm+", "50mm+", "55mm+", "As per requirement"],
    bagWeightOptions: ["5 kg", "9 kg", "10 kg", "20 kg", "25 kg", "Other sizes on request"],
    packingMaterialOptions: ["Mesh Bag Packing", "Jute Bag Packing"],
  },
};

export const activeOnionConfig = productsConfig.onions;
