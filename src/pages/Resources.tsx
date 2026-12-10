import { useEffect, useState, type CSSProperties } from 'react'
import type { NavigateFn, Page } from '../App'
import { images } from '../content/assets'
import { isTechnicalPhoto, photoClass, productWellClass } from '../content/imagePresentation'
import { description, officialName, shortName } from '../content/company'
import {
  isUnpublishedCatalogItem,
  resources as resourceRecords,
} from '../content/resources'
import { publishedCertifications } from '../content/quality'
import { productFamilies } from '../content/products'
import { capabilities } from '../content/capabilities'
import { isPublishable } from '../content/types'
import Galaxy from '../components/Galaxy'

interface Props { navigate: NavigateFn }

function AR({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return <svg viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 8h10M9 4l4 4-4 4"/></svg>
}

function DocIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <rect x="6" y="3" width="12" height="18" rx="0.5" />
      <path d="M9 8h6M9 12h6M9 16h4" />
    </svg>
  )
}

const tabs = ['All', 'Engineering', 'Quality', 'Company', 'Documents'] as const
type Tab = typeof tabs[number]

type Topic = {
  id: string
  filter: Exclude<Tab, 'All' | 'Documents'>
  category: string
  title: string
  excerpt: string
  img: string
  alt: string
  cta: string
  page: Page
  hash?: string
  imgMod?: string
}

function familyDescription(id: string, fallback: string): string {
  const family = productFamilies.find((item) => item.id === id && isPublishable(item.verificationStatus))
  return family?.shortDescription ?? family?.description ?? fallback
}

function capabilityDescription(id: string, fallback: string): string {
  const record = capabilities.find((item) => item.id === id && isPublishable(item.verificationStatus))
  return record?.description ?? fallback
}

const publicCerts = publishedCertifications.filter((cert) => isPublishable(cert.verificationStatus))
const requestableDocuments = resourceRecords.filter(isUnpublishedCatalogItem)

const documentCopy: Record<string, { summary: string; format: string }> = {
  'capability-statement': {
    summary: 'An overview of IMAPL aerospace manufacturing, engineering capabilities, facilities, and quality systems.',
    format: 'PDF',
  },
  'rfq-template': {
    summary: 'A structured format for submitting manufacturing and tooling quote requests.',
    format: 'Spreadsheet',
  },
  sqr: {
    summary: 'Contact our team to request this technical document.',
    format: 'PDF',
  },
  'legacy-supplier-terms': {
    summary: 'Supplier terms published on the IMAPL For Suppliers page. The file is not stored on this website.',
    format: 'PDF',
  },
}

const featured: Topic = {
  id: 'featured-manufacturing',
  filter: 'Engineering',
  category: 'Featured Resource',
  title: 'Manufacturing Excellence for Aerospace',
  excerpt: capabilityDescription(
    'cnc-machining',
    'Explore IMAPL engineering capabilities, precision machining, tooling solutions, and manufacturing infrastructure.',
  ),
  img: images.manufacturingImage,
  alt: 'IMAPL aerospace manufacturing shop floor',
  cta: 'Explore Capabilities',
  page: 'capabilities',
  hash: '#cap-01',
}

const topics: Topic[] = [
  {
    id: 'company-profile',
    filter: 'Company',
    category: 'Company',
    title: officialName.value,
    excerpt: description.value,
    img: images.aboutHeroImage,
    alt: 'IMAPL engineering discussion',
    cta: 'View Company Profile',
    page: 'about',
    imgMod: 'resources-card-img--high',
  },
  {
    id: 'aero-engine-tooling',
    filter: 'Engineering',
    category: 'Aero Engine Tooling',
    title: 'Aero-Engine Tooling',
    excerpt: familyDescription('aero-engine-tooling', 'Airframe and aero-engine tooling family.'),
    img: images.productAeroEngineTooling,
    alt: 'Aero-engine tooling',
    cta: 'View Products',
    page: 'products',
    hash: '#engine',
    imgMod: 'resources-card-img--low',
  },
  {
    id: 'precision-components',
    filter: 'Engineering',
    category: 'Precision Machining',
    title: 'Precision Aerospace Components',
    excerpt: familyDescription('precision-components', 'Precision aerospace component machining.'),
    img: images.precisionComponents,
    alt: 'Precision aerospace component',
    cta: 'View Products',
    page: 'products',
    hash: '#airframe',
  },
  {
    id: 'mro-tooling',
    filter: 'Engineering',
    category: 'MRO Tooling',
    title: 'MRO Tooling Solutions',
    excerpt: familyDescription('mro-tooling', 'MRO tooling solutions.'),
    img: images.mroTooling,
    alt: 'MRO engine stand tooling',
    cta: 'View Products',
    page: 'products',
    hash: '#engine',
  },
  {
    id: 'jigs-fixtures',
    filter: 'Engineering',
    category: 'Aerospace Assembly',
    title: 'Jigs & Fixtures',
    excerpt: familyDescription('jigs-fixtures', 'Jigs and fixtures for listed manufacturing and inspection operations.'),
    img: images.jigsFixtures,
    alt: 'Manufacturing jig and fixture',
    cta: 'View Products',
    page: 'products',
    hash: '#gse',
  },
  {
    id: 'quality',
    filter: 'Quality',
    category: 'Quality & Certifications',
    title: 'Quality-Driven Manufacturing',
    excerpt: publicCerts.length > 0
      ? publicCerts.map((cert) => cert.code).join(' · ')
      : 'Inspection, load testing, and part marking processes.',
    img: images.qualityImage,
    alt: 'Mitutoyo CMM inspection at IMAPL',
    cta: 'View Quality',
    page: 'quality',
  },
  {
    id: 'facilities',
    filter: 'Company',
    category: 'Facilities',
    title: 'Aerospace Manufacturing',
    excerpt: 'CNC machining, precision inspection systems, and process-driven manufacturing workflows.',
    img: images.facilityGalleryImage,
    alt: 'IMAPL manufacturing facility',
    cta: 'View Facilities',
    page: 'facilities',
  },
]

