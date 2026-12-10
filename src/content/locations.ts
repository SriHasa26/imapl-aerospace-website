import { offices } from "./contact"

export interface LocationPoint {
  id: string
  city: string
  country: string
  area: string
  mapLabel: string
  headline: string
  description: string
  capabilities: string[]
  address: string[]
  query: string
  zoom: number
}

const officeLines = (id: string) =>
  offices.find((office) => office.id === id)?.lines ?? []

/**
 * Public manufacturing and business locations.
 * Addresses are sourced from contact.ts; keep map queries aligned with them.
 */
export const locations: LocationPoint[] = [
  {
    id: "peenya-corporate",
    city: "Bengaluru",
    country: "India",
    area: "Peenya",
    mapLabel: "Peenya Industrial Area, Bengaluru",
    headline: "Main Engineering & Manufacturing Base",
    description:
      "India headquarters, corporate office, and IMA's main engineering and precision manufacturing base.",
    capabilities: [
      "Engineering",
      "Precision machining",
      "Assembly",
      "Quality & inspection",
    ],
    address: officeLines("peenya-corporate"),
    query: "73 6th Main 3rd Phase Peenya Industrial Area Bengaluru 560058",
    zoom: 16,
  },
  {
    id: "thigalarapalya-welding",
    city: "Bengaluru",
    country: "India",
    area: "Thigalarapalya",
    mapLabel: "Thigalarapalya, Bengaluru",
    headline: "Welding & Special Processes",
    description:
      "Welding, fabrication and special process operations supporting aerospace tooling and components.",
    capabilities: ["Fabrication", "Welding", "Special processes"],
    address: officeLines("thigalarapalya-welding"),
    query:
      "Sri Raghavendra Industrial Estate Thigalarapalya Main Road Bengaluru 560058",
    zoom: 16,
  },
  {
    id: "ajman-uae",
    city: "Ajman",
    country: "UAE",
    area: "Ajman",
    mapLabel: "Ajman, United Arab Emirates",
    headline: "UAE Business Presence",
    description:
      "IMA's UAE presence supporting regional business operations and customer engagement.",
    capabilities: [
      "Regional office",
      "Business operations",
      "Customer support",
    ],
    address: officeLines("ajman-uae"),
    query: "Ajman United Arab Emirates",
    zoom: 12,
  },
]
