import { useEffect, useRef, useState } from 'react'
import { Download, RefreshCw, SlidersHorizontal } from 'lucide-react'
import { useExperience } from '../context/experienceContextDef'
import { GENERATIVE_MODES } from './multiverseData'
import { multiverseAudio } from './multiverseAudio'

const PALETTES = [
  { id: 'signal', label: 'SIGNAL', colors: ['#FF5733', '#38BDF8', '#F3F1EC'] },
  { id: 'ember', label: 'EMBER', colors: ['#FF5733', '#FFB057', '#F3F1EC'] },
  { id: 'ice', label: 'ICE', colors: ['#38BDF8', '#8FA3BF', '#F3F1EC'] },
  { id: 'mono', label: 'MONO', colors: ['#F3F1EC', '#8A8A8A', '#FF5733'] },
]

const DENSITY_LEVELS = { 1: 420, 2: 900, 3: 1600 }

function makeParticle(mode, index, width, height, targets) {
  const base = {
    x: Math.random() * width,
    y: Math.random() * height,
    size: 0.8 + Math.random() * 1.8,
    color: index % 3,
    phase: Math.random() * Math.PI * 2,
    angle: Math.random() * Math.PI * 2,
    radius: 60 + Math.random() * Math.min(width, height) * 0.42,
    speed: 0.0015 + Math.random() * 0.004,
    ox: 0,
    oy: 0,
    vx: (Math.random() - 0.5) * 0.7,
    vy: (Math.random() - 0.5) * 0.7,
  }

  if (mode === 'grid') {
    base.ox = base.x
    base.oy = base.y
  }
  if (mode === 'type' && targets?.length) {
    const target = targets[index % targets.length]
    base.tx = target.x
    base.ty = target.y
  }
  return base
}

