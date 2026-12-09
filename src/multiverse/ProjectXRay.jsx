import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Box, Code2, Eye, Layers, RefreshCw } from 'lucide-react'
import { XRAY_DATA } from './multiverseData'
import { multiverseAudio } from './multiverseAudio'
import { ProjectMockup } from '../components/ProjectMockups'

export function ProjectXRay({ project, onOpenCaseStudy, onLog }) {
  const data = XRAY_DATA[project.id]
  const [mode, setMode] = useState('normal')
  const [selectedLayerId, setSelectedLayerId] = useState(data?.layers[0]?.id)
  const [rotation, setRotation] = useState({ x: -8, y: -14 })
  const [isDragging, setIsDragging] = useState(false)
  const dragRef = useRef(null)

  if (!data) return null

  const selectedLayer = data.layers.find((layer) => layer.id === selectedLayerId) || data.layers[0]

  const handlePointerDown = (event) => {
    dragRef.current = { x: event.clientX, y: event.clientY, rx: rotation.x, ry: rotation.y }
    setIsDragging(true)
    event.currentTarget.setPointerCapture?.(event.pointerId)
  }

  const handlePointerMove = (event) => {
    if (!dragRef.current) return
    const dx = event.clientX - dragRef.current.x
    const dy = event.clientY - dragRef.current.y
    setRotation({
      x: Math.max(-32, Math.min(32, dragRef.current.rx - dy * 0.18)),
      y: Math.max(-52, Math.min(52, dragRef.current.ry + dx * 0.22)),
    })
  }

  const handlePointerUp = () => {
    dragRef.current = null
    setIsDragging(false)
  }

  const switchMode = (next) => {
    multiverseAudio.transition()
    setMode(next)
    onLog?.(next === 'xray' ? 'xray-open' : 'xray-close', project.id)
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] p-1">
          <button
            type="button"
            onClick={() => switchMode('normal')}
            aria-pressed={mode === 'normal'}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${
              mode === 'normal' ? 'bg-[#F3F1EC] text-[#101010]' : 'text-white/60 hover:text-white'
            }`}
          >
            <Eye className="h-3 w-3" />
            normal view
          </button>
          <button
            type="button"
            onClick={() => switchMode('xray')}
            aria-pressed={mode === 'xray'}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${
              mode === 'xray' ? 'bg-[#FF5733] text-white' : 'text-white/60 hover:text-white'
            }`}
          >
            <Box className="h-3 w-3" />
            x-ray view
          </button>
        </div>

        <button
          type="button"
          onClick={() => onOpenCaseStudy?.(project)}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-2 font-mono-tech text-[10px] uppercase tracking-wider text-white/80 transition-colors hover:border-[#FF5733] hover:text-[#FF5733] cursor-pointer"
        >
          full case study
          <ArrowUpRight className="h-3 w-3" />
        </button>
      </div>

      <AnimatePresence mode="wait">
        {mode === 'normal' ? (
          <motion.div
            key="normal"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28 }}
            className="space-y-3"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/15 bg-white/[0.04] p-2 sm:p-3">
              <ProjectMockup projectId={project.id} interactive />
            </div>
            <p className="font-mono-tech text-[10px] uppercase tracking-widest text-white/45">
              {data.tagline} — switch to X-ray to separate the machine.
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="xray"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28 }}
            className="grid gap-4 lg:grid-cols-12"
          >
            <div className="lg:col-span-7">
              <div
                role="group"
                aria-label={`${project.name} exploded architecture layers`}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className="relative h-[400px] w-full touch-none select-none overflow-hidden rounded-2xl border border-white/15 bg-[radial-gradient(circle_at_50%_40%,rgba(56,189,248,0.1),transparent_62%)] p-4 sm:h-[440px]"
                style={{ perspective: '1200px' }}
              >
                <div className="absolute left-4 top-4 z-10 flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-widest text-white/45">
                  <Layers className="h-3 w-3 text-[#FF5733]" />
                  {data.layers.length} layers · drag to rotate
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setRotation({ x: -8, y: -14 })
                    multiverseAudio.select()
                  }}
                  className="absolute right-4 top-4 z-10 inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/40 px-2.5 py-1 font-mono-tech text-[9px] uppercase tracking-wider text-white/55 transition-colors hover:text-white cursor-pointer"
                >
                  <RefreshCw className="h-2.5 w-2.5" />
                  reset
                </button>

                <div
                  className="relative mx-auto mt-14 h-[280px] w-full max-w-[430px]"
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
                    transition: isDragging ? 'none' : 'transform 220ms ease-out',
                  }}
                >
                  {/* Visual signal conduits connecting separated machine layers */}
                  <svg
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                    style={{ transform: 'translateZ(60px)' }}
                  >
                    <line
                      x1="12%"
                      y1="14%"
                      x2="12%"
                      y2="86%"
                      stroke="#FF5733"
                      strokeOpacity="0.38"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                    />
                    <line
                      x1="88%"
                      y1="14%"
                      x2="88%"
                      y2="86%"
                      stroke="#38BDF8"
                      strokeOpacity="0.32"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                    />
                  </svg>
                  {data.layers.map((layer, index) => {
                    const active = layer.id === selectedLayer.id
                    const offset = (index - (data.layers.length - 1) / 2) * 62
                    return (
                      <motion.button
                        key={layer.id}
                        type="button"
                        onClick={() => {
                          multiverseAudio.select()
                          setSelectedLayerId(layer.id)
                          onLog?.('xray-layer', project.id)
                        }}
                        aria-pressed={active}
                        className={`absolute left-0 right-0 top-1/2 rounded-xl border px-4 py-3 text-left backdrop-blur-md transition-colors cursor-pointer ${
                          active
                            ? 'border-[#FF5733] bg-[#11151C]/95 shadow-[0_0_34px_rgba(255,87,51,0.22)]'
                            : 'border-white/15 bg-[#0A0D12]/88 hover:border-white/35'
                        }`}
                        style={{
                          transform: `translateY(calc(-50% + ${offset}px)) translateZ(${index * 54}px)`,
                          transformStyle: 'preserve-3d',
                        }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05, duration: 0.3 }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono-tech text-[9px] uppercase tracking-widest text-[#FF5733]">
                            layer 0{index + 1} / {layer.kind}
                          </span>
                          <span className="font-mono-tech text-[9px] text-white/35">
                            {layer.items.length} nodes
                          </span>
                        </div>
                        <div className="mt-0.5 font-display text-sm font-bold text-white sm:text-base">
                          {layer.label}
                        </div>
                        <div className="truncate font-mono-tech text-[9px] text-white/40">
                          {layer.items[0]}
                        </div>
                      </motion.button>
                    )
                  })}
                </div>

                <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono-tech text-[9px] uppercase tracking-widest text-white/30">
                  <span>interface → logic → data</span>
                  <span>selected: {selectedLayer.kind}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedLayer.id}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  transition={{ duration: 0.24 }}
                  className="flex h-full flex-col rounded-2xl border border-white/15 bg-white/[0.04] p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#FF5733]">
                      {selectedLayer.kind} layer
                    </span>
                    <Code2 className="h-4 w-4 text-white/40" />
                  </div>
                  <h4 className="mt-1 font-display text-xl font-extrabold text-white">
                    {selectedLayer.label}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-white/55">{selectedLayer.note}</p>

                  <ul className="mt-4 space-y-2 border-t border-white/10 pt-3">
                    {selectedLayer.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-white/75">
                        <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-[#FF5733]" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto space-y-3 pt-4">
                    <div>
                      <div className="font-mono-tech text-[9px] uppercase tracking-widest text-white/40">
                        workflow
                      </div>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {data.workflow.map((step, index) => (
                          <span
                            key={step}
                            className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/[0.04] px-2 py-1 font-mono-tech text-[9px] text-white/65"
                          >
                            <span className="text-[#FF5733]">{index + 1}</span>
                            {step}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 border-t border-white/10 pt-3">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-white/12 px-2 py-0.5 font-mono-tech text-[9px] text-white/55"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
