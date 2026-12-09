import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Compass, Cpu, Layers, Sparkles, User } from 'lucide-react'
import { useExperience } from '../context/experienceContextDef'
import { PROFILE, PROJECTS, SKILL_GROUPS } from '../data/portfolioData'
import { multiverseAudio } from './multiverseAudio'

const TWIN_FACETS = [
  {
    id: 'identity',
    code: '01',
    label: 'IDENTITY',
    title: PROFILE.name,
    subtitle: `${PROFILE.role} · ${PROFILE.location}`,
    icon: User,
    angle: -Math.PI / 2,
    accent: '#FF5733',
    summary: PROFILE.about.description,
    meta: `${PROFILE.education} — ${PROFILE.major}`,
    tags: [PROFILE.coordinates, 'STATUS: BUILDING SOMETHING', '2026'],
  },
  {
    id: 'interests',
    code: '02',
    label: 'INTERESTS',
    title: 'Development Focus',
    subtitle: 'Disciplines & creative direction',
    icon: Compass,
    angle: -Math.PI / 2 + (Math.PI * 2) / 5,
    accent: '#38BDF8',
    summary: PROFILE.about.secondary,
    meta: PROFILE.creativeDirection,
    tags: PROFILE.focusAreas,
  },
  {
    id: 'skills',
    code: '03',
    label: 'SKILLS',
    title: 'Technical Stack',
    subtitle: `${SKILL_GROUPS.length} engineering domains`,
    icon: Cpu,
    angle: -Math.PI / 2 + ((Math.PI * 2) / 5) * 2,
    accent: '#FF5733',
    summary:
      'Full-stack foundations spanning semantic frontend architecture, relational schemas, and interactive WebGL / Canvas systems.',
    meta: 'React · TypeScript · PHP · Supabase · MySQL · PostgreSQL · Three.js',
    tags: SKILL_GROUPS.flatMap((g) => g.items.map((item) => item.name)).slice(0, 12),
  },
  {
    id: 'projects',
    code: '04',
    label: 'BUILDS',
    title: 'Current Projects',
    subtitle: `${PROJECTS.length} documented builds`,
    icon: Layers,
    angle: -Math.PI / 2 + ((Math.PI * 2) / 5) * 3,
    accent: '#FFB057',
    summary:
      'Real-world applications spanning dealership financial operations, community mosque infrastructure, and experimental web craft.',
    meta: 'MokasCore (2026) · eMasjid (2025) · ARYA Portfolio (2026)',
    tags: PROJECTS.map((p) => `${p.name} (${p.year})`),
  },
  {
    id: 'philosophy',
    code: '05',
    label: 'PHILOSOPHY',
    title: 'Learning Philosophy',
    subtitle: 'Four core principles',
    icon: Sparkles,
    angle: -Math.PI / 2 + ((Math.PI * 2) / 5) * 4,
    accent: '#38BDF8',
    summary: PROFILE.principles[0].note,
    meta: 'Curiosity -> Purpose -> Craft -> Iteration',
    tags: PROFILE.principles.map((p) => `${p.index}. ${p.title}`),
  },
]

