import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, RotateCcw } from 'lucide-react'
import { GameChrome } from '../GameChrome'
import { arcadeAudio } from '../arcadeAudio'

// 760 x 360 playfield chambers
const CHAMBERS = [
  {
    name: 'Chamber 01 // First Inversion',
    start: { x: 64, y: 290 },
    goal: { x: 690, y: 74, r: 22 },
    walls: [
      { x: 240, y: 120, w: 28, h: 240 },
      { x: 480, y: 0, w: 28, h: 240 },
    ],
    hazards: [{ x: 350, y: 336, w: 80, h: 24 }],
  },
  {
    name: 'Chamber 02 // Split Corridor',
    start: { x: 64, y: 64 },
    goal: { x: 690, y: 290, r: 22 },
    walls: [
      { x: 0, y: 165, w: 540, h: 24 },
      { x: 220, y: 260, w: 26, h: 100 },
    ],
    hazards: [
      { x: 320, y: 0, w: 64, h: 24 },
      { x: 380, y: 336, w: 120, h: 24 },
    ],
  },
  {
    name: 'Chamber 03 // Zigzag Vault',
    start: { x: 64, y: 180 },
    goal: { x: 690, y: 180, r: 22 },
    walls: [
      { x: 180, y: 0, w: 24, h: 230 },
      { x: 370, y: 130, w: 24, h: 230 },
      { x: 550, y: 0, w: 24, h: 230 },
    ],
    hazards: [
      { x: 240, y: 336, w: 90, h: 24 },
      { x: 425, y: 0, w: 90, h: 24 },
    ],
  },
  {
    name: 'Chamber 04 // Orbital Lock',
    start: { x: 380, y: 300 },
    goal: { x: 380, y: 64, r: 22 },
    walls: [
      { x: 220, y: 150, w: 320, h: 24 },
      { x: 220, y: 150, w: 24, h: 130 },
      { x: 516, y: 80, w: 24, h: 94 },
    ],
    hazards: [
      { x: 0, y: 0, w: 110, h: 24 },
      { x: 650, y: 336, w: 110, h: 24 },
      { x: 340, y: 126, w: 80, h: 24 },
    ],
  },
  {
    name: 'Chamber 05 // Precision Core',
    start: { x: 60, y: 300 },
    goal: { x: 696, y: 62, r: 20 },
    walls: [
      { x: 150, y: 100, w: 24, h: 260 },
      { x: 150, y: 100, w: 240, h: 24 },
      { x: 480, y: 0, w: 24, h: 250 },
      { x: 310, y: 225, w: 194, h: 24 },
    ],
    hazards: [
      { x: 220, y: 336, w: 120, h: 24 },
      { x: 550, y: 336, w: 140, h: 24 },
      { x: 260, y: 0, w: 90, h: 24 },
    ],
  },
]

const GRAVITY_DIRS = {
  down: { gx: 0, gy: 0.42 },
  up: { gx: 0, gy: -0.42 },
  left: { gx: -0.42, gy: 0 },
  right: { gx: 0.42, gy: 0 },
}

