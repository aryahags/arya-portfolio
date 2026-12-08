import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Code, FlaskConical } from 'lucide-react'
import { useExperience } from '../context/experienceContextDef'
import { ARCHIVE_ENTRIES } from '../data/portfolioData'
import { soundEngine } from '../utils/soundEngine'

export function BehindTheBuild() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [expandedId, setExpandedId] = useState(ARCHIVE_ENTRIES[0]?.id || null)
  const { isDark, effectiveMotion } = useExperience()
  const reduced = effectiveMotion === 'off'

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(ARCHIVE_ENTRIES.map((e) => e.category)))],
    [],
  )

  const filtered =
    selectedCategory === 'All'
      ? ARCHIVE_ENTRIES
      : ARCHIVE_ENTRIES.filter((entry) => entry.category === selectedCategory)

  return (
    <section id="behind-the-build" className="relative z-10 py-20 sm:py-28 border-b theme-border">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
        {/* Header */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b theme-border"
        >
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.2em] text-[#FF5733] mb-3">
              <FlaskConical className="w-3.5 h-3.5" />
              <span>04.B // DIGITAL FIELD ARCHIVE</span>
            </div>
            <h3 className="font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.035em] uppercase">
              Behind The Build<span className="text-[#FF5733]">.</span>
            </h3>
            <p className="text-sm sm:text-base theme-muted mt-3 max-w-2xl">
              Editorial field notes, UI/UX studies, PKL observations, and engineering experiments documented along the way.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => {
              const active = selectedCategory === cat
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    soundEngine.click()
                    setSelectedCategory(cat)
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                    active
                      ? isDark
                        ? 'bg-[#F3F1EC] text-[#101010] border-[#F3F1EC]'
                        : 'bg-[#101010] text-[#F3F1EC] border-[#101010]'
                      : 'theme-surface theme-border theme-muted hover:text-[#FF5733]'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </motion.div>

        {/* Archive Ledger */}
        <div className="border-t theme-border" style={{ borderColor: 'var(--exp-rule)' }}>
          {filtered.map((entry) => {
            const isOpen = expandedId === entry.id
            return (
              <article key={entry.id} className="border-b theme-border py-6 sm:py-8">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.click()
                    setExpandedId(isOpen ? null : entry.id)
                  }}
                  aria-expanded={isOpen}
                  className="w-full text-left group grid grid-cols-1 lg:grid-cols-12 gap-4 items-center cursor-pointer"
                >
                  <div className="lg:col-span-3 flex items-center gap-3 text-xs font-mono-tech">
                    <span className="text-[#FF5733] font-semibold">{entry.index}</span>
                    <span className="px-2.5 py-0.5 rounded-full theme-surface border theme-border theme-muted">
                      {entry.badge}
                    </span>
                  </div>

                  <div className="lg:col-span-7 space-y-1">
                    <div className="text-[11px] font-mono-tech uppercase tracking-wider theme-muted">
                      {entry.category} · {entry.date}
                    </div>
                    <h4 className="font-display font-bold text-xl sm:text-2xl group-hover:text-[#FF5733] transition-colors">
                      {entry.title}
                    </h4>
                    <p className="text-sm theme-muted leading-relaxed">{entry.summary}</p>
                  </div>

                  <div className="lg:col-span-2 flex items-center justify-between lg:justify-end gap-3">
                    <span className="text-xs font-mono-tech theme-muted">
                      {isOpen ? 'CLOSE' : 'INSPECT'}
                    </span>
                    <span
                      className={`w-9 h-9 rounded-full border theme-border flex items-center justify-center transition-transform duration-300 ${
                        isOpen ? 'rotate-180 bg-[#FF5733] text-white border-[#FF5733]' : 'theme-surface'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <div className="pt-6 lg:pl-[25%] grid grid-cols-1 md:grid-cols-12 gap-6">
                        <div className="md:col-span-6 space-y-4">
                          <p className="text-sm leading-relaxed theme-muted">{entry.content}</p>
                          <div className="flex flex-wrap gap-2">
                            {entry.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-2.5 py-1 rounded-md theme-surface border theme-border text-[11px] font-mono-tech"
                              >
                                #{tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="md:col-span-6 rounded-2xl bg-[#101010] text-[#F3F1EC] border border-white/15 p-4 space-y-2">
                          <div className="flex items-center gap-2 text-[10px] font-mono-tech text-[#FF5733]">
                            <Code className="w-3.5 h-3.5" />
                            <span>IMPLEMENTATION SNAPSHOT</span>
                          </div>
                          <pre className="text-[11px] font-mono-tech leading-relaxed overflow-x-auto text-white/85">
                            {entry.snippet}
                          </pre>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
