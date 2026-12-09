import { useCallback, useEffect, useRef, useState } from 'react'
import { Radio } from 'lucide-react'
import { GameChrome } from '../GameChrome'
import { arcadeAudio } from '../arcadeAudio'

export default function UnknownGame({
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
  const [score, setScore] = useState(0)
  const [polarity, setPolarity] = useState(1) // 1 = crimson, -1 = cyan
  const [stability, setStability] = useState(3)
  const [isNewBest, setIsNewBest] = useState(false)

  const phaseRef = useRef('start')
  const stateRef = useRef({
    polarity: 1,
    stability: 3,
    score: 0,
    speed: 3.8,
    pulses: [],
    spawnTimer: 26,
    t: 0,
  })

  const startGame = useCallback(() => {
    stateRef.current = {
      polarity: 1,
      stability: 3,
      score: 0,
      speed: 3.8,
      pulses: [],
      spawnTimer: 26,
      t: 0,
    }
    setScore(0)
    setPolarity(1)
    setStability(3)
    setIsNewBest(false)
    phaseRef.current = 'playing'
    setPhase('playing')
    onStartRun?.()
  }, [onStartRun])

  const invertPolarity = useCallback(() => {
    if (phaseRef.current !== 'playing') return
    stateRef.current.polarity *= -1
    setPolarity(stateRef.current.polarity)
    arcadeAudio.tone({
      freq: stateRef.current.polarity > 0 ? 520 : 280,
      endFreq: stateRef.current.polarity > 0 ? 780 : 190,
      duration: 0.08,
      type: 'sine',
      gain: 0.07,
    })
  }, [])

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
      if (e.key === 'p' || e.key === 'P') {
        togglePause()
        return
      }
      if (phaseRef.current !== 'playing') return
      if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'ArrowDown') {
        e.preventDefault()
        invertPolarity()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [invertPolarity, togglePause])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const width = 760
    const height = 320
    const coreX = 148
    const midY = height / 2
    let rafId = 0

    const loop = () => {
      rafId = requestAnimationFrame(loop)
      const s = stateRef.current
      s.t += 0.05

      ctx.fillStyle = s.polarity > 0 ? '#080509' : '#05080D'
      ctx.fillRect(0, 0, width, height)

      // Resonance carrier wave
      ctx.strokeStyle = s.polarity > 0 ? 'rgba(255,45,85,0.45)' : 'rgba(56,189,248,0.45)'
      ctx.lineWidth = 1.5
      ctx.beginPath()
      for (let x = 0; x <= width; x += 8) {
        const y = midY + Math.sin(x * 0.03 - s.t * 2) * (14 * s.polarity)
        if (x === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.stroke()

      if (phaseRef.current === 'playing') {
        s.speed = Math.min(8.5, 3.8 + s.score * 0.004)
        s.spawnTimer -= 1
        if (s.spawnTimer <= 0) {
          s.pulses.push({
            x: width + 24,
            polarity: Math.random() > 0.5 ? 1 : -1,
            radius: 14 + Math.random() * 8,
            shard: Math.random() > 0.72,
          })
          s.spawnTimer = Math.max(22, 48 - s.score * 0.02)
        }

        for (let i = s.pulses.length - 1; i >= 0; i -= 1) {
          const p = s.pulses[i]
          p.x -= s.speed
          if (Math.abs(p.x - coreX) < p.radius + 14) {
            s.pulses.splice(i, 1)
            if (p.polarity === s.polarity) {
              s.score += p.shard ? 75 : 35
              setScore(s.score)
              arcadeAudio.score()
            } else {
              s.stability -= 1
              setStability(s.stability)
              arcadeAudio.hit()
              if (s.stability <= 0) {
                phaseRef.current = 'gameover'
                arcadeAudio.gameOver()
                const res = onCompleteRun?.({
                  score: s.score,
                  completed: s.score >= 250,
                  extraAchievements: ['explorer'],
                })
                setIsNewBest(Boolean(res?.isNewBest))
                setPhase('gameover')
                break
              }
            }
          } else if (p.x < -30) {
            s.pulses.splice(i, 1)
          }
        }
      }

      // Draw incoming phase waves
      s.pulses.forEach((p) => {
        const color = p.polarity > 0 ? '#FF2D55' : '#38BDF8'
        ctx.strokeStyle = color
        ctx.lineWidth = p.shard ? 2.6 : 1.8
        ctx.beginPath()
        if (p.shard) {
          ctx.moveTo(p.x, midY - p.radius)
          ctx.lineTo(p.x + p.radius, midY)
          ctx.lineTo(p.x, midY + p.radius)
          ctx.lineTo(p.x - p.radius, midY)
          ctx.closePath()
        } else {
          ctx.arc(p.x, midY, p.radius, 0, Math.PI * 2)
        }
        ctx.stroke()
      })

      // Draw player resonance diamond
      const coreColor = s.polarity > 0 ? '#FF2D55' : '#38BDF8'
      ctx.fillStyle = coreColor
      ctx.beginPath()
      ctx.moveTo(coreX, midY - 18)
      ctx.lineTo(coreX + 18, midY)
      ctx.lineTo(coreX, midY + 18)
      ctx.lineTo(coreX - 18, midY)
      ctx.closePath()
      ctx.fill()
      ctx.strokeStyle = '#F3F1EC'
      ctx.lineWidth = 1.5
      ctx.stroke()
    }

    rafId = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafId)
  }, [onCompleteRun])

  return (
    <GameChrome
      game={game}
      phase={phase}
      score={score}
      bestScore={bestScore}
      isNewBest={isNewBest}
      metrics={[
        { label: 'phase', value: polarity > 0 ? 'CRIMSON (+)' : 'CYAN (-)' },
        { label: 'stability', value: stability },
      ]}
      soundEnabled={soundEnabled}
      onToggleSound={onToggleSound}
      onStart={startGame}
      onPauseToggle={togglePause}
      onRestart={startGame}
      onExit={onExit}
      summaryText="Match your diamond polarity to incoming phase waves to absorb signal energy."
    >
      <div className="space-y-3">
        <canvas
          ref={canvasRef}
          width={760}
          height={320}
          onClick={invertPolarity}
          className="block aspect-[760/320] w-full rounded-2xl border border-[#FF2D55]/30 bg-[#050507] cursor-pointer"
        />

        <div className="flex items-center justify-between gap-3">
          <span className="font-mono-tech text-[10px] uppercase tracking-widest text-white/50">
            match incoming ring color to absorb · mismatch drains stability
          </span>
          <button
            type="button"
            onClick={invertPolarity}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono-tech text-xs font-semibold uppercase tracking-wider text-white cursor-pointer ${
              polarity > 0 ? 'bg-[#FF2D55]' : 'bg-[#38BDF8] text-[#050507]'
            }`}
          >
            <Radio className="h-3.5 w-3.5" />
            invert polarity (space)
          </button>
        </div>
      </div>
    </GameChrome>
  )
}
