import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useExperience } from '../context/experienceContextDef'
import { PROFILE } from '../data/portfolioData'
import { soundEngine } from '../utils/soundEngine'
import { SplitText } from './SplitText'

export function About() {
  const [activePrinciple, setActivePrinciple] = useState(PROFILE.principles[0])
  const frameRef = useRef(null)
  const { isDark, unknownMode, effectiveMotion } = useExperience()
  const reduced = effectiveMotion === 'off'

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 220,
    damping: 24,
  })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 220,


    damping: 24,
  })

  const handleFrameMove = (e) => {
    if (reduced) return
    const rect = frameRef.current?.getBoundingClientRect()
    if (!rect) return
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleFrameLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <section id="my-story" className="relative z-10 border-b theme-border">
      {/* Dramatic Obsidian Manifesto Band */}
      <div
        className={`relative py-20 sm:py-28 text-[#F3F1EC] border-b border-white/15 overflow-hidden ${
          unknownMode ? 'bg-[#07090E]' : 'bg-[#101010]'
        }`}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 swiss-grid-dark opacity-60" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-mono-tech uppercase tracking-[0.22em]">
            <span className="text-[#FF5733] font-semibold">CHAPTER 04 — MY STORY</span>
            <span className="text-white/55">PERSONAL MANIFESTO</span>
          </div>

          <h2 className="font-display font-extrabold text-[clamp(2.4rem,7.2vw,5.75rem)] tracking-[-0.045em] leading-[0.88] uppercase max-w-5xl">
            <SplitText
              as="span"
              segments={[{ text: "I'M NOT HERE TO" }]}
              className="block"
              stagger={0.06}
            />
            <SplitText
              as="span"
              segments={[{ text: 'FOLLOW THE' }, { text: 'PATTERN.', className: 'text-[#FF5733]' }]}
              className="block"
              delay={0.1}
              stagger={0.06}
            />
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4 border-t border-white/15">
            <p className="lg:col-span-8 font-display text-xl sm:text-2xl lg:text-[1.75rem] leading-[1.3] font-semibold text-white/90">
              {PROFILE.about.description}
            </p>
            <p className="lg:col-span-4 text-sm sm:text-base leading-relaxed text-white/60">
              {PROFILE.about.secondary}
            </p>
          </div>
        </div>
      </div>

      {/* Editorial Story, Personal Principles & Portrait Monolith */}
      <div className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: 4 Personal Principles + Spec Sheet */}
            <div className="lg:col-span-7 space-y-12">
              {/* Interactive Personal Principles */}
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b theme-border pb-3">
                  <span className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#FF5733]">
                    04.A // PERSONAL PRINCIPLES
                  </span>
                  <span className="text-[11px] font-mono-tech theme-muted">
                    SELECT TO INSPECT
                  </span>
                </div>

                <div className="divide-y" style={{ borderColor: 'var(--exp-rule)' }}>
                  {PROFILE.principles.map((p) => {
                    const active = activePrinciple.index === p.index
                    return (
                      <button
                        key={p.index}
                        type="button"
                        onClick={() => {
                          soundEngine.click()
                          setActivePrinciple(p)
                        }}
                        onMouseEnter={() => setActivePrinciple(p)}
                        className={`w-full text-left py-4 px-3 -mx-3 rounded-xl transition-all duration-200 flex items-center justify-between gap-4 border-b theme-border cursor-pointer ${
                          active
                            ? isDark
                              ? 'bg-white/[0.06]'
                              : 'bg-[#101010] text-[#F3F1EC]'
                            : 'hover:bg-black/[0.03]'
                        }`}
                      >
                        <div className="flex items-baseline gap-4">
                          <span className="font-mono-tech text-xs text-[#FF5733] font-semibold">
                            {p.index}
                          </span>
                          <span className="font-display font-extrabold text-xl sm:text-2xl tracking-tight">
                            {p.title}
                          </span>
                        </div>
                        <span
                          className={`text-[10px] font-mono-tech uppercase tracking-widest ${
                            active ? 'text-[#FF5733]' : 'theme-muted'
                          }`}
                        >
                          {active ? 'ACTIVE' : 'READ'}
                        </span>
                      </button>
                    )
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePrinciple.index}
                    initial={reduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="p-5 rounded-2xl theme-surface border theme-border border-l-4 border-l-[#FF5733] space-y-1.5"
                  >
                    <div className="text-[10px] font-mono-tech uppercase tracking-widest text-[#FF5733]">
                      PRINCIPLE {activePrinciple.index} — {activePrinciple.title}
                    </div>
                    <p className="text-sm sm:text-base theme-muted leading-relaxed">
                      {activePrinciple.note}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Swiss Architectural Spec Table */}
              <div className="border-t theme-border" style={{ borderColor: 'var(--exp-rule)' }}>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 items-baseline border-b theme-border">
                  <span className="sm:col-span-4 text-xs font-mono-tech uppercase tracking-widest theme-muted">
                    Education
                  </span>
                  <div className="sm:col-span-8">
                    <span className="font-display font-bold text-base">{PROFILE.education}</span>
                    <span className="block text-sm theme-muted">{PROFILE.major}</span>
                  </div>
                </div>

                <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 items-baseline border-b theme-border">
                  <span className="sm:col-span-4 text-xs font-mono-tech uppercase tracking-widest theme-muted">
                    Location
                  </span>
                  <div className="sm:col-span-8 flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-display font-bold text-base">{PROFILE.location}</span>
                    <span className="text-xs font-mono-tech text-[#FF5733]">
                      {PROFILE.coordinates}
                    </span>
                  </div>
                </div>

                <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 items-baseline border-b theme-border">
                  <span className="sm:col-span-4 text-xs font-mono-tech uppercase tracking-widest theme-muted">
                    Focus Areas
                  </span>
                  <div className="sm:col-span-8 flex flex-wrap gap-2">
                    {PROFILE.focusAreas.map((interest) => (
                      <span
                        key={interest}
                        className="px-3 py-1 rounded-full border theme-border theme-surface text-xs font-medium"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Dramatic Dark Editorial 3D Portrait Monolith */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5"
              style={{ perspective: 1200 }}
            >
              <motion.div
                ref={frameRef}
                onMouseMove={handleFrameMove}
                onMouseLeave={handleFrameLeave}
                style={reduced ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
                data-cursor="IDENTITY"
                className={`group relative aspect-[4/5] w-full rounded-3xl overflow-hidden shadow-[0_24px_60px_rgba(16,16,16,0.2)] will-change-transform border ${
                  unknownMode
                    ? 'bg-[#090D16] border-[#38BDF8]/30 text-[#F3F1EC]'
                    : 'bg-[#101010] border-white/15 text-[#F3F1EC]'
                }`}
              >
                {PROFILE.photoUrl ? (
                  <img
                    src={PROFILE.photoUrl}
                    alt={`${PROFILE.name} portrait`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="relative w-full h-full flex flex-col justify-between p-6 sm:p-8 swiss-grid-dark">
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full blur-3xl transition-opacity duration-500 group-hover:opacity-100 opacity-70 ${
                        unknownMode ? 'bg-[#38BDF8]/25' : 'bg-[#FF5733]/25'
                      }`}
                    />

                    <div className="relative flex items-center justify-between text-[10px] font-mono-tech uppercase tracking-[0.2em] text-white/55">
                      <span>FIG. 01 — PORTRAIT</span>
                      <span className="text-[#FF5733]">ARYA® / 2026</span>
                    </div>

                    <div
                      style={{ transform: 'translateZ(36px)' }}
                      className="relative my-auto flex flex-col items-center text-center"
                    >
                      <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full border border-white/20 bg-white/[0.04] backdrop-blur-md flex items-center justify-center shadow-2xl group-hover:border-[#FF5733]/70 transition-colors">
                        <span className="font-display font-extrabold text-4xl sm:text-5xl tracking-tighter text-[#F3F1EC]">
                          ASA
                        </span>
                        <span
                          className={`absolute top-2 right-3 w-4 h-4 rounded-full ${
                            unknownMode
                              ? 'bg-[#38BDF8] shadow-[0_0_20px_#38BDF8]'
                              : 'bg-[#FF5733] shadow-[0_0_20px_#FF5733]'
                          }`}
                        />
                      </div>
                      <p className="mt-6 font-display font-extrabold text-xl text-[#F3F1EC] tracking-tight">
                        {PROFILE.name}
                      </p>
                      <p className="text-xs font-mono-tech text-white/55 mt-1 uppercase tracking-widest">
                        {PROFILE.role}
                      </p>
                      <span className="mt-4 px-3 py-1 rounded-full bg-white/[0.06] border border-white/15 text-[10px] font-mono-tech text-[#FF5733]">
                        {PROFILE.creativeDirection}
                      </span>
                    </div>

                    <div className="relative pt-4 border-t border-white/15 flex items-center justify-between text-[10px] font-mono-tech text-white/55">
                      <span>IDENTITY MONOLITH</span>
                      <span className="text-white/85">MAGELANG, ID</span>
                    </div>
                  </div>
                )}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
