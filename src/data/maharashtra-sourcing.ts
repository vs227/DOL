export interface MaharashtraSourcingHub {
  id: string;
  name: string;
  district: string;
  role: string;
  note: string;
  /** Exact d3.geoMercator projected coordinates on 800x880 canvas */
  coords: { x: number; y: number };
  /** Offset from marker to label anchor in Maharashtra-zoomed coordinates */
  labelOffset: { dx: number; dy: number };
  textAnchor: "start" | "end" | "middle";
  hasLeaderLine?: boolean;
}

export const maharashtraSourcingHubs: MaharashtraSourcingHub[] = [
  {
    id: "nashik",
    name: "Nashik",
    district: "Nashik District",
    role: "Primary Growing & Export Belt",
    note: "Core sourcing region for Nashik Red and Pink onions, covering seasonal New Crop and Garwa Onion arrivals.",
    coords: { x: 174.2, y: 514.1 },
    labelOffset: { dx: -14, dy: 4 },
    textAnchor: "end",
    hasLeaderLine: true,
  },
  {
    id: "pimpalgaon",
    name: "Pimpalgaon Baswant",
    district: "Nashik District",
    role: "Wholesale Onion Market",
    note: "Established trading centre supporting size-graded bulk supply and container load preparation.",
    coords: { x: 179.2, y: 509.6 },
    labelOffset: { dx: -4, dy: -20 },
    textAnchor: "middle",
    hasLeaderLine: true,
  },
  {
    id: "lasalgaon",
    name: "Lasalgaon",
    district: "Nashik District",
    role: "Major Agricultural Market",
    note: "Key agricultural mandi hub for export-quality red and pink onion lots across 25mm+ to 55mm+ bulb sizes.",
    coords: { x: 185.2, y: 510.1 },
    labelOffset: { dx: 16, dy: -3 },
    textAnchor: "start",
    hasLeaderLine: true,
  },
  {
    id: "ahilyanagar",
    name: "Ahilyanagar (Ahmednagar)",
    district: "Ahilyanagar District",
    role: "Seasonal Production Belt",
    note: "Complementary Maharashtra growing belt supporting seasonal crop continuity across red and pink varieties.",
    coords: { x: 198.2, y: 538.1 },
    labelOffset: { dx: 12, dy: 3 },
    textAnchor: "start",
  },
  {
    id: "pune",
    name: "Pune",
    district: "Pune District",
    role: "Sourcing & Transit Corridor",
    note: "Regional sourcing belt connected directly along western freight corridors to Nhava Sheva port.",
    coords: { x: 175.9, y: 553.3 },
    labelOffset: { dx: -12, dy: 5 },
    textAnchor: "end",
  },
];

export const maharashtraExportPort = {
  name: "Nhava Sheva (JNPT)",
  coords: { x: 153.2, y: 541.9 },
};
