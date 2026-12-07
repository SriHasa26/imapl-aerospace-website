import { locations } from "../content/locations"

interface LocationsMapProps {
  activeId: string
}

function googleEmbed(query: string, zoom: number) {
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=${zoom}&hl=en&output=embed`
}

function googleSearch(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
}

export default function LocationsMap({ activeId }: LocationsMapProps) {
  const active =
    locations.find((location) => location.id === activeId) ?? locations[0]

  return (
    <div className="absolute inset-0 bg-[#d6e4f0]">
      <iframe
        key={active.id}
        title={`${active.mapLabel} map`}
        src={googleEmbed(active.query, active.zoom)}
        className="absolute inset-0 h-full w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />

      <a
        href={googleSearch(active.query)}
        target="_blank"
        rel="noreferrer"
        className="absolute bottom-3 right-3 z-10 border border-white/20 bg-navy/85 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-white backdrop-blur-md transition-colors hover:text-orange"
      >
        Open in Maps
      </a>
    </div>
  )
}
