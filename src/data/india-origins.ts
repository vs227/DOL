export interface IndiaOriginRegion {
  id: string;
  state: string;
  /** Exact state name(s) in india-states-paths.json for polygon highlighting */
  mapStateNames: string[];
  regionName: string;
  hubCity: string;
  spices: string[];
  climateProfile: string;
  agriculturalNote: string;
  isPrimaryTurmericBelt?: boolean;
  /** Exact d3.geoMercator projected coordinates on 800x880 canvas */
  coords: { x: number; y: number };
  labelSide?: "left" | "right";
}

export const indiaOriginRegions: IndiaOriginRegion[] = [
  {
    id: "tamil-nadu",
    state: "Tamil Nadu",
    mapStateNames: ["Tamil Nadu"],
    regionName: "Erode & Salem Belt",
    hubCity: "Erode",
    spices: ["Turmeric (Erode / Salem)", "Black Pepper", "Coriander"],
    climateProfile: "Tropical semi-arid with Cauvery basin alluvial soils",
    agriculturalNote:
      "Renowned for vibrant golden-yellow cured turmeric fingers with reliable milling yield and 3.5%–4.5%+ target curcumin potential.",
    isPrimaryTurmericBelt: true,
    coords: { x: 274.0, y: 739.9 },
    labelSide: "right",
  },
  {
    id: "kerala",
    state: "Kerala",
    mapStateNames: ["Kerala"],
    regionName: "Alleppey, Malabar & Idukki",
    hubCity: "Alleppey",
    spices: ["Alleppey Turmeric", "Malabar Black Pepper", "Green Cardamom", "Dry Ginger"],
    climateProfile: "Humid tropical monsoon, Western Ghats laterite soils",
    agriculturalNote:
      "Alleppey Finger Turmeric is prized internationally for deep amber pigment and high curcuminoid potential; Malabar is the historic home of bold black pepper.",
    isPrimaryTurmericBelt: true,
    coords: { x: 239.4, y: 786.8 },
    labelSide: "left",
  },
  {
    id: "maharashtra",
    state: "Maharashtra",
    mapStateNames: ["Maharashtra"],
    regionName: "Sangli & Marathwada",
    hubCity: "Sangli",
    spices: ["Sangli / Rajapuri Turmeric", "Red Chilli"],
    climateProfile: "Deccan plateau black cotton soil, dry curing season",
    agriculturalNote:
      "One of India's largest commercial turmeric trading hubs, producing bold rhizomes suited for both whole export and industrial grinding.",
    isPrimaryTurmericBelt: true,
    coords: { x: 195.4, y: 597.3 },
    labelSide: "left",
  },
  {
    id: "andhra-telangana",
    state: "Andhra Pradesh & Telangana",
    mapStateNames: ["Andhra Pradesh", "Telangana"],
    regionName: "Guntur, Nizamabad & Warangal",
    hubCity: "Guntur",
    spices: ["Guntur Red Chilli", "Nizamabad Turmeric"],
    climateProfile: "Warm dry summers, fertile deltaic & red loamy soils",
    agriculturalNote:
      "Guntur leads global red chilli trade across diverse SHU heat grades; Nizamabad supplies high-volume commercial turmeric.",
    coords: { x: 342.2, y: 611.6 },
    labelSide: "right",
  },
  {
    id: "karnataka",
    state: "Karnataka",
    mapStateNames: ["Karnataka"],
    regionName: "Byadgi & Malnad",
    hubCity: "Byadgi",
    spices: ["Byadgi Red Chilli", "Black Pepper", "Cardamom"],
    climateProfile: "Sub-humid plateau & Western Ghats transitional belt",
    agriculturalNote:
      "Byadgi chillies are sought by food processors for deep natural crimson ASTA colour with moderate pungency.",
    coords: { x: 218.2, y: 654.0 },
    labelSide: "left",
  },
  {
    id: "gujarat",
    state: "Gujarat",
    mapStateNames: ["Gujarat"],
    regionName: "Unjha & Saurashtra",
    hubCity: "Unjha",
    spices: ["Cumin Seeds", "Fennel", "Fenugreek", "Mustard"],
    climateProfile: "Arid to semi-arid winter cropping with low harvest humidity",
    agriculturalNote:
      "Unjha is India's premier seed-spice auction and Sortex cleaning hub, supplying high-purity cumin and fennel for global export.",
    coords: { x: 140.5, y: 411.4 },
    labelSide: "left",
  },
  {
    id: "rajasthan",
    state: "Rajasthan",
    mapStateNames: ["Rajasthan"],
    regionName: "Ramganj Mandi & Nagaur",
    hubCity: "Ramganj Mandi",
    spices: ["Coriander Seeds", "Cumin", "Fenugreek"],
    climateProfile: "Dry continental winter, low-moisture harvest window",
    agriculturalNote:
      "Produces aromatic, bright-seeded coriander and fenugreek with naturally low moisture content ideal for long-haul sea freight.",
    coords: { x: 229.5, y: 388.2 },
    labelSide: "right",
  },
  {
    id: "meghalaya",
    state: "Meghalaya",
    mapStateNames: ["Meghalaya"],
    regionName: "Jaintia Hills (Lakadong)",
    hubCity: "Lakadong",
    spices: ["Lakadong High-Curcumin Turmeric", "Nadia Ginger"],
    climateProfile: "High-rainfall subtropical hills, mineral-rich forest soil",
    agriculturalNote:
      "Specialty origin known for exceptionally high-curcumin Lakadong turmeric (subject to seasonal crop availability and lot confirmation).",
    isPrimaryTurmericBelt: true,
    coords: { x: 639.0, y: 373.5 },
    labelSide: "left",
  },
];
