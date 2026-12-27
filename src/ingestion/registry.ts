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
  {
    id: "environmental-footprint-milks",
    owidSlug: "environmental-footprint-milks",
    title: "Environmental Footprints of Dairy vs. Plant-Based Milks",
    description:
      "Supply-chain comparison of land use, greenhouse gas emissions, freshwater use, and eutrophication per liter of dairy, oat, soy, almond, and rice milk.",
    category: "food",
    columns: [
      { csvColumn: "Land use", key: "landUse", label: "Land use", unit: "m²/L" },
      {
        csvColumn: "Greenhouse gas emissions",
        key: "ghgEmissions",
        label: "Greenhouse gas emissions",
        unit: "kg CO2eq/L",
      },
      { csvColumn: "Freshwater use", key: "freshwaterUse", label: "Freshwater use", unit: "L/L" },
      { csvColumn: "Eutrophication", key: "eutrophication", label: "Eutrophication", unit: "g PO4eq/L" },
    ],
    fallbackAttribution:
      "Poore & Nemecek (2018), Science – processed by Our World in Data",
  },
  {
    id: "milk-production-tonnes",
    owidSlug: "milk-production-tonnes",
    title: "Global Milk Production",
    description:
      "Annual global and national milk production in tonnes from 1961 onward.",
    category: "food",
    entities: [
      "World",
      "India",
      "United States",
      "European Union (27)",
      "China",
      "Brazil",
      "Pakistan",
      "Germany",
      "France",
      "New Zealand",
      "United Kingdom",
    ],
    minYear: 1961,
    columns: [
      {
        csvColumn: "Milk - Production (tonnes)",
        key: "milkTonnes",
        label: "Milk production",
        unit: "tonnes",
      },
    ],
    fallbackAttribution:
      "Food and Agriculture Organization of the United Nations (FAO) – processed by Our World in Data",
  },
  {
    id: "cocoa-bean-production",
    owidSlug: "cocoa-bean-production",
    title: "Global Cocoa Bean Production",
    description:
      "Annual cocoa bean production in tonnes worldwide and across leading West African, Latin American, and Southeast Asian producing nations.",
    category: "food",
    entities: [
      "World",
      "Cote d'Ivoire",
      "Ghana",
      "Indonesia",
      "Ecuador",
      "Cameroon",
      "Nigeria",
      "Brazil",
      "Peru",
    ],
    minYear: 1961,
    columns: [
      {
        csvColumn: "Cocoa beans - Production (tonnes)",
        key: "cocoaTonnes",
        label: "Cocoa bean production",
        unit: "tonnes",
      },
    ],
    fallbackAttribution:
      "Food and Agriculture Organization of the United Nations (FAO) – processed by Our World in Data",
  },
  {
    id: "coffee-bean-production",
    owidSlug: "coffee-bean-production",
    title: "Global Green Coffee Production",
    description:
      "Annual green coffee production in tonnes worldwide and across the largest producing countries.",
    category: "food",
    entities: [
      "World",
      "Brazil",
      "Vietnam",
      "Colombia",
      "Indonesia",
      "Ethiopia",
      "Honduras",
      "Uganda",
      "India",
      "Peru",
    ],
    minYear: 1961,
    columns: [
      {
        csvColumn: "Green coffee - Production (tonnes)",
        key: "coffeeTonnes",
        label: "Green coffee production",
        unit: "tonnes",
      },
    ],
    fallbackAttribution:
      "Food and Agriculture Organization of the United Nations (FAO) – processed by Our World in Data",
  },
  {
    id: "palm-oil-production",
    owidSlug: "palm-oil-production",
    title: "Global Palm Oil Production",
    description:
      "Annual palm oil production in tonnes showing rapid expansion concentrated in Indonesia and Malaysia.",
    category: "food",
    entities: [
      "World",
      "Indonesia",
      "Malaysia",
      "Thailand",
      "Colombia",
      "Nigeria",
      "Guatemala",
      "Brazil",
    ],
    minYear: 1961,
    columns: [
      {
        csvColumn: "Palm oil - Production (tonnes)",
        key: "palmOilTonnes",
        label: "Palm oil production",
        unit: "tonnes",
      },
    ],
    fallbackAttribution:
      "Food and Agriculture Organization of the United Nations (FAO) – processed by Our World in Data",
  },
  {
    id: "deforestation-by-commodity",
    owidSlug: "drivers-deforestation-commodity",
    title: "Commodity-Driven Deforestation by Product (2001–2023)",
    description:
      "Annual forest loss in hectares attributable to beef, forestry, palm oil, soy, cocoa and coffee, cereals, and other agricultural commodities.",
    category: "food",
    entities: [
      "World",
      "Brazil",
      "Indonesia",
      "Democratic Republic of Congo",
      "Cote d'Ivoire",
      "Ghana",
      "Malaysia",
      "Colombia",
      "Peru",
      "Africa",
      "South America",
      "Asia",
    ],
    columns: [
      { csvColumn: "Beef", key: "beef", label: "Beef", unit: "hectares" },
      {
        csvColumn: "Forestry (paper and wood)",
        key: "forestry",
        label: "Forestry (paper & wood)",
        unit: "hectares",
      },
      { csvColumn: "Palm oil", key: "palmOil", label: "Palm oil", unit: "hectares" },
      { csvColumn: "Soy", key: "soy", label: "Soy", unit: "hectares" },
      {
        csvColumn: "Cocoa and coffee",
        key: "cocoaAndCoffee",
        label: "Cocoa & coffee",
        unit: "hectares",
      },
      { csvColumn: "Cereals", key: "cereals", label: "Cereals", unit: "hectares" },
      {
        csvColumn: "Roots and tubers",
        key: "rootsAndTubers",
        label: "Roots & tubers",
        unit: "hectares",
      },
      { csvColumn: "Other crops", key: "otherCrops", label: "Other crops", unit: "hectares" },
    ],
    fallbackAttribution:
      "Singh & Persson (2026) – processed by Our World in Data",
  },
  {
    id: "fish-stocks-status",
    owidSlug: "fish-stocks-within-sustainable-levels",
    title: "Status of Assessed Global Marine Fish Stocks",
    description:
      "Share of assessed marine fish stocks fished within biologically sustainable levels versus overexploited across global ocean basins.",
    category: "food",
    entities: [
      "World",
      "Mediterranean and Black Sea (FAO)",
      "Eastern Central Atlantic (FAO)",
      "Southeast Pacific (FAO)",
      "Western Central Pacific (FAO)",
      "Southwest Atlantic (FAO)",
      "Western Indian Ocean (FAO)",
      "Northwest Atlantic (FAO)",
      "Southeast Atlantic (FAO)",
      "Eastern Central Pacific (FAO)",
      "Eastern Indian Ocean (FAO)",
      "Northwest Pacific (FAO)",
      "Northeast Atlantic (FAO)",
      "Western Central Atlantic (FAO)",
      "Southwest Pacific (FAO)",
      "Northeast Pacific (FAO)",
    ],
    columns: [
      {
        csvColumn: "Biologically sustainable",
        key: "biologicallySustainablePct",
        label: "Biologically sustainable",
        unit: "%",
      },
      {
        csvColumn: "Overexploited",
        key: "overexploitedPct",
        label: "Overexploited",
        unit: "%",
      },
    ],
    fallbackAttribution:
      "Food and Agriculture Organization of the United Nations (FAO, 2026) – processed by Our World in Data",
  },
  {
    id: "capture-vs-aquaculture",
    owidSlug: "capture-fisheries-vs-aquaculture",
    title: "Wild Capture Fisheries vs. Farmed Aquaculture Production",
    description:
      "Annual global and national seafood production in metric tonnes comparing wild-caught fisheries against industrial aquaculture.",
    category: "food",
    entities: [
      "World",
      "China",
      "Indonesia",
      "India",
      "Vietnam",
      "Peru",
      "United States",
      "Norway",
      "Chile",
      "Japan",
      "European Union (27)",
    ],
    minYear: 1960,
    columns: [
      { csvColumn: "Aquaculture", key: "aquacultureTonnes", label: "Aquaculture (farmed)", unit: "metric tons" },
      {
        csvColumn: "Capture fisheries",
        key: "captureFisheriesTonnes",
        label: "Capture fisheries (wild-caught)",
        unit: "metric tons",
      },
    ],
    fallbackAttribution:
      "Food and Agriculture Organization of the United Nations (FAO) via World Bank – processed by Our World in Data",
  },
  {
    id: "data-centers-electricity-share",
    owidSlug: "data-centers-share-electricity-demand",
    title: "Share of Total Electricity Demand Coming from Data Centers",
    description:
      "Percentage of total regional and national electricity consumption used by cloud and AI data centers.",
    category: "tech",
    columns: [
      {
        csvColumn: "Share of total electricity demand coming from data centers",
        key: "dataCenterSharePct",
        label: "Data center share of electricity demand",
        unit: "%",
      },
    ],
    fallbackAttribution:
      "International Energy Agency (IEA) – processed by Our World in Data",
  },
  {
    id: "electricity-generation-mix",
    owidSlug: "elec-fossil-nuclear-renewables",
    title: "Electricity Generation by Source (Fossil Fuels, Renewables, Nuclear)",
    description:
      "Annual electricity generation in terawatt-hours (TWh) across fossil fuels, renewables, and nuclear power worldwide and in major economies.",
    category: "tech",
    entities: [
      "World",
      "United States",
      "China",
      "European Union (27)",
      "India",
      "Germany",
      "United Kingdom",
      "Japan",
      "Brazil",
      "Africa",
      "Asia",
      "Europe",
    ],
    minYear: 1985,
    columns: [
      { csvColumn: "Fossil fuels", key: "fossilTwh", label: "Fossil fuels", unit: "TWh" },
      { csvColumn: "Renewables", key: "renewablesTwh", label: "Renewables", unit: "TWh" },
      { csvColumn: "Nuclear", key: "nuclearTwh", label: "Nuclear", unit: "TWh" },
    ],
    fallbackAttribution:
      "Ember & Energy Institute – processed by Our World in Data",
  },
  {
    id: "lithium-production",
    owidSlug: "lithium-production",
    title: "Global Mined Lithium Production (1995–2025)",
    description:
      "Annual mined lithium production in tonnes across major producing countries and global regions powering EV and gadget batteries.",
    category: "tech",
    columns: [
      {
        csvColumn: "Lithium Production",
        key: "lithiumTonnes",
        label: "Lithium production",
        unit: "tonnes",
      },
    ],
    fallbackAttribution:
      "Energy Institute Statistical Review of World Energy (2026) – processed by Our World in Data",
  },
  {
    id: "ocean-plastic-emissions",
    owidSlug: "plastic-waste-emitted-to-the-ocean",
    title: "Annual Plastic Waste Emitted to the Ocean",
    description:
      "Estimated annual tonnes of plastic waste entering the ocean by continent and major emitting or high-consumption countries (excluding exported waste).",
    category: "plastics",
    entities: [
      "Asia",
      "Africa",
      "South America",
      "North America",
      "Europe",
      "Oceania",
      "Philippines",
      "India",
      "Malaysia",
      "China",
      "Indonesia",
      "Brazil",
      "Vietnam",
      "Bangladesh",
      "Thailand",
      "Nigeria",
      "United States",
      "United Kingdom",
      "Japan",
    ],
    columns: [
      {
        csvColumn: "Plastic waste emitted to the ocean",
        key: "oceanPlasticTonnes",
        label: "Plastic emitted to ocean",
        unit: "tonnes",
      },
    ],
    fallbackAttribution:
      "Meijer et al. (2021), Science Advances – processed by Our World in Data",
  },
  {
    id: "plastic-waste-per-capita",
    owidSlug: "plastic-waste-per-capita",
    title: "Per Capita Plastic Waste Generation",
    description:
      "Daily plastic waste generated per person (kg/day) across major high- and middle-income economies.",
    category: "plastics",
    entities: [
      "United States",
      "United Kingdom",
      "Germany",
      "France",
      "Japan",
      "Australia",
      "Canada",
      "China",
      "India",
      "Brazil",
      "Indonesia",
      "Philippines",
      "Nigeria",
      "South Africa",
    ],
    columns: [
      {
        csvColumn: "Per capita plastic waste",
        key: "plasticWasteKgPerDay",
        label: "Per capita plastic waste",
        unit: "kg/person/day",
      },
    ],
    fallbackAttribution:
      "Jambeck et al. (2015), Science – processed by Our World in Data",
  },
  {
    id: "freshwater-stress",
    owidSlug: "freshwater-withdrawals-as-a-share-of-internal-resources",
    title: "Freshwater Withdrawals as a Share of Internal Renewable Resources",
    description:
      "National water stress (%) across major cotton-, textile-, and agriculture-producing countries; values over 75% indicate high stress and over 100% indicate critical aquifer depletion.",
    category: "fashion",
    entities: [
      "World",
      "Uzbekistan",
      "Pakistan",
      "Egypt",
      "India",
      "China",
      "Turkey",
      "United States",
      "Australia",
      "Bangladesh",
      "Brazil",
    ],
    columns: [
      {
        csvColumn:
          "Level of water stress: freshwater withdrawal as a proportion of available freshwater resources (%) - No breakdown",
        key: "waterStressPct",
        label: "Freshwater stress",
        unit: "%",
      },
    ],
    fallbackAttribution:
      "Food and Agriculture Organization of the United Nations (FAO) – processed by Our World in Data",
  },
];
