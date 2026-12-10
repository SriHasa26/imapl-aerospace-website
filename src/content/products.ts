import { images, type ImageKey } from "./assets"
import {
  COMPANY_PROFILE_2026,
  LEGACY_PRECISION,
  LEGACY_TOOLING,
  type SourceMeta,
  type VerificationStatus,
} from "./types"

export type ProductFilterCategory = "Airframe" | "Engine" | "UAV Systems" | "Defense" | "Space" | "GSE"

export const productFilterCategories = [
  "All",
  "Airframe",
  "Engine",
  "UAV Systems",
  "Defense",
  "Space",
  "GSE",
] as const

/** Existing product URL hashes. Do not rename — Navigation and direct links depend on these. */
export const productFilterHashes: Record<string, ProductFilterCategory> = {
  airframe: "Airframe",
  engine: "Engine",
  "uav-systems": "UAV Systems",
  gse: "GSE",
  defense: "Defense",
  space: "Space",
}

export interface ProductLineItem {
  /** Product name as published on the Products page. */
  name: string
  /** Short product-type label shown above the product name. */
  eyebrow: string
  /** Catalogue description shown on the product card. */
  description: string
  /** Published product family that supplies the item image. */
  familyId: string
}

export interface ProductCatalogItem {
  id: string
  name: string
  eyebrow: string
  description: string
  category: ProductFilterCategory
  categoryLabel: string
  image?: ImageKey
}

export interface ProductLine {
  /** Filter category the line belongs to. */
  key: ProductFilterCategory
  /** Full product-line name shown on the Products page. */
  title: string
  /** Short product-line name used in the filter bar and navigation. */
  label: string
  /** Page hash used by the navigation and the Products filter. */
  hash: string
  /** One-line summary built from published product families. */
  summary: string
  image: ImageKey
  items: ProductLineItem[]
}

/** The three published product lines, in display order. */
export const productLines: ProductLine[] = [
  {
    key: "Airframe",
    title: "AIRFRAME",
    label: "Airframe",
    hash: "#airframe",
    summary:
      "Precision airframe components and the tooling that builds, services, and supports them.",
    image: "airframeTooling",
    items: [
      {
        name: "Precision Components",
        eyebrow: "Precision Machining",
        description:
          "Precision-machined aerospace components manufactured to customer drawings and specifications.",
        familyId: "precision-components",
      },
      {
        name: "Structural Components",
        eyebrow: "Airframe Structures",
        description:
          "Machined aluminium structural parts and complex aircraft components.",
        familyId: "structural-components",
      },
      {
        name: "Airframe Tooling",
        eyebrow: "Assembly Tooling",
        description:
          "Assembly jigs, fixtures, and tooling for aircraft manufacturing and maintenance.",
        familyId: "airframe-tooling",
      },
    ],
  },
  {
    key: "Engine",
    title: "ENGINE",
    label: "Engine",
    hash: "#engine",
    summary:
      "Aero-engine components, engine tooling, and movement trolleys for engine build, strip, and maintenance.",
    image: "productAeroEngineTooling",
    items: [
      {
        name: "Aero-Engine Components",
        eyebrow: "Engine Components",
        description:
          "Precision-machined components for aero-engine applications.",
        familyId: "aero-engine-components",
      },
      {
        name: "Engine Tooling",
        eyebrow: "Engine Tooling",
        description:
          "Specialised tooling for engine assembly, maintenance, and overhaul.",
        familyId: "aero-engine-tooling",
      },
      {
        name: "Movement Trolleys",
        eyebrow: "Engine Handling",
        description: "Trolleys designed for safe engine and component handling.",
        familyId: "movement-trolleys",
      },
      {
        name: "Multi-Axis Components",
        eyebrow: "Multi-Axis Machining",
        description:
          "Complex components manufactured using multi-axis CNC machining.",
        familyId: "multi-axis-components",
      },
    ],
  },
  {
    key: "GSE",
    title: "GROUND SUPPORT EQUIPMENT (GSE)",
    label: "GSE",
    hash: "#gse",
    summary:
      "Jigs and fixtures, aircraft ground support equipment, and maintenance and service tooling for aircraft operations.",
    image: "gse",
    items: [
      {
        name: "Jigs & Fixtures",
        eyebrow: "Positioning & Assembly",
        description: "Precision positioning and assembly solutions.",
        familyId: "jigs-fixtures",
      },
      {
        name: "Ground Support Equipment",
        eyebrow: "Ground Support",
        description:
          "Equipment designed to support aircraft servicing and maintenance.",
        familyId: "gse",
      },
      {
        name: "Handling Equipment",
        eyebrow: "Component Handling",
        description:
          "Specialised equipment for moving and positioning components.",
        familyId: "lifting-tools",
      },
      {
        name: "MRO Tooling",
        eyebrow: "Maintenance & Overhaul",
        description:
          "Tooling solutions for maintenance, repair, and overhaul operations.",
        familyId: "mro-tooling",
      },
    ],
  },
]

