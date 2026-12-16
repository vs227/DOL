export type GlobalRegionId =
  | "all"
  | "asia"
  | "middle-east"
  | "africa"
  | "europe"
  | "north-america"
  | "south-america"
  | "oceania";

export interface GlobalRegionCorridor {
  id: Exclude<GlobalRegionId, "all">;
  name: string;
  markets: string;
  notes: string;
  /** Target hub on 1000x520 world-map-paths.json canvas */
  targetCoords: { x: number; y: number };
  ctrlOffset: { dx: number; dy: number };
  labelOffset: { dx: number; dy: number };
  countryIds: string[];
}

export const indiaOriginGateway = {
  name: "India (Nhava Sheva)",
  coords: { x: 696.8, y: 236.4 },
};

export const globalExportRegions: GlobalRegionCorridor[] = [
  {
    id: "middle-east",
    name: "Middle East",
    markets: "UAE, Oman, Qatar, Saudi Arabia, Kuwait, Bahrain",
    notes: "Regular Dubai & Gulf Super grades in 20 kg mesh bags (FOB / CFR / CIF).",
    targetCoords: { x: 646.6, y: 217.1 },
    ctrlOffset: { dx: -8, dy: -26 },
    labelOffset: { dx: -10, dy: -10 },
    countryIds: ["784", "512", "634", "682", "414", "368", "400"],
  },
  {
    id: "asia",
    name: "Asia",
    markets: "Malaysia, Vietnam, Sri Lanka, Singapore, Bangladesh",
    notes: "9 kg, 10 kg, and 25 kg mesh or jute bag configurations per destination.",
    targetCoords: { x: 778.1, y: 287.1 },
    ctrlOffset: { dx: 18, dy: 24 },
    labelOffset: { dx: 12, dy: 12 },
    countryIds: ["458", "704", "144", "050", "360", "764", "608"],
  },
  {
    id: "africa",
    name: "Africa",
    markets: "East, West & Southern African Import Hubs",
    notes: "Containerised red onion enquiries subject to seasonal availability and port requirements.",
    targetCoords: { x: 608.7, y: 309.4 },
    ctrlOffset: { dx: -15, dy: 30 },
    labelOffset: { dx: -10, dy: 14 },
    countryIds: ["404", "834", "818", "710", "566", "686"],
  },
  {
    id: "europe",
    name: "Europe",
    markets: "UK, Netherlands, Germany & Continental Ports",
    notes: "Enquiries welcomed for 45mm–55mm+ graded lots subject to phytosanitary compliance.",
    targetCoords: { x: 510.6, y: 132.0 },
    ctrlOffset: { dx: 10, dy: -65 },
    labelOffset: { dx: -8, dy: -12 },
    countryIds: ["826", "528", "276", "250", "724", "380", "056"],
  },
  {
    id: "north-america",
    name: "North America",
    markets: "United States & Canada Import Gateways",
    notes: "International wholesale enquiries subject to import regulations and transit feasibility.",
    targetCoords: { x: 313.3, y: 167.0 },
    ctrlOffset: { dx: -10, dy: -115 },
    labelOffset: { dx: -12, dy: -10 },
    countryIds: ["840", "124"],
  },
  {
    id: "south-america",
    name: "South America",
    markets: "Brazil & Regional Wholesale Markets",
    notes: "Enquiries reviewed against seasonal crop windows and containerised freight routing.",
    targetCoords: { x: 376.4, y: 372.7 },
    ctrlOffset: { dx: -30, dy: 95 },
    labelOffset: { dx: 10, dy: 12 },
    countryIds: ["076", "170", "604", "152"],
  },
  {
    id: "oceania",
    name: "Oceania",
    markets: "Australia, New Zealand & Pacific Markets",
    notes: "Enquiries subject to destination biosecurity and quarantine requirements.",
    targetCoords: { x: 892.1, y: 404.5 },
    ctrlOffset: { dx: 35, dy: 45 },
    labelOffset: { dx: 0, dy: 16 },
    countryIds: ["036", "554"],
  },
];
