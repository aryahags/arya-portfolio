import { useCallback, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Crosshair, Grid3X3, Magnet, RefreshCw, Sparkles, Type } from 'lucide-react'
import { useExperience } from '../context/experienceContextDef'
import { soundEngine } from '../utils/soundEngine'
import { Card3D } from './Card3D'
import { MagneticButton } from './MagneticButton'

const TYPO_WORDS = ['UNEXPECTED', 'ARYA®', 'EXPERIMENT', 'MAGELANG']
const TYPO_MODES = [
  { id: 'kinetic', label: 'Kinetic' },
  { id: 'brutalist', label: 'Brutalist' },
  { id: 'outline', label: 'Outline' },
  { id: 'wave', label: 'Wave' },
]

const GRID_COLS = 8
const GRID_ROWS = 5
const GRID_TOTAL = GRID_COLS * GRID_ROWS

export function DigitalPlayground() {
  const { effectiveMotion, unknownMode } = useExperience()
  const sectionRef = useRef(null)
  const typoRef = useRef(null)

  const [typoWord, setTypoWord] = useState('UNEXPECTED')
  const [typoMode, setTypoMode] = useState('kinetic')
  const [typoPointer, setTypoPointer] = useState({ x: 0.5, y: 0.5, active: false })

  const [hoveredCell, setHoveredCell] = useState(null)
  const [pinnedCells, setPinnedCells] = useState(() => new Set([9, 10, 18, 21, 29]))
  const [pulseWave, setPulseWave] = useState(0)

  const [coords, setCoords] = useState({ x: 420, y: 260, nx: 0.5, ny: 0.5 })
  const [magnetStrength, setMagnetStrength] = useState(0.38)
  const [magnetCount, setMagnetCount] = useState(0)

  const reduced = effectiveMotion === 'off'
  const accentHex = unknownMode ? '#38BDF8' : '#FF5733'

  const handleSectionMove = useCallback((e) => {
    const rect = sectionRef.current?.getBoundingClientRect()
    if (!rect) return
    const relX = Math.max(0, Math.min(rect.width, e.clientX - rect.left))
    const relY = Math.max(0, Math.min(rect.height, e.clientY - rect.top))
    setCoords({
      x: Math.round(e.clientX),
      y: Math.round(e.clientY),
      nx: Number((relX / rect.width).toFixed(2)),
      ny: Number((relY / rect.height).toFixed(2)),
    })
  }, [])

  const handleTypoMove = useCallback((e) => {
    const rect = typoRef.current?.getBoundingClientRect()
    if (!rect) return
    setTypoPointer({
      x: Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)),
      y: Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)),
      active: true,
    })
  }, [])

  const toggleGridCell = (idx) => {
    soundEngine.click()
    setPinnedCells((prev) => {
      const next = new Set(prev)
      if (next.has(idx)) next.delete(idx)
      else next.add(idx)
      return next
    })
  }

  const triggerGridPulse = () => {
    soundEngine.open()
    setPulseWave((p) => p + 1)
    setPinnedCells(new Set([1, 6, 10, 13, 19, 20, 26, 29, 33, 38]))
  }

  const letters = useMemo(() => typoWord.split(''), [typoWord])

  const reticleAngle = Math.round(Math.atan2(coords.ny - 0.5, coords.nx - 0.5) * (180 / Math.PI))

  return (
    <section
      id="experimentation"
      ref={sectionRef}
      onPointerMove={handleSectionMove}
      className={`relative z-10 py-24 sm:py-32 text-[#F3F1EC] border-b border-white/15 overflow-hidden ${
        unknownMode ? 'bg-[#07090E]' : 'bg-[#101010]'
      }`}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 swiss-grid-dark opacity-70" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
        {/* Chapter Header */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/15"
        >
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.22em] text-[#FF5733]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>CHAPTER 02 — EXPERIMENTATION</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-[-0.04em] leading-[0.95] uppercase">
              THIS IS MY DIGITAL
              <br />
              PLAYGROUND<span className="text-[#FF5733]">.</span>
            </h2>
          </div>

          {/* Live C. Digital Coordinates Pill */}
          <div className="inline-flex items-center gap-4 px-4 py-3 rounded-2xl bg-white/[0.04] border border-white/15 self-start lg:self-auto">
            <div className="relative w-9 h-9 rounded-full border border-white/20 flex items-center justify-center shrink-0">
              <Crosshair
                className="w-4 h-4 text-[#FF5733] transition-transform duration-150"
                style={{ transform: `rotate(${reticleAngle}deg)` }}
              />
              <span
                aria-hidden="true"
                className="absolute w-1.5 h-1.5 rounded-full bg-[#FF5733]"
                style={{
                  transform: `translate(${(coords.nx - 0.5) * 14}px, ${(coords.ny - 0.5) * 14}px)`,
                }}
              />
            </div>
            <div className="font-mono-tech text-[11px] leading-tight space-y-0.5">
              <div className="text-white/45 uppercase tracking-widest text-[9px]">
                LIVE CURSOR TELEMETRY
              </div>
              <div className="tabular-nums text-[#F3F1EC]">
                X:{String(coords.x).padStart(4, '0')} · Y:{String(coords.y).padStart(4, '0')}
              </div>
              <div className="text-[10px] text-[#FF5733] tabular-nums">
                VEC ({coords.nx.toFixed(2)}, {coords.ny.toFixed(2)}) · {reticleAngle}°
              </div>
            </div>
          </div>
        </motion.div>

        {/* A. Interactive Typography Stage */}
        <div className="rounded-3xl bg-white/[0.03] border border-white/15 p-5 sm:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div className="flex items-center gap-2.5 text-xs font-mono-tech">
              <Type className="w-4 h-4 text-[#FF5733]" />
              <span className="text-[#FF5733]">02.A</span>
              <span className="uppercase tracking-widest text-white/75">
                Interactive Typography Lab
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex flex-wrap gap-1 p-1 rounded-full bg-white/[0.04] border border-white/10">
                {TYPO_MODES.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      soundEngine.click()
                      setTypoMode(m.id)
                    }}
                    className={`px-3 py-1 rounded-full text-[11px] font-mono-tech transition-colors cursor-pointer ${
                      typoMode === m.id
                        ? 'bg-[#FF5733] text-white'
                        : 'text-white/60 hover:text-white'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap gap-1">
                {TYPO_WORDS.map((word) => (
                  <button
                    key={word}
                    type="button"
                    onClick={() => {
                      soundEngine.click()
                      setTypoWord(word)
                    }}
                    className={`px-2.5 py-1 rounded-md text-[10px] font-mono-tech border transition-colors cursor-pointer ${
                      typoWord === word
                        ? 'border-[#F3F1EC] bg-[#F3F1EC] text-[#101010] font-semibold'
                        : 'border-white/15 text-white/60 hover:border-[#FF5733]'
                    }`}
                  >
                    {word}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div
            ref={typoRef}
            onPointerMove={handleTypoMove}
            onPointerLeave={() => setTypoPointer((p) => ({ ...p, active: false }))}
            data-cursor="DISTORT"
            className="relative py-8 sm:py-12 px-2 rounded-2xl bg-[#0B0B0C] border border-white/10 flex items-center justify-center overflow-hidden select-none"
          >
            <div className="flex flex-wrap items-center justify-center gap-x-1 sm:gap-x-2">
              {letters.map((char, idx) => {
                const normX = letters.length > 1 ? idx / (letters.length - 1) : 0.5
                const dist = typoPointer.active ? Math.abs(typoPointer.x - normX) : 1
                const proximity = Math.max(0, 1 - dist * 2.4)

                const dy =
                  reduced || !typoPointer.active
                    ? 0
                    : typoMode === 'wave'
                      ? Math.sin(idx * 0.9 + typoPointer.x * 8) * 18
                      : -proximity * 18 * (typoPointer.y - 0.5) * 2

                const scale =
                  reduced || !typoPointer.active
                    ? 1
                    : typoMode === 'brutalist'
                      ? 1 + proximity * 0.24
                      : 1 + proximity * 0.14

                const skew =
                  reduced || !typoPointer.active
                    ? 0
                    : typoMode === 'brutalist'
                      ? (typoPointer.x - 0.5) * -22 * proximity
                      : (typoPointer.x - normX) * 18 * proximity

                return (
                  <motion.span
                    key={`${typoWord}-${idx}`}
                    animate={{
                      y: dy,
                      scale,
                      skewX: skew,
                      letterSpacing: typoMode === 'brutalist' ? '0.06em' : '-0.04em',
                    }}
                    whileHover={reduced ? undefined : { scale: 1.25, color: accentHex }}
                    transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                    className={`font-display font-extrabold text-[10vw] sm:text-6xl lg:text-[5.5rem] leading-none transition-colors duration-150 cursor-default ${
                      typoMode === 'outline' ? 'text-stroke-light hover:text-[#FF5733]' : ''
                    } ${proximity > 0.55 && typoPointer.active ? 'text-[#FF5733]' : ''}`}
                  >
                    {char}
                  </motion.span>
                )
              })}
            </div>

            <span className="absolute bottom-2.5 right-3 text-[10px] font-mono-tech text-white/40">
              MOVE CURSOR OR HOVER CHARACTERS · MODE: {typoMode.toUpperCase()}
            </span>
          </div>
        </div>

        {/* Lower Grid: B. Interactive Matrix + D. Magnetic Lab */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* B. Interactive Grid */}
          <div className="lg:col-span-7 rounded-3xl bg-white/[0.03] border border-white/15 p-5 sm:p-7 flex flex-col justify-between gap-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-xs font-mono-tech">
                <Grid3X3 className="w-4 h-4 text-[#FF5733]" />
                <span className="text-[#FF5733]">02.B</span>
                <span className="uppercase tracking-widest text-white/75">
                  Reactive Cell Matrix
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={triggerGridPulse}
                  className="px-3 py-1 rounded-full bg-[#FF5733] text-white text-[10px] font-mono-tech uppercase tracking-wider hover:opacity-90 transition-opacity cursor-pointer"
                >
                  Pulse Pattern
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.click()
                    setPinnedCells(new Set())
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-white/15 text-[10px] font-mono-tech text-white/70 hover:border-white transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Clear</span>
                </button>
              </div>
            </div>

            <div
              onPointerLeave={() => setHoveredCell(null)}
              className="grid grid-cols-8 gap-1.5 sm:gap-2.5"
            >
              {Array.from({ length: GRID_TOTAL }, (_, idx) => {
                const row = Math.floor(idx / GRID_COLS)
                const col = idx % GRID_COLS
                const hRow = hoveredCell !== null ? Math.floor(hoveredCell / GRID_COLS) : -99
                const hCol = hoveredCell !== null ? hoveredCell % GRID_COLS : -99
                const dist = Math.hypot(row - hRow, col - hCol)
                const isPinned = pinnedCells.has(idx)
                const isNear = dist < 1.8

                return (
                  <button
                    key={`${idx}-${pulseWave}`}
                    type="button"
                    onPointerEnter={() => setHoveredCell(idx)}
                    onClick={() => toggleGridCell(idx)}
                    aria-label={`Toggle matrix cell ${idx + 1}`}
                    aria-pressed={isPinned}
                    className={`aspect-square rounded-xl border transition-all duration-200 flex items-center justify-center font-mono-tech text-[10px] cursor-pointer ${
                      isPinned
                        ? 'bg-[#FF5733] border-[#FF5733] text-white scale-[1.03] shadow-[0_0_20px_rgba(255,87,51,0.35)]'
                        : isNear
                          ? 'bg-white/15 border-[#FF5733]/70 text-[#F3F1EC] -translate-y-0.5'
                          : 'bg-white/[0.03] border-white/10 text-white/30 hover:border-white/35'
                    }`}
                  >
                    {isPinned ? '■' : isNear ? '+' : String(idx + 1).padStart(2, '0')}
                  </button>
                )
              })}
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono-tech text-white/45 pt-1 border-t border-white/10">
              <span>HOVER TO ILLUMINATE · CLICK CELLS TO PIN</span>
              <span>{pinnedCells.size} ACTIVE CELLS</span>
            </div>
          </div>

          {/* D. Magnetic Interactions + C. Visual Reticle */}
          <div className="lg:col-span-5 rounded-3xl bg-white/[0.03] border border-white/15 p-5 sm:p-7 flex flex-col justify-between gap-6">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-xs font-mono-tech">
                <Magnet className="w-4 h-4 text-[#FF5733]" />
                <span className="text-[#FF5733]">02.C / D</span>
                <span className="uppercase tracking-widest text-white/75">
                  Magnetic Proximity
                </span>
              </div>

              <div className="flex items-center gap-1 p-1 rounded-full bg-white/[0.05] border border-white/10 text-[10px] font-mono-tech">
                {[
                  { label: 'Subtle', val: 0.22 },
                  { label: 'Strong', val: 0.52 },
                ].map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => {
                      soundEngine.click()
                      setMagnetStrength(opt.val)
                    }}
                    className={`px-2.5 py-0.5 rounded-full cursor-pointer transition-colors ${
                      magnetStrength === opt.val
                        ? 'bg-[#F3F1EC] text-[#101010] font-semibold'
                        : 'text-white/60'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Magnetic 3D Specimen Card */}
            <Card3D intensity={8}>
              <div
                data-cursor="MAGNET"
                className="rounded-2xl bg-[#161618] border border-white/15 p-5 sm:p-6 space-y-5 shadow-xl"
              >
                <div className="flex items-center justify-between text-[10px] font-mono-tech text-white/50">
                  <span>SPECIMEN // TILT + PROXIMITY</span>
                  <span className="text-[#FF5733]">IMPULSE #{String(magnetCount).padStart(2, '0')}</span>
                </div>

                <div>
                  <h3 className="font-display font-extrabold text-xl sm:text-2xl tracking-tight">
                    Tactile Physics &amp; Intent
                  </h3>
                  <p className="text-xs sm:text-sm text-white/60 mt-1.5 leading-relaxed">
                    Every interactive trigger responds to cursor proximity with spring-damped inertia — lightweight and automatically simplified on touch devices.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <MagneticButton
                    type="button"
                    strength={magnetStrength}
                    data-cursor="PULL"
                    onClick={() => setMagnetCount((c) => c + 1)}
                    className="px-5 py-2.5 rounded-full bg-[#FF5733] text-white text-xs font-semibold hover:bg-[#F3F1EC] hover:text-[#101010] transition-colors cursor-pointer"
                  >
                    Test Magnetic Pull
                  </MagneticButton>

                  <MagneticButton
                    type="button"
                    strength={magnetStrength}
                    onClick={() => {
                      document
                        .getElementById('selected-works')
                        ?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="px-5 py-2.5 rounded-full border border-white/20 text-xs font-mono-tech text-white/85 hover:border-[#FF5733] transition-colors cursor-pointer"
                  >
                    Next Chapter →
                  </MagneticButton>
                </div>
              </div>
            </Card3D>

            <div className="text-[10px] font-mono-tech text-white/45 flex items-center justify-between border-t border-white/10 pt-3">
              <span>SPRING STIFFNESS 320 · DAMPING 22</span>
              <span className="text-[#FF5733]">60FPS HARDWARE ACCELERATED</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