/** Product-line entries for the Products navigation submenu. */
export function publicProductNavItems(): Array<{
  label: string
  sub: string
  hash: string
}> {
  return productLines.map((line) => ({
    label: line.label,
    sub: line.items.map((item) => item.name).join(", "),
    hash: line.hash,
  }))
}

export function publicProductFilterTabs(): Array<
  "All" | ProductFilterCategory
> {
  const tabs: Array<"All" | ProductFilterCategory> = ["All"]
  for (const line of productLines) {
    if (!tabs.includes(line.key)) {
      tabs.push(line.key)
    }
  }
  return tabs
}

export interface ProductSpec {
  label: string
  value: string
}

export interface ProductFamily extends SourceMeta {
  id: string
  name: string
  category: string
  slug: string
  filterCategory: ProductFilterCategory
  shortDescription: string
  description: string
  materials: string[]
  dimensions?: string
  partNumber?: string
  weight?: string
  tolerance?: string
  applications: string[]
  specifications: ProductSpec[]
  image?: ImageKey
  currentlyOffered: "UNKNOWN"
}

const familyMeta = (
  sourceRef: string,
  verificationStatus: VerificationStatus,
  notes?: string,
): SourceMeta => ({
  sourceType: "LEGACY_WEBSITE",
  sourceRef,
  verificationStatus,
  notes,
})

