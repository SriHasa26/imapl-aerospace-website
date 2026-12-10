import { lazy, Suspense, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import type { NavigateFn, Page } from '../App'
import CaseStudyModal from '../components/CaseStudyModal'
import HeroBackdrop from '../components/HeroBackdrop'
import LocationsMap from '../components/LocationsMap'
import SitePhoto from '../components/SitePhoto'
import SplashCursor from '../components/SplashCursor'
import { images } from '../content/assets'
import { caseStudies, type CaseStudy } from '../content/caseStudies'
import { email } from '../content/contact'
import { locations } from '../content/locations'
import { catalogFillClass, imageFrame, isTechnicalPhoto, photoClass, productWellClass } from '../content/imagePresentation'
import {
  capabilities as capabilityRecords,
  capabilityPageSections,
  type CapabilityRecord,
} from '../content/capabilities'
import {
  description,
  foundingYear,
  headquarters,
  officialName,
  publicWorkAreas,
  shortName,
  staffCount,
  workAreaDescriptions,
} from '../content/company'
import { facilityArea } from '../content/facilities'
import { industries as industryRecords } from '../content/industries'
import {
  productFamilies,
  productImageSrc,
  publicProductSpecs,
} from '../content/products'
import {
  inspectionProcesses,
  loadTesting,
  partMarking,
  publishedCertifications,
  qualityMetricsPrototype,
} from '../content/quality'
import { isConflicting, isPublishable, type MaybeConflicting } from '../content/types'

interface Props {
  navigate: NavigateFn
}

function useReveal() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); observer.disconnect() } },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return { ref, visible }
}

function ArrowRight({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  )
}

function SectionLabel({ text, className = "text-sm" }: { text: string; className?: string }) {
  return (
    <p className={`flex gap-3 mb-3 min-w-0 w-full max-w-full font-mono ${className} text-orange uppercase tracking-[0.12em] sm:tracking-[0.16em] leading-snug`}>
      <span className="mt-[0.55em] w-7 h-px bg-orange shrink-0" aria-hidden="true" />
      <span className="min-w-0 flex-1">{text}</span>
    </p>
  )
}

const PrismaticBurst = lazy(() => import('../components/PrismaticBurst'))

function DeferredPrismaticBurst() {
  const ref = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setReady(true)
          observer.disconnect()
        }
      },
      { rootMargin: '240px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="absolute inset-0">
      {ready && (
        <Suspense fallback={null}>
          <PrismaticBurst
            animationType="rotate3d"
            intensity={0.7}
            speed={0.22}
            distort={0}
            paused={false}
            offset={{ x: 0, y: 0 }}
            hoverDampness={0.2}
            rayCount={0}
            mixBlendMode="lighten"
            colors={['#ffffff', '#7EB6E8', '#003580']}
          />
        </Suspense>
      )}
    </div>
  )
}

function publishedValue<T>(field: MaybeConflicting<T>): T | undefined {
  if (isConflicting(field)) return undefined
  if (!isPublishable(field.verificationStatus)) return undefined
  return field.value
}

function unique(values: string[]): string[] {
  return [...new Set(values.filter(Boolean))]
}

function composeSection(capabilityIds: string[]) {
  const records = capabilityIds
    .map((id) => capabilityRecords.find((capability) => capability.id === id))
    .filter((capability): capability is CapabilityRecord => {
      if (!capability) return false
      return isPublishable(capability.verificationStatus)
    })

  const primary = records[0]
  if (!primary) return undefined

  const materials = unique(records.flatMap((record) => record.materials))
  const details = unique(records.flatMap((record) => record.technicalDetails))

  return {
    title: primary.title,
    desc: primary.description,
    items: details.slice(0, 3),
    materials,
  }
}

const capabilityIcons: Record<string, ReactNode> = {
  '01': (
    <svg viewBox="0 0 32 32" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.2">
      <rect x="4" y="20" width="24" height="4" rx="0.5" />
      <path d="M16 20V8M10 14l6-6 6 6" />
      <circle cx="16" cy="8" r="2" />
    </svg>
  ),
  '02': (
    <svg viewBox="0 0 32 32" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.2">
      <path d="M4 10h24M4 16h24M4 22h24" />
      <path d="M8 10V22M16 10V22M24 10V22" strokeDasharray="2 2" />
    </svg>
  ),
  '03': (
    <svg viewBox="0 0 32 32" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.2">
      <path d="M4 16 L16 8 L28 16 L16 24 Z" />
      <path d="M4 16 L28 16M16 8 L16 24" strokeDasharray="2 2" />
    </svg>
  ),
  '04': (
    <svg viewBox="0 0 32 32" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.2">
      <rect x="4" y="4" width="10" height="10" />
      <rect x="18" y="4" width="10" height="10" />
      <rect x="11" y="18" width="10" height="10" />
      <path d="M9 14v4h14v-4" />
    </svg>
  ),
  '05': (
    <svg viewBox="0 0 32 32" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.2">
      <ellipse cx="16" cy="16" rx="12" ry="12" />
      <ellipse cx="16" cy="16" rx="8" ry="8" />
      <ellipse cx="16" cy="16" rx="3" ry="3" />
    </svg>
  ),
  '06': (
    <svg viewBox="0 0 32 32" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.2">
      <path d="M4 28L14 18l4 4L28 8" />
      <circle cx="26" cy="10" r="4" />
      <path d="M26 6v4h4" strokeWidth="0.8" />
    </svg>
  ),
}

const publicFoundingYear = publishedValue(foundingYear)
const publicHeadquarters = publishedValue(headquarters)
const publicStaffCount = publishedValue(staffCount)
const publicFacilityArea = publishedValue(facilityArea)

const identityBand = [
  { val: shortName.value, label: 'Aerospace Manufacturing' },
  { val: 'MRO', label: 'Tooling Solutions' },
  { val: 'CNC', label: 'Precision Machining' },
  { val: 'GSE', label: 'Ground Support Equipment' },
]

const overviewOverlay = [
  publicFacilityArea
    ? { val: publicFacilityArea, unit: 'AREA', label: 'Facility' }
    : { val: shortName.value, unit: 'AEROSPACE', label: 'Manufacturing' },
  publicStaffCount
    ? { val: publicStaffCount, unit: 'STAFF', label: 'Workforce' }
    : { val: 'MRO', unit: 'TOOLING', label: 'Solutions' },
  publicFoundingYear
    ? { val: publicFoundingYear, unit: 'EST.', label: 'Founded' }
    : { val: 'CNC', unit: 'MACHINING', label: 'Precision' },
]

const overviewList = publicWorkAreas.slice(0, 4)