export function DigitalTwin({ onLog }) {
  const canvasRef = useRef(null)
  const wrapRef = useRef(null)
  const pointerRef = useRef({ x: 0, y: 0, active: false })
  const activeIdRef = useRef('identity')
  const { effectiveMotion } = useExperience()
  const motionRef = useRef(effectiveMotion)

  const [activeId, setActiveId] = useState('identity')
  const activeFacet = TWIN_FACETS.find((f) => f.id === activeId) || TWIN_FACETS[0]

  useEffect(() => {
    activeIdRef.current = activeId
  }, [activeId])

  useEffect(() => {
    motionRef.current = effectiveMotion
  }, [effectiveMotion])

  useEffect(() => {
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const isMobile = window.innerWidth < 768
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75)
    let width = wrap.clientWidth || 380
    let height = wrap.clientHeight || 340

    const particleCount = isMobile ? 42 : 76
    const seeds = Array.from({ length: particleCount }, (_, index) => ({
      orbit: 34 + (index % 5) * 18 + Math.random() * 14,
      angle: Math.random() * Math.PI * 2,
      speed: (0.002 + Math.random() * 0.004) * (index % 2 === 0 ? 1 : -1),
      size: 1 + Math.random() * 1.8,
      accent: index % 4 === 0 ? '#FF5733' : index % 7 === 0 ? '#38BDF8' : '#F3F1EC',
    }))

    const resize = () => {
      width = wrap.clientWidth || width
      height = wrap.clientHeight || height
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(wrap)

    const onMove = (event) => {
      const rect = wrap.getBoundingClientRect()
      pointerRef.current = {
        x: event.clientX - rect.left - width / 2,
        y: event.clientY - rect.top - height / 2,
        active: true,
      }
    }
    const onLeave = () => {
      pointerRef.current.active = false
    }
    wrap.addEventListener('pointermove', onMove, { passive: true })
    wrap.addEventListener('pointerleave', onLeave)

    let rafId = 0
    const start = performance.now()

    const render = (now) => {
      const t = (now - start) * 0.001
      const staticMode = motionRef.current === 'off'
      const speed = motionRef.current === 'reduced' ? 0.35 : 1
      ctx.clearRect(0, 0, width, height)

      const cx = width / 2 + (pointerRef.current.active ? pointerRef.current.x * 0.06 : 0)
      const cy = height / 2 + (pointerRef.current.active ? pointerRef.current.y * 0.06 : 0)
      const minDim = Math.min(width, height)
      const outerRadius = minDim * 0.34

      // Dynamic core aura
      const activeFacetObj = TWIN_FACETS.find((f) => f.id === activeIdRef.current) || TWIN_FACETS[0]
      const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, outerRadius * 1.2)
      glow.addColorStop(0, `${activeFacetObj.accent}2E`)
      glow.addColorStop(0.55, 'rgba(56, 189, 248, 0.06)')
      glow.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = glow
      ctx.beginPath()
      ctx.arc(cx, cy, outerRadius * 1.2, 0, Math.PI * 2)
      ctx.fill()

      // Procedural wireframe rings
      for (let i = 0; i < 3; i += 1) {
        const r = outerRadius * (0.45 + i * 0.27)
        ctx.save()
        ctx.translate(cx, cy)
        ctx.rotate((staticMode ? 0 : t * (0.14 + i * 0.07) * speed) * (i % 2 ? -1 : 1))
        ctx.strokeStyle = i === 1 ? 'rgba(56, 189, 248, 0.25)' : 'rgba(255, 87, 51, 0.26)'
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.ellipse(0, 0, r, r * (0.58 + i * 0.14), i * 0.6, 0, Math.PI * 2)
        ctx.stroke()
        ctx.restore()
      }

      // Connected pentagon sculpture + particles
      const anchors = TWIN_FACETS.map((facet) => {
        const drift = staticMode ? 0 : Math.sin(t * 0.9 + facet.angle) * 4
        return {
          id: facet.id,
          accent: facet.accent,
          x: cx + Math.cos(facet.angle) * (outerRadius + drift),
          y: cy + Math.sin(facet.angle) * (outerRadius + drift),
        }
      })

      ctx.strokeStyle = 'rgba(243, 241, 236, 0.14)'
      ctx.lineWidth = 0.8
      anchors.forEach((a, idx) => {
        const b = anchors[(idx + 1) % anchors.length]
        ctx.beginPath()
        ctx.moveTo(cx, cy)
        ctx.lineTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.stroke()
      })

      seeds.forEach((seed) => {
        if (!staticMode) seed.angle += seed.speed * speed
        const px = cx + Math.cos(seed.angle) * (seed.orbit * (minDim / 340))
        const py = cy + Math.sin(seed.angle) * (seed.orbit * (minDim / 340) * 0.72)
        ctx.fillStyle = seed.accent
        ctx.globalAlpha = 0.55
        ctx.beginPath()
        ctx.arc(px, py, seed.size, 0, Math.PI * 2)
        ctx.fill()
      })
      ctx.globalAlpha = 1

      // Central glyph
      ctx.fillStyle = '#F3F1EC'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.font = '800 18px Manrope, Inter, sans-serif'
      ctx.fillText('ARYA®', cx, cy - 6)
      ctx.fillStyle = activeFacetObj.accent
      ctx.font = '500 9px "JetBrains Mono", monospace'
      ctx.fillText('DIGITAL TWIN // ID', cx, cy + 12)

      if (!staticMode) {
        rafId = requestAnimationFrame(render)
      }
    }

    rafId = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(rafId)
      observer.disconnect()
      wrap.removeEventListener('pointermove', onMove)
      wrap.removeEventListener('pointerleave', onLeave)
    }
  }, [effectiveMotion])

  const selectFacet = (id) => {
    multiverseAudio.select()
    setActiveId(id)
    onLog?.('twin-node', id)
  }

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <div
          ref={wrapRef}
          className="relative h-[320px] sm:h-[360px] w-full overflow-hidden rounded-2xl border border-white/15 bg-black/45"
        >
          <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />

          {/* Interactive Orbital Sculpture Nodes */}
          {TWIN_FACETS.map((facet) => {
            const active = facet.id === activeId
            const left = `${50 + Math.cos(facet.angle) * 35}%`
            const top = `${50 + Math.sin(facet.angle) * 35}%`
            return (
              <button
                key={facet.id}
                type="button"
                onClick={() => selectFacet(facet.id)}
                aria-pressed={active}
                style={{ left, top }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border px-2.5 py-1 font-mono-tech text-[9px] uppercase tracking-wider backdrop-blur-md transition-all cursor-pointer ${
                  active
                    ? 'border-[#FF5733] bg-[#FF5733] text-white scale-105 shadow-[0_0_20px_rgba(255,87,51,0.5)]'
                    : 'border-white/20 bg-black/70 text-white/75 hover:border-white/50 hover:text-white'
                }`}
              >
                {facet.code} {facet.label}
              </button>
            )
          })}

          <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono-tech text-[9px] uppercase tracking-widest text-white/40">
            <span>abstract identity sculpture</span>
            <span>select node</span>
          </div>
        </div>
      </div>

      <div className="lg:col-span-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFacet.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24 }}
            className="flex h-full flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.04] p-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#FF5733]">
                  TWIN NODE {activeFacet.code} // {activeFacet.label}
                </span>
                <activeFacet.icon className="h-4 w-4 text-white/45" />
              </div>

              <h4 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white">
                {activeFacet.title}
              </h4>
              <div className="mt-0.5 font-mono-tech text-[10px] uppercase tracking-wider text-white/50">
                {activeFacet.subtitle}
              </div>

              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-white/75">
                {activeFacet.summary}
              </p>

              <div className="mt-3 border-l-2 border-[#FF5733]/60 pl-3 font-mono-tech text-[10px] text-white/55">
                {activeFacet.meta}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/10 pt-3">
              {activeFacet.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/15 bg-black/35 px-2.5 py-1 font-mono-tech text-[9px] text-white/70"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
