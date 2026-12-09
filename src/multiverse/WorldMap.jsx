import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Compass, Gamepad2, Layers, Radio, Sparkles, Terminal } from 'lucide-react'
import { NULL_WORLD, WORLDS } from './multiverseData'
import { multiverseAudio } from './multiverseAudio'

const WORLD_ICONS = {
  compass: Compass,
  terminal: Terminal,
  layers: Layers,
  sparkles: Sparkles,
  radio: Radio,
}

const NODE_POSITIONS = [
  { x: 18, y: 34 },
  { x: 38, y: 20 },
  { x: 54, y: 46 },
  { x: 74, y: 24 },
  { x: 84, y: 60 },
]

export function WorldMap({
  activeView,
  visitedWorlds,
  recommendedWorldId,
  nullUnlocked,
  onSelectView,
  onUnlockNull,
  onEnterArcade,
}) {
  const [anomalyClicks, setAnomalyClicks] = useState(0)

  const handleAnomalyTap = () => {
    if (nullUnlocked) {
      multiverseAudio.anomaly()
      onSelectView('null')
      return
    }
    const next = anomalyClicks + 1
    multiverseAudio.select()
    if (next >= 3) {
      setAnomalyClicks(0)
      multiverseAudio.anomaly()
      onUnlockNull()
    } else {
      setAnomalyClicks(next)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#FF5733]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF5733]" />
            <span>ARYA® MULTIVERSE // SPATIAL ATLAS</span>
          </div>
          <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
            CHOOSE A DIMENSION<span className="text-[#FF5733]">.</span>
          </h2>
          <p className="max-w-2xl text-xs leading-relaxed text-white/60 sm:text-sm">
            Five interconnected digital environments built around verified work, systems, and
            experiments. Jump via the spatial atlas below or use the navigation rail above.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onEnterArcade && (
            <button
              type="button"
              onClick={onEnterArcade}
              className="inline-flex items-center gap-2 rounded-full border border-[#FF5733]/60 bg-[#FF5733]/15 px-4 py-2 font-mono-tech text-[10px] uppercase tracking-wider text-[#FF5733] transition-colors hover:bg-[#FF5733] hover:text-white cursor-pointer"
            >
              <Gamepad2 className="h-3.5 w-3.5" />
              <span>the arcade</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              multiverseAudio.transition()
              onSelectView('finale')
            }}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-4 py-2 font-mono-tech text-[10px] uppercase tracking-wider text-white/80 transition-colors hover:border-[#FF5733] hover:text-[#FF5733] cursor-pointer"
          >
            <span>infinite exit</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Spatial Constellation Map */}
      <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-black/55 p-4 backdrop-blur-md sm:p-6">
        <div className="relative h-[290px] w-full sm:h-[340px]">
          <svg
            aria-hidden="true"
            viewBox="0 0 100 80"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            {NODE_POSITIONS.slice(0, -1).map((pos, index) => {
              const next = NODE_POSITIONS[index + 1]
              return (
                <line
                  key={index}
                  x1={pos.x}
                  y1={pos.y}
                  x2={next.x}
                  y2={next.y}
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="0.3"
                  strokeDasharray="1.2 1.2"
                />
              )
            })}
            <circle
              cx="50"
              cy="40"
              r="28"
              fill="none"
              stroke="rgba(255,87,51,0.14)"
              strokeWidth="0.25"
            />
          </svg>

          {WORLDS.map((world, index) => {
            const pos = NODE_POSITIONS[index]
            const Icon = WORLD_ICONS[world.icon] || Compass
            const visited = visitedWorlds.includes(world.id)
            const current = activeView === world.id
            const recommended = recommendedWorldId === world.id && !current

            return (
              <motion.button
                key={world.id}
                type="button"
                onClick={() => {
                  multiverseAudio.transition()
                  onSelectView(world.id)
                }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
                style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                className={`group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5 text-center cursor-pointer`}
              >
                <span
                  className={`relative flex h-11 w-11 items-center justify-center rounded-2xl border backdrop-blur-md transition-all sm:h-12 sm:w-12 ${
                    current
                      ? 'border-[#FF5733] bg-[#FF5733] text-white shadow-[0_0_28px_rgba(255,87,51,0.6)]'
                      : visited
                        ? 'border-white/40 bg-white/10 text-white'
                        : 'border-white/20 bg-black/75 text-white/75 group-hover:border-[#FF5733]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {recommended && (
                    <span
                      title="Suggested next world"
                      className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[#38BDF8] shadow-[0_0_10px_#38BDF8]"
                    />
                  )}
                </span>
                <span className="rounded-full border border-white/10 bg-black/75 px-2 py-0.5 font-mono-tech text-[9px] uppercase tracking-wider text-white/85 whitespace-nowrap">
                  {world.index} · {world.name.replace('THE ', '')}
                </span>
              </motion.button>
            )
          })}

          {/* Subtle Anomaly Node for Secret Dimension NULL / 000 */}
          <button
            type="button"
            onClick={handleAnomalyTap}
            title={
              nullUnlocked
                ? 'Enter NULL / 000'
                : anomalyClicks > 0
                  ? `Uncharted signal [${anomalyClicks}/3]`
                  : 'Unindexed coordinate'
            }
            style={{ left: '14%', top: '76%' }}
            className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border px-2.5 py-1 font-mono-tech text-[9px] uppercase tracking-widest transition-all cursor-pointer ${
              nullUnlocked
                ? 'border-[#FF2D55] bg-[#FF2D55]/20 text-[#FF2D55] shadow-[0_0_20px_rgba(255,45,85,0.45)]'
                : 'border-white/10 bg-black/50 text-white/25 hover:border-[#FF2D55]/50 hover:text-[#FF2D55]'
            }`}
          >
            {nullUnlocked
              ? `${NULL_WORLD.name}`
              : anomalyClicks > 0
                ? `ERR::000 [${anomalyClicks}/3]`
                : '000 // ?'}
          </button>
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 font-mono-tech text-[10px] uppercase tracking-widest text-white/45">
          <span>
            explored: {visitedWorlds.length} / {WORLDS.length} dimensions
          </span>
          {recommendedWorldId && (
            <span className="text-[#38BDF8]">
              suggested next: {WORLDS.find((w) => w.id === recommendedWorldId)?.name}
            </span>
          )}
        </div>
      </div>

      {/* Conventional Card Grid Alternative */}
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {WORLDS.map((world) => {
          const Icon = WORLD_ICONS[world.icon] || Compass
          const visited = visitedWorlds.includes(world.id)
          const current = activeView === world.id
          return (
            <button
              key={world.id}
              type="button"
              onClick={() => {
                multiverseAudio.transition()
                onSelectView(world.id)
              }}
              className={`group flex flex-col justify-between rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                current
                  ? 'border-[#FF5733] bg-[#FF5733]/10'
                  : 'border-white/15 bg-white/[0.03] hover:border-white/35 hover:bg-white/[0.06]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className="font-mono-tech text-[10px] uppercase tracking-widest"
                    style={{ color: world.accent }}
                  >
                    WORLD {world.index}
                  </span>
                  <div className="flex items-center gap-2">
                    {visited && (
                      <span className="rounded-full border border-white/15 px-2 py-0.5 font-mono-tech text-[8px] uppercase tracking-wider text-white/55">
                        visited
                      </span>
                    )}
                    <Icon className="h-3.5 w-3.5 text-white/45 group-hover:text-white" />
                  </div>
                </div>
                <h3 className="mt-2 font-display text-lg font-extrabold tracking-tight text-white">
                  {world.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-white/55">{world.summary}</p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-2.5 font-mono-tech text-[9px] uppercase tracking-wider text-white/45">
                <span className="truncate">{world.hint}</span>
                <ArrowUpRight className="h-3 w-3 shrink-0 text-[#FF5733] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