export default function GravityShiftGame({
  game,
  bestScore,
  soundEnabled,
  onToggleSound,
  onStartRun,
  onCompleteRun,
  onExit,
}) {
  const canvasRef = useRef(null)
  const [phase, setPhase] = useState('start')
  const [stageIdx, setStageIdx] = useState(0)
  const [score, setScore] = useState(0)
  const [shifts, setShifts] = useState(0)
  const [gravityDir, setGravityDir] = useState('down')
  const [isNewBest, setIsNewBest] = useState(false)

  const phaseRef = useRef('start')
  const stageIdxRef = useRef(0)
  const scoreRef = useRef(0)
  const shiftsRef = useRef(0)
  const bodyRef = useRef({ x: 64, y: 290, vx: 0, vy: 0, r: 12, g: 'down', flash: 0 })

  const initStage = useCallback((idx) => {
    const ch = CHAMBERS[idx]
    stageIdxRef.current = idx
    setStageIdx(idx)
    bodyRef.current = {
      x: ch.start.x,
      y: ch.start.y,
      vx: 0,
      vy: 0,
      r: 12,
      g: 'down',
      flash: 0,
    }
    setGravityDir('down')
  }, [])

  const startGame = useCallback(() => {
    scoreRef.current = 0
    shiftsRef.current = 0
    setScore(0)
    setShifts(0)
    setIsNewBest(false)
    initStage(0)
    phaseRef.current = 'playing'
    setPhase('playing')
    onStartRun?.()
  }, [initStage, onStartRun])

  const setGravity = useCallback((dir) => {
    if (phaseRef.current !== 'playing') return
    if (bodyRef.current.g === dir) return
    bodyRef.current.g = dir
    shiftsRef.current += 1
    setGravityDir(dir)
    setShifts(shiftsRef.current)
    arcadeAudio.click()
  }, [])

  const resetStage = useCallback(() => {
    arcadeAudio.hit()
    initStage(stageIdxRef.current)
  }, [initStage])

  const togglePause = useCallback(() => {
    if (phaseRef.current === 'playing') {
      phaseRef.current = 'paused'
      setPhase('paused')
    } else if (phaseRef.current === 'paused') {
      phaseRef.current = 'playing'
      setPhase('playing')
    }
  }, [])

  useEffect(() => {
    const onKeyDown = (e) => {
      const k = e.key.toLowerCase()
      if (k === 'p') {
        togglePause()
        return
      }
      if (phaseRef.current !== 'playing') return
      if (k === 'arrowup' || k === 'w') {
        e.preventDefault()
        setGravity('up')
      } else if (k === 'arrowdown' || k === 's') {
        e.preventDefault()
        setGravity('down')
      } else if (k === 'arrowleft' || k === 'a') {
        e.preventDefault()
        setGravity('left')
      } else if (k === 'arrowright' || k === 'd') {
        e.preventDefault()
        setGravity('right')
      } else if (k === 'r') {
        resetStage()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [resetStage, setGravity, togglePause])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const width = 760
    const height = 360
    let rafId = 0

    const resolveRect = (b, rect) => {
      const closestX = Math.max(rect.x, Math.min(b.x, rect.x + rect.w))
      const closestY = Math.max(rect.y, Math.min(b.y, rect.y + rect.h))
      const dx = b.x - closestX
      const dy = b.y - closestY
      const dist = Math.hypot(dx, dy)
      if (dist >= b.r) return false
      if (dist === 0) {
        b.y = rect.y - b.r
        b.vy = 0
        return true
      }
      const overlap = b.r - dist
      const nx = dx / dist
      const ny = dy / dist
      b.x += nx * overlap
      b.y += ny * overlap
      if (Math.abs(nx) > Math.abs(ny)) b.vx *= -0.15
      else b.vy *= -0.15
      return true
    }

    const hitRect = (b, rect) => {
      const cx = Math.max(rect.x, Math.min(b.x, rect.x + rect.w))
      const cy = Math.max(rect.y, Math.min(b.y, rect.y + rect.h))
      return Math.hypot(b.x - cx, b.y - cy) < b.r - 2
    }

    const tick = (now) => {
      rafId = requestAnimationFrame(tick)
      const ch = CHAMBERS[stageIdxRef.current]
      const b = bodyRef.current

      ctx.fillStyle = '#07080C'
      ctx.fillRect(0, 0, width, height)

      // Subtle grid
      ctx.strokeStyle = 'rgba(255,255,255,0.04)'
      ctx.lineWidth = 1
      for (let x = 40; x < width; x += 40) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, height)
        ctx.stroke()
      }
      for (let y = 40; y < height; y += 40) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(width, y)
        ctx.stroke()
      }

      if (phaseRef.current === 'playing') {
        const vec = GRAVITY_DIRS[b.g]
        b.vx = Math.max(-7.5, Math.min(7.5, (b.vx + vec.gx) * 0.985))
        b.vy = Math.max(-7.5, Math.min(7.5, (b.vy + vec.gy) * 0.985))
        b.x += b.vx
        b.y += b.vy

        // Bounds
        if (b.x < b.r) {
          b.x = b.r
          b.vx *= -0.2
        } else if (b.x > width - b.r) {
          b.x = width - b.r
          b.vx *= -0.2
        }
        if (b.y < b.r) {
          b.y = b.r
          b.vy *= -0.2
        } else if (b.y > height - b.r) {
          b.y = height - b.r
          b.vy *= -0.2
        }

        ch.walls.forEach((w) => resolveRect(b, w))

        if (ch.hazards.some((hz) => hitRect(b, hz))) {
          arcadeAudio.hit()
          initStage(stageIdxRef.current)
        }

        // Goal check
        if (Math.hypot(b.x - ch.goal.x, b.y - ch.goal.y) < b.r + ch.goal.r - 4) {
          const gained = Math.max(100, 320 - shiftsRef.current * 4)
          scoreRef.current += gained
          setScore(scoreRef.current)
          arcadeAudio.score()

          if (stageIdxRef.current + 1 >= CHAMBERS.length) {
            phaseRef.current = 'won'
            const res = onCompleteRun?.({
              score: scoreRef.current,
              completed: true,
              extraAchievements: ['gravity_adept'],
            })
            setIsNewBest(Boolean(res?.isNewBest))
            setPhase('won')
            arcadeAudio.achievement()
          } else {
            initStage(stageIdxRef.current + 1)
          }
        }
      }

      // Draw walls
      ctx.fillStyle = 'rgba(243,241,236,0.14)'
      ctx.strokeStyle = 'rgba(243,241,236,0.45)'
      ctx.lineWidth = 1.2
      ch.walls.forEach((w) => {
        ctx.fillRect(w.x, w.y, w.w, w.h)
        ctx.strokeRect(w.x, w.y, w.w, w.h)
      })

      // Draw hazards
      ch.hazards.forEach((hz) => {
        ctx.fillStyle = 'rgba(255,45,85,0.35)'
        ctx.fillRect(hz.x, hz.y, hz.w, hz.h)
        ctx.strokeStyle = '#FF2D55'
        ctx.strokeRect(hz.x, hz.y, hz.w, hz.h)
      })

      // Draw extraction portal
      const pulse = Math.sin(now * 0.005) * 3
      ctx.strokeStyle = '#38BDF8'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.arc(ch.goal.x, ch.goal.y, ch.goal.r + pulse, 0, Math.PI * 2)
      ctx.stroke()
      ctx.fillStyle = 'rgba(56,189,248,0.22)'
      ctx.fill()

      // Draw core sphere + gravity indicator line
      const vec = GRAVITY_DIRS[b.g]
      ctx.strokeStyle = '#FF5733'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(b.x, b.y)
      ctx.lineTo(b.x + vec.gx * 52, b.y + vec.gy * 52)
      ctx.stroke()

      ctx.fillStyle = '#FF5733'
      ctx.beginPath()
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#F3F1EC'
      ctx.beginPath()
      ctx.arc(b.x, b.y, 4, 0, Math.PI * 2)
      ctx.fill()
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [initStage, onCompleteRun])

  return (
    <GameChrome
      game={game}
      phase={phase}
      score={score}
      bestScore={bestScore}
      isNewBest={isNewBest}
      metrics={[
        { label: 'stage', value: `${stageIdx + 1}/${CHAMBERS.length}` },
        { label: 'gravity', value: gravityDir },
        { label: 'shifts', value: shifts },
      ]}
      soundEnabled={soundEnabled}
      onToggleSound={onToggleSound}
      onStart={startGame}
      onPauseToggle={togglePause}
      onRestart={startGame}
      onExit={onExit}
      summaryText={`Cleared all ${CHAMBERS.length} chambers in ${shifts} gravity shifts.`}
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1 font-mono-tech text-[10px] uppercase tracking-widest text-[#38BDF8]">
          <span>{CHAMBERS[stageIdx].name}</span>
          <button
            type="button"
            onClick={resetStage}
            className="inline-flex items-center gap-1 rounded-full border border-white/15 px-2.5 py-1 text-[9px] text-white/70 hover:border-[#FF5733] hover:text-[#FF5733] cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            reset stage (R)
          </button>
        </div>

        <canvas
          ref={canvasRef}
          width={760}
          height={360}
          className="block aspect-[760/360] w-full rounded-2xl border border-white/10 bg-[#07080C]"
        />

        {/* Directional Gravity Pad (Touch + Click) */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          {[
            { dir: 'left', icon: ArrowLeft, label: 'Left' },
            { dir: 'up', icon: ArrowUp, label: 'Up' },
            { dir: 'down', icon: ArrowDown, label: 'Down' },
            { dir: 'right', icon: ArrowRight, label: 'Right' },
          ].map((btn) => (
            <button
              key={btn.dir}
              type="button"
              onClick={() => setGravity(btn.dir)}
              aria-label={`Shift gravity ${btn.label}`}
              aria-pressed={gravityDir === btn.dir}
              className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 font-mono-tech text-[10px] uppercase tracking-wider cursor-pointer ${
                gravityDir === btn.dir
                  ? 'border-[#38BDF8] bg-[#38BDF8] text-[#050507]'
                  : 'border-white/15 bg-white/[0.04] text-white/75 hover:border-white/40'
              }`}
            >
              <btn.icon className="h-3.5 w-3.5" />
              <span>{btn.label}</span>
            </button>
          ))}
        </div>
      </div>
    </GameChrome>
  )
}
