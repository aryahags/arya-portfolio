import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Compass, Radio, Sparkles, Terminal } from 'lucide-react'
import { useExperience } from '../context/experienceContextDef'
import { PROFILE, SYSTEM_MESSAGES } from '../data/portfolioData'
import { Hero3DControls } from './Hero3DControls'
import { MagneticButton } from './MagneticButton'

const Hero3DScene = lazy(() =>
  import('./Hero3DScene').then((m) => ({ default: m.Hero3DScene })),
)

export function Hero({ onEnterMultiverse }) {
  const heroRef = useRef(null)
  const [localTime, setLocalTime] = useState('')
  const [sceneMode, setSceneMode] = useState('studio')
  const [signalClicks, setSignalClicks] = useState(0)
  const [sysIndex, setSysIndex] = useState(0)
  const [hoveredWord, setHoveredWord] = useState(null)

  const { isDark, unknownMode, toggleUnknownMode, setTerminalOpen, effectiveMotion } =
    useExperience()

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const gridY = useTransform(scrollYProgress, [0, 1], [0, 88])
  const indexY = useTransform(scrollYProgress, [0, 1], [0, -70])
  const headlineScale = useTransform(scrollYProgress, [0, 1], [1, 0.94])
  const headlineY = useTransform(scrollYProgress, [0, 1], [0, 36])

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Jakarta',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date())
        setLocalTime(`${formatted} WIB`)
      } catch {
        setLocalTime('WIB (UTC+7)')
      }
    }
    updateClock()
    const timer = setInterval(updateClock, 30000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const msgTimer = setInterval(() => {
      setSysIndex((prev) => (prev + 1) % SYSTEM_MESSAGES.length)
    }, 4200)
    return () => clearInterval(msgTimer)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleSecretSignal = () => {
    if (unknownMode) {
      toggleUnknownMode(false)
      setSignalClicks(0)
      return
    }
    const next = signalClicks + 1
    if (next >= 3) {
      setSignalClicks(0)
      toggleUnknownMode(true)
    } else {
      setSignalClicks(next)
    }
  }

  const reduced = effectiveMotion === 'off'

  return (
    <section
      id="introduction"
      ref={heroRef}
      className="relative overflow-hidden border-b theme-border min-h-[min(calc(100vh-4.5rem),940px)] flex flex-col justify-between"
    >
      {/* Parallax Swiss Hairline Grid Background */}
      <motion.div
        style={reduced ? undefined : { y: gridY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 swiss-grid-bg opacity-90"
      />

      {/* Architectural Swiss Grid Columns & Crosshairs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12"
      >
        <div
          className="hidden lg:block absolute left-1/3 top-0 bottom-0 w-px opacity-70"
          style={{ backgroundColor: 'var(--exp-rule)' }}
        />
        <div
          className="hidden lg:block absolute left-2/3 top-0 bottom-0 w-px opacity-70"
          style={{ backgroundColor: 'var(--exp-rule)' }}
        />
        <span className="hidden lg:block absolute left-[calc(33.333%-5px)] top-24 font-mono-tech text-xs theme-muted">
          +
        </span>
        <span className="hidden lg:block absolute left-[calc(66.666%-5px)] top-24 font-mono-tech text-xs theme-muted">
          +
        </span>
      </div>

      {/* Giant Background Chapter Numeral */}
      <motion.div
        style={reduced ? undefined : { y: indexY }}
        aria-hidden="true"
        className={`pointer-events-none select-none hidden md:block absolute right-6 lg:right-14 top-14 font-display font-extrabold text-[12rem] lg:text-[18rem] leading-none tracking-tighter ${
          unknownMode
            ? 'text-[#38BDF8]/[0.09]'
            : isDark
              ? 'text-white/[0.04]'
              : 'text-[#101010]/[0.04]'
        }`}
      >
        {unknownMode ? '??' : '01'}
      </motion.div>

      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-12 pt-6 sm:pt-8 pb-7 flex-1 flex flex-col justify-between gap-7">
        {/* Top Exhibition Telemetry Strip */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b theme-border"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#101010] text-[#F3F1EC] border border-white/15 text-[11px] font-mono-tech uppercase tracking-wider">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF5733] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF5733]" />
              </span>
              {PROFILE.brand} // {PROFILE.creativeDirection}
            </span>

            <span className="hidden md:inline-flex items-center gap-2 text-[11px] font-mono-tech theme-muted">
              <span className="text-[#FF5733]">●</span>
              <span>{SYSTEM_MESSAGES[sysIndex]}</span>
            </span>
          </div>

          <div className="flex items-center gap-2.5 text-[11px] font-mono-tech theme-muted">
            <button
              type="button"
              onClick={handleSecretSignal}
              title={
                unknownMode
                  ? 'Exit Unknown Mode'
                  : signalClicks > 0
                    ? `Signal lock ${signalClicks}/3`
                    : 'Magelang Coordinates'
              }
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-[#FF5733] transition-colors cursor-pointer"
            >
              <Radio
                className={`w-3 h-3 ${
                  unknownMode
                    ? 'text-[#38BDF8] animate-pulse'
                    : signalClicks > 0
                      ? 'text-[#FF5733]'
                      : 'opacity-45'
                }`}
              />
              <span>{PROFILE.coordinates}</span>
              {signalClicks > 0 && !unknownMode && (
                <span className="text-[10px] text-[#FF5733]">[{signalClicks}/3]</span>
              )}
            </button>
            <span
              className={`px-2.5 py-0.5 rounded font-medium ${
                unknownMode
                  ? 'bg-[#38BDF8] text-[#07090E]'
                  : isDark
                    ? 'bg-[#F3F1EC] text-[#101010]'
                    : 'bg-[#101010] text-[#F3F1EC]'
              }`}
            >
              {localTime || 'WIB'}
            </span>
          </div>
        </motion.div>

        {/* Unknown Mode Active Banner */}
        {unknownMode && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-2xl border border-[#38BDF8]/35 bg-[#0D1119]/90 text-xs font-mono-tech text-[#38BDF8]"
          >
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#FF5733] animate-ping" />
              <span>SIGNAL: UNKNOWN MODE ACTIVE // EXPERIMENTAL TELEMETRY LAYER</span>
            </div>
            <button
              type="button"
              onClick={() => toggleUnknownMode(false)}
              className="px-3 py-1 rounded-full bg-[#38BDF8]/15 border border-[#38BDF8]/40 text-[#F3F1EC] hover:bg-[#FF5733] hover:border-[#FF5733] transition-colors cursor-pointer"
            >
              Return to Standard
            </button>
          </motion.div>
        )}

        {/* Asymmetric Editorial + 3D Stage */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto py-2">
          {/* Left Monumental Typography Column */}
          <motion.div
            style={reduced ? undefined : { scale: headlineScale, y: headlineY }}
            className="relative z-10 lg:col-span-7 space-y-6 origin-left"
          >
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono-tech uppercase tracking-[0.2em]">
              <span className="text-[#FF5733] font-semibold">CHAPTER 01 — INTRODUCTION</span>
              <span className="w-6 h-px" style={{ backgroundColor: 'var(--exp-rule)' }} />
              <span className="theme-muted">{PROFILE.name} · {PROFILE.role}</span>
            </div>

            {/* Monumental Responsive Headline with Interactive Typography Dynamics */}
            <h1 className="font-display font-extrabold tracking-[-0.052em] leading-[0.86] text-[clamp(2.85rem,9.5vw,6.25rem)] uppercase select-none">
              {PROFILE.hero.headlineLines.map((line, idx) => {
                const isLast = idx === PROFILE.hero.headlineLines.length - 1
                const isMiddle = idx === 1
                const active = hoveredWord === idx

                return (
                  <span key={line} className="block overflow-hidden pb-1">
                    <motion.span
                      onMouseEnter={() => setHoveredWord(idx)}
                      onMouseLeave={() => setHoveredWord(null)}
                      initial={reduced ? false : { y: '105%' }}
                      animate={{
                        y: '0%',
                        x: active && !reduced ? (isMiddle ? 14 : 8) : 0,
                        skewX: active && !reduced ? -4 : 0,
                      }}
                      transition={{
                        y: { duration: 0.6, delay: 0.08 * idx, ease: [0.22, 1, 0.36, 1] },
                        x: { type: 'spring', stiffness: 320, damping: 22 },
                        skewX: { duration: 0.2 },
                      }}
                      className={`inline-block transition-colors duration-200 ${
                        isMiddle
                          ? isDark
                            ? 'text-stroke-light hover:text-[#F3F1EC]'
                            : 'text-stroke-dark hover:text-[#101010]'
                          : ''
                      } ${isLast ? 'relative' : ''}`}
                    >
                      {isLast ? (
                        <>
                          DEVELOPER
                          <span className="text-[#FF5733]">.</span>
                        </>
                      ) : (
                        line
                      )}
                    </motion.span>
                  </span>
                )
              })}
            </h1>

            <p className="max-w-xl text-base sm:text-lg lg:text-[1.15rem] leading-relaxed theme-muted">
              {PROFILE.hero.subheadline}
            </p>

            {/* Interactive CTA Cluster */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <MagneticButton
                type="button"
                data-cursor="EXHIBITIONS"
                onClick={() => scrollTo('selected-works')}
                className={`group inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full text-sm font-semibold transition-colors duration-300 cursor-pointer shadow-sm ${
                  isDark
                    ? 'bg-[#F3F1EC] text-[#101010] hover:bg-[#FF5733] hover:text-white'
                    : 'bg-[#101010] text-[#F3F1EC] hover:bg-[#FF5733]'
                }`}
              >
                <span>Explore Exhibitions</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                type="button"
                data-cursor="PLAYGROUND"
                onClick={() => scrollTo('experimentation')}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full theme-surface border theme-border text-sm font-medium hover:border-[#FF5733] transition-all duration-300 cursor-pointer"
              >
                <Compass className="w-4 h-4 text-[#FF5733] transition-transform duration-500 group-hover:rotate-90" />
                <span>Digital Playground</span>
              </MagneticButton>

              <MagneticButton
                type="button"
                data-cursor="TERMINAL"
                onClick={() => setTerminalOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border theme-border text-xs font-mono-tech uppercase tracking-wider theme-muted hover:text-[#FF5733] hover:border-[#FF5733] transition-colors cursor-pointer"
              >
                <Terminal className="w-3.5 h-3.5 text-[#FF5733]" />
                <span>ARYA® CLI</span>
              </MagneticButton>

              {onEnterMultiverse && (
                <MagneticButton
                  type="button"
                  data-cursor="MULTIVERSE"
                  onClick={onEnterMultiverse}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-[#FF5733]/50 bg-[#FF5733]/10 text-xs font-mono-tech uppercase tracking-wider text-[#FF5733] hover:bg-[#FF5733] hover:text-white transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Multiverse</span>
                </MagneticButton>
              )}
            </div>
          </motion.div>

          {/* Right Spatial 3D Signature Stage + Rotating Stamp */}
          <motion.div
            initial={reduced ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative h-[320px] sm:h-[420px] lg:h-[510px] -mx-3 sm:mx-0"
          >
            {/* Interactive Brutalist ARYA® Registration Stamp */}
            <div className="hidden sm:flex absolute top-2 right-2 z-10 items-center gap-2 px-3 py-1.5 rounded-full theme-surface/90 backdrop-blur-md border theme-border text-[10px] font-mono-tech">
              <span className="font-display font-extrabold text-xs tracking-tight">
                ARYA<span className="text-[#FF5733]">®</span>
              </span>
              <span className="w-px h-3 bg-current opacity-20" />
              <span className="theme-muted">SPATIAL OBJECT 01</span>
            </div>

            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-8 rounded-full blur-2xl ${
                unknownMode
                  ? 'bg-radial from-[#38BDF8]/18 via-transparent to-transparent'
                  : 'bg-radial from-[#FF5733]/14 via-transparent to-transparent'
              }`}
            />

            <Suspense
              fallback={
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-40 h-40 rounded-full border border-[#FF5733]/40 flex items-center justify-center font-display font-extrabold text-2xl">
                    ARYA<span className="text-[#FF5733]">®</span>
                  </div>
                </div>
              }
            >
              <Hero3DScene materialMode={sceneMode} />
            </Suspense>

            <div className="absolute bottom-2 right-2 sm:right-0 z-10">
              <Hero3DControls mode={sceneMode} onChangeMode={setSceneMode} />
            </div>
          </motion.div>
        </div>

        {/* Live System-Style Readout Grid + Scroll Prompt */}
        <div className="space-y-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 border theme-border theme-surface/80 backdrop-blur-sm divide-y sm:divide-y-0 sm:divide-x divide-current/10">
            {PROFILE.liveSystem.map((item) => (
              <div key={item.label} className="px-4 py-3 flex flex-col gap-0.5">
                <span className="text-[10px] font-mono-tech uppercase tracking-[0.2em] theme-muted">
                  {item.label}
                </span>
                <span className="font-mono-tech text-xs sm:text-sm font-semibold tracking-wide flex items-center gap-1.5">
                  {item.label === 'STATUS' && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF5733] inline-block" />
                  )}
                  {item.value}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              onClick={() => scrollTo('experimentation')}
              className="group inline-flex items-center gap-3 text-xs font-mono-tech uppercase tracking-widest theme-muted hover:text-[#FF5733] transition-colors cursor-pointer"
            >
              <span className="w-8 h-8 rounded-full border theme-border theme-surface flex items-center justify-center group-hover:border-[#FF5733] group-hover:bg-[#FF5733] group-hover:text-white transition-all">
                <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
              </span>
              <span>Enter Chapter 02 — Playground</span>
            </button>

            <div className="hidden sm:flex items-center gap-3 text-[11px] font-mono-tech theme-muted">
              <span>SMKN 2 MAGELANG · PPLG</span>
              <span className="w-1 h-1 rounded-full bg-current opacity-40" />
              <kbd className="px-1.5 py-0.5 rounded theme-surface border theme-border">⌘K</kbd>
              <span className="w-2 h-2 bg-[#FF5733] inline-block" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
