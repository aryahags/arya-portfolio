import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Crosshair } from 'lucide-react'
import { GameChrome } from '../GameChrome'
import { arcadeAudio } from '../arcadeAudio'

export default function PixelInvadersGame({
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
  const [wave, setWave] = useState(1)
  const [multiplier, setMultiplier] = useState(1)
  const [lives, setLives] = useState(3)
  const [isNewBest, setIsNewBest] = useState(false)

  const phaseRef = useRef('start')
  const keysRef = useRef({ left: false, right: false, up: false, down: false, fire: false })

  const stateRef = useRef({
    px: 380,
    py: 318,
    lives: 3,
    wave: 1,
    score: 0,
    mult: 1,
    streak: 0,
    bullets: [],
    enemyBullets: [],
    enemies: [],
    powerups: [],
    enemyDir: 1,
    fireCooldown: 0,
    spreadTimer: 0,
    rapidTimer: 0,
    shield: false,
    invuln: 0,
  })

  const spawnWave = useCallback((waveNum) => {
    const enemies = []
    const cols = Math.min(8, 5 + Math.floor(waveNum / 2))
    const rows = Math.min(4, 2 + Math.floor((waveNum - 1) / 2))
    const startX = (760 - (cols - 1) * 66) / 2
    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < cols; c += 1) {
        enemies.push({
          x: startX + c * 66,
          y: 44 + r * 40,
          w: 26,
          h: 20,
          hp: r === 0 && waveNum > 2 ? 2 : 1,
          kind: r === 0 ? 'commander' : 'drone',
        })
      }
    }
    stateRef.current.enemies = enemies
    stateRef.current.enemyDir = 1
  }, [])

  const startGame = useCallback(() => {
    stateRef.current = {
      px: 380,
      py: 318,
      lives: 3,
      wave: 1,
      score: 0,
      mult: 1,
      streak: 0,
      bullets: [],
      enemyBullets: [],
      enemies: [],
      powerups: [],
      enemyDir: 1,
      fireCooldown: 0,
      spreadTimer: 0,
      rapidTimer: 0,
      shield: false,
      invuln: 0,
    }
    spawnWave(1)
    setScore(0)
    setWave(1)
    setMultiplier(1)
    setLives(3)
    setIsNewBest(false)
    phaseRef.current = 'playing'
    setPhase('playing')
    onStartRun?.()
  }, [onStartRun, spawnWave])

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
    const mapKey = (key, down) => {
      const k = key.toLowerCase()
      if (k === 'arrowleft' || k === 'a') keysRef.current.left = down
      else if (k === 'arrowright' || k === 'd') keysRef.current.right = down
      else if (k === 'arrowup' || k === 'w') keysRef.current.up = down
      else if (k === 'arrowdown' || k === 's') keysRef.current.down = down
      else if (key === ' ') keysRef.current.fire = down
    }
    const onKeyDown = (e) => {
      if (e.key === 'p' || e.key === 'P') {
        togglePause()
        return
      }
      if (phaseRef.current !== 'playing') return
      if ([' ', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
        e.preventDefault()
      }
      mapKey(e.key, true)
    }
    const onKeyUp = (e) => mapKey(e.key, false)
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
    }
  }, [togglePause])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const width = 760
    const height = 360
    let rafId = 0
    let last = performance.now()
    let tick = 0

    const loop = (now) => {
      rafId = requestAnimationFrame(loop)
      const dt = Math.min(2, (now - last) / 16.67)
      last = now

      ctx.fillStyle = '#07080C'
      ctx.fillRect(0, 0, width, height)

      // Subtle starfield lines
      ctx.fillStyle = 'rgba(255,255,255,0.14)'
      for (let i = 0; i < 24; i += 1) {
        const sx = (i * 97) % width
        const sy = ((i * 53 + now * 0.03) % height)
        ctx.fillRect(sx, sy, 1.5, 1.5)
      }

      const s = stateRef.current
      if (phaseRef.current === 'playing') {
        const k = keysRef.current
        const moveSpeed = 5.4 * dt
        if (k.left) s.px = Math.max(24, s.px - moveSpeed)
        if (k.right) s.px = Math.min(width - 24, s.px + moveSpeed)
        if (k.up) s.py = Math.max(220, s.py - moveSpeed * 0.7)
        if (k.down) s.py = Math.min(height - 26, s.py + moveSpeed * 0.7)

        if (s.fireCooldown > 0) s.fireCooldown -= dt
        if (s.spreadTimer > 0) s.spreadTimer -= dt
        if (s.rapidTimer > 0) s.rapidTimer -= dt
        if (s.invuln > 0) s.invuln -= dt

        if (k.fire && s.fireCooldown <= 0) {
          s.bullets.push({ x: s.px, y: s.py - 16, vx: 0, vy: -8.5 })
          if (s.spreadTimer > 0) {
            s.bullets.push({ x: s.px - 6, y: s.py - 12, vx: -1.8, vy: -8.2 })
            s.bullets.push({ x: s.px + 6, y: s.py - 12, vx: 1.8, vy: -8.2 })
          }
          s.fireCooldown = s.rapidTimer > 0 ? 7 : 13
          arcadeAudio.click()
        }

        // Move player bullets
        for (let i = s.bullets.length - 1; i >= 0; i -= 1) {
          const b = s.bullets[i]
          b.x += b.vx * dt
          b.y += b.vy * dt
          if (b.y < -10) s.bullets.splice(i, 1)
        }

        // Move enemies
        let hitEdge = false
        const enemySpeed = (0.75 + s.wave * 0.22) * dt
        s.enemies.forEach((en) => {
          en.x += s.enemyDir * enemySpeed
          if (en.x > width - 30 || en.x < 30) hitEdge = true
        })
        if (hitEdge) {
          s.enemyDir *= -1
          s.enemies.forEach((en) => {
            en.y += 16
          })
        }

        // Enemy shooting
        if (s.enemies.length && Math.random() < (0.014 + s.wave * 0.005) * dt) {
          const shooter = s.enemies[Math.floor(Math.random() * s.enemies.length)]
          s.enemyBullets.push({ x: shooter.x, y: shooter.y + 12, vy: 3.4 + s.wave * 0.35 })
        }

        // Bullet vs enemy collisions
        for (let bi = s.bullets.length - 1; bi >= 0; bi -= 1) {
          const b = s.bullets[bi]
          for (let ei = s.enemies.length - 1; ei >= 0; ei -= 1) {
            const en = s.enemies[ei]
            if (Math.abs(b.x - en.x) < 16 && Math.abs(b.y - en.y) < 14) {
              s.bullets.splice(bi, 1)
              en.hp -= 1
              if (en.hp <= 0) {
                s.enemies.splice(ei, 1)
                s.streak += 1
                s.mult = Math.min(4, 1 + Math.floor(s.streak / 5))
                s.score += (en.kind === 'commander' ? 40 : 20) * s.mult
                arcadeAudio.score()
                if (Math.random() < 0.14) {
                  const kinds = ['SPREAD', 'RAPID', 'SHIELD']
                  s.powerups.push({
                    x: en.x,
                    y: en.y,
                    kind: kinds[Math.floor(Math.random() * kinds.length)],
                    vy: 2.2,
                  })
                }
              }
              break
            }
          }
        }

        // Powerups
        for (let i = s.powerups.length - 1; i >= 0; i -= 1) {
          const p = s.powerups[i]
          p.y += p.vy * dt
          if (p.y > height + 16) {
            s.powerups.splice(i, 1)
            continue
          }
          if (Math.hypot(p.x - s.px, p.y - s.py) < 24) {
            if (p.kind === 'SPREAD') s.spreadTimer = 420
            else if (p.kind === 'RAPID') s.rapidTimer = 420
            else s.shield = true
            s.powerups.splice(i, 1)
            arcadeAudio.powerup()
          }
        }

        // Enemy bullets vs player
        for (let i = s.enemyBullets.length - 1; i >= 0; i -= 1) {
          const eb = s.enemyBullets[i]
          eb.y += eb.vy * dt
          if (eb.y > height + 10) {
            s.enemyBullets.splice(i, 1)
            continue
          }
          if (s.invuln <= 0 && Math.hypot(eb.x - s.px, eb.y - s.py) < 16) {
            s.enemyBullets.splice(i, 1)
            if (s.shield) {
              s.shield = false
              s.invuln = 40
              arcadeAudio.hit()
            } else {
              s.lives -= 1
              s.streak = 0
              s.mult = 1
              s.invuln = 65
              arcadeAudio.hit()
            }
          }
        }

        const breached = s.enemies.some((en) => en.y >= s.py - 16)
        if (s.lives <= 0 || breached) {
          phaseRef.current = 'gameover'
          setScore(s.score)
          setWave(s.wave)
          setMultiplier(s.mult)
          setLives(0)
          arcadeAudio.gameOver()
          const extra = s.wave >= 3 ? ['wave_survivor'] : []
          const res = onCompleteRun?.({
            score: s.score,
            completed: s.wave >= 3,
            extraAchievements: extra,
          })
          setIsNewBest(Boolean(res?.isNewBest))
          setPhase('gameover')
        } else if (s.enemies.length === 0) {
          s.wave += 1
          s.score += 100 * s.wave
          spawnWave(s.wave)
          arcadeAudio.powerup()
        }

        tick += 1
        if (tick % 4 === 0) {
          setScore(s.score)
          setWave(s.wave)
          setMultiplier(s.mult)
          setLives(s.lives)
        }
      }

      // Render enemies
      s.enemies.forEach((en) => {
        ctx.strokeStyle = en.kind === 'commander' ? '#FFB057' : '#F3F1EC'
        ctx.fillStyle = en.kind === 'commander' ? 'rgba(255,176,87,0.2)' : 'rgba(243,241,236,0.12)'
        ctx.lineWidth = 1.6
        ctx.beginPath()
        ctx.moveTo(en.x, en.y - 10)
        ctx.lineTo(en.x + 13, en.y + 8)
        ctx.lineTo(en.x - 13, en.y + 8)
        ctx.closePath()
        ctx.fill()
        ctx.stroke()
      })

      // Render powerups
      s.powerups.forEach((p) => {
        ctx.strokeStyle = '#38BDF8'
        ctx.fillStyle = 'rgba(56,189,248,0.2)'
        ctx.beginPath()
        ctx.arc(p.x, p.y, 9, 0, Math.PI * 2)
        ctx.fill()
        ctx.stroke()
        ctx.fillStyle = '#F3F1EC'
        ctx.font = '700 9px "JetBrains Mono", monospace'
        ctx.textAlign = 'center'
        ctx.fillText(p.kind[0], p.x, p.y + 3)
      })

      // Render bullets
      ctx.fillStyle = '#FF5733'
      s.bullets.forEach((b) => ctx.fillRect(b.x - 1.5, b.y - 6, 3, 10))
      ctx.fillStyle = '#38BDF8'
      s.enemyBullets.forEach((eb) => ctx.fillRect(eb.x - 2, eb.y - 4, 4, 8))

      // Render player interceptor
      if (s.invuln <= 0 || Math.floor(s.invuln / 5) % 2 === 0) {
        ctx.fillStyle = '#FF5733'
        ctx.beginPath()
        ctx.moveTo(s.px, s.py - 16)
        ctx.lineTo(s.px + 15, s.py + 12)
        ctx.lineTo(s.px, s.py + 6)
        ctx.lineTo(s.px - 15, s.py + 12)
        ctx.closePath()
        ctx.fill()
      }
      if (s.shield) {
        ctx.strokeStyle = '#38BDF8'
        ctx.lineWidth = 1.5
        ctx.beginPath()
        ctx.arc(s.px, s.py, 22, 0, Math.PI * 2)
        ctx.stroke()
      }
    }

    rafId = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafId)
  }, [onCompleteRun, spawnWave])

  return (
    <GameChrome
      game={game}
      phase={phase}
      score={score}
      bestScore={bestScore}
      isNewBest={isNewBest}
      metrics={[
        { label: 'wave', value: wave },
        { label: 'mult', value: `x${multiplier}` },
        { label: 'hull', value: lives },
      ]}
      soundEnabled={soundEnabled}
      onToggleSound={onToggleSound}
      onStart={startGame}
      onPauseToggle={togglePause}
      onRestart={startGame}
      onExit={onExit}
      summaryText={`Reached Wave ${wave} with x${multiplier} peak multiplier.`}
    >
      <div className="space-y-3">
        <canvas
          ref={canvasRef}
          width={760}
          height={360}
          className="block aspect-[760/360] w-full rounded-2xl border border-white/10 bg-[#07080C]"
        />

        {/* Mobile Touch Controls */}
        <div className="flex items-center justify-between gap-2 sm:hidden">
          <div className="flex gap-2">
            <button
              type="button"
              onPointerDown={() => {
                keysRef.current.left = true
              }}
              onPointerUp={() => {
                keysRef.current.left = false
              }}
              onPointerLeave={() => {
                keysRef.current.left = false
              }}
              aria-label="Move left"
              className="rounded-2xl border border-white/20 bg-white/[0.05] p-4 text-white"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onPointerDown={() => {
                keysRef.current.right = true
              }}
              onPointerUp={() => {
                keysRef.current.right = false
              }}
              onPointerLeave={() => {
                keysRef.current.right = false
              }}
              aria-label="Move right"
              className="rounded-2xl border border-white/20 bg-white/[0.05] p-4 text-white"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>

          <button
            type="button"
            onPointerDown={() => {
              keysRef.current.fire = true
            }}
            onPointerUp={() => {
              keysRef.current.fire = false
            }}
            onPointerLeave={() => {
              keysRef.current.fire = false
            }}
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#FF5733] py-4 font-mono-tech text-xs font-semibold uppercase tracking-wider text-white"
          >
            <Crosshair className="h-4 w-4" />
            fire
          </button>
        </div>
      </div>
    </GameChrome>
  )
}