const homeCapabilities: Array<{
  num: string
  title: string
  desc: string
  items: string[]
  icon: ReactNode
}> = [
  {
    num: '01',
    title: 'CNC MACHINING',
    desc: '3, 4 and 5-axis CNC machining of aerospace components, with CAD/CAM and process planning under one roof.',
    items: [
      '3, 4 and 5-axis CNC machining',
      'CAD / CAM & process planning',
      'Product size 3 mm–1250 mm',
    ],
    icon: capabilityIcons['01'],
  },
  {
    num: '02',
    title: 'TOOLING',
    desc: 'Airframe and aero-engine tooling, including build, strip and maintenance tooling. Tool sizes from 10 mm to 4+ meters, with positional tolerances below 20 microns on diameters over 1 m.',
    items: [
      'Tool sizes 10 mm to 4+ meters',
      'Positional tolerances below 20 microns on >1 m diameters',
      'Build, strip and maintenance tooling',
    ],
    icon: capabilityIcons['02'],
  },
  {
    num: '03',
    title: 'JIGS & FIXTURES',
    desc: 'Turning, milling, welding, EDM, and inspection fixtures designed for complex geometries and process stability.',
    items: [
      'Milling and turning fixtures',
      'Welding and EDM fixtures',
      'Assembly and inspection fixtures',
    ],
    icon: capabilityIcons['03'],
  },
  {
    num: '04',
    title: 'ASSEMBLY',
    desc: 'Precise assembly to meet functional and performance requirements, supported by dedicated assembly fixtures.',
    items: [
      'Assembly fixtures',
      'Functional and performance requirements',
    ],
    icon: capabilityIcons['04'],
  },
  {
    num: '05',
    title: 'PART MARKING',
    desc: 'Chemical etching, dot peening, laser marking, and screen printing as specified for the component.',
    items: [
      'Laser marking as per customer specification',
      'Chemical etching and dot peening',
      'Screen printing',
    ],
    icon: capabilityIcons['05'],
  },
  {
    num: '06',
    title: 'INSPECTION',
    desc: 'In-process and final inspection, including dimensional and geometric verification, CMM programming, stage inspection, NDT, and pre-dispatch inspection.',
    items: [
      'CMM programming and stage inspection',
      'Dimensional and geometric measurement',
      'NDT and pre-dispatch inspection',
    ],
    icon: capabilityIcons['06'],
  },
]


const homeCapabilityHighlights: Array<{ num: string; title: string; detail: string; hash: string }> = [
  {
    num: '01',
    title: 'Manufacturing Engineering',
    detail: 'CAD/CAM, process planning, tooling design and manufacturing engineering.',
    hash: 'cap-01',
  },
  {
    num: '02',
    title: 'Precision Machining',
    detail: '3, 4 and 5-axis CNC machining, turning and VTL capabilities.',
    hash: 'cap-02',
  },
  {
    num: '03',
    title: 'Fabrication',
    detail: 'Duplex, carbon, tool, aluminium, nickel and stainless steel welding, plus special-purpose tooling fabrication.',
    hash: 'cap-03',
  },
  {
    num: '04',
    title: 'Assembly',
    detail: 'Precision assembly of tooling, fixtures and aerospace subassemblies, validated to drawing and functional requirements.',
    hash: 'cap-04',
  },
  {
    num: '05',
    title: 'Load Testing',
    detail: 'Dead-weight and digital load testing of tooling, fixtures and structural assemblies to customer specification.',
    hash: 'cap-05',
  },
  {
    num: '06',
    title: 'Surface Treatments',
    detail: 'Anodising, plating, painting and conversion coatings to specified corrosion, wear and finish requirements.',
    hash: 'cap-06',
  },
  {
    num: '07',
    title: 'Special Processes',
    detail: 'Heat treatment, plating, anodising and black oxide, applied to applicable specifications with full traceability.',
    hash: 'cap-07',
  },
  {
    num: '08',
    title: 'Part Marking',
    detail: 'Laser marking, chemical etching, dot peening and screen printing for permanent identification.',
    hash: 'cap-08',
  },
  {
    num: '09',
    title: 'Packing & Preservation',
    detail: 'Cleaning, protective packing and corrosion prevention for safe storage, handling and dispatch.',
    hash: 'cap-09',
  },
]


const publicIndustries = industryRecords.filter((industry) => isPublishable(industry.verificationStatus))

const industryCardHeadings: Record<string, string> = {
  "aerospace-manufacturing": "Aero Engine Tooling",
  "mro": "Aircraft Tooling",
  "ground-support": "Precision Components",
}

const publicFamilies = productFamilies.filter((family) => isPublishable(family.verificationStatus))
const featuredProducts = [
  ...publicFamilies.filter((family) => productImageSrc(family.image)),
  ...publicFamilies.filter((family) => !productImageSrc(family.image)),
].slice(0, 3)

const workflowStageTitles: Record<string, string> = {
  '01': 'Process Planning',
  '02': 'STPT',
  '03': 'Manufacturing',
  '04': 'ASSEMBLY',
  '05': 'Final Inspection',
  '06': 'Packing',
}

const workflowStageDescriptions: Record<string, string> = {
  '01': 'Contract Review, Drawing Interpretation, BoM creation, PFC, Stage Modeling, Stage Drawing, Assembly Instructions, Control Plan, Quality Plan, Packing Definition, Fixtures and Gauges planning, Work Instructions, CNC Programming and CMM Programming.',
  '02': 'Special to Product Tooling that includes - Cutting Tools, Jigs and Fixtures Manufacturing, Gauges Manufacturing and Load Test Tooling.',
  '03': 'This controls the sequence of manufacturing of all detail parts and acceptance of the same per drawing prior and offer for assembly kitting.',
  '04': 'Assembly of detail parts per drawing and validate assembly for final acceptance criteria that includes load test / assembly dimension requirements.',
  '05': 'Prepare final inspection of the product for customer source inspection.',
  '06': 'Final Packaging of the product inline to customer logistics requirements so the product is delivered in contaminated and damage proof conditions.',
}

const workflow = homeCapabilities.map((cap) => ({
  step: cap.num,
  title: workflowStageTitles[cap.num] ?? cap.title,
  desc: workflowStageDescriptions[cap.num] ?? cap.desc,
  items: cap.items,
  icon: cap.icon,
}))

const publicInspection = isPublishable(inspectionProcesses.verificationStatus) ? inspectionProcesses.methods : []
const publicLoadTesting = isPublishable(loadTesting.verificationStatus) ? loadTesting.methods : []
const publicPartMarking = isPublishable(partMarking.verificationStatus) ? partMarking.methods : []
const publicCerts = publishedCertifications.filter((cert) => isPublishable(cert.verificationStatus))
const publicMetrics = isPublishable(qualityMetricsPrototype.verificationStatus) ? qualityMetricsPrototype.items : []

