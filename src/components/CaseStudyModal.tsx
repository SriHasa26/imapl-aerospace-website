import { useEffect, useId, useRef } from "react"
import { images } from "../content/assets"
import { photoClass } from "../content/imagePresentation"
import type { CaseStudy } from "../content/caseStudies"

interface Props {
  study: CaseStudy | null
  onClose: () => void
}

function CloseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-5 h-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  )
}

export default function CaseStudyModal({ study, onClose }: Props) {
  const titleId = useId()
  const closeRef = useRef<HTMLButtonElement>(null)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    if (!study) return
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeRef.current?.focus()
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") onCloseRef.current()
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener("keydown", onKey)
    }
  }, [study])

  if (!study) return null

  const src = images[study.image]

  return (
    <div
      className="case-study-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <button
        type="button"
        className="case-study-backdrop"
        aria-label="Close case study"
        onClick={onClose}
      />
      <div className="case-study-panel">
        <button
          ref={closeRef}
          type="button"
          className="case-study-close"
          aria-label="Close case study"
          onClick={onClose}
        >
          <CloseIcon />
        </button>
        <div className="case-study-layout">
          <div className="case-study-media">
            <img
              src={src}
              alt={study.alt}
              className={photoClass(src, "photo", "landscape")}
            />
          </div>
          <div className="case-study-copy">
            <div className="font-mono text-[11px] text-cyan uppercase tracking-widest">
              Case Study · {study.category}
            </div>
            <h3
              id={titleId}
              className="font-display font-bold text-white text-2xl lg:text-3xl uppercase mt-1 mb-4"
            >
              {study.title}
            </h3>
            <p className="text-steel text-sm leading-relaxed mb-4">
              {study.summary}
            </p>
            <div className="case-study-meta">
              <span className="font-mono text-[11px] uppercase tracking-widest">
                Component type
              </span>
              <span>{study.componentType}</span>
            </div>
            <section className="mb-5">
              <h4 className="font-mono text-[11px] text-orange uppercase tracking-widest mb-2">
                Challenge
              </h4>
              <p className="text-steel text-sm leading-relaxed">
                {study.challenge}
              </p>
            </section>
            <section className="mb-5">
              <h4 className="font-mono text-[11px] text-orange uppercase tracking-widest mb-2">
                IMA&apos;s Solution
              </h4>
              <p className="text-steel text-sm leading-relaxed">
                {study.solution}
              </p>
            </section>
            <section className="mb-5">
              <h4 className="font-mono text-[11px] text-orange uppercase tracking-widest mb-2">
                Manufacturing Process
              </h4>
              <ul className="case-study-process">
                {study.process.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
            </section>
            <section>
              <h4 className="font-mono text-[11px] text-orange uppercase tracking-widest mb-2">
                Outcome
              </h4>
              <p className="text-steel text-sm leading-relaxed">
                {study.outcome}
              </p>
            </section>
          </div>
        </div>
        <div className="case-study-footer">
          <button
            type="button"
            className="case-study-footer-btn"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