export default function Resources({ navigate }: Props) {
  useEffect(() => {
    const organization = {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "IGNITING MINDS AEROSPACE PVT LTD",
      "url": "https://theignitingminds.com/",
      "logo": "https://theignitingminds.com/images/brand/imapl-logo.png",
      "description": "Igniting Minds Aerospace is a precision aerospace manufacturing company in India specializing in aerospace components, aero engine tooling, aircraft tooling, CNC machining and ground support equipment.",
      "telephone": "+919742239191",
      "email": "info@imapl.co.in",
      "sameAs": [
        "https://in.linkedin.com/company/ignitingmindsaerospaceprivatelimited"
      ]
    }
    const existingScript = document.querySelector('script[type="application/ld+json"]')
    if (existingScript) {
      existingScript.textContent = JSON.stringify(organization)
    } else {
      const script = document.createElement('script')
      script.type = "application/ld+json"
      script.textContent = JSON.stringify(organization)
      document.head.appendChild(script)
    }
  }, [])

  const [activeTab, setActiveTab] = useState<Tab>('All')
  useEffect(() => {
    const canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null
    if (canonical) {
      canonical.href = window.location.href
    } else {
      const link = document.createElement('link')
      link.rel = 'canonical'
      link.href = window.location.href
      document.head.appendChild(link)
    }
  }, [])
  const [heroVisible, setHeroVisible] = useState(false)
  const [revealed, setRevealed] = useState<Record<string, boolean>>({})

  const showFeatured = activeTab === 'All' || activeTab === featured.filter
  const visibleTopics = topics.filter((topic) => activeTab === 'All' || topic.filter === activeTab)
  const showDocuments = activeTab === 'All' || activeTab === 'Documents'
  const showQualityStrip = (activeTab === 'All' || activeTab === 'Quality') && publicCerts.length > 0

  useEffect(() => {
    // Hero is always the first thing on the page, so reveal it on mount rather than
    // waiting for a scroll-triggered IntersectionObserver — gating it on scroll
    // position raced against the navigation scroll-to-top reset and could leave it
    // permanently hidden.
    const revealId = window.requestAnimationFrame(() => setHeroVisible(true))
    return () => window.cancelAnimationFrame(revealId)
  }, [])

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ids = ['res-featured', 'res-topics', 'res-quality', 'res-docs']
    if (reduceMotion || !('IntersectionObserver' in window)) {
      setRevealed(Object.fromEntries(ids.map((id) => [id, true])))
      return
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setRevealed((prev) => (prev[entry.target.id] ? prev : { ...prev, [entry.target.id]: true }))
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) revealObserver.observe(el)
    })

    return () => {
      revealObserver.disconnect()
    }
  }, [activeTab])

  const openTopic = (topic: Topic) => {
    navigate(topic.page, topic.hash)
  }

  return (
    <div className="resources-page">
      <section
        className={`resources-hero relative overflow-hidden flex flex-col min-h-[calc(100svh-4.5rem)] ${heroVisible ? 'is-visible' : ''}`}
      >
        <div className="resources-hero-galaxy absolute inset-0">
          <Galaxy
            mouseRepulsion
            mouseInteraction
            density={1}
            glowIntensity={0.3}
            saturation={0}
            hueShift={140}
            twinkleIntensity={0.3}
            rotationSpeed={0.1}
            repulsionStrength={2}
            autoCenterRepulsion={0}
            starSpeed={0.5}
            speed={1}
          />
        </div>
        <div className="relative flex-1 flex flex-col justify-center max-w-[1440px] mx-auto w-full min-w-0 px-6 xl:px-12">
          <div className="resources-eyebrow flex items-center gap-3 mb-3">
            <div className="resources-eyebrow-rule h-px bg-orange" />
            <span className="font-mono text-xs sm:text-sm text-orange uppercase tracking-[0.16em]">Knowledge & Resources</span>
          </div>
          <h2 className="resources-heading font-display font-black text-white text-5xl lg:text-7xl uppercase leading-none tracking-tight mb-6 sm:whitespace-nowrap">
            Engineering Insights & Resources
          </h2>
          <p className="resources-lede text-steel max-w-2xl w-full min-w-0 text-lg leading-relaxed">
            Explore {shortName.value} manufacturing capabilities, technical information, aerospace tooling expertise, company publications, and engineering insights.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 pointer-events-none" aria-hidden="true">
          <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="w-full h-[48px] sm:h-[68px] lg:h-[88px] block">
            <path d="M0,52 C420,104 860,58 1440,40 L1440,100 L0,100 Z" fill="#163A66" />
          </svg>
        </div>
      </section>

      <nav className="resources-filter" aria-label="Resource filters">
        <div className="resources-filter-inner max-w-[1440px] mx-auto px-6 xl:px-12">
          <div className="resources-filter-track" role="tablist">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeTab === tab}
                onClick={() => setActiveTab(tab)}
                className={`resources-filter-btn ${activeTab === tab ? 'is-active' : ''}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {showFeatured && (
        <section
          id="res-featured"
          className={`resources-featured min-h-screen flex items-center ${revealed['res-featured'] ? 'is-visible' : ''}`}
        >
          <div className="relative max-w-[1440px] mx-auto px-6 xl:px-12 w-full">
            <button
              type="button"
              onClick={() => openTopic(featured)}
              className="resources-featured-card group"
            >
              <div className="resources-featured-media">
                <div className={['resources-featured-well', productWellClass(featured.img)].filter(Boolean).join(' ')}>
                  <img
                    src={featured.img}
                    alt={featured.alt}
                    className={`${photoClass(featured.img, isTechnicalPhoto(featured.img) ? 'photo' : 'decorative')} resources-featured-img`}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="resources-featured-overlay" />
                <div className="resources-featured-scan" aria-hidden="true" />
                <div className="resources-corner resources-corner--tl" />
                <div className="resources-corner resources-corner--tr" />
                <div className="resources-corner resources-corner--bl" />
                <div className="resources-corner resources-corner--br" />
              </div>
              <div className="resources-featured-copy">
                <div className="font-mono text-[11px] text-orange uppercase tracking-[0.16em] mb-4">{featured.category}</div>
                <h1 className="font-display font-bold text-white text-3xl lg:text-4xl uppercase leading-tight mb-4">{featured.title}</h1>
                <p className="text-steel leading-relaxed mb-8">{featured.excerpt}</p>
                <span className="resources-cta-label">
                  {featured.cta} <AR className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </div>
            </button>
          </div>
        </section>
      )}

      {visibleTopics.length > 0 && (
        <section
          id="res-topics"
          className={`resources-topics ${revealed['res-topics'] ? 'is-visible' : ''}`}
        >
          <div className="resources-topics-grid-bg" aria-hidden="true" />
          <div className="relative max-w-[1440px] mx-auto px-6 xl:px-12">
            <div className="resources-eyebrow flex items-center gap-3 mb-3">
              <div className="resources-eyebrow-rule h-px bg-orange" />
              <span className="font-mono text-xs sm:text-sm text-orange uppercase tracking-[0.16em]">Engineering Topics</span>
            </div>
            <h4 className="font-display font-bold text-white text-4xl uppercase mb-10">Technical Information</h4>
            <div className="resources-topic-grid">
              {visibleTopics.map((topic, index) => (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => openTopic(topic)}
                  className="resources-card group"
                  style={{ '--resources-stagger': `${Math.min(index, 5) * 80}ms` } as CSSProperties}
                >
                  <div className="resources-card-media">
                    <div className={['resources-card-well', productWellClass(topic.img)].filter(Boolean).join(' ')}>
                      <img
                        src={topic.img}
                        alt={topic.alt}
                        loading="lazy"
                        decoding="async"
                        className={`${photoClass(topic.img, isTechnicalPhoto(topic.img) ? 'photo' : 'decorative')} resources-card-img ${topic.imgMod ?? ''}`}
                      />
                    </div>
                    <div className="resources-card-overlay" />
                    <div className="resources-card-sheen" aria-hidden="true" />
                    <div className="resources-corner resources-corner--tl" />
                    <div className="resources-corner resources-corner--br" />
                    <div className="resources-card-label font-mono text-[11px] text-cyan uppercase tracking-widest">
                      {topic.category}
                    </div>
                  </div>
                  <div className="resources-card-body">
                    <h3 className="font-display font-bold text-white text-lg uppercase leading-tight mb-2">{topic.title}</h3>
                    <p className="text-steel text-sm leading-relaxed mb-4">{topic.excerpt}</p>
                    <span className="resources-cta-label resources-cta-label--sm">
                      {topic.cta} <AR className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {showQualityStrip && (
        <section
          id="res-quality"
          className={`resources-quality min-h-screen flex items-center ${revealed['res-quality'] ? 'is-visible' : ''}`}
        >
          <div className="relative max-w-[1440px] mx-auto px-6 xl:px-12 w-full">
            <div className="resources-eyebrow flex items-center gap-3 mb-3">
              <div className="resources-eyebrow-rule h-px bg-orange" />
              <span className="font-mono text-xs sm:text-sm text-orange uppercase tracking-[0.16em]">Quality Reference</span>
            </div>
            <h3 className="font-display font-bold text-white text-4xl uppercase mb-8">Certified Processes</h3>
            <div className="resources-cert-grid">
              {publicCerts.map((cert, index) => (
                <button
                  key={cert.code}
                  type="button"
                  onClick={() => navigate('quality')}
                  className="resources-cert group"
                  style={{ '--resources-stagger': `${index * 80}ms` } as CSSProperties}
                >
                  <div className="font-mono text-[11px] text-cyan uppercase tracking-widest mb-3">{cert.code}</div>
                  <h3 className="font-display font-bold text-white text-xl uppercase mb-2">{cert.name}</h3>
                  <p className="text-steel text-sm leading-relaxed mb-4">{cert.details[0]?.[1]}</p>
                  <span className="resources-cta-label resources-cta-label--sm">
                    View Quality <AR className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {showDocuments && (
        <section
          id="res-docs"
          className={`resources-docs ${revealed['res-docs'] ? 'is-visible' : ''}`}
        >
          <div className="relative max-w-[1440px] mx-auto px-6 xl:px-12">
            <div className="resources-eyebrow flex items-center gap-3 mb-3">
              <div className="resources-eyebrow-rule h-px bg-orange" />
              <span className="font-mono text-xs sm:text-sm text-orange uppercase tracking-[0.16em]">Documents</span>
            </div>
            <h3 className="font-display font-bold text-navy text-4xl uppercase mb-3">Available on Request</h3>
            <p className="text-mid max-w-2xl leading-relaxed mb-10">
              These technical documents are not stored as public files on this website. Contact the {shortName.value} team to request a copy.
            </p>
            <div className="resources-doc-grid">
              {requestableDocuments.map((doc, index) => {
                const copy = documentCopy[doc.id] ?? {
                  summary: 'Contact our team to request this technical document.',
                  format: 'Document',
                }
                return (
                  <article
                    key={doc.id}
                    className="resources-doc"
                    style={{ '--resources-stagger': `${index * 80}ms` } as CSSProperties}
                  >
                    <div className="resources-doc-icon" aria-hidden="true">
                      <DocIcon />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-mono text-[11px] text-blue uppercase tracking-widest mb-2">{doc.type}</div>
                      <h3 className="font-display font-bold text-navy text-lg uppercase leading-tight mb-2">{doc.title}</h3>
                      <p className="text-mid text-sm leading-relaxed mb-4">{copy.summary}</p>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono text-[11px] text-steel uppercase tracking-widest">{copy.format} · On request</span>
                        <button
                          type="button"
                          onClick={() => navigate('contact')}
                          className="btn-chamfer group bg-navy hover:bg-navy-light text-white font-medium text-[13px] tracking-wide px-4 py-2.5 inline-flex items-center gap-2 transition-all duration-200 hover:-translate-y-0.5"
                        >
                          Request Document <AR className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                        </button>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>
      )}

      <section
        id="res-cta"
        className="bg-orange min-h-screen flex items-center"
      >
        <div className="max-w-[1440px] mx-auto px-6 xl:px-12 text-center">
          <h1 className="font-display font-bold text-white text-4xl lg:text-5xl uppercase mb-4">Need Technical Information?</h1>
          <p className="text-white/70 max-w-lg mx-auto mb-8">
            Contact our engineering team for product, capability, and manufacturing enquiries.
          </p>
          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => navigate('contact')}
              className="btn-chamfer group bg-white text-orange hover:bg-off font-bold text-sm tracking-wide px-8 py-4 flex items-center gap-2 transition-all duration-200 hover:-translate-y-0.5"
            >
              Contact {shortName.value} <AR className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
