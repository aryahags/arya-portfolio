import { AnimatePresence, motion } from 'framer-motion'
import { Radio } from 'lucide-react'
import { useExperience } from '../context/experienceContextDef'
import { CHAPTERS } from '../data/portfolioData'
import { soundEngine } from '../utils/soundEngine'

export function ChapterSpine() {
  const { activeSection, unknownMode, easterEggNotice } = useExperience()

  const scrollTo = (id) => {
    soundEngine.click()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      {/* Desktop Scroll Storytelling Chapter Rail */}
      <aside
        aria-label="Story Chapters"
        className="hidden 2xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2.5"
      >
        {CHAPTERS.map((chapter) => {
          const active = activeSection === chapter.id
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => scrollTo(chapter.id)}
              className="group flex items-center gap-2.5 cursor-pointer py-0.5"
              aria-label={chapter.title}
            >
              <span
                className={`text-[10px] font-mono-tech uppercase tracking-[0.2em] transition-all duration-200 ${
                  active
                    ? 'opacity-100 text-[#FF5733] font-semibold'
                    : 'opacity-0 group-hover:opacity-80 theme-muted'
                }`}
              >
                {chapter.num} · {chapter.short}
              </span>
              <span
                className={`block transition-all duration-300 rounded-full ${
                  active
                    ? unknownMode
                      ? 'w-6 h-1.5 bg-[#38BDF8]'
                      : 'w-6 h-1.5 bg-[#FF5733]'
                    : 'w-2 h-1.5 bg-current opacity-25 group-hover:opacity-75'
                }`}
              />
            </button>
          )
        })}
      </aside>

      {/* Easter Egg / System Signal Toast */}
      <AnimatePresence>
        {easterEggNotice && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            role="status"
            aria-live="polite"
            className="fixed top-22 right-5 z-50 max-w-xs sm:max-w-sm px-4 py-2.5 rounded-full bg-[#101010] text-[#F3F1EC] border border-[#FF5733]/60 shadow-2xl flex items-center gap-2.5 text-[11px] font-mono-tech"
          >
            <Radio className="w-3.5 h-3.5 text-[#FF5733] animate-pulse shrink-0" />
            <span className="truncate">{easterEggNotice}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