const qualityCards = publicCerts.length > 0
  ? publicCerts.map((cert) => ({ cert: cert.code, desc: cert.name }))
  : [
    publicInspection[0] ? { cert: 'Inspection', desc: publicInspection[0] } : undefined,
    publicInspection[1] ? { cert: 'Geometry', desc: publicInspection[1] } : undefined,
    publicLoadTesting[0] ? { cert: 'Load Testing', desc: publicLoadTesting[0] } : undefined,
    publicPartMarking[0] ? { cert: 'Part Marking', desc: publicPartMarking[0] } : undefined,
  ].filter((card): card is { cert: string; desc: string } => Boolean(card))

const qualityOverlay = publicMetrics.length > 0
  ? publicMetrics.slice(0, 3).map((item) => {
    const [val, ...rest] = item.split(' ')
    return { val, label: rest.join(' ') || item }
  })
  : [
    { val: 'Inspect', label: publicInspection[0] ?? 'Dimensional inspection' },
    { val: 'Load', label: publicLoadTesting[0] ?? 'Load testing' },
    { val: 'Mark', label: publicPartMarking[2] ?? publicPartMarking[0] ?? 'Part marking' },
  ]

const facilityDivisions = [
  {
    code: 'IMA',
    title: 'Aerospace Manufacturing',
    desc: 'Engineering-led production of precision components, tooling and assemblies.',
  },
  {
    code: 'CNC',
    title: 'Precision Machining',
    desc: '3, 4 and 5-axis CNC machining, CAD/CAM and CMM inspection.',
  },
  {
    code: 'MRO',
    title: 'Maintenance Tooling',
    desc: 'Tooling, fixtures and support equipment for repair and overhaul.',
  },
  {
    code: 'GSE',
    title: 'Ground Support Equipment',
    desc: 'On-wing support, jacks, tow bars, nacelle tooling and access platforms.',
  },
]

const workAreaLinks: Array<{ title: string; desc: string; hash: string }> = [
  {
    title: 'Aero Engine Tooling',
    desc: workAreaDescriptions['Aero Engine Tooling'] ?? '',
    hash: '#engine',
  },
  {
    title: 'Precision Aerospace Components',
    desc: workAreaDescriptions['Precision Aerospace Components'] ?? '',
    hash: '#airframe',
  },
  {
    title: 'MRO Tooling Solutions',
    desc: workAreaDescriptions['MRO Tooling Solutions'] ?? '',
    hash: '#gse',
  },
]

const careerPropositions = [
  {
    title: 'Engineering',
    desc: 'Design, plan and solve real manufacturing challenges.',
  },
  {
    title: 'Manufacturing',
    desc: 'Hands-on CNC machining, tooling and production work.',
  },
  {
    title: 'Quality',
    desc: 'Inspection, CMM verification and aerospace standards.',
  },
  {
    title: 'Career Development',
    desc: 'Learning, mentorship and clear progression.',
  },
]

const careerPhotos = [
  {
    src: images.capabilityCncOperatorImage,
    alt: 'IMAPL engineer operating a CNC machine',
  },
  {
    src: images.qualityDimensionalInspection,
    alt: 'IMAPL inspection engineer measuring an aerospace component',
  },
  {
    src: images.aboutHeroImage,
    alt: 'IMAPL engineers reviewing manufacturing plans',
  },
  {
    src: images.careersGroupImage,
    alt: 'Igniting Minds Aerospace team',
  },
]

const publicCaseStudies = caseStudies.filter((study) => isPublishable(study.verificationStatus))

const resourceNotices = workAreaLinks.map((area) => ({
  tag: 'Work Area',
  title: area.title,
  excerpt: area.desc,
  hash: area.hash,
}))

const companySummary = `${officialName.value} (${shortName.value}) is an ${description.value.charAt(0).toLowerCase()}${description.value.slice(1)}`