export const productFamilies: ProductFamily[] = [
  {
    id: "precision-components",
    name: "Precision Components",
    category: "Precision Components",
    slug: "precision-components",
    filterCategory: "Airframe",
    shortDescription: "Precision aerospace component machining.",
    description:
      "Precision-machined aerospace components manufactured to customer drawings and specifications, supporting NPI through serial production. Tight tolerances on critical features, full 3D model-based definition (MBD) workflow, and first-article inspection to AS9102.",
    materials: [
      "Aluminium",
      "Titanium",
      "Steels",
      "Nickel-based superalloys",
      "Stainless steel",
    ],
    dimensions: "3 mm–1250 mm",
    applications: ["Aerospace components"],
    specifications: [
      { label: "Product size", value: "3 mm–1250 mm" },
      { label: "CNC machining", value: "3, 4, 5-axis" },
      { label: "Materials", value: "Aluminium, titanium, steels, nickel-based superalloys, stainless steel" },
      { label: "Tolerance capability", value: "±0.005mm on critical features" },
      { label: "First article inspection", value: "AS9102" },
    ],
    image: "precisionComponents",
    currentlyOffered: "UNKNOWN",
    ...familyMeta(
      COMPANY_PROFILE_2026,
      "SOURCE_SUPPORTED",
      "Size and materials from the 2026 company profile precision page.",
    ),
  },
  {
    id: "structural-components",
    name: "Structural Components",
    category: "Structural Components",
    slug: "structural-components",
    filterCategory: "Airframe",
    shortDescription: "Thin-walled aluminium aero structural parts.",
    description:
      "Machining of thin-walled Aluminum aero structural parts from solid material to near-net shape. Expertise in dilution control, heat management, and surface finish preservation. Secondary operations include drilling, tapping, and heat treatment per AMS standards.",
    materials: ["Aluminium"],
    dimensions: "30 mm to 1200 mm",
    applications: ["Aero structural parts"],
    specifications: [
      { label: "Product sizes", value: "30 mm to 1200 mm" },
      { label: "Material", value: "Aluminium alloy" },
      { label: "Wall thickness capability", value: "0.5mm minimum" },
      { label: "Secondary operations", value: "Drilling, tapping, heat treatment per AMS" },
    ],
    image: "structuralComponent",
    currentlyOffered: "UNKNOWN",
    ...familyMeta(LEGACY_PRECISION, "SOURCE_SUPPORTED"),
  },
  {
    id: "aero-engine-components",
    name: "Aero-Engine Components",
    category: "Aero-Engine Components",
    slug: "aero-engine-components",
    filterCategory: "Engine",
    shortDescription: "Complex aerospace parts in listed exotic metals.",
    description:
      "Complex aerospace engine components machined from exotic alloys Inconel, Nimonic, Titanium, PH17-4, PH15-5 and Stainless Steel SS304. Specialized fixturing and 5-axis simultaneous machining for complex geometries. Processes include HVOF thermal spray coating, solution heat treatment, and aged tempers per AMS standards. Full MBD workflow with GD&T dimensioning and AS9102 first-article inspection.",
    materials: ["Inconel", "Nimonic", "Titanium", "PH17-4", "PH15-5", "SS304"],
    applications: ["Aerospace engine parts"],
    specifications: [
      { label: "Materials", value: "Inconel, Nimonic, Titanium, PH17-4, PH15-5, SS304" },
      { label: "Machining capability", value: "5-axis simultaneous" },
      { label: "Surface treatments", value: "HVOF coating, solution treat, age" },
      { label: "Inspection standard", value: "AS9102 FAI" },
    ],
    image: "aeroEngineComponents",
    currentlyOffered: "UNKNOWN",
    ...familyMeta(
      LEGACY_PRECISION,
      "SOURCE_SUPPORTED",
      "Do not add Inconel 718 or 625 unless sourced.",
    ),
  },
  {
    id: "jigs-fixtures",
    name: "Jigs & Fixtures",
    category: "Tooling",
    slug: "jigs-fixtures",
    filterCategory: "GSE",
    shortDescription:
      "High-precision jigs and fixtures for turning, milling, welding, EDM, and inspection, built for accurate and repeatable workpiece positioning.",
    description:
      "Igniting Minds Aerospace specialises in the design and manufacture of high-precision jigs and fixtures for turning, milling, welding, EDM, and inspection applications. Solutions provide accurate, secure, and repeatable workpiece positioning for industrial and aerospace requirements.",
    materials: [],
    applications: [
      "Turning",
      "Milling",
      "Welding",
      "EDM",
      "Inspection",
      "Assembly",
      "CMM",
      "Heat treatment",
    ],
    specifications: [
      {
        label: "Fixture types",
        value:
          "Milling, turning, welding, assembly, CMM, heat treatment, EDM, inspection",
      },
    ],
    image: "jigsFixtures",
    currentlyOffered: "UNKNOWN",
    ...familyMeta(LEGACY_TOOLING, "SOURCE_SUPPORTED"),
  },
  {
    id: "movement-trolleys",
    name: "Movement Trolleys",
    category: "Aero-Engine Tooling",
    slug: "movement-trolleys",
    filterCategory: "Engine",
    shortDescription: "Movement trolleys for aerospace tooling and equipment.",
    description:
      "Named on the legacy tooling page. No dimensions, part numbers, or materials were published.",
    materials: [],
    applications: ["Aero engine tooling"],
    specifications: [],
    image: "productMovementTrolleys",
    currentlyOffered: "UNKNOWN",
    ...familyMeta(COMPANY_PROFILE_2026, "SOURCE_SUPPORTED"),
  },
  {
    id: "multi-axis-components",
    name: "Multi-Axis Components",
    category: "Precision Components",
    slug: "multi-axis-components",
    filterCategory: "Engine",
    shortDescription: "4- and 5-axis machined components.",
    description:
      "Expertise in machining 4 & 5 axis components from Aluminum, Inconel and Nimonic materials with product sizes varying from 20 mm to 500 mm.",
    materials: ["Aluminium", "Inconel", "Nimonic"],
    dimensions: "20 mm to 500 mm",
    applications: ["4-axis and 5-axis aerospace components"],
    specifications: [
      { label: "Axes", value: "4-axis / 5-axis" },
      { label: "Product sizes", value: "20 mm to 500 mm" },
    ],
    image: "multiAxisComponents",
    currentlyOffered: "UNKNOWN",
    ...familyMeta(LEGACY_PRECISION, "SOURCE_SUPPORTED"),
  },
  {
    id: "aero-engine-tooling",
    name: "Aero-Engine Tooling",
    category: "Tooling",
    slug: "aero-engine-tooling",
    filterCategory: "Engine",
    shortDescription: "Airframe and aero-engine tooling family.",
    description:
      "Build, strip and maintenance tooling, engine stands, and related aero-engine tools. Tool sizes from 10 mm to 4+ meters.",
    materials: [],
    applications: [
      "Build, strip and maintenance tooling",
      "Engine stands and shipping containers",
    ],
    specifications: [
      { label: "Tool sizes", value: "10 mm to 4+ meters" },
      { label: "Position", value: "Below 20 microns on >1 m diameters" },
    ],
    image: "productAeroEngineTooling",
    currentlyOffered: "UNKNOWN",
    ...familyMeta(COMPANY_PROFILE_2026, "SOURCE_SUPPORTED"),
  },
  {
    id: "mro-tooling",
    name: "MRO Tooling",
    category: "Tooling",
    slug: "mro-tooling",
    filterCategory: "Engine",
    shortDescription: "MRO tooling solutions.",
    description:
      "Listed on the legacy overview and tooling pages as MRO tooling. No technical specifications were published.",
    materials: [],
    applications: ["MRO"],
    specifications: [],
    image: "mroTooling",
    currentlyOffered: "UNKNOWN",
    ...familyMeta(LEGACY_TOOLING, "SOURCE_SUPPORTED"),
  },
  {
    id: "gse",
    name: "Ground Support Equipment",
    category: "Tooling",
    slug: "gse",
    filterCategory: "GSE",
    shortDescription:
      "Aerospace ground support equipment categories listed on the legacy tooling page.",
    description:
      "On-Wing Support Equipment, Tripod Jacks, Axle Jacks, Tow Bars, Nacelle Tooling, and Aircraft Access Platforms. No part numbers or dimensions were published.",
    materials: [],
    applications: ["Aircraft maintenance operations"],
    specifications: [
      {
        label: "Examples",
        value:
          "On-Wing Support Equipment, Tripod Jacks, Axle Jacks, Tow Bars, Nacelle Tooling, Aircraft Access Platforms",
      },
    ],
    image: "gse",
    currentlyOffered: "UNKNOWN",
    ...familyMeta(LEGACY_TOOLING, "SOURCE_SUPPORTED"),
  },
  {
    id: "pedestals",
    name: "Pedestals",
    category: "Aero-Engine Tooling",
    slug: "pedestals",
    filterCategory: "Engine",
    shortDescription:
      "Support pedestals for aerospace maintenance and tooling operations.",
    description: "Named on the 2026 company profile under aero-engine tooling.",
    materials: [],
    applications: ["Aero engine tooling"],
    specifications: [],
    image: "productPedestals",
    currentlyOffered: "UNKNOWN",
    ...familyMeta(COMPANY_PROFILE_2026, "SOURCE_SUPPORTED"),
  },
  {
    id: "lifting-tools",
    name: "Lifting Tools",
    category: "Aero-Engine Tooling",
    slug: "lifting-tools",
    filterCategory: "Engine",
    shortDescription:
      "Lifting tools for aerospace maintenance and handling operations.",
    description: "Named on the 2026 company profile under aero-engine tooling.",
    materials: [],
    applications: ["Aero engine tooling"],
    specifications: [],
    image: "productLiftingTools",
    currentlyOffered: "UNKNOWN",
    ...familyMeta(COMPANY_PROFILE_2026, "SOURCE_SUPPORTED"),
  },
  {
    id: "brackets",
    name: "Brackets",
    category: "Aero-Engine Tooling",
    slug: "brackets",
    filterCategory: "Engine",
    shortDescription:
      "Precision brackets for aerospace tooling and support applications.",
    description: "Named on the 2026 company profile under aero-engine tooling.",
    materials: [],
    applications: ["Aero engine tooling"],
    specifications: [],
    image: "productBrackets",
    currentlyOffered: "UNKNOWN",
    ...familyMeta(COMPANY_PROFILE_2026, "SOURCE_SUPPORTED"),
  },
  {
    id: "indexing-tools",
    name: "Indexing Tools",
    category: "Aero-Engine Tooling",
    slug: "indexing-tools",
    filterCategory: "Engine",
    shortDescription:
      "Precision indexing tools for aerospace tooling and assembly operations.",
    description: "Named on the 2026 company profile under aero-engine tooling.",
    materials: [],
    applications: ["Aero engine tooling"],
    specifications: [],
    image: "productIndexingTools",
    currentlyOffered: "UNKNOWN",
    ...familyMeta(COMPANY_PROFILE_2026, "SOURCE_SUPPORTED"),
  },
  {
    id: "torquing-tools",
    name: "Torquing Tools",
    category: "Aero-Engine Tooling",
    slug: "torquing-tools",
    filterCategory: "Engine",
    shortDescription:
      "Torquing tools for controlled aerospace assembly and maintenance operations.",
    description: "Named on the 2026 company profile under aero-engine tooling.",
    materials: [],
    applications: ["Aero engine tooling"],
    specifications: [],
    image: "productTorquingTools",
    currentlyOffered: "UNKNOWN",
    ...familyMeta(COMPANY_PROFILE_2026, "SOURCE_SUPPORTED"),
  },
  {
    id: "airframe-tooling",
    name: "Airframe Tooling",
    category: "Tooling",
    slug: "airframe-tooling",
    filterCategory: "Airframe",
    shortDescription:
      "Airframe and MRO tooling for assembly, maintenance, and overhaul.",
    description:
      "Airframe and MRO tooling built to support assembly, maintenance, and overhaul, including industrial gas turbine and power-generation tooling. The 2026 company profile records 1,500+ unique tools delivered.",
    materials: [],
    applications: ["Aircraft assembly", "Maintenance and overhaul"],
    specifications: [{ label: "Tools delivered", value: "1,500+" }],
    image: "airframeTooling",
    currentlyOffered: "UNKNOWN",
    ...familyMeta(COMPANY_PROFILE_2026, "SOURCE_SUPPORTED"),
  },
]

