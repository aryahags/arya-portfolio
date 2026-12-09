import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Compass, Sparkles } from 'lucide-react'
import { useExperience } from '../context/experienceContextDef'
import { WORLDS } from './multiverseData'

export function MultiversePortalBanner({ onEnter }) {
  const [hovered, setHovered] = useState(false)
  const { isDark, effectiveMotion } = useExperience()
  const reduced = effectiveMotion === 'off'

  return (
    <section
      aria-label="ARYA Multiverse Portal"
      className="relative overflow-hidden border-b theme-border bg-[#07080C] text-[#F3F1EC]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 swiss-grid-dark opacity-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_50%,rgba(255,87,51,0.22),transparent_52%),radial-gradient(circle_at_22%_50%,rgba(56,189,248,0.12),transparent_48%)]"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-8 px-5 py-12 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-14">
        <div className="space-y-4 lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FF5733]/40 bg-[#FF5733]/10 px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#FF5733]">
            <Sparkles className="h-3 w-3" />
            <span>experimental dimension // level 03</span>
          </div>

          <h2 className="font-display text-3xl font-extrabold uppercase tracking-[-0.04em] leading-[0.9] sm:text-5xl">
            ARYA<span className="text-[#FF5733]">®</span> MULTIVERSE
          </h2>

          <p className="max-w-xl text-sm leading-relaxed text-white/65">
            Step beyond the editorial grid into an interactive 3D spatial exhibition: five
            explorable worlds, Project X-Ray architecture disassembly, a real-time generative
            universe, and the Memory Machine.
          </p>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {WORLDS.map((world) => (
              <span
                key={world.id}
                className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-1 font-mono-tech text-[9px] uppercase tracking-wider text-white/70"
              >
                {world.index} · {world.name.replace('THE ', '')}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-start justify-center lg:col-span-5 lg:items-end">
          <button
            type="button"
            data-cursor="MULTIVERSE"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onClick={onEnter}
            className="group relative flex w-full max-w-sm items-center justify-between gap-4 overflow-hidden rounded-3xl border border-white/20 bg-black/60 p-5 text-left backdrop-blur-md transition-all duration-300 hover:border-[#FF5733] hover:shadow-[0_0_50px_rgba(255,87,51,0.25)] cursor-pointer"
          >
            <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
              <motion.span
                aria-hidden="true"
                animate={
                  reduced
                    ? undefined
                    : { rotate: hovered ? 180 : 0, scale: hovered ? 1.12 : 1 }
                }
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 rounded-full border border-dashed border-[#FF5733]/70"
              />
              <motion.span
                aria-hidden="true"
                animate={
                  reduced
                    ? undefined
                    : { rotate: hovered ? -120 : 0, scale: hovered ? 0.88 : 1 }
                }
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-2 rounded-full border border-[#38BDF8]/60"
              />
              <Compass className="h-5 w-5 text-[#FF5733]" />
            </div>

            <div className="min-w-0 flex-1">
              <div className="font-mono-tech text-[9px] uppercase tracking-[0.22em] text-[#FF5733]">
                portal ready
              </div>
              <div className="mt-0.5 font-display text-lg font-extrabold uppercase tracking-tight text-white">
                ENTER MULTIVERSE
              </div>
              <div className="mt-0.5 font-mono-tech text-[10px] text-white/50">
                5 worlds · x-ray · generative lab
              </div>
            </div>

            <span
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors ${
                isDark
                  ? 'bg-[#F3F1EC] text-[#101010] group-hover:bg-[#FF5733] group-hover:text-white'
                  : 'bg-[#FF5733] text-white group-hover:bg-[#F3F1EC] group-hover:text-[#101010]'
              }`}
            >
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </button>
        </div>
      </div>
    </section>
  )
}

export function PortalTransition({ phase }) {
  const { effectiveMotion } = useExperience()
  const active = phase === 'entering' || phase === 'exiting'
  const reduced = effectiveMotion === 'off'

  return (
    <AnimatePresence>
      {active && !reduced && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="pointer-events-none fixed inset-0 z-[90] flex items-center justify-center overflow-hidden bg-[#050507]"
        >
          {/* Expanding portal aperture */}
          <motion.div
            initial={{ scale: 0.15, opacity: 0.3, rotate: 0 }}
            animate={{ scale: 2.2, opacity: 1, rotate: phase === 'entering' ? 90 : -90 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="h-72 w-72 rounded-full border border-[#FF5733]/70 shadow-[0_0_90px_rgba(255,87,51,0.45)]"
          />
          <motion.div
            initial={{ scale: 0.1, opacity: 0 }}
            animate={{ scale: 1.4, opacity: 0.85, rotate: phase === 'entering' ? -60 : 60 }}
            transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
            className="absolute h-56 w-56 rounded-full border border-dashed border-[#38BDF8]/70"
          />
          <motion.div
            initial={{ opacity: 0, letterSpacing: '0.45em' }}
            animate={{ opacity: 1, letterSpacing: '0.26em' }}
            transition={{ duration: 0.45 }}
            className="absolute text-center font-mono-tech text-xs uppercase text-[#F3F1EC]"
          >
            {phase === 'entering' ? 'ARYA® // ENTERING MULTIVERSE' : 'RETURNING TO PORTFOLIO'}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
