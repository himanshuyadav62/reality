import type { OwidDatasetSpec } from "./owid.js";

/**
 * Curated open datasets spanning Food & Animal Welfare, Fashion & Labor,
 * Tech & Electronics, and Plastics & Packaging.
 *
 * All datasets are CC BY open-access via Our World in Data's Chart Data API,
 * aggregating primary institutional sources (UN FAO, ILO/UNICEF, OECD, UNSD/UNEP,
 * Welfare Footprint Institute, Energy Institute/USGS, European Commission/USDA).
 */
export const OWID_DATASET_REGISTRY: OwidDatasetSpec[] = [
  {
    id: "animals-slaughtered-for-meat",
    owidSlug: "animals-slaughtered-for-meat",
    title: "Land Animals Slaughtered for Meat",
    description:
      "Annual count of land animals slaughtered for meat production worldwide and across major producing countries and regions.",
    category: "food",
    entities: [
      "World",
      "United States",
      "China",
      "Brazil",
      "India",
      "European Union (27)",
      "United Kingdom",
      "Germany",
      "France",
      "Africa",
      "Asia",
      "Europe",
      "North America",
      "South America",
      "Oceania",
    ],
    minYear: 1961,
    columns: [
      { csvColumn: "Chicken", key: "chicken", label: "Chickens", unit: "animals" },
      { csvColumn: "Duck", key: "duck", label: "Ducks", unit: "animals" },
      { csvColumn: "Pig", key: "pig", label: "Pigs", unit: "animals" },
      { csvColumn: "Sheep", key: "sheep", label: "Sheep", unit: "animals" },
      { csvColumn: "Goat", key: "goat", label: "Goats", unit: "animals" },
      { csvColumn: "Turkey", key: "turkey", label: "Turkeys", unit: "animals" },
      { csvColumn: "Cattle", key: "cattle", label: "Cattle", unit: "animals" },
    ],
    fallbackAttribution:
      "Food and Agriculture Organization of the United Nations (FAO) – processed by Our World in Data",
  },
  {
    id: "laying-hens-housing",
    owidSlug: "laying-hens-cages-and-cage-free",
    title: "Laying Hens in Cages vs. Cage-Free Housing",
    description:
      "Number of egg-laying hens housed in cages (battery or enriched) versus cage-free systems across countries.",
    category: "food",
    entities: [
      "United States",
      "United Kingdom",
      "China",
      "India",
      "Brazil",
      "Germany",
      "France",
      "Spain",
      "Italy",
      "Poland",
      "Netherlands",
      "Austria",
      "Sweden",
      "Japan",
      "Mexico",
      "Australia",
    ],
    minYear: 2010,
    columns: [
      { csvColumn: "In cages", key: "inCages", label: "In cages", unit: "hens" },
      { csvColumn: "Cage-free", key: "cageFree", label: "Cage-free", unit: "hens" },
    ],
    fallbackAttribution:
      "European Commission, USDA, Defra, and Welfare Footprint Institute – processed by Our World in Data",
  },
  {
    id: "hen-pain-by-system",
    owidSlug: "pain-levels-hen-systems",
    title: "Hours of Pain Endured by an Average Laying Hen by Housing System",
    description:
      "Estimated lifetime hours of annoying, hurtful, disabling, and excruciating pain per hen in battery cages, furnished cages, and cage-free aviaries.",
    category: "food",
    columns: [
      { csvColumn: "Annoying pain", key: "annoying", label: "Annoying pain", unit: "hours" },
      { csvColumn: "Hurtful pain", key: "hurtful", label: "Hurtful pain", unit: "hours" },
      { csvColumn: "Disabling pain", key: "disabling", label: "Disabling pain", unit: "hours" },
      { csvColumn: "Excruciating pain", key: "excruciating", label: "Excruciating pain", unit: "hours" },
    ],
    fallbackAttribution:
      "Welfare Footprint Institute (2021) – processed by Our World in Data",
  },
  {
    id: "food-emissions-supply-chain",
    owidSlug: "food-emissions-supply-chain",
    title: "Food Greenhouse Gas Emissions Across the Supply Chain",
    description:
      "Kilograms of CO2-equivalents per kilogram of food product broken down across land use change, farming, animal feed, processing, transport, retail, packaging, and losses.",
    category: "food",
    columns: [
      { csvColumn: "Land use change", key: "landUseChange", label: "Land use change", unit: "kg CO2eq/kg" },
      { csvColumn: "Farm", key: "farm", label: "Farm", unit: "kg CO2eq/kg" },
      { csvColumn: "Animal feed", key: "animalFeed", label: "Animal feed", unit: "kg CO2eq/kg" },
      { csvColumn: "Processing", key: "processing", label: "Processing", unit: "kg CO2eq/kg" },
      { csvColumn: "Transport", key: "transport", label: "Transport", unit: "kg CO2eq/kg" },
      { csvColumn: "Retail", key: "retail", label: "Retail", unit: "kg CO2eq/kg" },
      { csvColumn: "Packaging", key: "packaging", label: "Packaging", unit: "kg CO2eq/kg" },
      { csvColumn: "Losses", key: "losses", label: "Losses", unit: "kg CO2eq/kg" },
    ],
    fallbackAttribution:
      "Poore & Nemecek (2018), Science – processed by Our World in Data",
  },
  {
    id: "plastic-use-by-sector",
    owidSlug: "plastic-production-by-sector",
    title: "Global Plastic Use by Sector (Including Textiles & Packaging)",
    description:
      "Annual global plastic usage in tonnes across industrial sectors, highlighting synthetic textile fibers (fast fashion), packaging, and electronics.",
    category: "fashion",
    columns: [
      { csvColumn: "Textile sector", key: "textiles", label: "Textile sector (synthetic fibers)", unit: "tonnes" },
      { csvColumn: "Packaging", key: "packaging", label: "Packaging", unit: "tonnes" },
      { csvColumn: "Electronics", key: "electronics", label: "Electronics", unit: "tonnes" },
      { csvColumn: "Consumer and institutional products", key: "consumerProducts", label: "Consumer & institutional products", unit: "tonnes" },
      { csvColumn: "Building and construction", key: "construction", label: "Building & construction", unit: "tonnes" },
      { csvColumn: "Transportation", key: "transportation", label: "Transportation", unit: "tonnes" },
    ],
    fallbackAttribution:
      "OECD Global Plastics Outlook – processed by Our World in Data",
  },
  {
    id: "child-labor-prevalence",
    owidSlug: "share-of-children-in-child-labor",
    title: "Share of Children Aged 5–17 in Child Labor",
    description:
      "Global and regional percentage of children aged 5–17 engaged in child labor across agriculture, industry, and services.",
    category: "fashion",
    columns: [
      {
        csvColumn: "Share of children in child labor (total, 5-17)",
        key: "childLaborShare",
        label: "Children in child labor (ages 5–17)",
        unit: "%",
      },
    ],
    fallbackAttribution:
      "International Labour Organization (ILO) and UNICEF – processed by Our World in Data",
  },
  {
    id: "child-labor-by-sector",
    owidSlug: "distribution-of-child-labor-by-economic-sector",
    title: "Distribution of Child Labor by Economic Sector",
    description:
      "Share of child labor occurring in agriculture (cotton, cocoa, crops), industry (mining, garments, manufacturing), and services.",
    category: "fashion",
    columns: [
      { csvColumn: "Agriculture", key: "agriculture", label: "Agriculture", unit: "%" },
      { csvColumn: "Industry", key: "industry", label: "Industry", unit: "%" },
      { csvColumn: "Services", key: "services", label: "Services", unit: "%" },
    ],
    fallbackAttribution:
      "International Labour Organization (ILO) and UNICEF – processed by Our World in Data",
  },
  {
    id: "cobalt-production",
    owidSlug: "cobalt-production",
    title: "Global Mined Cobalt Production",
    description:
      "Annual mined cobalt production by country and region, illustrating extreme supply concentration in the Democratic Republic of Congo for lithium-ion batteries.",
    category: "tech",
    columns: [
      { csvColumn: "Cobalt production", key: "cobaltTonnes", label: "Cobalt production", unit: "tonnes" },
    ],
    fallbackAttribution:
      "Energy Institute Statistical Review of World Energy – processed by Our World in Data",
  },
  {
    id: "ewaste-recycling-rate",
    owidSlug: "electronic-waste-recycling-rate",
    title: "Electronic Waste Recycling Rate",
    description:
      "Percentage of discarded electronic waste formally collected and recycled across global regions.",
    category: "tech",
    entities: [
      "World",
      "Africa (UN)",
      "Asia (UN)",
      "Europe (UN)",
      "Latin America and the Caribbean (UN)",
      "Northern America (UN)",
      "Oceania (UN)",
      "Sub-Saharan Africa (UN SDG)",
      "Central and Southern Asia (UN SDG)",
      "Eastern and South-Eastern Asia (UN SDG)",
      "Europe and Northern America (UN SDG)",
      "Least Developed Countries (LDCs)",
    ],
    columns: [
      {
        csvColumn: "Proportion of electronic waste recycled (%)",
        key: "ewasteRecycledPct",
        label: "E-waste recycled",
        unit: "%",
      },
    ],
    fallbackAttribution:
      "United Nations Statistics Division (UNSD) and UNEP – processed by Our World in Data",
  },
  {
    id: "global-plastics-production",
    owidSlug: "global-plastics-production",
    title: "Global Annual Plastics Production (1950–2019)",
    description:
      "Annual global production of polymer resin and synthetic fibers in tonnes from 1950 onward.",
    category: "plastics",
    columns: [
      {
        csvColumn: "Annual plastic production between 1950 and 2019",
        key: "annualProductionTonnes",
        label: "Annual plastic production",
        unit: "tonnes",
      },
    ],
    fallbackAttribution:
      "Geyer et al. (2017) and OECD (2022) – processed by Our World in Data",
  },
  {
    id: "plastic-waste-fate-share",
    owidSlug: "share-plastic-fate",
    title: "Share of Plastic Waste Recycled, Incinerated, Landfilled, and Mismanaged",
    description:
      "Percentage breakdown of end-of-life disposal fate for plastic waste across global regions.",
    category: "plastics",
    columns: [
      { csvColumn: "Recycled", key: "recycledPct", label: "Recycled", unit: "%" },
      { csvColumn: "Incinerated", key: "incineratedPct", label: "Incinerated", unit: "%" },
      { csvColumn: "Landfilled", key: "landfilledPct", label: "Landfilled", unit: "%" },
      { csvColumn: "Mismanaged", key: "mismanagedPct", label: "Mismanaged", unit: "%" },
    ],
    fallbackAttribution:
      "OECD Global Plastics Outlook (2023) – processed by Our World in Data",
  },
];
