export interface SpicePortfolioItem {
  id: string;
  slug: string;
  name: string;
  botanicalName: string;
  hsCode: string;
  origin: string;
  forms: string[];
  keySpecs: { label: string; value: string }[];
  description: string;
  image: string;
  isFlagship?: boolean;
}

export const spicePortfolioItems: SpicePortfolioItem[] = [
  {
    id: "turmeric",
    slug: "turmeric",
    name: "Turmeric",
    botanicalName: "Curcuma longa",
    hsCode: "0910.30",
    origin: "Erode, Salem, Sangli & Alleppey Belt",
    forms: ["Whole Fingers", "Single/Double Polished", "Ground Powder", "Custom Mesh"],
    keySpecs: [
      { label: "Target Curcumin", value: "4.0% / 4.5%+ (Batch COA)" },
      { label: "Moisture", value: "≤ 10.0% Max" },
      { label: "Mesh Options", value: "40 – 100 Mesh" },
    ],
    description:
      "Flagship Indian turmeric sourced from established growing belts, available as whole cured rhizomes or custom-milled powder calibrated to buyer curcumin and colour targets.",
    image: "/images/turmeric-flagship.jpg",
    isFlagship: true,
  },
  {
    id: "red-chilli",
    slug: "red-chilli",
    name: "Red Chilli",
    botanicalName: "Capsicum annuum",
    hsCode: "0904.21",
    origin: "Guntur (AP) & Byadgi (Karnataka)",
    forms: ["Whole (Stemless/With Stem)", "Crushed Flakes", "Ground Powder"],
    keySpecs: [
      { label: "ASTA Colour", value: "40 – 120+ ASTA (Grade Dependent)" },
      { label: "Pungency", value: "15,000 – 75,000 SHU" },
      { label: "Moisture", value: "≤ 11.0% Max" },
    ],
    description:
      "Dual-origin Indian red chillies pairing high-colour Byadgi lots with high-heat Guntur varieties for industrial sauces, oleoresin extraction, and seasoning blends.",
    image: "/images/spice-chilli.jpg",
  },
  {
    id: "black-pepper",
    slug: "black-pepper",
    name: "Black Pepper",
    botanicalName: "Piper nigrum",
    hsCode: "0904.11",
    origin: "Malabar & Idukki, Kerala",
    forms: ["Whole Berry (TGSEB / MG1)", "Cracked / Coarse", "Fine Ground"],
    keySpecs: [
      { label: "Bulk Density", value: "500 – 580+ g/L" },
      { label: "Piperine", value: "4.0% – 5.5% Target" },
      { label: "Volatile Oil", value: "≥ 2.0% v/w" },
    ],
    description:
      "Bold Malabar black peppercorns machine-cleaned and graded by density, delivering consistent piperine bite and essential oil aroma for meat, snack, and sauce processors.",
    image: "/images/spice-pepper.jpg",
  },
  {
    id: "cumin",
    slug: "cumin",
    name: "Cumin & Coriander",
    botanicalName: "Cuminum cyminum · Coriandrum sativum",
    hsCode: "0909.31 / 0909.21",
    origin: "Unjha (Gujarat) & Ramganj Mandi (Rajasthan)",
    forms: ["Sortex Machine-Cleaned", "Whole Seed", "Ground Powder"],
    keySpecs: [
      { label: "Purity Grades", value: "99.0% / 99.5% Sortex" },
      { label: "Volatile Oil", value: "2.0% – 3.5% Target" },
      { label: "Moisture", value: "≤ 9.0% Max" },
    ],
    description:
      "Aromatic seed spices procured from India's premier auction centres, processed through colour-sorting and gravity-separation lines to meet strict US import cleanliness limits.",
    image: "/images/spice-cumin.jpg",
  },
  {
    id: "cardamom",
    slug: "green-cardamom",
    name: "Cardamom & Cloves",
    botanicalName: "Elettaria cardamomum · Syzygium aromaticum",
    hsCode: "0908.31",
    origin: "Idukki Cardamom Hills & Western Ghats",
    forms: ["Bold Whole Pods (7mm–8mm+)", "Seeds", "Ground"],
    keySpecs: [
      { label: "Pod Size", value: "6.5mm / 7mm / 8mm Bold" },
      { label: "Volatile Oil", value: "≥ 4.0% v/w" },
      { label: "Moisture", value: "≤ 10.5% Max" },
    ],
    description:
      "Vibrant green Idukki cardamom and aromatic whole cloves selected for high essential-oil retention in beverage, bakery, confectionery, and chai/extract formulations.",
    image: "/images/spice-cardamom.jpg",
  },
];

