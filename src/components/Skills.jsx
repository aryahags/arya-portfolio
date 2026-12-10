import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Grid, Network } from 'lucide-react'
import { useExperience } from '../context/experienceContextDef'
import {
  CONSTELLATION_CATEGORIES,
  CONSTELLATION_EDGES,
  CONSTELLATION_NODES,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolioData'
import { soundEngine } from '../utils/soundEngine'
import { SplitText } from './SplitText'
import { TechIcon } from './TechIcons'

function Skills3DBackdrop() {
  const mountRef = useRef(null)
  const { unknownMode, effectiveMotion } = useExperience()
  const stateRef = useRef({ unknownMode, effectiveMotion })

  useEffect(() => {
    stateRef.current = { unknownMode, effectiveMotion }
  }, [unknownMode, effectiveMotion])

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true })
    } catch {
      return
    }

    const isMobile = window.innerWidth < 768
    const width = container.clientWidth || 1200
    const height = container.clientHeight || 600
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
    renderer.setSize(width, height)
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100)
    camera.position.z = 8

    const count = isMobile ? 60 : 120
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8
    }

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const mat = new THREE.PointsMaterial({
      color: 0xff5733,
      size: 0.055,
      transparent: true,
      opacity: 0.35,
    })
    const points = new THREE.Points(geo, mat)
    scene.add(points)

    let frameId = 0
    const animate = () => {
      frameId = requestAnimationFrame(animate)
      if (document.hidden) return
      const { unknownMode: unknown, effectiveMotion: motion } = stateRef.current
      mat.color.setHex(unknown ? 0x38bdf8 : 0xff5733)
      if (motion !== 'off') {
        const factor = motion === 'reduced' ? 0.35 : 1
        points.rotation.y += 0.0008 * factor
        points.rotation.x += 0.0003 * factor
      }
      renderer.render(scene, camera)
    }
    animate()

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width
        const h = entry.contentRect.height
        if (w > 0 && h > 0) {
          camera.aspect = w / h
          camera.updateProjectionMatrix()
          renderer.setSize(w, h)
        }
      }
    })
    resizeObserver.observe(container)

    return () => {
      cancelAnimationFrame(frameId)
      resizeObserver.disconnect()
      geo.dispose()
      mat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return <div ref={mountRef} aria-hidden="true" className="pointer-events-none absolute inset-0" />
}