/** The eleven products shown in the Products catalogue. */
export const productCatalog: ProductCatalogItem[] = productLines.flatMap(
  (line) =>
    line.items.map((item) => {
      const family = productFamilies.find((entry) => entry.id === item.familyId)
      return {
        id: item.familyId,
        name: item.name,
        eyebrow: item.eyebrow,
        description: item.description,
        category: line.key,
        categoryLabel: line.label,
        image: family?.image,
      }
    }),
)

export interface PrototypeSku extends SourceMeta {
  id: string
  name: string
  currentPage: string
}

export const prototypeSkus: PrototypeSku[] = [
  {
    id: "lca-tejas-wing-rib",
    name: "LCA Tejas Wing Rib Assembly",
    currentPage: "Home, Products",
    sourceType: "CURRENT_PROJECT",
    sourceRef: "src/pages/Products.tsx",
    verificationStatus: "HIGH_RISK",
    notes: "Not found on the legacy site. Do not treat as a real SKU.",
  },
  {
    id: "gt-compressor-casing",
    name: "Gas Turbine Compressor Casing",
    currentPage: "Home, Products",
    sourceType: "CURRENT_PROJECT",
    sourceRef: "src/pages/Products.tsx",
    verificationStatus: "PROTOTYPE",
  },
  {
    id: "surveillance-uav",
    name: "Long-Range Surveillance UAV",
    currentPage: "Home, Products",
    sourceType: "CURRENT_PROJECT",
    sourceRef: "src/pages/Products.tsx",
    verificationStatus: "PROTOTYPE",
  },
  {
    id: "a320neo-door-surround",
    name: "A320neo Door Surround Frame",
    currentPage: "Products",
    sourceType: "CURRENT_PROJECT",
    sourceRef: "src/pages/Products.tsx",
    verificationStatus: "HIGH_RISK",
  },
  {
    id: "missile-airframe",
    name: "Missile Airframe Body Section",
    currentPage: "Products",
    sourceType: "CURRENT_PROJECT",
    sourceRef: "src/pages/Products.tsx",
    verificationStatus: "HIGH_RISK",
    notes: "ITAR / classified prototype claim.",
  },
  {
    id: "isro-satellite-panel",
    name: "Satellite Structural Panel Assembly",
    currentPage: "Products",
    sourceType: "CURRENT_PROJECT",
    sourceRef: "src/pages/Products.tsx",
    verificationStatus: "HIGH_RISK",
  },
  {
    id: "wing-assembly-jig",
    name: "Wing Assembly Jig & Fixture",
    currentPage: "Products",
    sourceType: "CURRENT_PROJECT",
    sourceRef: "src/pages/Products.tsx",
    verificationStatus: "PROTOTYPE",
  },
  {
    id: "turbine-exhaust-duct",
    name: "Turbine Exhaust Duct",
    currentPage: "Products",
    sourceType: "CURRENT_PROJECT",
    sourceRef: "src/pages/Products.tsx",
    verificationStatus: "PROTOTYPE",
  },
]

