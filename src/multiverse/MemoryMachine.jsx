import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react'
import { TIMELINE } from '../data/portfolioData'
import { multiverseAudio } from './multiverseAudio'

export function MemoryMachine({ onLog }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const milestone = TIMELINE[activeIndex]

  const goTo = (nextIndex, nextDirection) => {
    const clamped = Math.max(0, Math.min(TIMELINE.length - 1, nextIndex))
    if (clamped === activeIndex) return
    multiverseAudio.transition()
    setDirection(nextDirection)
    setActiveIndex(clamped)
    onLog?.('timeline')
  }

  const onKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      goTo(activeIndex - 1, -1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      goTo(activeIndex + 1, 1)
    }
  }

  return (
    <div className="space-y-4" onKeyDown={onKeyDown}>
      <div className="relative rounded-2xl border border-white/15 bg-white/[0.03] p-4 sm:p-5">
        <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-widest text-white/45">
          <span className="flex items-center gap-1.5">
            <Clock className="h-3 w-3 text-[#FF5733]" />
            verified chronology
          </span>
          <span>
            {String(activeIndex + 1).padStart(2, '0')} / {String(TIMELINE.length).padStart(2, '0')}
          </span>
        </div>

        <div className="relative mt-6 h-16">
          <div className="absolute left-0 right-0 top-6 h-px bg-white/15" />
          <div className="relative flex justify-between">
            {TIMELINE.map((item, index) => {
              const active = index === activeIndex
              return (
                <button
                  key={item.index}
                  type="button"
                  onClick={() => goTo(index, index > activeIndex ? 1 : -1)}
                  aria-label={`${item.period} — ${item.title}`}
                  aria-pressed={active}
                  className="group relative flex flex-1 flex-col items-center gap-1.5 cursor-pointer"
                >
                  <span
                    className={`mt-4 block rounded-full border transition-all duration-300 ${
                      active
                        ? 'h-3.5 w-3.5 border-[#FF5733] bg-[#FF5733] shadow-[0_0_16px_rgba(255,87,51,0.65)]'
                        : 'h-2 w-2 border-white/40 bg-[#050507] group-hover:border-[#FF5733]'
                    }`}
                  />
                  <span
                    className={`font-mono-tech text-[9px] uppercase tracking-wider transition-colors ${
                      active ? 'text-[#FF5733]' : 'text-white/35 group-hover:text-white/70'
                    }`}
                  >
                    {item.period.split('—')[0].trim()}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={milestone.index}
            initial={{ opacity: 0, x: direction * 28 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -22 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 grid gap-4 border-t border-white/10 pt-4 lg:grid-cols-12"
          >
            <div className="lg:col-span-7 space-y-2">
              <div className="font-mono-tech text-[9px] uppercase tracking-widest text-[#FF5733]">
                {milestone.tag}
              </div>
              <h4 className="font-display text-xl font-extrabold leading-tight text-white sm:text-2xl">
                {milestone.title}
              </h4>
              <div className="font-mono-tech text-[10px] uppercase tracking-wider text-white/55">
                {milestone.organization} · {milestone.location}
              </div>
              <p className="text-xs leading-relaxed text-white/65">{milestone.description}</p>
              <p className="border-l-2 border-[#FF5733]/50 pl-3 text-[11px] leading-relaxed text-white/45">
                {milestone.details}
              </p>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <div>
                <div className="font-mono-tech text-[9px] uppercase tracking-widest text-white/40">
                  technologies
                </div>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {milestone.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-white/12 px-2 py-0.5 font-mono-tech text-[9px] text-white/65"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {milestone.highlights.map((highlight) => (
                  <span
                    key={highlight}
                    className="rounded-full border border-[#FF5733]/30 bg-[#FF5733]/10 px-2.5 py-1 font-mono-tech text-[9px] uppercase tracking-wider text-[#FF5733]"
                  >
                    {highlight}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
          <button
            type="button"
            onClick={() => goTo(activeIndex - 1, -1)}
            disabled={activeIndex === 0}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 font-mono-tech text-[9px] uppercase tracking-wider text-white/60 transition-colors hover:border-[#FF5733] hover:text-[#FF5733] disabled:cursor-not-allowed disabled:opacity-30 cursor-pointer"
          >
            <ArrowLeft className="h-3 w-3" />
            earlier
          </button>
          <span className="font-mono-tech text-[9px] uppercase tracking-widest text-white/30">
            source: portfolio timeline
          </span>
          <button
            type="button"
            onClick={() => goTo(activeIndex + 1, 1)}
            disabled={activeIndex === TIMELINE.length - 1}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 font-mono-tech text-[9px] uppercase tracking-wider text-white/60 transition-colors hover:border-[#FF5733] hover:text-[#FF5733] disabled:cursor-not-allowed disabled:opacity-30 cursor-pointer"
          >
            later
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>
      </div>
    </div>
  )
}
