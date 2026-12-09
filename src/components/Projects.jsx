import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, BookOpen, Code2, Layers } from 'lucide-react'
import { useExperience } from '../context/experienceContextDef'
import { PROJECTS } from '../data/portfolioData'
import { soundEngine } from '../utils/soundEngine'
import { Card3D } from './Card3D'
import { MagneticButton } from './MagneticButton'
import { ProjectMockup } from './ProjectMockups'
import { SplitText } from './SplitText'

/** Scroll-triggered cinematic mask reveal for project visual stages. */
function RevealMask({ children, delay = 0 }) {
  const { effectiveMotion } = useExperience()
  const reduced = effectiveMotion === 'off'

  if (reduced) return <div className="w-full h-full">{children}</div>

  return (
    <motion.div
      initial={{ clipPath: 'inset(0 0 102% 0)', opacity: 0.4 }}
      whileInView={{ clipPath: 'inset(0 0 0% 0)', opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.95, delay, ease: [0.22, 1, 0.36, 1] }}
      className="w-full h-full"
    >
      {children}
    </motion.div>
  )
}

const CATEGORIES = [
  'All',
  'Full-Stack Business System',
  'Community & CMS Platform',
  'Editorial Web Experience',
]

export function Projects({ onOpenPreview }) {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const { isDark, unknownMode, effectiveMotion } = useExperience()
  const reduced = effectiveMotion === 'off'

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory)

  const openCaseStudy = (project) => {
    soundEngine.open()
    onOpenPreview(project)
  }

  return (
    <section id="selected-works" className="relative z-10 py-24 sm:py-32 border-b theme-border">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Chapter Header */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b theme-border"
        >
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.22em] text-[#FF5733]">
              <Layers className="w-3.5 h-3.5" />
              <span>CHAPTER 03 — SELECTED WORKS</span>
            </div>
            <SplitText
              as="h2"
              segments={[
                { text: 'SELECTED EXPERIMENTS' },
                { text: '/ 001—003', className: 'text-[#FF5733]' },
              ]}
              className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-[-0.04em] leading-[0.95] uppercase"
            />
            <p className="text-sm sm:text-base theme-muted max-w-2xl">
              Three major digital exhibitions — presented with interactive product stages, architectural breakdowns, and full engineering case studies.
            </p>
          </div>

          {/* Interactive Category Filter */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-full theme-surface border theme-border self-start lg:self-auto">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category
              const label =
                category === 'All'
                  ? 'All (001—003)'
                  : category === 'Full-Stack Business System'
                    ? '001 · Full-Stack'
                    : category === 'Community & CMS Platform'
                      ? '002 · CMS Portal'
                      : '003 · Editorial'

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    soundEngine.click()
                    setSelectedCategory(category)
                  }}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-mono-tech transition-colors cursor-pointer ${
                    active
                      ? isDark
                        ? 'text-[#101010]'
                        : 'text-[#F3F1EC]'
                      : 'theme-muted hover:text-[#FF5733]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className={`absolute inset-0 rounded-full ${
                        unknownMode
                          ? 'bg-[#38BDF8]'
                          : isDark
                            ? 'bg-[#F3F1EC]'
                            : 'bg-[#101010]'
                      }`}
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </button>
              )
            })}
          </div>
        </motion.div>

        {/* Alternating Digital Exhibition Plates */}
        <div className="mt-14 space-y-12 lg:space-y-16">
          {filteredProjects.map((project, idx) => {
            const isDarkPlate = project.id === 'mokascore' || project.id === 'personal-portfolio'
            const isReversed = project.id === 'emasjid'
            const isAccentGlow = project.id === 'personal-portfolio'

            return (
              <motion.div
                key={project.id}
                layout
                initial={reduced ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.55, delay: idx * 0.05 }}
              >
                <Card3D intensity={2.6}>
                  <article
                    className={`relative group overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-12 border transition-colors duration-300 ${
                      isDarkPlate
                        ? unknownMode
                          ? 'bg-[#090D16] border-[#38BDF8]/30 text-[#F3F1EC] shadow-[0_28px_70px_rgba(0,0,0,0.4)]'
                          : 'bg-[#101010] border-white/15 text-[#F3F1EC] shadow-[0_28px_70px_rgba(16,16,16,0.22)]'
                        : 'theme-surface theme-border shadow-[0_20px_50px_rgba(16,16,16,0.08)] hover:border-[#FF5733]/60'
                    }`}
                  >
                    {/* Ambient Exhibition Glow */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -top-28 ${
                        isReversed ? '-right-28' : '-left-28'
                      } w-96 h-96 rounded-full blur-3xl ${
                        unknownMode
                          ? 'bg-[#38BDF8]/18'
                          : isAccentGlow
                            ? 'bg-[#FF5733]/22'
                            : 'bg-[#FF5733]/14'
                      }`}
                    />

                    {/* Oversized Exhibition Numbering */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none select-none hidden lg:block absolute ${
                        isReversed ? 'left-8 bottom-2' : 'right-8 bottom-2'
                      } font-display font-extrabold text-[11rem] xl:text-[13rem] leading-none tracking-tighter ${
                        isDarkPlate
                          ? 'text-white/[0.04]'
                          : isDark
                            ? 'text-white/[0.04]'
                            : 'text-[#101010]/[0.04]'
                      }`}
                    >
                      {project.exhibitionCode}
                    </div>

                    {/* Top Exhibition Metadata Strip */}
                    <div
                      className={`relative z-10 flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b text-xs font-mono-tech ${
                        isDarkPlate ? 'border-white/15' : 'theme-border'
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="px-2.5 py-1 rounded bg-[#FF5733] text-white font-semibold">
                          EXHIBITION {project.exhibitionCode}
                        </span>
                        <span className={isDarkPlate ? 'text-white/70' : 'theme-muted'}>
                          {project.index} — {project.category.toUpperCase()}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={isDarkPlate ? 'text-white/55' : 'theme-muted'}>
                          {project.role}
                        </span>
                        <span className="text-[#FF5733] font-semibold">{project.year}</span>
                      </div>
                    </div>

                    {/* Split-Screen Exhibition Body */}
                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                      {/* Visual Product Stage */}
                      <div
                        className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
                      >
                        <div
                          style={{ transform: 'translateZ(24px)' }}
                          className={`relative aspect-[16/10] w-full rounded-2xl p-2 sm:p-3 border overflow-hidden shadow-2xl ${
                            isDarkPlate
                              ? 'bg-white/[0.05] border-white/15'
                              : 'bg-black/[0.04] theme-border'
                          }`}
                        >
                          <RevealMask delay={idx * 0.05}>
                            <div className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.015]">
                              <ProjectMockup projectId={project.id} interactive />
                            </div>
                          </RevealMask>

                          <button
                            type="button"
                            onClick={() => openCaseStudy(project)}
                            data-cursor="INSPECT"
                            aria-label={`Open full case study for ${project.name}`}
                            className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FF5733] text-white text-[11px] font-mono-tech opacity-95 sm:opacity-0 sm:translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-lg cursor-pointer"
                          >
                            <span>FULL CASE STUDY</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Editorial Column */}
                      <div
                        className={`lg:col-span-5 flex flex-col justify-between space-y-6 ${
                          isReversed ? 'lg:order-1' : 'lg:order-2'
                        }`}
                      >
                        <div className="space-y-4">
                          <div>
                            <h3 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.6rem] tracking-[-0.03em] leading-[1.02]">
                              {project.name}
                              <span className="text-[#FF5733]">.</span>
                            </h3>
                            <p
                              className={`text-sm font-mono-tech uppercase tracking-wider mt-1.5 ${
                                isDarkPlate ? 'text-white/65' : 'theme-muted'
                              }`}
                            >
                              {project.subtitle}
                            </p>
                          </div>

                          <p
                            className={`text-sm sm:text-base leading-relaxed ${
                              isDarkPlate ? 'text-white/75' : 'theme-muted'
                            }`}
                          >
                            {project.description}
                          </p>

                          {/* Short Case Study Highlights */}
                          <ul
                            className={`space-y-2 pt-2 border-t text-xs sm:text-sm ${
                              isDarkPlate
                                ? 'border-white/10 text-white/70'
                                : 'theme-border theme-muted'
                            }`}
                          >
                            {project.highlights.map((item) => (
                              <li key={item} className="flex items-start gap-2.5">
                                <span className="text-[#FF5733] font-mono-tech mt-0.5">—</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>

                          {/* Technology Stack */}
                          <div className="flex flex-wrap gap-2 pt-1">
                            {project.techStack.map((tech) => (
                              <span
                                key={tech}
                                className={`px-2.5 py-1 rounded-md border text-xs font-mono-tech ${
                                  isDarkPlate
                                    ? 'bg-white/[0.06] border-white/15 text-[#F3F1EC]'
                                    : 'theme-bg theme-border'
                                }`}
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Actions */}
                        <div
                          className={`flex flex-wrap items-center gap-3 pt-5 border-t ${
                            isDarkPlate ? 'border-white/15' : 'theme-border'
                          }`}
                        >
                          <MagneticButton
                            type="button"
                            data-cursor="CASE STUDY"
                            onClick={() => openCaseStudy(project)}
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#FF5733] text-white text-xs font-semibold hover:bg-white hover:text-[#101010] transition-colors duration-300 cursor-pointer"
                          >
                            <BookOpen className="w-3.5 h-3.5" />
                            <span>Inspect Exhibition</span>
                          </MagneticButton>

                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center gap-2 px-5 py-3 rounded-full border text-xs font-medium transition-colors duration-300 ${
                              isDarkPlate
                                ? 'border-white/20 text-[#F3F1EC] hover:border-white'
                                : 'theme-border theme-bg hover:border-[#FF5733]'
                            }`}
                          >
                            <Code2 className="w-3.5 h-3.5" />
                            <span>View Source</span>
                            <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </article>
                </Card3D>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
