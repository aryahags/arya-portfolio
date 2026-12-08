import { useExperience } from '../context/experienceContextDef'

const MARQUEE_ITEMS = [
  'ARYA® — DESIGNING THE UNEXPECTED',
  'WEB DEVELOPMENT',
  'CREATIVE TECHNOLOGY',
  'INTERACTIVE TYPOGRAPHY',
  'SWISS BRUTALISM',
  'MAGELANG, INDONESIA',
  'SMK NEGERI 2 MAGELANG · PPLG',
  'FULL-STACK ARCHITECTURE',
]

export function EditorialMarquee() {
  const { unknownMode } = useExperience()
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]

  return (
    <div
      aria-label="Creative direction ticker"
      className={`relative z-10 border-b border-white/15 text-[#F3F1EC] py-3.5 overflow-hidden select-none ${
        unknownMode ? 'bg-[#07090E]' : 'bg-[#101010]'
      }`}
    >
      <div className="animate-marquee items-center">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="inline-flex items-center gap-6 px-4">
            <span className="font-mono-tech text-xs tracking-[0.22em] uppercase text-white/85 whitespace-nowrap">
              {item}
            </span>
            <span
              className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                unknownMode ? 'bg-[#38BDF8]' : 'bg-[#FF5733]'
              }`}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
