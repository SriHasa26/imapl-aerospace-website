import type { ImageKey } from "./assets"
import { LEGACY_PRECISION, type SourceMeta } from "./types"

/**
 * Customer-facing manufacturing case studies.
 *
 * Each profile is derived from published product-family capabilities and is
 * written without named customers or unverified programme metrics. Keep the
 * challenge / solution / process / outcome structure when editing.
 */
export interface CaseStudy extends SourceMeta {
  id: string
  title: string
  category: string
  componentType: string
  summary: string
  challenge: string
  solution: string
  process: string[]
  processSummary: string
  outcome: string
  image: ImageKey
  alt: string
}

export const caseStudies: CaseStudy[] = [
  {
    id: "precision-components-5-axis",
    title: "5-Axis Aero-Engine Components",
    category: "Precision Machining",
    componentType: "Precision Components",
    summary:
      "Complex aerospace engine components machined from nickel, titanium and PH stainless alloys to demanding tolerances.",
    challenge:
      "Complex engine geometries in Inconel, Nimonic, titanium and PH stainless steels demand stable fixturing, tight tolerances and controlled surface treatment.",
    solution:
      "IMA builds special-to-product fixtures around a full MBD and GD&T workflow, then machines on 3/4/5-axis CNC centres with in-process CMM verification.",
    process: [
      "Process planning, MBD review and CNC/CMM programming",
      "Special-to-product fixturing and 5-axis simultaneous machining",
      "HVOF thermal spray, solution heat treatment and ageing per AMS",
      "CMM and GD&T inspection with AS9102 first-article documentation",
    ],
    processSummary:
      "MBD and CNC/CMM programming · 5-axis machining · HVOF and heat treatment · CMM/AS9102 inspection",
    outcome:
      "Components released to drawing with verified geometry, controlled surface treatment and a complete inspection record.",
    image: "cncGantryBayImage",
    alt: "CNC machining bay at Igniting Minds Aerospace",
    sourceType: "LEGACY_WEBSITE",
    sourceRef: LEGACY_PRECISION,
    verificationStatus: "SOURCE_SUPPORTED",
    notes:
      "Derived from the published precision-components manufacturing description. No named customer or programme is asserted.",
  },
  {
    id: "structural-components-thin-wall",
    title: "Thin-Wall Airframe Structures",
    category: "Structural Machining",
    componentType: "Structural Components",
    summary:
      "Thin-walled aluminium airframe parts machined from solid to near-net shape with heat and distortion control.",
    challenge:
      "Thin-walled aluminium structural parts from 30 mm to 1,200 mm are prone to distortion, chatter and surface-finish damage during heavy material removal.",
    solution:
      "IMA machines from solid to near-net shape using controlled material removal, dedicated workholding and heat-management strategies, then completes AMS secondary operations.",
    process: [
      "Solid-to-near-net machining strategy and fixture planning",
      "3/4/5-axis CNC machining with dilution and heat control",
      "Drilling, tapping and AMS-compliant heat treatment",
      "Dimensional and surface-finish verification before dispatch",
    ],
    processSummary:
      "Fixture planning · 3/4/5-axis machining · AMS heat treatment · dimensional verification",
    outcome:
      "Structural parts delivered to drawing with wall sections held to a 0.5 mm minimum and AMS-compliant heat treatment.",
    image: "manufacturingImage",
    alt: "IMAPL manufacturing shop floor",
    sourceType: "LEGACY_WEBSITE",
    sourceRef: LEGACY_PRECISION,
    verificationStatus: "SOURCE_SUPPORTED",
    notes:
      "Derived from the published structural-components manufacturing description. No named customer or programme is asserted.",
  },
]