export function Skills({ onOpenProject }) {
  const [activeCategory, setActiveCategory] = useState('all')
  const [viewMode, setViewMode] = useState('constellation')
  const [selectedNodeId, setSelectedNodeId] = useState('react')
  const [hoveredNodeId, setHoveredNodeId] = useState(null)
  const { unknownMode, effectiveMotion } = useExperience()
  const reduced = effectiveMotion === 'off'

  const nodeMap = useMemo(
    () => Object.fromEntries(CONSTELLATION_NODES.map((n) => [n.id, n])),
    [],
  )

  const activeNodeId = hoveredNodeId || selectedNodeId
  const activeNode = nodeMap[activeNodeId] || CONSTELLATION_NODES[0]

  const activeCategorySet = useMemo(() => {
    if (activeCategory === 'all') return new Set(CONSTELLATION_NODES.map((n) => n.id))
    return new Set(
      CONSTELLATION_NODES.filter((n) => n.category === activeCategory).map((n) => n.id),
    )
  }, [activeCategory])

  const relatedSet = useMemo(() => new Set(activeNode?.related || []), [activeNode])

  const connectedProjects = useMemo(
    () => PROJECTS.filter((p) => activeNode?.projects?.includes(p.id)),
    [activeNode],
  )

  const visibleGroups =
    activeCategory === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === activeCategory)

  const selectNode = (id) => {
    soundEngine.click()
    setSelectedNodeId(id)
  }

  return (
    <section
      id="technology"
      className={`relative z-10 py-24 sm:py-32 text-[#F3F1EC] border-b border-white/15 overflow-hidden ${
        unknownMode ? 'bg-[#07090E]' : 'bg-[#101010]'
      }`}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 swiss-grid-dark opacity-70" />
      <Skills3DBackdrop />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
        {/* Chapter Header */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/15"
        >
          <div className="space-y-3">
            <div className="text-xs font-mono-tech uppercase tracking-[0.22em] text-[#FF5733]">
              CHAPTER 05 — TECHNOLOGY
            </div>
            <SplitText
              as="h2"
              segments={[
                { text: 'MY TOOLS', suffix: '.', suffixClassName: 'text-[#FF5733]' },
                { text: 'MY LANGUAGE', suffix: '.', suffixClassName: 'text-[#FF5733]' },
              ]}
              className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-[-0.04em] leading-[0.95] text-[#F3F1EC] uppercase"
              stagger={0.055}
            />
            <p className="text-sm sm:text-base text-white/60 max-w-xl">
              Hover or select any technology node to trace how languages, frameworks, databases, and design tools connect across real projects.
            </p>
          </div>

          {/* View Switcher */}
          <div className="inline-flex items-center gap-1.5 p-1.5 rounded-full bg-white/[0.06] border border-white/15 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => {
                soundEngine.click()
                setViewMode('constellation')
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                viewMode === 'constellation' ? 'bg-[#FF5733] text-white' : 'text-white/65 hover:text-white'
              }`}
            >
              <Network className="w-3.5 h-3.5" />
              <span>Constellation</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.click()
                setViewMode('matrix')
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                viewMode === 'matrix' ? 'bg-[#F3F1EC] text-[#101010]' : 'text-white/65 hover:text-white'
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
              <span>Matrix</span>
            </button>
          </div>
        </motion.div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {CONSTELLATION_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  soundEngine.click()
                  setActiveCategory(cat.id)
                  if (cat.id !== 'all') {
                    const firstInCat = CONSTELLATION_NODES.find((n) => n.category === cat.id)
                    if (firstInCat) setSelectedNodeId(firstInCat.id)
                  }
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono-tech border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#F3F1EC] text-[#101010] border-[#F3F1EC] font-semibold'
                    : 'bg-white/[0.04] text-white/70 border-white/15 hover:border-[#FF5733] hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            )
          })}
        </div>

        {viewMode === 'constellation' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Interactive Constellation Map */}
            <div className="lg:col-span-8 relative rounded-3xl bg-white/[0.03] border border-white/15 p-4 sm:p-6 min-h-[380px] sm:min-h-[460px] overflow-hidden">
              <div className="flex items-center justify-between text-[10px] font-mono-tech text-white/45 mb-2">
                <span>CREATIVE SYSTEM GRAPH · HOVER OR CLICK ANY NODE</span>
                <span>{CONSTELLATION_NODES.length} NODES</span>
              </div>

              <div className="relative w-full h-[360px] sm:h-[420px]">
                {/* Animated Connection Lines */}
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                >
                  {CONSTELLATION_EDGES.map(([aId, bId]) => {
                    const a = nodeMap[aId]
                    const b = nodeMap[bId]
                    if (!a || !b) return null
                    const isHighlighted =
                      (aId === activeNodeId && relatedSet.has(bId)) ||
                      (bId === activeNodeId && relatedSet.has(aId))
                    const inFilter = activeCategorySet.has(aId) || activeCategorySet.has(bId)
                    return (
                      <line
                        key={`${aId}-${bId}`}
                        x1={a.x}
                        y1={a.y}
                        x2={b.x}
                        y2={b.y}
                        stroke={
                          isHighlighted
                            ? unknownMode
                              ? '#38BDF8'
                              : '#FF5733'
                            : 'rgba(255,255,255,0.16)'
                        }
                        strokeWidth={isHighlighted ? '0.48' : '0.2'}
                        strokeDasharray={isHighlighted ? '1.6 1.1' : undefined}
                        className={isHighlighted ? 'animate-dash-flow' : undefined}
                        opacity={inFilter ? (isHighlighted ? 0.98 : 0.45) : 0.12}
                      />
                    )
                  })}
                </svg>

                {/* Interactive Tech Nodes */}
                {CONSTELLATION_NODES.map((node) => {
                  const isActive = node.id === activeNodeId
                  const isRelated = relatedSet.has(node.id)
                  const inFilter = activeCategorySet.has(node.id)

                  return (
                    <button
                      key={node.id}
                      type="button"
                      data-cursor="NODE"
                      onMouseEnter={() => setHoveredNodeId(node.id)}
                      onMouseLeave={() => setHoveredNodeId(null)}
                      onFocus={() => setHoveredNodeId(node.id)}
                      onBlur={() => setHoveredNodeId(null)}
                      onClick={() => selectNode(node.id)}
                      style={{
                        left: `${node.x}%`,
                        top: `${node.y}%`,
                        transform: 'translate(-50%, -50%)',
                      }}
                      className={`group absolute flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border text-[11px] font-mono-tech transition-all duration-300 cursor-pointer ${
                        isActive
                          ? 'z-20 bg-[#FF5733] text-white border-[#FF5733] scale-110 shadow-[0_0_24px_rgba(255,87,51,0.5)]'
                          : isRelated
                            ? 'z-10 bg-[#F3F1EC] text-[#101010] border-[#F3F1EC] shadow-lg'
                            : inFilter
                              ? 'bg-[#171719]/95 text-white/85 border-white/20 hover:border-[#FF5733]'
                              : 'bg-[#101010]/60 text-white/25 border-white/10'
                      }`}
                    >
                      <TechIcon iconKey={node.iconKey} className="w-3.5 h-3.5 shrink-0" />
                      <span className="whitespace-nowrap">{node.name}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Active Node Inspector Panel */}
            <div className="lg:col-span-4 rounded-3xl bg-white/[0.04] border border-white/15 p-6 flex flex-col justify-between gap-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeNode.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[10px] font-mono-tech uppercase tracking-widest text-[#FF5733]">
                      {activeNode.categoryLabel}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-white/[0.08] border border-white/15 flex items-center justify-center">
                      <TechIcon iconKey={activeNode.iconKey} className="w-5 h-5" />
                    </div>
                  </div>

                  <div>
                    <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F3F1EC]">
                      {activeNode.name}
                    </h3>
                    <p className="text-sm text-white/70 leading-relaxed mt-2">
                      {activeNode.summary}
                    </p>
                  </div>

                  {/* Connected Technologies */}
                  <div className="space-y-2 pt-3 border-t border-white/10">
                    <div className="text-[10px] font-mono-tech uppercase tracking-widest text-white/50">
                      Connected Technologies
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {activeNode.related.map((relId) => {
                        const rel = nodeMap[relId]
                        if (!rel) return null
                        return (
                          <button
                            key={rel.id}
                            type="button"
                            onClick={() => selectNode(rel.id)}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/15 text-xs font-mono-tech text-white/85 hover:border-[#FF5733] hover:text-[#FF5733] transition-colors cursor-pointer"
                          >
                            <TechIcon iconKey={rel.iconKey} className="w-3 h-3" />
                            <span>{rel.name}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Applied in Projects */}
                  {connectedProjects.length > 0 && (
                    <div className="space-y-2 pt-3 border-t border-white/10">
                      <div className="text-[10px] font-mono-tech uppercase tracking-widest text-white/50">
                        Applied in Exhibitions
                      </div>
                      <div className="space-y-2">
                        {connectedProjects.map((proj) => (
                          <button
                            key={proj.id}
                            type="button"
                            onClick={() => {
                              soundEngine.open()
                              onOpenProject?.(proj)
                            }}
                            className="w-full flex items-center justify-between p-3 rounded-xl bg-white/[0.05] border border-white/10 hover:border-[#FF5733] text-left transition-colors cursor-pointer"
                          >
                            <div>
                              <div className="text-xs font-bold text-[#F3F1EC]">{proj.name}</div>
                              <div className="text-[10px] font-mono-tech text-white/55">
                                {proj.subtitle}
                              </div>
                            </div>
                            <ArrowUpRight className="w-4 h-4 text-[#FF5733] shrink-0" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              <div className="pt-3 border-t border-white/10 text-[10px] font-mono-tech text-white/45">
                CREATIVE SYSTEM MAP · NO ARBITRARY SCORES
              </div>
            </div>
          </div>
        ) : (
          /* Clean 6-Category Matrix Grid View */
          <div className="border-t border-white/15">
            {visibleGroups.map((group, groupIndex) => (
              <motion.div
                key={group.id}
                layout
                initial={reduced ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: groupIndex * 0.04 }}
                className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-b border-white/15"
              >
                <div className="lg:col-span-4 space-y-2">
                  <div className="flex items-center gap-2.5 text-xs font-mono-tech">
                    <span className="text-[#FF5733]">{group.index}</span>
                    <span className="text-white/50 uppercase tracking-widest">{group.subtitle}</span>
                  </div>
                  <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F3F1EC]">
                    {group.title}
                  </h3>
                  <p className="text-sm text-white/60 leading-relaxed max-w-sm">
                    {group.description}
                  </p>
                </div>

                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
                  {group.items.map((skill, sIdx) => (
                    <button
                      key={skill.name}
                      type="button"
                      onClick={() => {
                        const found = CONSTELLATION_NODES.find(
                          (n) => n.name.toLowerCase() === skill.name.toLowerCase(),
                        )
                        if (found) {
                          setSelectedNodeId(found.id)
                          setViewMode('constellation')
                        }
                      }}
                      className="group/item text-left relative p-4 rounded-2xl bg-white/[0.04] border border-white/15 hover:bg-[#F3F1EC] hover:text-[#101010] hover:border-[#FF5733] hover:-translate-y-1 transition-all duration-300 flex items-center gap-3.5 cursor-pointer"
                    >
                      <div className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/10 group-hover/item:bg-[#101010] group-hover/item:border-[#101010] flex items-center justify-center shrink-0 text-[#F3F1EC] transition-colors">
                        <TechIcon iconKey={skill.iconKey} className="w-5 h-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display font-bold text-sm truncate">{skill.name}</span>
                          <span className="font-mono-tech text-[9px] text-white/35 group-hover/item:text-[#FF5733]">
                            0{sIdx + 1}
                          </span>
                        </div>
                        <div className="text-[11px] font-mono-tech text-white/55 group-hover/item:text-[#777777] truncate transition-colors">
                          {skill.level}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
