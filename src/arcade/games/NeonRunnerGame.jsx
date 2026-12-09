import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUp } from 'lucide-react'
import { GameChrome } from '../GameChrome'
import { arcadeAudio } from '../arcadeAudio'

export default function NeonRunnerGame({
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
  const [distance, setDistance] = useState(0)
  const [isNewBest, setIsNewBest] = useState(false)
  const phaseRef = useRef('start')

  const stateRef = useRef({
    playerY: 0,
    vy: 0,
    jumpsUsed: 0,
    ducking: false,
    speed: 5.4,
    distance: 0,
    orbsScore: 0,
    obstacles: [],
    orbs: [],
    spawnTimer: 0,
    orbTimer: 0,
  })

  const resetSimulation = useCallback(() => {
    stateRef.current = {
      playerY: 0,
      vy: 0,
      jumpsUsed: 0,
      ducking: false,
      speed: 5.4,
      distance: 0,
      orbsScore: 0,
      obstacles: [],
      orbs: [],
      spawnTimer: 45,
      orbTimer: 30,
    }
    setScore(0)
    setDistance(0)
    setIsNewBest(false)
  }, [])

  const startGame = useCallback(() => {
    resetSimulation()
    phaseRef.current = 'playing'
    setPhase('playing')
    onStartRun?.()
  }, [onStartRun, resetSimulation])

  const triggerJump = useCallback(() => {
    if (phaseRef.current !== 'playing') return
    const s = stateRef.current
    if (s.jumpsUsed < 2) {
      s.vy = s.jumpsUsed === 0 ? -12.6 : -10.8
      s.jumpsUsed += 1
      s.ducking = false
      arcadeAudio.click()
    }
  }, [])

  const setDuck = useCallback((down) => {
    if (phaseRef.current !== 'playing') return
    stateRef.current.ducking = down
    if (down && stateRef.current.playerY < 0) {
      stateRef.current.vy = Math.max(stateRef.current.vy, 9)
    }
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
      if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault()
        triggerJump()
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        e.preventDefault()
        setDuck(true)
      }
    }
    const onKeyUp = (e) => {
      if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        setDuck(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
    }
  }, [setDuck, togglePause, triggerJump])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const width = 760
    const height = 300
    const groundY = 248
    const playerX = 96

    let rafId = 0
    let lastTime = performance.now()
    let hudTick = 0

    const step = (now) => {
      rafId = requestAnimationFrame(step)
      const dt = Math.min(2.2, (now - lastTime) / 16.67)
      lastTime = now

      ctx.fillStyle = '#07080C'
      ctx.fillRect(0, 0, width, height)

      // Subtle architectural grid
      ctx.strokeStyle = 'rgba(255,255,255,0.04)'
      ctx.lineWidth = 1
      for (let gx = -((stateRef.current.distance * 10) % 48); gx < width; gx += 48) {
        ctx.beginPath()
        ctx.moveTo(gx, 0)
        ctx.lineTo(gx, groundY)
        ctx.stroke()
      }

      // Ground horizon
      ctx.strokeStyle = 'rgba(243,241,236,0.35)'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(0, groundY)
      ctx.lineTo(width, groundY)
      ctx.stroke()

      const s = stateRef.current
      if (phaseRef.current === 'playing') {
        s.speed = Math.min(13.5, 5.4 + s.distance * 0.0045)
        s.distance += s.speed * 0.14 * dt

        // Physics
        s.vy += 0.66 * dt
        s.playerY += s.vy * dt
        if (s.playerY >= 0) {
          s.playerY = 0
          s.vy = 0
          s.jumpsUsed = 0
        }

        // Spawn obstacles
        s.spawnTimer -= dt
        if (s.spawnTimer <= 0) {
          const highDrone = Math.random() > 0.66 && s.distance > 40
          s.obstacles.push(
            highDrone
              ? { x: width + 20, y: groundY - 62, w: 32, h: 26, kind: 'drone' }
              : {
                  x: width + 20,
                  y: groundY - (28 + Math.round(Math.random() * 24)),
                  w: 22 + Math.round(Math.random() * 14),
                  h: 34,
                  kind: 'pillar',
                },
          )
          s.obstacles[s.obstacles.length - 1].h =
            s.obstacles[s.obstacles.length - 1].kind === 'drone'
              ? 24
              : groundY - s.obstacles[s.obstacles.length - 1].y
          s.spawnTimer = Math.max(32, 74 - s.speed * 2.8) + Math.random() * 28
        }

        // Spawn energy orbs
        s.orbTimer -= dt
        if (s.orbTimer <= 0) {
          s.orbs.push({
            x: width + 20,
            y: groundY - (36 + Math.random() * 78),
            r: 8,
            collected: false,
          })
          s.orbTimer = 55 + Math.random() * 45
        }

        const pW = s.ducking ? 34 : 26
        const pH = s.ducking ? 20 : 38
        const pTop = groundY - pH + s.playerY
        const pLeft = playerX

        // Move & collide obstacles
        for (let i = s.obstacles.length - 1; i >= 0; i -= 1) {
          const ob = s.obstacles[i]
          ob.x -= s.speed * dt
          if (ob.x + ob.w < -20) {
            s.obstacles.splice(i, 1)
            continue
          }
          const hit =
            pLeft + 4 < ob.x + ob.w &&
            pLeft + pW - 4 > ob.x &&
            pTop + 4 < ob.y + ob.h &&
            pTop + pH - 2 > ob.y
          if (hit) {
            const finalScore = Math.round(s.distance) + s.orbsScore
            phaseRef.current = 'gameover'
            setScore(finalScore)
            setDistance(Math.round(s.distance))
            arcadeAudio.gameOver()
            const result = onCompleteRun?.({ score: finalScore, completed: finalScore >= 100 })
            setIsNewBest(Boolean(result?.isNewBest))
            setPhase('gameover')
            break
          }
        }

        // Move & collect orbs
        for (let i = s.orbs.length - 1; i >= 0; i -= 1) {
          const orb = s.orbs[i]
          orb.x -= s.speed * dt
          if (orb.x < -20) {
            s.orbs.splice(i, 1)
            continue
          }
          const dist = Math.hypot(pLeft + pW / 2 - orb.x, pTop + pH / 2 - orb.y)
          if (dist < orb.r + 16) {
            s.orbsScore += 25
            s.orbs.splice(i, 1)
            arcadeAudio.score()
          }
        }

        hudTick += 1
        if (hudTick % 4 === 0) {
          setScore(Math.round(s.distance) + s.orbsScore)
          setDistance(Math.round(s.distance))
        }
      }

      // Draw energy orbs
      s.orbs.forEach((orb) => {
        ctx.strokeStyle = '#38BDF8'
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2)
        ctx.stroke()
        ctx.fillStyle = '#F3F1EC'
        ctx.beginPath()
        ctx.arc(orb.x, orb.y, 3, 0, Math.PI * 2)
        ctx.fill()
      })

      // Draw obstacles
      s.obstacles.forEach((ob) => {
        ctx.fillStyle = ob.kind === 'drone' ? '#F3F1EC' : '#FF5733'
        ctx.fillRect(ob.x, ob.y, ob.w, ob.h)
        ctx.strokeStyle = '#F3F1EC'
        ctx.lineWidth = 1
        ctx.strokeRect(ob.x, ob.y, ob.w, ob.h)
      })

      // Draw player geometric runner
      const pW = s.ducking ? 34 : 26
      const pH = s.ducking ? 20 : 38
      const pTop = groundY - pH + s.playerY
      ctx.fillStyle = '#FF5733'
      ctx.fillRect(playerX, pTop, pW, pH)
      ctx.fillStyle = '#F3F1EC'
      ctx.fillRect(playerX + pW - 9, pTop + 5, 5, 5)
    }

    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [onCompleteRun])

  return (
    <GameChrome
      game={game}
      phase={phase}
      score={score}
      bestScore={bestScore}
      isNewBest={isNewBest}
      metrics={[{ label: 'dist', value: `${distance}m` }]}
      soundEnabled={soundEnabled}
      onToggleSound={onToggleSound}
      onStart={startGame}
      onPauseToggle={togglePause}
      onRestart={startGame}
      onExit={onExit}
      summaryText={`Covered ${distance}m across the dark grid.`}
    >
      <div className="space-y-3">
        <canvas
          ref={canvasRef}
          width={760}
          height={300}
          onClick={triggerJump}
          className="block aspect-[760/300] w-full rounded-2xl border border-white/10 bg-[#07080C]"
        />

        {/* Mobile Touch Controls */}
        <div className="flex items-center justify-between gap-3 sm:hidden">
          <button
            type="button"
            onPointerDown={() => setDuck(true)}
            onPointerUp={() => setDuck(false)}
            onPointerLeave={() => setDuck(false)}
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/[0.05] py-3 font-mono-tech text-xs uppercase tracking-wider text-white active:border-[#FF5733]"
          >
            <ArrowDown className="h-4 w-4" />
            duck
          </button>
          <button
            type="button"
            onPointerDown={triggerJump}
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#FF5733] py-3 font-mono-tech text-xs uppercase tracking-wider text-white"
          >
            <ArrowUp className="h-4 w-4" />
            jump
          </button>
        </div>
      </div>
    </GameChrome>
  )
}
