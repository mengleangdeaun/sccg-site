export interface SubItem {
  id: string;
  name: string;
  slug: string;
  tagline?: string;
  description?: string;
  items?: string[];
}

export interface SolutionVertical {
  cat: string;
  items: string[];
}

export interface SolutionPillar {
  id: "automotive" | "building-materials" | "healthcare";
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  anchor: string;
  subItems: SubItem[];
  verticals?: SolutionVertical[]; // For Building Materials current supply taxonomy
}

export const buildingMaterialsTaxonomy: SolutionVertical[] = [
  { cat: "Heat Insulation", items: ["Glasswool", "Rockwool", "Ceramic", "Bubble Foil", "XPS Foam", "Rubber", "Heat Paint"] },
  { cat: "Sound Insulation", items: ["Acoustic Felt Board", "Acoustic Foam", "Wood Wool Panels"] },
  { cat: "Roofing Systems", items: ["Polycarbonate Sheet", "Hollow Sheet", "FRP Roofing", "Antique Roofing"] },
  { cat: "Waterproofing", items: ["Bitumen Membrane", "Waterproofing Paint", "Silicone Glue"] },
  { cat: "Geosystem", items: ["Geotextile", "Geomembrane", "Geocell", "Geogrid", "Grass Pavers"] },
  { cat: "Subsurface Drainage", items: ["Drain Cell", "Drain Channel"] },
  { cat: "Agro-Envelopes", items: ["Greenhouse Film", "Weed Barrier", "Mulch Film", "PE Film"] },
  { cat: "Steel & Wiremesh", items: ["Security Fencing", "Agro-Mesh", "Decking"] },
  { cat: "Fans & HVAC", items: ["Decor Fans", "Giant HVLS Fans"] },
  { cat: "Technical Surfacing", items: ["WPC Flooring", "SPC Rigid", "Vinyl", "Acacia", "Garage"] },
  { cat: "Dry Construction", items: ["Cement Boards"] },
];

export const solutionsData: SolutionPillar[] = [
  {
    id: "automotive",
    number: "01",
    title: "Automotive Solutions",
    shortTitle: "Automotive",
    tagline: "Advanced automotive protection, optical clarity, and precision aesthetic preservation.",
    description: "Engineered solar rejection, high-performance window films, and professional ceramic coating systems built to withstand Southeast Asia's tropical climate.",
    anchor: "automotive",
    subItems: [
      {
        id: "window-film",
        name: "Window film",
        slug: "window-film",
        tagline: "High-rejection solar control & UV defense",
        description: "Premium optical films engineered for maximum infrared heat rejection, 99%+ UV shielding, enhanced cabin comfort, privacy, and glare reduction without signal interference.",
        items: [
          "Solar Control Film",
          "Ceramic IR Tinting",
          "Safety & Security Film",
          "UV400 Total Defense",
          "Privacy Glass Film"
        ]
      },
      {
        id: "car-care-ceramic-coating",
        name: "Car care & ceramic coating",
        slug: "car-care-ceramic-coating",
        tagline: "Molecular surface protection & ultra-gloss detailing",
        description: "Industrial-grade 9H+ nano-ceramic coatings and specialized automotive detailing formulations delivering ultra-hydrophobic water repellency, scratch resistance, and long-lasting paint preservation.",
        items: [
          "Nano Ceramic 9H Coating",
          "Graphene Surface Matrix",
          "Paint Protection Detailing",
          "Hydrophobic Glass Coating",
          "Interior Leather & Trim Care"
        ]
      }
    ]
  },
  {
    id: "building-materials",
    number: "02",
    title: "Building Materials",
    shortTitle: "Building Materials",
    tagline: "Commercial infrastructure supply and standardized technical taxonomy.",
    description: "Standardized import, supply, and integration logistics across 11 distinct commercial infrastructure verticals operating within the Kingdom of Cambodia.",
    anchor: "building-materials",
    subItems: [
      {
        id: "supply-taxonomy",
        name: "Supply taxonomy",
        slug: "building-materials",
        tagline: "11 commercial infrastructure verticals",
        description: "Standardized import, supply, and integration logistics across 11 distinct commercial infrastructure verticals operating within the Kingdom of Cambodia."
      },
      {
        id: "commercial-infrastructure",
        name: "Infrastructure materials",
        slug: "building-materials",
        tagline: "Insulation, roofing, waterproofing, geosystems & surfacing",
        description: "Heat & sound insulation, roofing sheets, bitumen membranes, geotextiles, and technical surfacing."
      }
    ],
    verticals: buildingMaterialsTaxonomy
  },
  {
    id: "healthcare",
    number: "03",
    title: "Healthcare",
    shortTitle: "Healthcare",
    tagline: "Certified pharmaceutical distribution and preventive wellness formulations.",
    description: "Quality-assured healthcare products and certified supply chains delivering scientifically proven wellness, nutrition, and symptom-relief solutions.",
    anchor: "healthcare",
    subItems: [
      {
        id: "supplement",
        name: "Supplement",
        slug: "supplement",
        tagline: "Targeted nutritional wellness & vital micronutrients",
        description: "High-grade dietary supplements, essential vitamins, minerals, and bioactive wellness formulations designed to boost immune resilience and daily vitality.",
        items: [
          "Immune Support Formulations",
          "Essential Vitamins & Minerals",
          "Daily Vitality Blends",
          "Bioactive Herbal Extracts",
          "Cardiovascular & Joint Care"
        ]
      },
      {
        id: "cough-cold-solution",
        name: "Cough & cold solution",
        slug: "cough-cold-solution",
        tagline: "Rapid respiratory comfort & OTC relief",
        description: "Clinically formulated cough syrups, herbal lozenges, and targeted cold symptom relief products manufactured to international GMP standards.",
        items: [
          "Syrup Formulations",
          "Herbal Throat Lozenges",
          "Nasal Decongestant Solutions",
          "Immunity Defense Drops",
          "Pediatric & Adult Formats"
        ]
      }
    ]
  }
];

