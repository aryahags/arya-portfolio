import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useExperience } from '../context/experienceContextDef'

export function IntroLoader() {
  const { effectiveMotion } = useExperience()
  const [dismissed, setDismissed] = useState(() => {
    if (typeof window === 'undefined') return true
    return Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches)
  })
  const [progress, setProgress] = useState(0)

  const skipIntro = useCallback(() => {
    setProgress(100)
    setDismissed(true)
  }, [])

  useEffect(() => {
    if (dismissed || effectiveMotion === 'off') {
      return
    }

    let current = 0
    let finishTimer
    const interval = setInterval(() => {
      current = Math.min(100, current + (current < 70 ? 7 : 10))
      setProgress(current)
      if (current >= 100) {
        clearInterval(interval)
        finishTimer = setTimeout(() => setDismissed(true), 220)
      }
    }, 50)

    const onKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        skipIntro()
      }
    }
    window.addEventListener('keydown', onKey)

    return () => {
      clearInterval(interval)
      clearTimeout(finishTimer)
      window.removeEventListener('keydown', onKey)
    }
  }, [dismissed, effectiveMotion, skipIntro])

  const shouldRender = !dismissed && effectiveMotion !== 'off'

  return (
    <AnimatePresence>
      {shouldRender && (
        <motion.div
          initial={{ y: 0, opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          role="status"
          aria-live="polite"
          aria-label="Exhibition loading sequence"
          className="fixed inset-0 z-[70] bg-[#101010] text-[#F3F1EC] flex flex-col justify-between p-6 sm:p-10 lg:p-14 overflow-hidden select-none"
        >
          {/* Animated Architectural Swiss Grid */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0.2, scale: 1.04 }}
            animate={{ opacity: 0.65, scale: 1 }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-0 swiss-grid-dark"
          />

          {/* Subtle Moving Scan Beam */}
          <motion.div
            aria-hidden="true"
            initial={{ y: '-10%' }}
            animate={{ y: '110%' }}
            transition={{ duration: 1.35, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-x-0 h-28 bg-gradient-to-b from-transparent via-[#FF5733]/10 to-transparent"
          />

          {/* Top Exhibition Metadata + Skip Button */}
          <div className="relative z-10 flex items-center justify-between gap-4 border-b border-white/15 pb-4">
            <div className="flex items-center gap-3 text-[11px] font-mono-tech uppercase tracking-[0.22em] text-white/65">
              <span className="w-2 h-2 bg-[#FF5733] animate-pulse" />
              <span>DIGITAL EXHIBITION // EDITION 2026</span>
            </div>

            <button
              type="button"
              onClick={skipIntro}
              className="px-3.5 py-1.5 rounded-full border border-white/20 text-[10px] font-mono-tech uppercase tracking-[0.2em] text-white/80 hover:border-[#FF5733] hover:bg-[#FF5733] hover:text-white transition-colors cursor-pointer"
            >
              Skip Intro [ESC]
            </button>
          </div>

          {/* Center Monumental Typographic Identity */}
          <div className="relative z-10 my-auto space-y-5">
            <div className="flex items-center gap-3 text-xs font-mono-tech uppercase tracking-[0.28em] text-[#FF5733]">
              <span>00 / ENTRANCE</span>
              <span className="w-8 h-px bg-white/25" />
              <span className="text-white/60">MAGELANG, INDONESIA</span>
            </div>

            <div className="overflow-hidden">
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="font-display font-extrabold tracking-[-0.06em] leading-[0.84] text-[19vw] sm:text-[15vw] lg:text-[11.5rem] text-[#F3F1EC]"
              >
                ARYA<span className="text-[#FF5733]">®</span>
              </motion.div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
              <p className="font-mono-tech text-xs sm:text-sm uppercase tracking-[0.28em] text-white/75">
                DESIGNING THE UNEXPECTED.
              </p>
              <span className="font-mono-tech text-[11px] text-white/45">
                ARYA SHAFA AKBAR — DEVELOPER / DIGITAL CREATOR
              </span>
            </div>
          </div>

          {/* Bottom Dynamic Loading Percentage & Architectural Progress Bar */}
          <div className="relative z-10 space-y-4">
            <div className="flex items-end justify-between gap-4">
              <span className="text-[11px] font-mono-tech uppercase tracking-[0.22em] text-white/50">
                INITIALIZING SPATIAL SYSTEM
              </span>
              <span className="font-display font-extrabold text-4xl sm:text-6xl tabular-nums tracking-tight text-[#F3F1EC]">
                {String(progress).padStart(3, '0')}
                <span className="text-[#FF5733] text-2xl sm:text-3xl">%</span>
              </span>
            </div>

            <div className="h-[3px] w-full bg-white/15 overflow-hidden">
              <motion.div
                className="h-full bg-[#FF5733]"
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.08, ease: 'linear' }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