export function GenerativeUniverse({ scrollRatio = 0, onLog }) {
  const canvasRef = useRef(null)
  const wrapRef = useRef(null)
  const pointerRef = useRef({ x: 0, y: 0, active: false })
  const scrollRef = useRef(scrollRatio)
  const onLogRef = useRef(onLog)
  const attractorsRef = useRef([
    { x: 0.28, y: 0.45, label: 'NODE A', polarity: 1 },
    { x: 0.72, y: 0.55, label: 'NODE B', polarity: -1 },
  ])
  const draggingNodeRef = useRef(null)
  const intensityRef = useRef(1)
  const motionRef = useRef('full')
  const { effectiveMotion } = useExperience()

  const [mode, setMode] = useState('storm')
  const [paletteIndex, setPaletteIndex] = useState(0)
  const [density, setDensity] = useState(2)
  const [intensity, setIntensity] = useState(1)
  const [seed, setSeed] = useState(0)
  const [exported, setExported] = useState(false)

  useEffect(() => {
    scrollRef.current = scrollRatio
  }, [scrollRatio])

  useEffect(() => {
    onLogRef.current = onLog
  }, [onLog])

  useEffect(() => {
    motionRef.current = effectiveMotion
  }, [effectiveMotion])

  useEffect(() => {
    intensityRef.current = intensity
  }, [intensity])

  useEffect(() => {
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const palette = PALETTES[paletteIndex]
    const isMobile = window.innerWidth < 768
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75)
    let width = wrap.clientWidth || 800
    let height = wrap.clientHeight || 480
    let particles = []
    let textTargets = []

    const buildTextTargets = () => {
      const offscreen = document.createElement('canvas')
      offscreen.width = 640
      offscreen.height = 260
      const offCtx = offscreen.getContext('2d')
      if (!offCtx) return []
      offCtx.fillStyle = '#FFFFFF'
      offCtx.textAlign = 'center'
      offCtx.textBaseline = 'middle'
      offCtx.font = '800 168px Manrope, Inter, system-ui, sans-serif'
      offCtx.fillText('ARYA', 320, 138)
      const data = offCtx.getImageData(0, 0, 640, 260).data
      const points = []
      for (let y = 0; y < 260; y += 3) {
        for (let x = 0; x < 640; x += 3) {
          if (data[(y * 640 + x) * 4 + 3] > 110) {
            points.push({
              nx: x / 640 - 0.5,
              ny: y / 260 - 0.5,
            })
          }
        }
      }
      return points
    }

    const buildParticles = () => {
      const baseCount = DENSITY_LEVELS[density] || 900
      const count = Math.round(
        baseCount * (isMobile ? 0.42 : 1) * (mode === 'constellation' ? 0.18 : 1),
      )
      const targets =
        mode === 'type'
          ? textTargets.map((point) => ({
              x: width / 2 + point.nx * Math.min(width * 1.5, height * 2.6),
              y: height / 2 + point.ny * Math.min(height * 1.8, width * 0.7),
            }))
          : []
      particles = Array.from({ length: count }, (_, index) =>
        makeParticle(mode, index, width, height, targets),
      )
    }

    const resize = () => {
      width = wrap.clientWidth || width
      height = wrap.clientHeight || height
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      textTargets = buildTextTargets()
      buildParticles()
      if (motionRef.current === 'off') draw(performance.now(), true)
    }

    const onPointerDown = (event) => {
      const rect = wrap.getBoundingClientRect()
      const nx = (event.clientX - rect.left) / rect.width
      const ny = (event.clientY - rect.top) / rect.height
      const hitIndex = attractorsRef.current.findIndex(
        (node) => Math.hypot((node.x - nx) * width, (node.y - ny) * height) < 30,
      )
      if (hitIndex !== -1) {
        draggingNodeRef.current = hitIndex
        wrap.setPointerCapture?.(event.pointerId)
        multiverseAudio.select()
        onLogRef.current?.('void-object')
      }
    }
    const onPointerMove = (event) => {
      const rect = wrap.getBoundingClientRect()
      const px = event.clientX - rect.left
      const py = event.clientY - rect.top
      pointerRef.current.x = px
      pointerRef.current.y = py
      pointerRef.current.active = true
      if (draggingNodeRef.current !== null) {
        attractorsRef.current[draggingNodeRef.current].x = Math.max(0.06, Math.min(0.94, px / rect.width))
        attractorsRef.current[draggingNodeRef.current].y = Math.max(0.08, Math.min(0.92, py / rect.height))
      }
    }
    const onPointerUp = () => {
      draggingNodeRef.current = null
    }
    const onPointerLeave = () => {
      pointerRef.current.active = false
      draggingNodeRef.current = null
    }
    wrap.addEventListener('pointerdown', onPointerDown)
    wrap.addEventListener('pointermove', onPointerMove, { passive: true })
    wrap.addEventListener('pointerup', onPointerUp)
    wrap.addEventListener('pointerleave', onPointerLeave)

    const observer = new ResizeObserver(() => resize())
    observer.observe(wrap)

    let rafId = 0
    const start = performance.now()

    const draw = (now, staticFrame = false) => {
      const t = (now - start) * 0.001 + scrollRef.current * 4
      const power = intensityRef.current * (1 + scrollRef.current * 0.35)
      const px = pointerRef.current.x
      const py = pointerRef.current.y
      const attractors = attractorsRef.current.map((node) => ({
        ...node,
        px: node.x * width,
        py: node.y * height,
      }))

      ctx.fillStyle = 'rgba(5, 5, 7, 0.24)'
      ctx.fillRect(0, 0, width, height)

      const color = (index) => palette.colors[index % palette.colors.length]

      if (mode === 'storm') {
        particles.forEach((particle) => {
          if (!staticFrame) {
            particle.x += particle.vx * power * 1.6
            particle.y += particle.vy * power * 1.6
            if (pointerRef.current.active) {
              const dx = particle.x - px
              const dy = particle.y - py
              const dist = Math.hypot(dx, dy)
              if (dist < 170 && dist > 0.5) {
                const force = ((170 - dist) / 170) * 2.4 * power
                particle.x += (dx / dist) * force
                particle.y += (dy / dist) * force
              }
            }
            attractors.forEach((node) => {
              const dx = node.px - particle.x
              const dy = node.py - particle.y
              const dist = Math.hypot(dx, dy)
              if (dist < 190 && dist > 6) {
                const force = ((190 - dist) / 190) * 0.85 * power * node.polarity
                particle.x += (dx / dist) * force
                particle.y += (dy / dist) * force
              }
            })
            if (particle.x < -10) particle.x = width + 10
            if (particle.x > width + 10) particle.x = -10
            if (particle.y < -10) particle.y = height + 10
            if (particle.y > height + 10) particle.y = -10
          }
          ctx.beginPath()
          ctx.fillStyle = color(particle.color)
          ctx.globalAlpha = 0.65
          ctx.arc(particle.x, particle.y, particle.size * 0.9, 0, Math.PI * 2)
          ctx.fill()
        })
        ctx.globalAlpha = 1
      } else if (mode === 'orbit') {
        const cx = width / 2 + (pointerRef.current.active ? (px - width / 2) * 0.12 : 0)
        const cy = height / 2 + (pointerRef.current.active ? (py - height / 2) * 0.12 : 0)
        particles.forEach((particle) => {
          if (!staticFrame) particle.angle += particle.speed * power
          const x = cx + Math.cos(particle.angle + particle.phase) * particle.radius
          const y = cy + Math.sin(particle.angle + particle.phase) * particle.radius * 0.4
          ctx.beginPath()
          ctx.fillStyle = color(particle.color)
          ctx.globalAlpha = 0.7
          ctx.arc(x, y, particle.size, 0, Math.PI * 2)
          ctx.fill()
        })
        ctx.globalAlpha = 0.16
        ctx.strokeStyle = palette.colors[0]
        ctx.lineWidth = 0.6
        ctx.beginPath()
        ctx.ellipse(cx, cy, Math.min(width * 0.4, 300), Math.min(width * 0.4, 300) * 0.4, 0, 0, Math.PI * 2)
        ctx.stroke()
        ctx.globalAlpha = 1
      } else if (mode === 'grid') {
        ctx.globalAlpha = 0.8
        particles.forEach((particle) => {
          const wave = staticFrame
            ? 0
            : Math.sin(particle.ox * 0.021 + t * 1.2) * 9 * power +
              Math.cos(particle.oy * 0.026 + t * 0.8) * 9 * power
          let dx = 0
          let dy = 0
          if (pointerRef.current.active) {
            const dist = Math.hypot(particle.ox - px, particle.oy - py)
            if (dist < 150 && dist > 1) {
              const force = ((150 - dist) / 150) * 26 * power
              dx = ((particle.ox - px) / dist) * force
              dy = ((particle.oy - py) / dist) * force
            }
          }
          const x = particle.ox + wave + dx
          const y = particle.oy - wave * 0.4 + dy
          ctx.beginPath()
          ctx.fillStyle = color(particle.color)
          ctx.arc(x, y, particle.size * 0.8, 0, Math.PI * 2)
          ctx.fill()
        })
        ctx.globalAlpha = 1
      } else if (mode === 'constellation') {
        particles.forEach((particle) => {
          if (!staticFrame) {
            particle.x += particle.vx * power * 0.5
            particle.y += particle.vy * power * 0.5
            if (particle.x < 0 || particle.x > width) particle.vx *= -1
            if (particle.y < 0 || particle.y > height) particle.vy *= -1
            if (pointerRef.current.active) {
              const dx = px - particle.x
              const dy = py - particle.y
              const dist = Math.hypot(dx, dy)
              if (dist < 220 && dist > 1) {
                particle.x += (dx / dist) * 0.22 * power
                particle.y += (dy / dist) * 0.22 * power
              }
            }
          }
          ctx.beginPath()
          ctx.fillStyle = color(particle.color)
          ctx.globalAlpha = 0.85
          ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
          ctx.fill()
        })
        ctx.globalAlpha = 1
        ctx.lineWidth = 0.5
        for (let i = 0; i < particles.length; i += 1) {
          for (let j = i + 1; j < particles.length; j += 1) {
            const a = particles[i]
            const b = particles[j]
            const dist = Math.hypot(a.x - b.x, a.y - b.y)
            if (dist < 105) {
              ctx.strokeStyle = palette.colors[1]
              ctx.globalAlpha = (1 - dist / 105) * 0.32
              ctx.beginPath()
              ctx.moveTo(a.x, a.y)
              ctx.lineTo(b.x, b.y)
              ctx.stroke()
            }
          }
        }
        ctx.globalAlpha = 1
      } else if (mode === 'type') {
        particles.forEach((particle) => {
          const jitter = staticFrame ? 0 : Math.sin(t * 2 + particle.phase) * 1.4
          particle.x += (particle.tx + jitter - particle.x) * 0.06
          particle.y += (particle.ty + jitter - particle.y) * 0.06
          ctx.beginPath()
          ctx.fillStyle = color(particle.color)
          ctx.globalAlpha = 0.85
          ctx.arc(particle.x, particle.y, particle.size * 0.75, 0, Math.PI * 2)
          ctx.fill()
        })
        ctx.globalAlpha = 1
        if (pointerRef.current.active) {
          const gradient = ctx.createRadialGradient(px, py, 0, px, py, 160)
          gradient.addColorStop(0, 'rgba(255,87,51,0.12)')
          gradient.addColorStop(1, 'rgba(0,0,0,0)')
          ctx.fillStyle = gradient
          ctx.fillRect(0, 0, width, height)
        }
      }

      // Draw draggable attractor / repulsor light-field objects
      attractors.forEach((node) => {
        const ringColor = node.polarity > 0 ? palette.colors[0] : palette.colors[1]
        const glow = ctx.createRadialGradient(node.px, node.py, 0, node.px, node.py, 48)
        glow.addColorStop(0, `${ringColor}33`)
        glow.addColorStop(1, 'rgba(0,0,0,0)')
        ctx.fillStyle = glow
        ctx.beginPath()
        ctx.arc(node.px, node.py, 48, 0, Math.PI * 2)
        ctx.fill()

        ctx.strokeStyle = ringColor
        ctx.lineWidth = 1.2
        ctx.globalAlpha = 0.78
        ctx.beginPath()
        ctx.arc(node.px, node.py, 11, 0, Math.PI * 2)
        ctx.stroke()
        ctx.beginPath()
        ctx.arc(node.px, node.py, 3, 0, Math.PI * 2)
        ctx.fillStyle = ringColor
        ctx.fill()
        ctx.globalAlpha = 1
      })

      if (!staticFrame && motionRef.current !== 'off') {
        rafId = requestAnimationFrame(draw)
      }
    }

    resize()
    ctx.fillStyle = '#050507'
    ctx.fillRect(0, 0, width, height)
    rafId = requestAnimationFrame(draw)

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId)
      } else if (motionRef.current !== 'off') {
        cancelAnimationFrame(rafId)
        rafId = requestAnimationFrame(draw)
      }
    }
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      cancelAnimationFrame(rafId)
      observer.disconnect()
      wrap.removeEventListener('pointerdown', onPointerDown)
      wrap.removeEventListener('pointermove', onPointerMove)
      wrap.removeEventListener('pointerup', onPointerUp)
      wrap.removeEventListener('pointerleave', onPointerLeave)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [mode, density, paletteIndex, seed])

  const exportComposition = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    multiverseAudio.select()
    canvas.toBlob((blob) => {
      if (!blob) return
      const url = URL.createObjectURL(blob)
      const anchor = document.createElement('a')
      anchor.href = url
      anchor.download = `arya-multiverse-${mode}-${Date.now()}.png`
      anchor.click()
      setTimeout(() => URL.revokeObjectURL(url), 1200)
      setExported(true)
      setTimeout(() => setExported(false), 1800)
    }, 'image/png')
  }

  const regenerate = () => {
    multiverseAudio.transition()
    setSeed((value) => value + 1)
  }

  return (
    <div className="space-y-3.5">
      <div
        ref={wrapRef}
        className="relative h-[clamp(300px,46vh,520px)] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#050507]"
      >
        <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
        <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-widest text-white/70 backdrop-blur-md">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FF5733]" />
          live engine
        </div>
        <div className="pointer-events-none absolute right-3 top-3 rounded-full border border-white/15 bg-black/50 px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-widest text-white/60 backdrop-blur-md">
          {GENERATIVE_MODES.find((item) => item.id === mode)?.label}
        </div>
        <div className="pointer-events-none absolute bottom-3 left-3 font-mono-tech text-[10px] uppercase tracking-widest text-white/45">
          move pointer or drag light nodes to bend the field
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {GENERATIVE_MODES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              multiverseAudio.select()
              setMode(item.id)
              onLogRef.current?.('void-mode', item.id)
            }}
            aria-pressed={mode === item.id}
            className={`rounded-full border px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${
              mode === item.id
                ? 'border-[#FF5733] bg-[#FF5733] text-white'
                : 'border-white/15 bg-white/[0.04] text-white/65 hover:border-[#FF5733] hover:text-white'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid gap-3 rounded-2xl border border-white/15 bg-white/[0.03] p-4 sm:grid-cols-2">
        <label className="space-y-1.5 text-[10px] font-mono-tech uppercase tracking-widest text-white/55">
          <span className="flex items-center gap-1.5">
            <SlidersHorizontal className="h-3 w-3 text-[#FF5733]" />
            intensity {Math.round(intensity * 100)}%
          </span>
          <input
            type="range"
            min="0.2"
            max="2.4"
            step="0.1"
            value={intensity}
            onChange={(event) => setIntensity(Number(event.target.value))}
            aria-label="Generative intensity"
            className="w-full accent-[#FF5733]"
          />
        </label>

        <label className="space-y-1.5 text-[10px] font-mono-tech uppercase tracking-widest text-white/55">
          <span>density</span>
          <input
            type="range"
            min="1"
            max="3"
            step="1"
            value={density}
            onChange={(event) => setDensity(Number(event.target.value))}
            aria-label="Particle density"
            className="w-full accent-[#FF5733]"
          />
        </label>

        <div className="space-y-1.5">
          <span className="font-mono-tech text-[10px] uppercase tracking-widest text-white/55">
            palette
          </span>
          <div className="flex flex-wrap gap-1.5">
            {PALETTES.map((palette, index) => (
              <button
                key={palette.id}
                type="button"
                onClick={() => setPaletteIndex(index)}
                aria-pressed={paletteIndex === index}
                className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono-tech text-[10px] transition-colors cursor-pointer ${
                  paletteIndex === index
                    ? 'border-white/60 text-white'
                    : 'border-white/15 text-white/55 hover:border-white/40'
                }`}
              >
                <span className="flex">
                  {palette.colors.slice(0, 2).map((color) => (
                    <span
                      key={color}
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </span>
                {palette.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-end gap-2">
          <button
            type="button"
            onClick={regenerate}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-2 font-mono-tech text-[10px] uppercase tracking-wider text-white/80 transition-colors hover:border-[#FF5733] hover:text-[#FF5733] cursor-pointer"
          >
            <RefreshCw className="h-3 w-3" />
            regenerate
          </button>
          <button
            type="button"
            onClick={exportComposition}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5733] px-3.5 py-2 font-mono-tech text-[10px] uppercase tracking-wider text-white transition-colors hover:bg-[#F3F1EC] hover:text-[#101010] cursor-pointer"
          >
            <Download className="h-3 w-3" />
            {exported ? 'saved' : 'export png'}
          </button>
        </div>
      </div>
    </div>
  )
}
