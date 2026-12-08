import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Radio, Sparkles, X } from 'lucide-react'
import { useExperience } from '../context/experienceContextDef'
import { soundEngine } from '../utils/soundEngine'

const SIGNAL_NOTES = [
  '01 // SWISS DISCIPLINE IS A LAUNCHPAD, NOT A CAGE.',
  '02 // HIDDEN LAYER: TELEMETRY, WAVEFORMS & SPATIAL WIREFRAMES.',
  '03 // BUILT BY ARYA SHAFA AKBAR IN MAGELANG, INDONESIA.',
]

export function UnknownOverlay() {
  const { unknownMode, toggleUnknownMode, soundEnabled } = useExperience()
  const [coords, setCoords] = useState({ x: 0, y: 0 })
  const [noteIdx, setNoteIdx] = useState(0)

  useEffect(() => {
    if (!unknownMode) return
    const onMove = (e) => {
      setCoords({ x: Math.round(e.clientX), y: Math.round(e.clientY) })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [unknownMode])

  const triggerHarmonic = (freq) => {
    soundEngine.playTone({ freq, endFreq: freq * 1.25, duration: 0.22, type: 'sine', gain: 0.04 })
    setNoteIdx((prev) => (prev + 1) % SIGNAL_NOTES.length)
  }

  return (
    <AnimatePresence>
      {unknownMode && (
        <>
          {/* Subtle Scanline Overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-20 unknown-scanlines opacity-55"
          />

          {/* Floating Secret Exploration Widget (Bottom-Right) */}
          <motion.aside
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.24 }}
            aria-label="Unknown Mode Telemetry"
            className="fixed bottom-5 right-5 z-40 w-72 sm:w-80 rounded-2xl bg-[#090D16]/92 backdrop-blur-md border border-[#38BDF8]/40 text-[#E2F1FF] shadow-[0_0_40px_rgba(56,189,248,0.18)] p-4 space-y-3"
          >
            <div className="flex items-center justify-between border-b border-[#38BDF8]/20 pb-2">
              <div className="flex items-center gap-2 text-[10px] font-mono-tech text-[#38BDF8]">
                <Radio className="w-3.5 h-3.5 animate-pulse" />
                <span>UNKNOWN MODE // ACTIVE</span>
              </div>
              <button
                type="button"
                aria-label="Exit Unknown Mode"
                onClick={() => toggleUnknownMode(false)}
                className="p-1 rounded-full hover:bg-white/10 text-white/60 hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="text-[11px] font-mono-tech leading-relaxed text-[#38BDF8]/90">
              {SIGNAL_NOTES[noteIdx]}
            </div>

            {/* Interactive Signal Frequency Pad */}
            <div className="grid grid-cols-4 gap-1.5">
              {[220, 330, 440, 587].map((hz, i) => (
                <button
                  key={hz}
                  type="button"
                  onClick={() => triggerHarmonic(hz)}
                  className="py-1.5 rounded-lg bg-[#38BDF8]/10 border border-[#38BDF8]/30 hover:bg-[#FF5C35] hover:border-[#FF5C35] hover:text-white text-[10px] font-mono-tech transition-colors cursor-pointer"
                >
                  SIG-0{i + 1}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono-tech text-white/50 pt-1">
              <span>
                PTR {String(coords.x).padStart(4, '0')}:{String(coords.y).padStart(4, '0')}
              </span>
              <span className="inline-flex items-center gap-1 text-[#FF5C35]">
                <Sparkles className="w-3 h-3" />
                {soundEnabled ? 'AUDIO LIVE' : 'VISUAL ONLY'}
              </span>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