export const prototypeProductCards: Array<SourceMeta & {
  title: string
  filterCategory: ProductFilterCategory
  description: string
  specs: ProductSpec[]
  program: string
}> = [
  {
    title: "LCA Tejas Wing Rib Assembly",
    filterCategory: "Airframe",
    description:
      "Machined Ti-6Al-4V wing rib assembly — 200-part build kit, matched-drill fastener locations.",
    specs: [
      { label: "Material", value: "Ti-6Al-4V" },
      { label: "Tolerance", value: "±0.01mm" },
      { label: "Qty / Set", value: "200 pcs" },
      { label: "Lead Time", value: "8 weeks" },
    ],
    program: "HAL LCA Tejas Mk1A",
    sourceType: "CURRENT_PROJECT",
    sourceRef: "src/pages/Products.tsx",
    verificationStatus: "HIGH_RISK",
  },
  {
    title: "Gas Turbine Compressor Casing",
    filterCategory: "Engine",
    description:
      "Multi-axis machined Inconel 718 compressor casing with precision bore and complex internal geometry.",
    specs: [
      { label: "Material", value: "Inconel 718" },
      { label: "Tolerance", value: "±0.005mm" },
      { label: "Weight", value: "34 kg" },
      { label: "Lead Time", value: "12 weeks" },
    ],
    program: "Turbofan Engine Program",
    sourceType: "CURRENT_PROJECT",
    sourceRef: "src/pages/Products.tsx",
    verificationStatus: "PROTOTYPE",
  },
  {
    title: "Long-Range Surveillance UAV",
    filterCategory: "UAV Systems",
    description:
      "CFRP composite fixed-wing airframe for 25kg MTOW MALE-class surveillance platform.",
    specs: [
      { label: "MTOW", value: "25 kg" },
      { label: "Wingspan", value: "4.2 m" },
      { label: "Endurance", value: "12 hrs" },
      { label: "Payload", value: "5 kg" },
    ],
    program: "Defense Reconnaissance",
    sourceType: "CURRENT_PROJECT",
    sourceRef: "src/pages/Products.tsx",
    verificationStatus: "PROTOTYPE",
  },
  {
    title: "A320neo Door Surround Frame",
    filterCategory: "Airframe",
    description:
      "Machined aluminium 7075-T651 door surround frame for narrow-body passenger aircraft.",
    specs: [
      { label: "Material", value: "Al 7075-T651" },
      { label: "Tolerance", value: "±0.02mm" },
      { label: "Surface", value: "Anodize Type III" },
      { label: "Lead Time", value: "6 weeks" },
    ],
    program: "A320neo Program",
    sourceType: "CURRENT_PROJECT",
    sourceRef: "src/pages/Products.tsx",
    verificationStatus: "HIGH_RISK",
  },
  {
    title: "Missile Airframe Body Section",
    filterCategory: "Defense",
    description:
      "Precision-machined aluminium airframe body section for short-range surface-to-air missile.",
    specs: [
      { label: "Material", value: "Al 2024-T351" },
      { label: "Circularity", value: "<0.01mm" },
      { label: "Finish", value: "Hard anodize" },
      { label: "Classification", value: "ITAR Controlled" },
    ],
    program: "Defense Program (Classified)",
    sourceType: "CURRENT_PROJECT",
    sourceRef: "src/pages/Products.tsx",
    verificationStatus: "HIGH_RISK",
    notes: "ITAR / classified / missile prototype claim.",
  },
  {
    title: "Satellite Structural Panel Assembly",
    filterCategory: "Space",
    description:
      "Aluminium honeycomb structural panel assembly for small satellite primary structure.",
    specs: [
      { label: "Material", value: "Al Honeycomb" },
      { label: "Mass", value: "2.1 kg" },
      { label: "Flatness", value: "<0.1mm" },
      { label: "Environment", value: "Vac, -150 to +120°C" },
    ],
    program: "ISRO NewSpace Program",
    sourceType: "CURRENT_PROJECT",
    sourceRef: "src/pages/Products.tsx",
    verificationStatus: "HIGH_RISK",
  },
  {
    title: "Wing Assembly Jig & Fixture",
    filterCategory: "GSE",
    description:
      "Precision aircraft assembly jig for wing-fuselage interface alignment, modular steel construction.",
    specs: [
      { label: "Accuracy", value: "±0.05mm" },
      { label: "Material", value: "Structural steel" },
      { label: "Coverage", value: "Full wing span" },
      { label: "Type", value: "Hard tooling" },
    ],
    program: "Regional Jet Program",
    sourceType: "CURRENT_PROJECT",
    sourceRef: "src/pages/Products.tsx",
    verificationStatus: "PROTOTYPE",
  },
  {
    title: "Turbine Exhaust Duct",
    filterCategory: "Engine",
    description:
      "Sheet metal + weld Inconel 625 exhaust duct assembly with integrated heat-shield provisions.",
    specs: [
      { label: "Material", value: "Inconel 625" },
      { label: "Temp Rating", value: "980°C" },
      { label: "Wall Thickness", value: "0.9mm" },
      { label: "Lead Time", value: "10 weeks" },
    ],
    program: "Auxiliary Power Unit",
    sourceType: "CURRENT_PROJECT",
    sourceRef: "src/pages/Products.tsx",
    verificationStatus: "PROTOTYPE",
  },
]