function ProcessWorkflow({
  steps,
  visible,
  navigate,
}: {
  steps: typeof workflow
  visible: boolean
  navigate: (page: Page) => void
}) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const count = steps.length
  const current = steps[active]
  const progress = count > 1 ? (active / (count - 1)) * 100 : 0

  useEffect(() => {
    if (!visible || paused || count < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => {
      setActive((index) => (index + 1) % count)
    }, 4500)
    return () => window.clearInterval(id)
  }, [visible, paused, count])

  if (!current) return null

  return (
    <div
      className={`process-workflow ${visible ? 'is-visible' : ''}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="process-header flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-20">
        <div className="flex-1 min-w-0">
          <SectionLabel text="Our Process" />
          <h2 className="font-display font-bold text-navy text-4xl lg:text-5xl uppercase leading-tight sm:whitespace-nowrap mt-4">
            From Brief To Finished Part
          </h2>
          <p className="mt-5 max-w-none text-mid text-sm lg:text-base leading-relaxed">
            Six connected stages: From process planning through packaging, every project moves with a clear path from PO to dispatch.
          </p>
        </div>
        <div className="flex items-center gap-4 shrink-0">
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-orange">
            Stage {current.step} / 0{count}
          </div>
          <div className="hidden sm:flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-mid">
            <span className={`h-1.5 w-1.5 rounded-full ${paused ? 'bg-mid' : 'bg-orange process-live-dot'}`} />
            {paused ? 'Paused' : 'Live sequence'}
          </div>
        </div>
      </div>

      <div className="process-timeline relative mb-10">
        <div className="process-timeline-track hidden lg:block absolute top-[27px] left-[6%] right-[6%]" />
        <div className="hidden lg:block absolute top-[27px] left-[6%] right-[6%] h-[2px] overflow-hidden">
          <div
            className="process-timeline-progress h-full origin-left"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex gap-5 overflow-x-auto pb-2 lg:grid lg:grid-cols-6 lg:gap-7 lg:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {steps.map((step, index) => {
            const isActive = index === active
            return (
              <button
                type="button"
                key={step.step}
                onClick={() => {
                  setActive(index)
                  setPaused(true)
                }}
                className={`process-stage min-w-[9.5rem] lg:min-w-0 text-left lg:text-center group ${isActive ? 'is-active' : ''}`}
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <div className="flex lg:justify-center mb-5">
                  <div className="relative">
                    <div
                      aria-hidden="true"
                      className={`process-node absolute inset-0 pointer-events-none ${isActive ? 'process-node-active' : ''}`}
                    />
                    <div
                      className={`relative z-10 w-14 h-14 flex items-center justify-center border transition-all duration-300 ${
                        isActive
                          ? 'bg-orange border-orange text-white'
                          : 'bg-navy border-navy text-orange group-hover:border-orange group-hover:-translate-y-0.5'
                      }`}
                    >
                      <span className="font-mono text-sm font-semibold">{step.step}</span>
                    </div>
                  </div>
                </div>
                <div className={`font-mono text-[10px] uppercase tracking-[0.16em] mb-2 ${isActive ? 'text-orange' : 'text-mid'}`}>
                  Stage {step.step}
                </div>
                <h3 className={`font-display font-bold uppercase leading-tight min-h-[2.5rem] lg:min-h-[2.6rem] ${isActive ? 'text-orange' : 'text-navy group-hover:text-orange'}`}>
                  {step.title}
                </h3>
              </button>
            )
          })}
        </div>
      </div>

      <div className="process-panel relative text-white">
        <div className="absolute top-6 right-6 hidden md:block pointer-events-none">
          <span className="font-display font-black text-white/10 text-7xl leading-none">{current.step}</span>
        </div>
        <div className="absolute top-0 left-0 h-1 w-full bg-white/10">
          <div
            key={`${current.step}-${paused ? 'paused' : 'live'}`}
            className={`h-full bg-orange ${paused ? '' : 'process-timer'}`}
            style={{ width: paused ? `${progress}%` : undefined }}
          />
        </div>
        <div key={current.step} className="process-feature-swap process-panel-inner relative grid lg:grid-cols-[auto_minmax(0,1fr)_auto] gap-8 lg:gap-10 p-7 sm:p-9 lg:p-12">
          <div className="process-panel-icon w-16 h-16 sm:w-20 sm:h-20 border border-orange/40 text-orange flex items-center justify-center">
            {current.icon}
          </div>
          <div>
            <div className="font-mono text-[11px] text-orange uppercase tracking-[0.18em] mb-3.5">
              Current stage
            </div>
            <h3 className="font-display font-black text-white text-3xl lg:text-4xl uppercase leading-tight mb-4">
              {current.title}
            </h3>
            <p className="text-steel text-sm lg:text-base leading-relaxed max-w-2xl mb-6">
              {current.desc}
            </p>
            {current.items.length > 0 && (
              <ul className="flex flex-wrap gap-2.5">
                {current.items.map((item) => (
                  <li
                    key={item}
                    className="process-tag font-mono text-[11px] uppercase tracking-wider text-orange border border-orange/25 bg-orange/10 px-3 py-1.5"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="flex flex-col justify-between gap-6 lg:items-end">
            <div className="font-mono text-[11px] uppercase tracking-widest text-steel lg:text-right">
              {active + 1 < count ? `Next: ${steps[active + 1].title}` : 'Final inspection stage'}
            </div>
            <button
              type="button"
              onClick={() => navigate('capabilities')}
              className="btn-chamfer group bg-orange hover:bg-orange-light text-white font-medium text-sm tracking-wide px-6 py-3.5 flex items-center gap-3 transition-all duration-200 w-fit hover:-translate-y-0.5"
            >
              View this capability
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Home({ navigate }: Props) {
  const revealCaps = useReveal()
  const revealIndustries = useReveal()
  const revealWorkflow = useReveal()
  const revealQuality = useReveal()
  const revealCase = useReveal()
  const revealNews = useReveal()
  const [openStudy, setOpenStudy] = useState<CaseStudy | null>(null)
  const [activeLocationId, setActiveLocationId] = useState(locations[0]?.id ?? '')

  return (
    <div>
      {/* ── HERO ── */}
      <section className="home-section min-h-screen min-h-[100svh] flex flex-col overflow-hidden bg-navy" aria-label="Igniting Minds Aerospace manufacturing">
        <HeroBackdrop />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/55 via-navy/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-navy/15" />
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-orange/15" />
        <div className="absolute inset-0 blueprint-grid opacity-[0.08]" />

        <div className="relative flex-1 flex flex-col justify-center max-w-[1440px] mx-auto w-full min-w-0 px-6 xl:px-12 pt-24 pb-8 lg:pt-24 lg:pb-10">
          <div className="max-w-3xl xl:max-w-4xl anim-fade-up min-w-0">
            <SectionLabel text="Aerospace Engineering & Manufacturing" className="text-[11px] sm:text-sm" />
            <h1 className="font-display font-black text-white uppercase leading-[0.98] tracking-[-0.02em] text-[clamp(2.4rem,5.4vw,5.75rem)] [text-shadow:0_8px_32px_rgba(10,20,38,0.55)]">
              IGNITING<br />
              THE FUTURE<br />
              <span className="text-orange">MANUFACTURING</span>
            </h1>
            <p className="mt-5 max-w-xl text-steel text-base lg:text-lg leading-relaxed [text-shadow:0_2px_10px_rgba(10,20,38,0.65)]">
              {description.value}
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <button
                onClick={() => navigate('capabilities')}
                className="btn-chamfer group bg-orange hover:bg-orange-light text-white font-medium text-sm tracking-wide px-8 py-3.5 flex items-center gap-3 transition-all duration-200 hover:-translate-y-0.5"
              >
                Explore Capabilities
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => navigate('quote')}
                className="btn-chamfer group border border-orange/60 text-orange hover:bg-orange/10 hover:border-orange font-medium text-sm tracking-wide px-8 py-3.5 flex items-center gap-3 transition-all duration-200 glass-dark hover:-translate-y-0.5"
              >
                Request a Quote
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          <div className="mt-auto pt-8 lg:pt-10">
            <div className="border-t border-white/15 pt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 lg:gap-10">
              {identityBand.slice(0, 3).map((item) => (
                <div key={item.label}>
                  <div className="font-display font-black text-white text-3xl lg:text-4xl tracking-tight [text-shadow:0_2px_10px_rgba(10,20,38,0.65)]">{item.val}</div>
                  <div className="font-mono text-[11px] text-orange uppercase tracking-[0.16em] mt-2 [text-shadow:0_1px_6px_rgba(10,20,38,0.65)]">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── COMPANY OVERVIEW ── */}
      <section className="home-section bg-off py-24">
        <div className="max-w-[1440px] mx-auto px-6 xl:px-12">
          <div className="home-overview-grid grid md:grid-cols-2 gap-6 lg:gap-8">
            <div className="home-overview-media">
              <div className="home-overview-media-frame home-overview-media-frame--factory">
                <img
                  src={images.overviewTeamFactory}
                  alt="Igniting Minds Aerospace team on the manufacturing shop floor"
                  width={1920}
                  height={1453}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  loading="lazy"
                  decoding="async"
                  className="home-overview-img home-overview-img--factory"
                />
                <div className="home-overview-overlay">
                  <div className="grid grid-cols-3 gap-4">
                    {overviewOverlay.map(s => (
                      <div key={s.label} className="text-center">
                        <div className="font-display font-bold text-white text-xl">{s.val}</div>
                        <div className="font-mono text-[10px] text-orange tracking-widest mt-1">{s.unit} · {s.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-orange/70 pointer-events-none" />
                <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-orange/70 pointer-events-none" />
              </div>
              <div className="home-overview-media-frame home-overview-media-frame--seated">
                <img
                  src={images.overviewTeamSeated}
                  alt="Igniting Minds Aerospace leadership and team"
                  width={1920}
                  height={618}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  loading="lazy"
                  decoding="async"
                  className="home-overview-img home-overview-img--seated"
                />
              </div>
            </div>

            <div>
              <SectionLabel text="Company Overview" />
              <h2 className="font-display font-bold text-navy text-4xl lg:text-5xl uppercase leading-tight mb-5">
                Engineering Excellence<br />
                <span className="text-orange">At Every Scale</span>
              </h2>
              <p className="text-mid leading-relaxed mb-5">
                {companySummary}
              </p>
              <p className="text-mid leading-relaxed mb-6">
                Work areas include aero-engine tooling, precision aerospace components, MRO tooling, and integrated engineering and manufacturing.
              </p>
              <ul className="space-y-3 mb-8">
                {overviewList.map(item => (
                  <li key={item} className="flex items-start gap-3 text-sm text-mid">
                    <div className="w-4 h-4 border border-orange flex items-center justify-center shrink-0 mt-0.5">
                      <svg viewBox="0 0 12 12" className="w-2.5 h-2.5 text-orange" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M2 6l3 3 5-5" />
                      </svg>
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => navigate('about')}
                className="btn-chamfer group bg-navy hover:bg-navy-light text-white font-medium text-sm tracking-wide px-7 py-3.5 flex items-center gap-3 transition-all duration-200 w-fit hover:-translate-y-0.5"
              >
                Learn About Us
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── CAPABILITIES ── */}
      <section className="home-section caps-type-section min-h-screen min-h-[100svh] bg-navy">
        <div className="caps-type-inner max-w-[1440px] mx-auto w-full px-6 xl:px-12 py-12 lg:py-0">
          <div ref={revealCaps.ref} className={`caps-type-header reveal ${revealCaps.visible ? 'visible' : ''}`}>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8 lg:mb-0">
              <div className="min-w-0">
                <div className="caps-kicker">
                  <SectionLabel text="Manufacturing Capabilities" />
                </div>
                <h2 className="caps-heading font-black text-white uppercase leading-[0.95]">
                  From Engineering Design To Final Delivery
                </h2>
                <p className="text-steel leading-relaxed mt-5 max-w-2xl">
                  End-to-end aerospace manufacturing capabilities combining engineering expertise, precision manufacturing, specialised processes, and rigorous quality control to meet demanding customer requirements.
                </p>
              </div>
              <button
                onClick={() => navigate('capabilities')}
                className="caps-link group flex items-center gap-2 text-orange uppercase hover:text-white transition-colors shrink-0"
              >
                All Capabilities
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          <div className="caps-fill-grid grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {homeCapabilityHighlights.map((cap, i) => (
              <button
                type="button"
                key={cap.num}
                className={`caps-card im-card im-card-hover group text-left relative overflow-hidden h-full p-6 reveal ${revealCaps.visible ? 'visible' : ''}`}
                style={{ transitionDelay: `${i * 80}ms` }}
                onClick={() => navigate('capabilities', cap.hash)}
                aria-label={`View ${cap.title} capability`}
              >
                <span
                  aria-hidden="true"
                  className="caps-card-ghost absolute font-display font-black leading-none text-white/[0.05] group-hover:text-orange/[0.14] transition-colors duration-300 pointer-events-none select-none"
                >
                  {cap.num}
                </span>
                <div className="relative">
                  <div className="caps-card-head flex items-center gap-3 mb-3">
                    <h3 className="caps-card-title font-bold text-white uppercase group-hover:text-orange transition-colors min-w-0">
                      {cap.title}
                    </h3>
                  </div>
                  <p className="caps-card-copy text-steel">{cap.detail}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>


      {/* ── INDUSTRIES ── */}
      <section className="home-section industries-screen min-h-screen min-h-[100svh] bg-off">
        <div className="industries-screen-inner max-w-[1440px] mx-auto px-6 xl:px-12 py-16 lg:py-20">
          <div ref={revealIndustries.ref} className={`reveal ${revealIndustries.visible ? 'visible' : ''} shrink-0`}>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8">
              <div>
                <SectionLabel text="Industries Served" />
                <h2 className="font-display font-bold text-navy text-4xl lg:text-5xl uppercase leading-tight sm:whitespace-nowrap">
                  Aerospace Manufacturing
                </h2>
              </div>
              <button
                onClick={() => navigate('industries')}
                className="flex items-center gap-2 text-orange font-mono text-xs uppercase tracking-widest hover:text-navy transition-colors shrink-0"
              >
                All Industries <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          <div className="industries-fill-grid grid lg:grid-cols-12 gap-4">
            {publicIndustries.map((ind, i) => {
              const src = ind.image ? images[ind.image] : images.manufacturingImage
              const featured = i === 0
              const catalog = catalogFillClass(src)
              const spanClass = featured ? 'lg:col-span-7 lg:row-span-2 lg:min-h-0' : 'lg:col-span-5 lg:min-h-0'

              if (catalog) {
                return (
                  <button
                    key={ind.id}
                    onClick={() => navigate('industries')}
                    className={`home-industry-card group flex flex-col text-left reveal ${revealIndustries.visible ? 'visible' : ''} ${featured ? 'home-industry-card--featured' : ''} ${spanClass}`}
                    style={{ transitionDelay: `${i * 80}ms` }}
                  >
                    <div className="home-industry-card-well relative shrink-0">
                      <SitePhoto
                        src={src}
                        alt={ind.industry}
                        role={isTechnicalPhoto(src) ? 'photo' : 'decorative'}
                        frame="landscape"
                        className="absolute inset-0 im-photo-hover p-3"
                      />
                    </div>
                    <div className="home-industry-card-body flex-1 flex flex-col justify-center">
                      <p className="font-mono text-[11px] text-orange uppercase tracking-wider mb-1.5">
                        {ind.workAreas?.[0] ?? 'Aerospace'}
                      </p>
                      <h3 className="font-display font-bold text-white text-lg lg:text-xl uppercase leading-tight">
                        {industryCardHeadings[ind.id] ?? ind.industry}
                      </h3>
                      <p className="text-steel text-sm leading-relaxed mt-2 line-clamp-2">{ind.description}</p>
                      <div className="mt-3 flex items-center gap-2 text-orange group-hover:text-white transition-colors">
                        <span className="font-mono text-xs uppercase tracking-wider">Learn more</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </button>
                )
              }

              return (
                <button
                  key={ind.id}
                  onClick={() => navigate('industries')}
                  className={`relative min-h-[18rem] text-left group overflow-hidden bg-navy reveal ${revealIndustries.visible ? 'visible' : ''} ${spanClass}`}
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <SitePhoto
                    src={src}
                    alt={ind.industry}
                    role={isTechnicalPhoto(src) ? 'photo' : 'decorative'}
                    frame={featured ? 'panorama' : 'landscape'}
                    className={`absolute inset-0 im-photo-hover${isTechnicalPhoto(src) ? ' p-6 sm:p-8' : ''}`}
                  />
                  <div className="absolute inset-0 im-overlay-caption" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-6">
                    <h3 className="font-display font-bold text-white text-xl lg:text-2xl uppercase leading-tight">
                      {industryCardHeadings[ind.id] ?? ind.industry}
                    </h3>
                    <p className="font-mono text-[11px] text-orange/90 mt-1 tracking-wider">
                      {ind.workAreas?.[0] ?? 'Aerospace'}
                    </p>
                    <p className="text-steel text-sm leading-relaxed mt-2 line-clamp-2">{ind.description}</p>
                    <div className="mt-3 flex items-center gap-2 text-white/70 group-hover:text-white transition-colors">
                      <span className="font-mono text-xs uppercase tracking-wider">Learn more</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ── */}
      <section className="home-section bg-navy py-24 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 xl:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8">
            <div>
              <SectionLabel text="Featured Products" />
              <h2 className="font-display font-bold text-white text-4xl lg:text-5xl uppercase leading-tight sm:whitespace-nowrap">
                Built for Critical Applications
              </h2>
            </div>
            <button
              onClick={() => navigate('products')}
              className="flex items-center gap-2 text-orange font-mono text-sm uppercase tracking-widest hover:text-white transition-colors shrink-0"
            >
              All Products <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {featuredProducts.map(product => {
              const img = productImageSrc(product.image) ?? images.precisionComponents
              const specs = publicProductSpecs(product).slice(0, 3)
              return (
                <button
                  key={product.id}
                  onClick={() => navigate('products')}
                  className="im-card im-card-hover text-left group overflow-hidden h-full flex flex-col"
                >
                  <div
                    className={`${imageFrame.card} shrink-0 ${productWellClass(img) || 'bg-navy im-media-product'}`}
                  >
                    <SitePhoto
                      src={img}
                      alt={product.name}
                      frame="card"
                      className="im-photo-hover"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="font-mono text-[11px] text-orange uppercase tracking-widest mb-2">{product.category}</div>
                    <h3 className="font-display font-bold text-white text-3xl uppercase leading-tight mb-2 group-hover:text-orange transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-steel text-sm leading-relaxed mb-4">{product.shortDescription}</p>
                    {specs.length > 0 && (
                      <div className="mt-auto border-t border-border-dark pt-3 grid grid-cols-3 gap-2">
                        {specs.map((spec) => (
                          <div key={spec.label}>
                            <div className="font-mono text-[10px] text-steel/70 uppercase tracking-wider">{spec.label}</div>
                            <div className="font-mono text-xs text-white mt-0.5">{spec.value}</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── MANUFACTURING WORKFLOW ── */}
      <section className="home-section process-screen">
        <div className="process-screen-glow" aria-hidden="true" />
        <div ref={revealWorkflow.ref} className="process-screen-inner relative max-w-[1440px] mx-auto w-full px-6 xl:px-12">
          <ProcessWorkflow
            steps={workflow}
            visible={revealWorkflow.visible}
            navigate={navigate}
          />
        </div>
      </section>

      {/* ── QUALITY ── */}
      <section className="home-section home-quality">
        <div className="home-quality-ambient" aria-hidden="true" />
        <div className="home-quality-grid" aria-hidden="true" />
        <div className="home-quality-scan" aria-hidden="true" />
        <div
          ref={revealQuality.ref}
          className={`home-quality-inner relative max-w-[1440px] mx-auto w-full px-6 xl:px-12 ${revealQuality.visible ? 'is-visible' : ''}`}
        >
          <div className="home-quality-layout">
            <div className="home-quality-copy">
              <SectionLabel text="Quality Assurance" />
              <h2 className="home-quality-heading font-display font-bold text-navy text-4xl lg:text-5xl uppercase leading-tight mb-5">
                Inspection.<br />Load Testing.<br />Marking.
              </h2>
              <p className="home-quality-lede text-mid leading-relaxed mb-6">
                Dimensional, geometric, and CMM inspection, NDT, load testing, and part marking.
              </p>
              <div className="home-quality-certs">
                {qualityCards.map((item) => (
                  <div key={item.cert} className="home-quality-cert">
                    <div className="home-quality-cert-mark" aria-hidden="true" />
                    <div className="font-display font-bold text-navy text-lg uppercase leading-tight">{item.cert}</div>
                    <div className="font-mono text-[11px] text-mid mt-1.5 tracking-wider leading-relaxed">{item.desc}</div>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => navigate('quality')}
                className="home-quality-cta flex items-center gap-2 text-orange font-mono text-xs uppercase tracking-widest"
              >
                View Quality Policy <ArrowRight className="home-quality-cta-arrow w-3.5 h-3.5" />
              </button>
            </div>

            <div className="home-quality-media">
              <div className="home-quality-media-glow" aria-hidden="true" />
              <div className="home-quality-frame">
                <SitePhoto
                  src={images.qualityImage}
                  alt="Precision inspection equipment"
                  frame="banner"
                  loading="lazy"
                  className="home-quality-img"
                />
                <div className="home-quality-frame-edge" aria-hidden="true" />
                <span className="home-quality-corner home-quality-corner--tl" aria-hidden="true" />
                <span className="home-quality-corner home-quality-corner--tr" aria-hidden="true" />
                <span className="home-quality-corner home-quality-corner--bl" aria-hidden="true" />
                <span className="home-quality-corner home-quality-corner--br" aria-hidden="true" />
                <div className="home-quality-label">
                  <span className="font-mono text-[10px] text-cyan uppercase tracking-[0.18em]">Precision Inspection</span>
                </div>
              </div>
            </div>
          </div>

          <div className="home-quality-methods">
            {qualityOverlay.map((item, index) => (
              <article
                key={item.val}
                className="home-quality-method"
                style={{ '--home-quality-stagger': `${160 + index * 90}ms` } as CSSProperties}
              >
                <div className="home-quality-method-top">
                  <span className="font-mono text-[10px] text-cyan uppercase tracking-[0.18em]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="home-quality-method-icon" aria-hidden="true">
                    {item.val === 'Inspect' ? (
                      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <circle cx="11" cy="11" r="6.5" />
                        <path d="M16 16l4 4" />
                      </svg>
                    ) : item.val === 'Load' ? (
                      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M4 18h16M7 18V8h10v10M9 8V5h6v3" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M5 19V5h8l6 6v8H5Z" />
                        <path d="M13 5v6h6" />
                      </svg>
                    )}
                  </span>
                </div>
                <h3 className="font-display font-bold text-navy text-xl uppercase mt-3">{item.val}</h3>
                <p className="font-mono text-[11px] text-mid mt-2 tracking-wider leading-relaxed">{item.label}</p>
                <span className="home-quality-method-line" aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── FACILITY ── */}
      <section className="home-section relative py-20 overflow-hidden">
        <img
          src={images.facilityImage}
          alt="Igniting Minds Aerospace manufacturing facility"
          className={`absolute inset-0 ${photoClass(images.facilityImage, 'decorative')} opacity-45`}
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/80 via-navy/55 to-navy/20" />
        <div className="relative max-w-[1440px] mx-auto px-6 xl:px-12">
          <div className="max-w-3xl">
            <SectionLabel text="Our Facility" />
            <h2 className="font-display font-bold text-white text-4xl lg:text-6xl uppercase leading-tight mb-5">
              Aerospace<br />Manufacturing
            </h2>
            <p className="text-steel text-base leading-relaxed mb-8">
              {description.value} Manufacturing infrastructure covers 3, 4 and 5-axis CNC machining, fabrication, assembly, load testing and CMM inspection under process-controlled workflows.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
              {facilityDivisions.map((division) => (
                <div key={division.code}>
                  <div className="font-display font-black text-white text-2xl uppercase">{division.code}</div>
                  <div className="font-mono text-[11px] text-orange mt-1 uppercase tracking-widest">{division.title}</div>
                  <p className="text-steel text-xs leading-relaxed mt-2">{division.desc}</p>
                </div>
              ))}
            </div>
            <button
              onClick={() => navigate('facilities')}
              className="btn-chamfer group bg-orange hover:bg-orange-light text-white font-medium text-sm tracking-wide px-7 py-3.5 flex items-center gap-3 transition-all duration-200 w-fit hover:-translate-y-0.5"
            >
              Tour the Facility
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>

      {/* ── WORK AREAS & LOCATIONS ── */}
      <section className="home-section work-morph-section overflow-hidden py-24">
        <div className="news-morph-orb news-morph-orb-a" />
        <div className="pointer-events-none absolute inset-0 opacity-25 blueprint-grid" />
        <div className="relative max-w-[1440px] mx-auto w-full px-6 xl:px-12">
          <div className="max-w-2xl mb-10">
            <SectionLabel text="Work Areas & Locations" />
            <h2 className="font-display font-bold text-navy text-4xl lg:text-5xl uppercase leading-tight mb-5">
              Engineering &amp;<br />Manufacturing
            </h2>
            <p className="text-mid leading-relaxed">
              {description.value}
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-3 mb-6">
            {workAreaLinks.map((area) => (
              <button
                key={area.title}
                type="button"
                onClick={() => navigate('products', area.hash)}
                className="group flex flex-col justify-between gap-5 border border-navy/10 bg-white/70 hover:bg-white hover:border-orange/60 px-5 py-5 text-left transition-colors duration-200"
              >
                <div className="min-w-0">
                  <div className="font-display font-bold text-navy text-xl uppercase leading-tight">{area.title}</div>
                  <p className="text-mid text-sm leading-relaxed mt-2">{area.desc}</p>
                </div>
                <span className="flex items-center gap-2 text-orange">
                  <span className="font-mono text-[10px] uppercase tracking-widest">View Products</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </button>
            ))}
          </div>

          <div className="min-w-0">
            <div className="relative work-glass-map skeuo-orange overflow-hidden aspect-[16/9] lg:aspect-[21/8] min-h-[20rem]">
              <LocationsMap activeId={activeLocationId} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3">
              {locations.map((location) => {
                const isActive = location.id === activeLocationId
                return (
                  <button
                    key={location.id}
                    type="button"
                    onClick={() => setActiveLocationId(location.id)}
                    aria-pressed={isActive}
                    className={`border px-4 py-3 text-left transition-colors duration-200 ${
                      isActive
                        ? 'border-orange bg-white'
                        : 'border-navy/10 bg-white/60 hover:border-navy/30 hover:bg-white'
                    }`}
                  >
                    <div className="font-mono text-[10px] text-orange uppercase tracking-widest">
                      {location.area}, {location.city}
                    </div>
                    <div className="font-display font-bold text-navy text-sm uppercase leading-tight mt-1">
                      {location.headline}
                    </div>
                    <div className="font-mono text-[10px] text-mid mt-1.5 leading-relaxed">
                      {location.capabilities.join(' · ')}
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── CASE STUDIES ── */}
      <section className="home-section case-screen min-h-screen min-h-[100svh]">
        <div className="case-screen-glow" aria-hidden="true" />
        <div className="case-scan" aria-hidden="true" />
        <div
          ref={revealCase.ref}
          className={`case-screen-inner relative max-w-[1440px] mx-auto w-full px-6 xl:px-12 ${revealCase.visible ? 'is-visible' : ''}`}
        >
          <div className="case-header flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <div className="case-kicker">
                <SectionLabel text="Case Studies" />
              </div>
              <h2 className="case-heading font-display font-bold text-navy text-4xl lg:text-5xl uppercase leading-tight">
                Engineering Insights &amp; Case Studies
              </h2>
            </div>
            <button
              onClick={() => navigate('resources')}
              className="case-cta font-mono text-xs uppercase tracking-widest text-orange shrink-0 px-4 py-2.5 flex items-center gap-2"
            >
              All Resources <ArrowRight className="case-cta-arrow w-3.5 h-3.5" />
            </button>
          </div>
          <div className="case-grid grid lg:grid-cols-2 gap-6">
            {publicCaseStudies.map((study, i) => (
              <button
                key={study.id}
                onClick={() => setOpenStudy(study)}
                className="case-card text-left group"
                style={{ animationDelay: `${120 + i * 100}ms` }}
              >
                <div className="case-card-media bg-navy relative im-media-product">
                  <img
                    src={images[study.image]}
                    alt={study.alt}
                    className={`${photoClass(images[study.image], 'decorative')} case-card-image`}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="case-card-shade" />
                  <div className="absolute top-4 left-4 font-mono text-[11px] text-orange uppercase tracking-widest px-2 py-1 bg-navy/60 backdrop-blur-md border border-white/10">
                    {study.category}
                  </div>
                </div>
                <div className="case-card-body p-6">
                  <div className="font-mono text-[11px] text-orange uppercase tracking-widest mb-2">Case Study · {study.componentType}</div>
                  <h3 className="font-display font-bold text-white text-2xl uppercase leading-tight mb-3 group-hover:text-orange transition-colors">
                    {study.title}
                  </h3>
                  <p className="text-steel text-sm leading-relaxed mb-5">
                    {study.summary}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                    <span className="font-mono text-[10px] text-cyan uppercase tracking-wider">Challenge · Solution · Process · Outcome</span>
                    <div className="flex items-center gap-2 text-orange">
                      <span className="font-mono text-xs uppercase tracking-wider">View Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── LATEST NEWS ── */}
      <section className="home-section overflow-hidden news-morph-section py-24" ref={revealNews.ref}>
        <div className="news-morph-orb news-morph-orb-a" />
        <div className="news-morph-orb news-morph-orb-b" />
        <div className="pointer-events-none absolute inset-0 opacity-30 blueprint-grid" />
        <div className="relative max-w-[1440px] mx-auto px-6 xl:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <SectionLabel text="Work Areas in Focus" />
              <h2 className="font-display font-bold text-white text-4xl lg:text-5xl uppercase leading-tight">
                Engineering &amp; <br />Manufacturing Expertise
              </h2>
            </div>
            <button
              onClick={() => navigate('products')}
              className="news-neu-chip text-orange font-mono text-sm uppercase tracking-widest hover:text-white transition-colors shrink-0 px-4 py-2.5 flex items-center gap-2"
            >
              All Products <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid lg:grid-cols-3 gap-5">
            {resourceNotices.map((article, i) => (
              <button
                key={article.title}
                onClick={() => navigate('products', article.hash)}
                className={`news-glass-card skeuo-orange text-left p-7 group reveal ${revealNews.visible ? 'visible' : ''}`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="news-neu-chip font-mono text-[11px] text-orange uppercase tracking-widest px-2.5 py-1">
                    {article.tag}
                  </span>
                  <span className="font-mono text-[11px] text-steel/70">0{i + 1}</span>
                </div>
                <h3 className="font-display font-bold text-white text-xl uppercase leading-tight mb-3 group-hover:text-orange transition-colors">
                  {article.title}
                </h3>
                <p className="text-steel text-sm leading-relaxed mb-6">{article.excerpt}</p>
                <div className="flex items-center gap-2 text-orange/70 group-hover:text-orange transition-colors">
                  <span className="font-mono text-xs uppercase tracking-wider">Explore Capability</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── CAREERS HIGHLIGHT ── */}
      <section className="home-section overflow-hidden careers-morph-section min-h-screen min-h-[100svh] py-24">
        <div className="careers-morph-orb left-[-3rem] top-[-3rem]" />
        <div className="careers-morph-orb right-[-2rem] bottom-[-4rem]" style={{ animationDelay: '1.4s' }} />
        <div className="relative max-w-[1440px] mx-auto px-6 xl:px-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="font-mono text-[11px] text-orange uppercase tracking-[0.22em] mb-3">Join Our Team</div>
              <h2 className="font-display font-bold text-navy text-4xl lg:text-5xl uppercase leading-tight mb-5">
                Build Your Career in<br />Aerospace Manufacturing
              </h2>
              <p className="text-mid leading-relaxed mb-8 max-w-lg">
                Work hands-on with CNC machining, tooling, inspection and assembly on live aerospace programmes. Learn from experienced engineers, take on real responsibility, and grow with mentorship and clear career progression.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                {careerPropositions.map((proposition) => (
                  <div key={proposition.title} className="careers-neu-stat px-4 py-3">
                    <div className="font-display font-bold text-navy text-sm uppercase leading-tight">{proposition.title}</div>
                    <div className="text-mid text-[11px] leading-snug mt-1">{proposition.desc}</div>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={() => navigate('careers', '#car-openings')}
                  className="btn-chamfer group bg-orange hover:bg-orange-light text-white font-medium text-sm tracking-wide px-8 py-3.5 flex items-center gap-3 transition-all duration-200 hover:-translate-y-0.5 w-fit"
                >
                  Explore Careers
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
                <a
                  href={`mailto:${email.value}?subject=${encodeURIComponent('Resume Submission - IMAPL Careers')}`}
                  className="group font-mono text-xs text-navy hover:text-orange transition-colors uppercase tracking-widest flex items-center gap-2 px-2 py-3"
                >
                  Submit Resume
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {careerPhotos.map((photo) => (
                <div
                  key={photo.src}
                  className="group relative overflow-hidden aspect-[4/3] bg-navy border border-navy/10 shadow-[0_14px_30px_rgba(13,32,56,0.14)]"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    className={`${photoClass(photo.src, 'photo', 'landscape')} transition-transform duration-500 group-hover:scale-[1.04]`}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="home-section isolate overflow-hidden py-24">
        <div className="absolute inset-0 bg-[#0A1426]" />
        <div className="absolute inset-0 opacity-55" aria-hidden="true">
          <DeferredPrismaticBurst />
        </div>
        <div className="absolute inset-0 blueprint-grid opacity-[0.07]" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/55 via-navy/25 to-navy/60 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_45%,transparent_0%,rgba(10,20,38,0.45)_100%)] pointer-events-none" />
        <span className="absolute top-8 left-8 w-10 h-10 border-l border-t border-orange/30 pointer-events-none" aria-hidden="true" />
        <span className="absolute top-8 right-8 w-10 h-10 border-r border-t border-orange/30 pointer-events-none" aria-hidden="true" />
        <span className="absolute bottom-8 left-8 w-10 h-10 border-l border-b border-orange/30 pointer-events-none" aria-hidden="true" />
        <span className="absolute bottom-8 right-8 w-10 h-10 border-r border-b border-orange/30 pointer-events-none" aria-hidden="true" />
        <SplashCursor
          DENSITY_DISSIPATION={3.5}
          VELOCITY_DISSIPATION={2}
          PRESSURE={0.1}
          CURL={3}
          SPLAT_RADIUS={0.2}
          SPLAT_FORCE={6000}
          COLOR_UPDATE_SPEED={10}
          SHADING
          RAINBOW_MODE={false}
          COLOR="#F47820"
        />

        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-6 xl:px-12 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="w-8 h-px bg-orange/60" aria-hidden="true" />
            <span className="font-mono text-[11px] text-orange uppercase tracking-[0.22em]">Ready to Work Together?</span>
            <span className="w-8 h-px bg-orange/60" aria-hidden="true" />
          </div>
          <h2 className="font-display font-black text-white text-5xl lg:text-7xl xl:text-8xl uppercase leading-none tracking-tight mb-6 [text-shadow:0_8px_32px_rgba(10,20,38,0.55)]">
            Request a<br />Quote Today
          </h2>
          <p className="text-steel max-w-xl mx-auto leading-relaxed mb-10">
            Submit your engineering drawings, specifications, and delivery requirements. The quote form submits an enquiry to the company. Drawings are stored privately after a confirmed upload.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => navigate('quote')}
              className="btn-chamfer group bg-orange hover:bg-orange-light text-white font-bold text-sm tracking-wide px-10 py-4 flex items-center gap-3 transition-all duration-200 hover:-translate-y-0.5"
            >
              Submit RFQ
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => navigate('contact')}
              className="btn-chamfer group border border-white/20 text-white hover:bg-white/5 hover:border-white/40 font-medium text-sm tracking-wide px-10 py-4 flex items-center gap-3 transition-all duration-200 hover:-translate-y-0.5"
            >
              Contact Our Team
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>

      <CaseStudyModal study={openStudy} onClose={() => setOpenStudy(null)} />
    </div>
  )
}
