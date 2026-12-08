import { useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useExperience } from '../context/experienceContextDef'
import { TIMELINE } from '../data/portfolioData'
import { soundEngine } from '../utils/soundEngine'

const FILTERS = ['All', 'Field Experience', 'Engineering', 'Education']

export function Timeline() {
  const containerRef = useRef(null)
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [expandedIndex, setExpandedIndex] = useState(TIMELINE[0]?.index || null)
  const { isDark, effectiveMotion } = useExperience()
  const reduced = effectiveMotion === 'off'

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 75%'],
  })
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1])

  const visibleItems =
    selectedCategory === 'All'
      ? TIMELINE
      : TIMELINE.filter((item) => item.category === selectedCategory)

  return (
    <section id="experience" className="relative z-10 py-20 sm:py-28 border-b theme-border">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Column */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4 lg:sticky lg:top-28 space-y-6"
          >
            <div className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#FF5733]">
              04.C // INTERACTIVE TIMELINE
            </div>
            <h3 className="font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.035em] leading-[1.0] uppercase">
              Experience &amp; Education<span className="text-[#FF5733]">.</span>
            </h3>
            <p className="text-sm sm:text-base leading-relaxed theme-muted">
              Tracing Arya&apos;s software development path — from vocational fundamentals at SMK Negeri 2 Magelang to real applications and PKL placement.
            </p>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-1.5">
              {FILTERS.map((filter) => {
                const active = selectedCategory === filter
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => {
                      soundEngine.click()
                      setSelectedCategory(filter)
                    }}
                    className={`px-3 py-1.5 rounded-full text-xs font-mono-tech border transition-colors cursor-pointer ${
                      active
                        ? isDark
                          ? 'bg-[#F3F1EC] text-[#101010] border-[#F3F1EC]'
                          : 'bg-[#101010] text-[#F3F1EC] border-[#101010]'
                        : 'theme-surface theme-border theme-muted hover:text-[#FF5733]'
                    }`}
                  >
                    {filter}
                  </button>
                )
              })}
            </div>

            <div className="pt-5 border-t theme-border grid grid-cols-2 gap-4 text-xs font-mono-tech">
              <div>
                <div className="theme-muted">INSTITUTION</div>
                <div className="font-semibold mt-1">SMKN 2 Magelang</div>
              </div>
              <div>
                <div className="theme-muted">TRACK</div>
                <div className="font-semibold mt-1">PPLG · Software</div>
              </div>
            </div>
          </motion.div>

          {/* Right Swiss Editorial Ledger Timeline */}
          <div ref={containerRef} className="lg:col-span-8 relative pl-7 sm:pl-12">
            <div
              aria-hidden="true"
              className="absolute left-2 sm:left-4 top-2 bottom-2 w-px"
              style={{ backgroundColor: 'var(--exp-rule)' }}
            />
            <motion.div
              aria-hidden="true"
              style={reduced ? undefined : { scaleY: lineScaleY, transformOrigin: 'top' }}
              className="absolute left-2 sm:left-4 top-2 bottom-2 w-px bg-[#FF5733]"
            />

            <div className="border-t theme-border">
              {visibleItems.map((item, idx) => {
                const expanded = expandedIndex === item.index
                return (
                  <motion.article
                    key={item.index}
                    initial={reduced ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.04 }}
                    className="relative group py-8 sm:py-9 border-b theme-border"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[25px] sm:-left-[37px] top-10 w-3 h-3 rounded-full border-2 transition-colors duration-300 ${
                        expanded
                          ? 'bg-[#FF5733] border-[#FF5733]'
                          : 'theme-bg border-current group-hover:border-[#FF5733] group-hover:bg-[#FF5733]'
                      }`}
                    />

                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5 text-xs font-mono-tech">
                          <span className="text-[#FF5733] font-medium">{item.index}</span>
                          <span className="opacity-30">/</span>
                          <span className="theme-muted tracking-wider">{item.tag}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-full theme-surface border theme-border text-xs font-mono-tech">
                            {item.period}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              soundEngine.click()
                              setExpandedIndex(expanded ? null : item.index)
                            }}
                            aria-expanded={expanded}
                            aria-label={`Toggle details for ${item.title}`}
                            className="w-7 h-7 rounded-full theme-surface border theme-border flex items-center justify-center hover:border-[#FF5733] cursor-pointer"
                          >
                            <ChevronDown
                              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                                expanded ? 'rotate-180 text-[#FF5733]' : ''
                              }`}
                            />
                          </button>
                        </div>
                      </div>

                      <div
                        onClick={() => {
                          soundEngine.click()
                          setExpandedIndex(expanded ? null : item.index)
                        }}
                        className="cursor-pointer"
                      >
                        <h4 className="font-display font-extrabold text-xl sm:text-2xl tracking-tight group-hover:text-[#FF5733] transition-colors">
                          {item.title}
                        </h4>
                        <p className="text-sm font-medium theme-muted mt-0.5">
                          {item.organization} · {item.location}
                        </p>
                      </div>

                      <p className="text-sm sm:text-base leading-relaxed theme-muted max-w-2xl">
                        {item.description}
                      </p>

                      <div className="flex flex-wrap gap-2 pt-1">
                        {item.highlights.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-md theme-surface border theme-border text-[11px] font-mono-tech"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <AnimatePresence>
                        {expanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.24 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-4 p-4 sm:p-5 rounded-2xl theme-surface border theme-border space-y-3">
                              <div className="text-[10px] font-mono-tech uppercase tracking-widest text-[#FF5733]">
                                ARCHIVE DETAIL &amp; TECHNOLOGIES APPLIED
                              </div>
                              <p className="text-xs sm:text-sm theme-muted leading-relaxed">
                                {item.details}
                              </p>
                              <div className="flex flex-wrap gap-1.5 pt-1">
                                {item.technologies.map((tech) => (
                                  <span
                                    key={tech}
                                    className="px-2.5 py-0.5 rounded-full bg-[#FF5733]/10 border border-[#FF5733]/25 text-[11px] font-mono-tech text-[#FF5733]"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.article>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