export const qualityPillars = [
  {
    code: "Product Purity",
    title: "Botanical Purity & Grading",
    detail:
      "Strict foreign-matter control, size grading, and target active-compound calibration (curcumin, ASTA colour, piperine, volatile oil) tailored to buyer specifications.",
  },
  {
    code: "Contaminant Screening",
    title: "Residue & Contaminant Limits",
    detail:
      "Pre-shipment lot screening for pesticide residues (MRL), heavy metals, aflatoxins, synthetic dyes, and microbiological compliance prior to export release.",
  },
  {
    code: "Hygienic Integrity",
    title: "Moisture-Barrier Packaging",
    detail:
      "Food-grade multi-wall kraft, laminated PP, and FIBC bulk formats with sealed moisture liners and tamper-evident lot identification.",
  },
  {
    code: "Batch Traceability",
    title: "Lot COA & Export Credentials",
    detail:
      "Every commercial shipment is accompanied by a lot-specific Certificate of Analysis, phytosanitary documentation, and verifiable export registrations.",
  },
];

export const supplyChainStages = [
  {
    step: "Specification",
    title: "Target Spec Alignment",
    subtitle: "Chemistry, Mesh & Moisture Profile",
    description:
      "Confirm target curcumin, ASTA colour, SHU pungency, particle mesh size, microbiological limits, and destination port requirements.",
  },
  {
    step: "Origin Selection",
    title: "Regional Harvest Selection",
    subtitle: "Single-Origin & Commercial Lots",
    description:
      "Select optimal seasonal lots from India's premier spice belts—Erode, Alleppey, Sangli, Guntur, Unjha, and Malabar—matched to your grade.",
  },
  {
    step: "Grading & Milling",
    title: "Cleaning, Grading & Sizing",
    subtitle: "Whole, Crushed & Ground Formats",
    description:
      "Material is colour-sorted, metal-checked, and milled to uniform particle size with optional steam treatment per buyer requirement.",
  },
  {
    step: "Batch Verification",
    title: "Pre-Shipment Lot COA",
    subtitle: "Independent Assay & Compliance",
    description:
      "Composite lot samples are verified for active compounds, moisture, residues, and microbiology before container stuffing.",
  },
  {
    step: "Export Dispatch",
    title: "Export Packaging & Freight",
    subtitle: "FCL / Palletized LCL & Global Customs",
    description:
      "Packed in moisture-barrier export bags with full lot stenciling, phytosanitary certificates, and commercial documentation for smooth customs clearance at international ports.",
  },
];

export const industrySegments = [
  {
    sector: "Beverage & Functional",
    name: "Food & Beverage Manufacturers",
    detail: "Consistent colour, flavour, and microbial compliance for ready-to-eat meals, functional beverages, and golden-milk/botanical lines.",
  },
  {
    sector: "Seasoning & Blends",
    name: "Seasoning & Spice Blenders",
    detail: "Calibrated mesh sizes (40–100 mesh), low-moisture lots, and uniform bulk density engineered for high-speed industrial blending.",
  },
  {
    sector: "Bulk Wholesale",
    name: "Bulk Spice Wholesalers & Importers",
    detail: "Full-container (20ft/40ft FCL) and consolidated palletized supply with reliable Incoterms (FOB, CIF, CFR) and transparent lot documentation.",
  },
  {
    sector: "Food Processing",
    name: "Industrial Food Processors & Sauces",
    detail: "High-ASTA chilli, high-piperine black pepper, and high-curcumin turmeric for condiments, marinades, meat processing, and snacks.",
  },
];

export const packagingFormats = [
  {
    format: "25 kg / 50 lb Multi-Wall Kraft Paper Bags",
    liner: "Food-grade HDPE/LDPE inner moisture barrier liner",
    useCase: "Ideal for international food manufacturers, ground spices & seasoning plants",
  },
  {
    format: "25 kg / 50 kg Laminated PP Woven Sacks",
    liner: "Heat-sealed inner poly liner with tamper-evident stitching",
    useCase: "Whole rhizomes, cumin, coriander, peppercorns & bulk wholesale",
  },
  {
    format: "500 kg – 1,000 kg FIBC Jumbo Totes",
    liner: "Food-grade baffle or tubular bags with top spout & bottom discharge",
    useCase: "High-volume industrial food processors & automated hoppers",
  },
  {
    format: "Private Label / Neutral Export Stenciling",
    liner: "Lot number, harvest origin, net/gross weight & HS code marking",
    useCase: "Distributor-ready palletized & slip-sheeted container loading",
  },
];
