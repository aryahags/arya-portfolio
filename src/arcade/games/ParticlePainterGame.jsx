import { useCallback, useEffect, useRef, useState } from 'react'
import { Download, Maximize2, Minimize2, RefreshCw, Shuffle, Trash2 } from 'lucide-react'
import { GameChrome } from '../GameChrome'
import { arcadeAudio } from '../arcadeAudio'

const PATTERNS = [
  { id: 'orbital', label: 'ORBITAL' },
  { id: 'ribbon', label: 'RIBBON' },
  { id: 'starburst', label: 'STARBURST' },
  { id: 'calligraphy', label: 'CALLIGRAPHY' },
]

const PALETTES = [
  { id: 'signal', label: 'SIGNAL', colors: ['#FF5733', '#38BDF8', '#F3F1EC'] },
  { id: 'solar', label: 'SOLAR', colors: ['#FF5733', '#FFB057', '#FFF4E6'] },
  { id: 'cyber', label: 'CYBER', colors: ['#38BDF8', '#FF2D55', '#F3F1EC'] },
]

export default function ParticlePainterGame({
  game,
  bestScore,
  soundEnabled,
  onToggleSound,
  onStartRun,
  onCompleteRun,
  onUnlockAchievement,
  onExit,
}) {
  const canvasRef = useRef(null)
  const stageRef = useRef(null)
  const particlesRef = useRef([])
  const pointerRef = useRef({ x: 380, y: 170, down: false })

  const [phase, setPhase] = useState('start')
  const [pattern, setPattern] = useState('orbital')
  const [paletteIdx, setPaletteIdx] = useState(0)
  const [size, setSize] = useState(3)
  const [speed, setSpeed] = useState(1.2)
  const [gravity, setGravity] = useState(0.03)
  const [strength, setStrength] = useState(1.2)
  const [strokes, setStrokes] = useState(0)
  const [fullscreen, setFullscreen] = useState(false)
  const [exported, setExported] = useState(false)

  const settingsRef = useRef({ pattern, paletteIdx, size, speed, gravity, strength })
  useEffect(() => {
    settingsRef.current = { pattern, paletteIdx, size, speed, gravity, strength }
  }, [pattern, paletteIdx, size, speed, gravity, strength])

  const spawnBrush = useCallback((x, y, burst = 5) => {
    const cfg = settingsRef.current
    const colors = PALETTES[cfg.paletteIdx].colors
    for (let i = 0; i < burst; i += 1) {
      const angle =
        cfg.pattern === 'ribbon'
          ? Math.sin(performance.now() * 0.005) * 0.8
          : cfg.pattern === 'calligraphy'
            ? -Math.PI / 4
            : Math.random() * Math.PI * 2
      const vel = (0.6 + Math.random() * 1.9) * cfg.speed
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * vel,
        vy: Math.sin(angle) * vel,
        r: Math.max(1, cfg.size * (0.5 + Math.random() * 0.8)),
        life: 1,
        decay: 0.007 + Math.random() * 0.008,
        color: colors[Math.floor(Math.random() * colors.length)],
        orbitAngle: Math.random() * Math.PI * 2,
      })
    }
    if (particlesRef.current.length > 1400) {
      particlesRef.current.splice(0, particlesRef.current.length - 1400)
    }
  }, [])

  const startGame = useCallback(() => {
    setPhase('playing')
    onStartRun?.()
  }, [onStartRun])

  const clearCanvas = useCallback(() => {
    arcadeAudio.click()
    particlesRef.current = []
    const ctx = canvasRef.current?.getContext('2d')
    if (ctx) {
      ctx.fillStyle = '#07080C'
      ctx.fillRect(0, 0, 760, 340)
    }
  }, [])

  const resetParams = useCallback(() => {
    arcadeAudio.click()
    setPattern('orbital')
    setPaletteIdx(0)
    setSize(3)
    setSpeed(1.2)
    setGravity(0.03)
    setStrength(1.2)
    clearCanvas()
  }, [clearCanvas])

  const randomize = useCallback(() => {
    arcadeAudio.powerup()
    setPattern(PATTERNS[Math.floor(Math.random() * PATTERNS.length)].id)
    setPaletteIdx(Math.floor(Math.random() * PALETTES.length))
    setSize(Math.round((1.5 + Math.random() * 4.5) * 10) / 10)
    setSpeed(Math.round((0.5 + Math.random() * 2.2) * 10) / 10)
    setGravity(Math.round((-0.08 + Math.random() * 0.2) * 100) / 100)
    setStrength(Math.round((0.4 + Math.random() * 2) * 10) / 10)
    for (let i = 0; i < 6; i += 1) {
      spawnBrush(120 + Math.random() * 520, 60 + Math.random() * 220, 14)
    }
    setStrokes((s) => s + 6)
  }, [spawnBrush])

  const exportArtwork = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    arcadeAudio.achievement()
    canvas.toBlob((blob) => {
      if (!blob) return
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `arya-arcade-painter-${Date.now()}.png`
      a.click()
      setTimeout(() => URL.revokeObjectURL(url), 1000)
      setExported(true)
      setTimeout(() => setExported(false), 1800)
      onUnlockAchievement?.('creative_mind')
      onCompleteRun?.({ score: Math.max(10, strokes), completed: true, extraAchievements: ['creative_mind'] })
    }, 'image/png')
  }, [onCompleteRun, onUnlockAchievement, strokes])

  const toggleFullscreen = useCallback(async () => {
    const el = stageRef.current
    if (!el) return
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen?.()
        setFullscreen(true)
      } else {
        await document.exitFullscreen?.()
        setFullscreen(false)
      }
    } catch {
      // Ignore unsupported fullscreen environments.
    }
  }, [])

  useEffect(() => {
    const onFsChange = () => setFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onFsChange)
    return () => document.removeEventListener('fullscreenchange', onFsChange)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined
    ctx.fillStyle = '#07080C'
    ctx.fillRect(0, 0, 760, 340)

    let rafId = 0
    const render = () => {
      rafId = requestAnimationFrame(render)
      const cfg = settingsRef.current

      ctx.fillStyle = 'rgba(7, 8, 12, 0.14)'
      ctx.fillRect(0, 0, 760, 340)

      const list = particlesRef.current
      for (let i = list.length - 1; i >= 0; i -= 1) {
        const p = list[i]
        p.vy += cfg.gravity
        if (cfg.pattern === 'orbital') {
          p.orbitAngle += 0.08 * cfg.speed
          p.vx += Math.cos(p.orbitAngle) * 0.06 * cfg.strength
          p.vy += Math.sin(p.orbitAngle) * 0.06 * cfg.strength
        } else if (pointerRef.current.down) {
          const dx = pointerRef.current.x - p.x
          const dy = pointerRef.current.y - p.y
          const d = Math.hypot(dx, dy)
          if (d < 140 && d > 2) {
            p.vx += (dx / d) * 0.08 * cfg.strength
            p.vy += (dy / d) * 0.08 * cfg.strength
          }
        }
        p.x += p.vx
        p.y += p.vy
        p.life -= p.decay
        if (p.life <= 0) {
          list.splice(i, 1)
          continue
        }
        ctx.globalAlpha = Math.max(0, p.life)
        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
    }

    rafId = requestAnimationFrame(render)
    return () => cancelAnimationFrame(rafId)
  }, [])

  const onPointerMove = (e) => {
    if (phase !== 'playing') return
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 760
    const y = ((e.clientY - rect.top) / rect.height) * 340
    pointerRef.current.x = x
    pointerRef.current.y = y
    if (pointerRef.current.down) {
      spawnBrush(x, y, 5)
    }
  }

  return (
    <GameChrome
      game={game}
      phase={phase}
      score={strokes}
      bestScore={bestScore}
      allowPause={false}
      soundEnabled={soundEnabled}
      onToggleSound={onToggleSound}
      onStart={startGame}
      onRestart={resetParams}
      onExit={() => {
        if (strokes > 0) onCompleteRun?.({ score: strokes, completed: true })
        onExit()
      }}
    >
      <div ref={stageRef} className="space-y-3 bg-[#07080C] p-1">
        <canvas
          ref={canvasRef}
          width={760}
          height={340}
          onPointerDown={(e) => {
            pointerRef.current.down = true
            onPointerMove(e)
            setStrokes((s) => s + 1)
            arcadeAudio.click()
          }}
          onPointerMove={onPointerMove}
          onPointerUp={() => {
            pointerRef.current.down = false
          }}
          onPointerLeave={() => {
            pointerRef.current.down = false
          }}
          className="block aspect-[760/340] w-full touch-none rounded-2xl border border-white/10 bg-[#07080C] cursor-crosshair"
        />

        {/* Pattern + Action Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {PATTERNS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  arcadeAudio.click()
                  setPattern(item.id)
                }}
                aria-pressed={pattern === item.id}
                className={`rounded-full border px-3 py-1 font-mono-tech text-[9px] uppercase tracking-wider cursor-pointer ${
                  pattern === item.id
                    ? 'border-[#38BDF8] bg-[#38BDF8] text-[#050507]'
                    : 'border-white/15 text-white/65 hover:border-white/40'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {PALETTES.map((pal, idx) => (
              <button
                key={pal.id}
                type="button"
                onClick={() => setPaletteIdx(idx)}
                aria-pressed={paletteIdx === idx}
                className={`rounded-full border px-2.5 py-1 font-mono-tech text-[9px] uppercase cursor-pointer ${
                  paletteIdx === idx ? 'border-white text-white' : 'border-white/15 text-white/50'
                }`}
              >
                {pal.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-3 rounded-2xl border border-white/12 bg-white/[0.03] p-3 sm:grid-cols-4">
          {[
            { label: 'size', val: size, min: 1, max: 7, step: 0.5, set: setSize },
            { label: 'speed', val: speed, min: 0.3, max: 3, step: 0.1, set: setSpeed },
            { label: 'gravity', val: gravity, min: -0.1, max: 0.15, step: 0.01, set: setGravity },
            { label: 'force', val: strength, min: 0.2, max: 2.5, step: 0.1, set: setStrength },
          ].map((c) => (
            <label key={c.label} className="space-y-1 font-mono-tech text-[9px] uppercase tracking-widest text-white/55">
              <span className="flex justify-between">
                <span>{c.label}</span>
                <span className="text-white">{c.val}</span>
              </span>
              <input
                type="range"
                min={c.min}
                max={c.max}
                step={c.step}
                value={c.val}
                onChange={(e) => c.set(Number(e.target.value))}
                className="w-full accent-[#38BDF8]"
              />
            </label>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={randomize}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 font-mono-tech text-[10px] uppercase tracking-wider text-white/80 hover:border-[#38BDF8] hover:text-[#38BDF8] cursor-pointer"
            >
              <Shuffle className="h-3 w-3" />
              randomize
            </button>
            <button
              type="button"
              onClick={clearCanvas}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 font-mono-tech text-[10px] uppercase tracking-wider text-white/75 hover:border-[#FF5733] hover:text-[#FF5733] cursor-pointer"
            >
              <Trash2 className="h-3 w-3" />
              clear
            </button>
            <button
              type="button"
              onClick={resetParams}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 font-mono-tech text-[10px] uppercase tracking-wider text-white/75 hover:border-white cursor-pointer"
            >
              <RefreshCw className="h-3 w-3" />
              reset
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleFullscreen}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 font-mono-tech text-[10px] uppercase tracking-wider text-white/75 hover:border-white cursor-pointer"
            >
              {fullscreen ? <Minimize2 className="h-3 w-3" /> : <Maximize2 className="h-3 w-3" />}
              {fullscreen ? 'exit full' : 'fullscreen'}
            </button>
            <button
              type="button"
              onClick={exportArtwork}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#38BDF8] px-4 py-1.5 font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#050507] hover:bg-white cursor-pointer"
            >
              <Download className="h-3 w-3" />
              {exported ? 'saved png' : 'export png'}
            </button>
          </div>
        </div>
      </div>
    </GameChrome>
  )
}
