import { useEffect, useRef, useState } from 'react'
import { Box, Eye, RefreshCw, Sun } from 'lucide-react'
import { useExperience } from '../context/experienceContextDef'
import { multiverseAudio } from './multiverseAudio'

const MATERIALS = [
  { id: 'concrete', label: 'CONCRETE', fill: 'rgba(150,150,158,0.22)', edge: 'rgba(255,255,255,0.28)' },
  { id: 'glass', label: 'GLASS', fill: 'rgba(56,189,248,0.14)', edge: 'rgba(56,189,248,0.5)' },
  { id: 'chrome', label: 'CHROME', fill: 'rgba(243,241,236,0.16)', edge: 'rgba(243,241,236,0.55)' },
  { id: 'signal', label: 'SIGNAL', fill: 'rgba(255,87,51,0.16)', edge: 'rgba(255,87,51,0.55)' },
]

export function ArchitectureLab({ onLog }) {
  const { effectiveMotion } = useExperience()
  const [width, setWidth] = useState(4.2)
  const [depth, setDepth] = useState(3.2)
  const [height, setHeight] = useState(2.6)
  const [layers, setLayers] = useState(4)
  const [material, setMaterial] = useState('concrete')
  const [lights, setLights] = useState(true)
  const [reveal, setReveal] = useState(false)
  const [autoRotate, setAutoRotate] = useState(true)
  const [angle, setAngle] = useState({ x: 58, z: -36 })
  const [isDragging, setIsDragging] = useState(false)
  const dragRef = useRef(null)
  const frameRef = useRef(0)
  const lastRef = useRef(0)

  useEffect(() => {
    if (!autoRotate || effectiveMotion === 'off') {
      cancelAnimationFrame(frameRef.current)
      return undefined
    }
    const tick = (now) => {
      frameRef.current = requestAnimationFrame(tick)
      if (document.hidden) return
      if (now - lastRef.current < 40) return
      lastRef.current = now
      setAngle((prev) => ({ ...prev, z: prev.z + (dragRef.current ? 0 : 0.16) }))
    }
    frameRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameRef.current)
  }, [autoRotate, effectiveMotion])

  const activeMaterial = MATERIALS.find((item) => item.id === material) || MATERIALS[0]
  const spacing = 18 + height * 14
  const totalHeight = (layers - 1) * spacing

  const onPointerDown = (event) => {
    dragRef.current = { x: event.clientX, y: event.clientY, ax: angle.x, az: angle.z }
    setIsDragging(true)
    event.currentTarget.setPointerCapture?.(event.pointerId)
  }
  const onPointerMove = (event) => {
    if (!dragRef.current) return
    const dx = event.clientX - dragRef.current.x
    const dy = event.clientY - dragRef.current.y
    setAngle({
      x: Math.max(20, Math.min(78, dragRef.current.ax - dy * 0.3)),
      z: dragRef.current.az + dx * 0.35,
    })
  }
  const onPointerUp = () => {
    dragRef.current = null
    setIsDragging(false)
  }

  const applyPreset = (preset) => {
    multiverseAudio.select()
    onLog?.('lab')
    if (preset === 'iso') setAngle({ x: 58, z: -36 })
    else if (preset === 'elevation') setAngle({ x: 78, z: 0 })
    else if (preset === 'plan') setAngle({ x: 20, z: 0 })
    else if (preset === 'exploded') {
      setHeight(4.2)
      setReveal(true)
      setAngle({ x: 64, z: -24 })
    }
  }

  const reset = () => {
    multiverseAudio.select()
    setWidth(4.2)
    setDepth(3.2)
    setHeight(2.6)
    setLayers(4)
    setMaterial('concrete')
    setLights(true)
    setReveal(false)
    setAngle({ x: 58, z: -36 })
  }

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <div
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          className="relative h-[360px] touch-none select-none overflow-hidden rounded-2xl border border-white/15 bg-[radial-gradient(circle_at_50%_30%,rgba(255,87,51,0.12),transparent_60%)] sm:h-[420px]"
          style={{ perspective: '1400px' }}
        >
          <div className="absolute left-4 top-4 z-10 flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-widest text-white/45">
            <Box className="h-3 w-3 text-[#FF5733]" />
            procedural structure · drag to orbit
          </div>

          {lights && (
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF5733]/15 blur-3xl" />
          )}

          <div
            className="absolute left-1/2 top-1/2"
            style={{
              transformStyle: 'preserve-3d',
              transform: `translate(-50%, -50%) rotateX(${angle.x}deg) rotateZ(${angle.z}deg)`,
              transition: isDragging ? 'none' : 'transform 120ms linear',
            }}
          >
            {Array.from({ length: layers }).map((_, index) => {
              const offset = index * spacing - totalHeight / 2
              return (
                <div
                  key={index}
                  className="absolute"
                  style={{
                    width: `${width * 62}px`,
                    height: `${depth * 62}px`,
                    marginLeft: `-${(width * 62) / 2}px`,
                    marginTop: `-${(depth * 62) / 2}px`,
                    transform: `translateZ(${offset}px)`,
                    transformStyle: 'preserve-3d',
                    background: activeMaterial.fill,
                    border: `1px solid ${activeMaterial.edge}`,
                    boxShadow: lights
                      ? `0 0 26px ${activeMaterial.edge}, inset 0 0 22px rgba(0,0,0,0.35)`
                      : 'inset 0 0 12px rgba(0,0,0,0.4)',
                    backdropFilter: 'blur(2px)',
                  }}
                >
                  <span
                    className="absolute left-2 top-1.5 font-mono-tech text-[8px] uppercase tracking-widest"
                    style={{ color: activeMaterial.edge }}
                  >
                    {index === 0 ? 'ideas' : index === layers - 1 ? 'software' : 'structure'}
                  </span>
                  <span
                    className="absolute bottom-1.5 right-2 font-mono-tech text-[8px]"
                    style={{ color: 'rgba(255,255,255,0.35)' }}
                  >
                    0{index + 1}
                  </span>
                </div>
              )
            })}

            {reveal && (
              <div
                className="absolute rounded-md bg-gradient-to-t from-[#FF5733]/70 to-[#38BDF8]/50 shadow-[0_0_40px_rgba(255,87,51,0.55)]"
                style={{
                  width: '58px',
                  height: '58px',
                  marginLeft: '-29px',
                  marginTop: '-29px',
                  transform: `translateZ(0px) rotateZ(0deg)`,
                }}
              />
            )}

            {/* Structural corner columns connecting strata */}
            {[
              [-1, -1],
              [1, -1],
              [-1, 1],
              [1, 1],
            ].map(([sx, sy], colIdx) => (
              <div
                key={colIdx}
                aria-hidden="true"
                className="pointer-events-none absolute"
                style={{
                  width: '1px',
                  height: `${Math.max(40, totalHeight)}px`,
                  left: `${(sx * width * 62) / 2}px`,
                  top: `${(sy * depth * 62) / 2}px`,
                  background: `linear-gradient(to bottom, transparent, ${activeMaterial.edge}, transparent)`,
                  transform: `translate(-50%, -50%) rotateX(90deg)`,
                  opacity: lights ? 0.65 : 0.3,
                }}
              />
            ))}
          </div>

          <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono-tech text-[9px] uppercase tracking-widest text-white/30">
            <span>{layers} strata · {material}</span>
            <span>{Math.round(width * 10)} × {Math.round(depth * 10)} × {Math.round(height * 10)}</span>
          </div>
        </div>
      </div>

      <div className="space-y-4 lg:col-span-5">
        <div className="rounded-2xl border border-white/15 bg-white/[0.04] p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#FF5733]">
              structure controls
            </span>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1 rounded-full border border-white/15 px-2 py-1 font-mono-tech text-[9px] uppercase tracking-wider text-white/55 hover:text-white cursor-pointer"
            >
              <RefreshCw className="h-2.5 w-2.5" />
              reset
            </button>
          </div>

          <div className="mt-4 space-y-3">
            {[
              { label: 'width', value: width, min: 2, max: 6, step: 0.1, set: setWidth },
              { label: 'depth', value: depth, min: 2, max: 6, step: 0.1, set: setDepth },
              { label: 'height', value: height, min: 1.2, max: 4.4, step: 0.1, set: setHeight },
            ].map((control) => (
              <label key={control.label} className="block space-y-1">
                <span className="flex items-center justify-between font-mono-tech text-[9px] uppercase tracking-widest text-white/50">
                  {control.label}
                  <span className="text-white/80">{control.value.toFixed(1)}</span>
                </span>
                <input
                  type="range"
                  min={control.min}
                  max={control.max}
                  step={control.step}
                  value={control.value}
                  onChange={(event) => {
                    control.set(Number(event.target.value))
                    onLog?.('lab')
                  }}
                  aria-label={`Structure ${control.label}`}
                  className="w-full accent-[#FF5733]"
                />
              </label>
            ))}

            <label className="block space-y-1">
              <span className="flex items-center justify-between font-mono-tech text-[9px] uppercase tracking-widest text-white/50">
                strata
                <span className="text-white/80">{layers}</span>
              </span>
              <input
                type="range"
                min="2"
                max="7"
                step="1"
                value={layers}
                onChange={(event) => {
                  setLayers(Number(event.target.value))
                  onLog?.('lab')
                }}
                aria-label="Number of strata"
                className="w-full accent-[#FF5733]"
              />
            </label>
          </div>

          <div className="mt-4 space-y-2">
            <div className="font-mono-tech text-[9px] uppercase tracking-widest text-white/45">
              material
            </div>
            <div className="flex flex-wrap gap-1.5">
              {MATERIALS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setMaterial(item.id)
                    multiverseAudio.select()
                  }}
                  aria-pressed={material === item.id}
                  className={`rounded-full border px-2.5 py-1 font-mono-tech text-[9px] uppercase tracking-wider transition-colors cursor-pointer ${
                    material === item.id
                      ? 'border-[#FF5733] bg-[#FF5733] text-white'
                      : 'border-white/15 text-white/55 hover:border-white/40'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setLights((value) => !value)
                onLog?.('lab')
              }}
              aria-pressed={lights}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono-tech text-[9px] uppercase tracking-wider cursor-pointer ${
                lights
                  ? 'border-[#FF5733]/60 text-[#FF5733]'
                  : 'border-white/15 text-white/50'
              }`}
            >
              <Sun className="h-3 w-3" />
              lighting {lights ? 'on' : 'off'}
            </button>
            <button
              type="button"
              onClick={() => {
                setReveal((value) => !value)
                multiverseAudio.select()
                onLog?.('lab')
              }}
              aria-pressed={reveal}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono-tech text-[9px] uppercase tracking-wider cursor-pointer ${
                reveal ? 'border-[#38BDF8] text-[#38BDF8]' : 'border-white/15 text-white/50'
              }`}
            >
              <Eye className="h-3 w-3" />
              core {reveal ? 'revealed' : 'hidden'}
            </button>
            <button
              type="button"
              onClick={() => setAutoRotate((value) => !value)}
              aria-pressed={autoRotate}
              className={`rounded-full border px-3 py-1.5 font-mono-tech text-[9px] uppercase tracking-wider cursor-pointer ${
                autoRotate ? 'border-white/40 text-white' : 'border-white/15 text-white/50'
              }`}
            >
              orbit {autoRotate ? 'on' : 'off'}
            </button>
          </div>

          <div className="mt-4 space-y-2 border-t border-white/10 pt-3">
            <div className="font-mono-tech text-[9px] uppercase tracking-widest text-white/45">
              perspectives
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'iso', label: 'ISOMETRIC' },
                { id: 'elevation', label: 'ELEVATION' },
                { id: 'plan', label: 'TOP PLAN' },
                { id: 'exploded', label: 'EXPLODED' },
              ].map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyPreset(preset.id)}
                  className="rounded-full border border-white/15 px-2.5 py-1 font-mono-tech text-[9px] uppercase tracking-wider text-white/65 transition-colors hover:border-[#38BDF8] hover:text-[#38BDF8] cursor-pointer"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="px-1 font-mono-tech text-[10px] leading-relaxed text-white/40">
          A conceptual structure, not a building simulator: stacked strata represent how ideas become
          design decisions, and design decisions become software architecture.
        </p>
      </div>
    </div>
  )
}