export const oemToolingClaim: SourceMeta = {
  sourceType: "LEGACY_WEBSITE",
  sourceRef: LEGACY_TOOLING,
  verificationStatus: "HIGH_RISK",
  notes:
    "Legacy wording: official tooling vendor for licensees of GE, Safran, Rolls-Royce, Boeing, Airbus, Dassault Aviation, and Lockheed Martin since 2017. Also names Boeing 737–787, CFM LEAP, GE NX, Rolls-Royce Trent. Not stored as a verified product attribute.",
}

export function productImageSrc(key: ImageKey | undefined): string | undefined {
  return key ? images[key] : undefined
}

export function publicProductSpecs(family: ProductFamily): ProductSpec[] {
  const specs = [...family.specifications]
  if (
    family.materials.length > 0 &&
    !specs.some((spec) => /material/i.test(spec.label))
  ) {
    specs.push({ label: "Materials", value: family.materials.join(", ") })
  }
  if (
    family.dimensions &&
    !specs.some((spec) => /size|dimension/i.test(spec.label))
  ) {
    specs.push({ label: "Product sizes", value: family.dimensions })
  }
  if (
    specs.length === 0 &&
    family.applications.length > 0
  ) {
    specs.push({
      label: family.applications.length > 1 ? "Applications" : "Family",
      value: family.applications.join(", "),
    })
  }
  return specs.slice(0, 4)
}
