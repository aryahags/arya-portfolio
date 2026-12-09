import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Compass, Gamepad2, Map, Volume2, VolumeX, X } from 'lucide-react'
import { useExperience } from '../context/experienceContextDef'
import { WorldMap } from './WorldMap'
import { WorldStage } from './WorldStage'
import {
  CodeWorld,
  CreationWorld,
  FutureWorld,
  InfiniteExit,
  NullWorld,
  OriginWorld,
  VoidWorld,
} from './WorldsContent'
import { multiverseAudio } from './multiverseAudio'
import { NULL_WORLD, WORLDS } from './multiverseData'

const ArcadeExperience = lazy(() =>
  import('../arcade/ArcadeExperience').then((m) => ({ default: m.ArcadeExperience })),
)

const WORLD_STAGE_MAP = {
  hub: 'hub',
  origin: 'origin',
  code: 'code',
  creation: 'creation',
  void: 'void',
  future: 'future',
  null: 'null',
  finale: 'finale',
}

export function MultiverseExperience({
  initialArcade = false,
  initialArcadeGame = null,
  onExit,
  onContactArya,
  onOpenCaseStudy,
}) {
  const { effectiveMotion } = useExperience()
  const scrollContainerRef = useRef(null)
  const keyBufferRef = useRef('')

  const [activeView, setActiveView] = useState('hub')
  const [arcadeOpen, setArcadeOpen] = useState(Boolean(initialArcade))
  const [arcadeGameId, setArcadeGameId] = useState(initialArcadeGame)
  const [visitedWorlds, setVisitedWorlds] = useState([])
  const [worldScores, setWorldScores] = useState({
    origin: 0,
    code: 0,
    creation: 0,
    void: 0,
    future: 0,
  })
  const [interactions, setInteractions] = useState(0)
  const [nullUnlocked, setNullUnlocked] = useState(false)
  const [soundOn, setSoundOn] = useState(false)
  const [volume, setVolume] = useState(0.32)
  const [scrollRatio, setScrollRatio] = useState(0)

  const navigateTo = useCallback((nextView) => {
    setActiveView(nextView)
    if (WORLDS.some((w) => w.id === nextView)) {
      setVisitedWorlds((prev) => (prev.includes(nextView) ? prev : [...prev, nextView]))
      setWorldScores((prev) => ({ ...prev, [nextView]: (prev[nextView] || 0) + 1 }))
    }
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'auto' })
    }
    setScrollRatio(0)
  }, [])

  const logEvent = useCallback(
    (kind) => {
      setInteractions((count) => count + 1)
      setWorldScores((prev) => {
        if (!WORLDS.some((w) => w.id === activeView)) return prev
        const boost = kind?.startsWith('xray') ? 2 : 1
        return { ...prev, [activeView]: (prev[activeView] || 0) + boost }
      })
    },
    [activeView],
  )

  const unlockNull = useCallback(() => {
    setNullUnlocked(true)
    navigateTo('null')
  }, [navigateTo])

  const openArcade = useCallback((gameId = null) => {
    multiverseAudio.portal()
    setArcadeGameId(typeof gameId === 'string' ? gameId : null)
    setArcadeOpen(true)
  }, [])

  // Personalized exploration recommendation based purely on local session choices
  const { dominantWorld, recommendedWorldId } = useMemo(() => {
    const entries = Object.entries(worldScores)
    entries.sort((a, b) => b[1] - a[1])
    const top = entries[0]?.[1] > 0 ? entries[0][0] : 'creation'

    const unvisited = WORLDS.find((w) => !visitedWorlds.includes(w.id))
    let suggested = unvisited?.id || 'future'
    if (activeView === 'code' && !visitedWorlds.includes('creation')) suggested = 'creation'
    if (activeView === 'creation' && !visitedWorlds.includes('void')) suggested = 'void'
    if (activeView === 'origin' && !visitedWorlds.includes('code')) suggested = 'code'

    return { dominantWorld: top, recommendedWorldId: suggested }
  }, [worldScores, visitedWorlds, activeView])

  useEffect(() => {
    return () => {
      multiverseAudio.dispose()
    }
  }, [])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (arcadeOpen) return
      if (event.key === 'Escape') {
        event.preventDefault()
        if (activeView !== 'hub') {
          multiverseAudio.transition()
          navigateTo('hub')
        } else {
          onExit()
        }
        return
      }
      const tag = event.target?.tagName?.toLowerCase()
      if (tag === 'input' || tag === 'textarea' || event.metaKey || event.ctrlKey) return
      if (event.key.length === 1) {
        const next = (keyBufferRef.current + event.key.toLowerCase()).slice(-6)
        keyBufferRef.current = next
        if (next.endsWith('000') || next.endsWith('null')) {
          keyBufferRef.current = ''
          multiverseAudio.anomaly()
          unlockNull()
        } else if (next.endsWith('echo') || next.endsWith('008')) {
          keyBufferRef.current = ''
          openArcade('unknown-game')
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeView, arcadeOpen, navigateTo, onExit, openArcade, unlockNull])

  const toggleAudio = () => {
    const next = !soundOn
    setSoundOn(next)
    multiverseAudio.setEnabled(next)
    if (next) {
      multiverseAudio.setVolume(volume)
      multiverseAudio.select()
    }
  }

  const handleVolumeChange = (event) => {
    const nextVol = Number(event.target.value)
    setVolume(nextVol)
    multiverseAudio.setVolume(nextVol)
  }

  const handleScroll = (event) => {
    const el = event.currentTarget
    const max = el.scrollHeight - el.clientHeight
    setScrollRatio(max > 0 ? el.scrollTop / max : 0)
  }

  const activeWorldMeta =
    WORLDS.find((w) => w.id === activeView) ||
    (activeView === 'null' ? NULL_WORLD : null)

  const progressPct = Math.round((visitedWorlds.length / WORLDS.length) * 100)

  return (
    <motion.div
      initial={effectiveMotion === 'off' ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={effectiveMotion === 'off' ? undefined : { opacity: 0 }}
      transition={{ duration: 0.35 }}
      role="dialog"
      aria-modal="true"
      aria-label="ARYA Multiverse Digital Environment"
      className="fixed inset-0 z-[70] flex flex-col bg-[#050507] text-[#F3F1EC]"
    >
      {/* Procedural 3D Infinite Dark Space */}
      <WorldStage world={WORLD_STAGE_MAP[activeView] || 'hub'} />

      {/* Subtle atmospheric vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,transparent_25%,rgba(5,5,7,0.72)_100%)]"
      />

      {/* Top Multiverse Navigation HUD */}
      <header className="relative z-20 border-b border-white/12 bg-[#050507]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-10">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                multiverseAudio.transition()
                navigateTo('hub')
              }}
              className="inline-flex items-center gap-2 font-display text-base font-extrabold tracking-tight text-white hover:text-[#FF5733] cursor-pointer"
            >
              <Compass className="h-4 w-4 text-[#FF5733]" />
              <span>ARYA® MULTIVERSE</span>
            </button>

            <span className="hidden h-4 w-px bg-white/15 sm:inline-block" />

            <span className="hidden font-mono-tech text-[10px] uppercase tracking-widest text-white/60 sm:inline-block">
              {activeWorldMeta
                ? `${activeWorldMeta.index} // ${activeWorldMeta.name}`
                : activeView === 'finale'
                  ? 'FINAL // THE INFINITE EXIT'
                  : 'ATLAS // 05 DIMENSIONS'}
            </span>
          </div>

          {/* Conventional Accessible World Switcher */}
          <nav
            aria-label="Multiverse Worlds"
            className="order-3 flex w-full items-center gap-1 overflow-x-auto pb-1 lg:order-2 lg:w-auto lg:pb-0"
          >
            <button
              type="button"
              onClick={() => {
                multiverseAudio.select()
                navigateTo('hub')
              }}
              aria-current={activeView === 'hub' ? 'page' : undefined}
              className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 font-mono-tech text-[9px] uppercase tracking-wider transition-colors cursor-pointer ${
                activeView === 'hub'
                  ? 'border-[#FF5733] bg-[#FF5733] text-white'
                  : 'border-white/15 text-white/60 hover:border-white/40 hover:text-white'
              }`}
            >
              <Map className="h-2.5 w-2.5" />
              atlas
            </button>

            {WORLDS.map((world) => {
              const active = activeView === world.id
              const visited = visitedWorlds.includes(world.id)
              return (
                <button
                  key={world.id}
                  type="button"
                  onClick={() => {
                    multiverseAudio.transition()
                    navigateTo(world.id)
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`shrink-0 rounded-full border px-2.5 py-1 font-mono-tech text-[9px] uppercase tracking-wider transition-colors cursor-pointer ${
                    active
                      ? 'border-[#FF5733] bg-[#FF5733] text-white'
                      : visited
                        ? 'border-white/30 bg-white/[0.06] text-white/85 hover:border-[#FF5733]'
                        : 'border-white/15 text-white/55 hover:border-white/40 hover:text-white'
                  }`}
                >
                  {world.index} {world.name.replace('THE ', '')}
                </button>
              )
            })}
          </nav>

          {/* Audio, Progress & Exit Controls */}
          <div className="order-2 flex items-center gap-2 lg:order-3">
            <span className="hidden items-center gap-1.5 rounded-full border border-white/12 px-2.5 py-1 font-mono-tech text-[9px] uppercase tracking-widest text-white/55 xl:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5733]" />
              {progressPct}% explored
            </span>

            <div className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-1">
              <button
                type="button"
                onClick={toggleAudio}
                aria-pressed={soundOn}
                aria-label={soundOn ? 'Mute multiverse audio' : 'Enable multiverse audio'}
                title={soundOn ? 'Mute ambient sound' : 'Enable ambient sound (off by default)'}
                className="inline-flex items-center gap-1 font-mono-tech text-[9px] uppercase tracking-wider text-white/75 hover:text-[#FF5733] cursor-pointer"
              >
                {soundOn ? (
                  <Volume2 className="h-3 w-3 text-[#FF5733]" />
                ) : (
                  <VolumeX className="h-3 w-3 text-white/45" />
                )}
                <span className="hidden sm:inline">{soundOn ? 'on' : 'muted'}</span>
              </button>

              {soundOn && (
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={volume}
                  onChange={handleVolumeChange}
                  aria-label="Multiverse audio volume"
                  className="w-14 accent-[#FF5733]"
                />
              )}
            </div>

            <button
              type="button"
              onClick={() => openArcade(null)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#FF5733]/50 bg-[#FF5733]/15 px-3 py-1.5 font-mono-tech text-[9px] uppercase tracking-wider text-[#FF5733] transition-colors hover:bg-[#FF5733] hover:text-white cursor-pointer"
            >
              <Gamepad2 className="h-3 w-3" />
              <span>the arcade</span>
            </button>

            <button
              type="button"
              onClick={onExit}
              aria-label="Exit Multiverse and return to portfolio"
              className="inline-flex items-center gap-2 rounded-full border border-[#F3F1EC] bg-[#F3F1EC] px-4 py-2 font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#101010] shadow-[0_0_24px_rgba(243,241,236,0.22)] transition-all hover:border-[#FF5733] hover:bg-[#FF5733] hover:text-white hover:shadow-[0_0_28px_rgba(255,87,51,0.45)] cursor-pointer sm:text-[11px]"
            >
              <X className="h-3.5 w-3.5 stroke-[2.5]" />
              <span>exit</span>
              <span className="hidden opacity-60 sm:inline">[ESC]</span>
            </button>
          </div>
        </div>
      </header>

      {/* Scrollable World Viewport */}
      <div
        ref={scrollContainerRef}
        onScroll={handleScroll}
        className="relative z-10 flex-1 overflow-y-auto px-4 py-7 sm:px-6 lg:px-10"
      >
        <div className="mx-auto max-w-6xl pb-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={effectiveMotion === 'off' ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={effectiveMotion === 'off' ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              {activeView === 'hub' && (
                <WorldMap
                  activeView={activeView}
                  visitedWorlds={visitedWorlds}
                  recommendedWorldId={recommendedWorldId}
                  nullUnlocked={nullUnlocked}
                  onSelectView={navigateTo}
                  onUnlockNull={unlockNull}
                  onEnterArcade={() => openArcade(null)}
                />
              )}
              {activeView === 'origin' && (
                <OriginWorld onLog={logEvent} onNavigate={navigateTo} />
              )}
              {activeView === 'code' && (
                <CodeWorld onLog={logEvent} onNavigate={navigateTo} />
              )}
              {activeView === 'creation' && (
                <CreationWorld
                  onOpenCaseStudy={onOpenCaseStudy}
                  onLog={logEvent}
                  onNavigate={navigateTo}
                />
              )}
              {activeView === 'void' && (
                <VoidWorld scrollRatio={scrollRatio} onLog={logEvent} onNavigate={navigateTo} />
              )}
              {activeView === 'future' && (
                <FutureWorld onLog={logEvent} onNavigate={navigateTo} />
              )}
              {activeView === 'null' && (
                <NullWorld
                  onNavigate={navigateTo}
                  onEnterUnknownGame={() => openArcade('unknown-game')}
                />
              )}
              {activeView === 'finale' && (
                <InfiniteExit
                  visitedWorlds={visitedWorlds}
                  interactions={interactions}
                  dominantWorld={dominantWorld}
                  nullUnlocked={nullUnlocked}
                  onReturnToPortfolio={onExit}
                  onContactArya={onContactArya}
                  onBackToAtlas={() => navigateTo('hub')}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Persistent Quick-Exit Pill (Bottom-Left) */}
      <button
        type="button"
        onClick={onExit}
        aria-label="Return to normal portfolio"
        className="group fixed bottom-4 left-4 z-20 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#101010]/90 px-4 py-2 font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#F3F1EC] shadow-lg backdrop-blur-md transition-all hover:border-[#FF5733] hover:bg-[#FF5733] hover:text-white cursor-pointer"
      >
        <X className="h-3.5 w-3.5 text-[#FF5733] group-hover:text-white" />
        <span>exit to portfolio</span>
      </button>

      {/* Floating Mini-Map (Desktop) */}
      <aside
        aria-label="Multiverse Mini-Map"
        className="pointer-events-auto fixed bottom-4 right-4 z-20 hidden items-center gap-1.5 rounded-full border border-white/15 bg-black/75 px-3 py-1.5 backdrop-blur-md md:flex"
      >
        <span className="mr-1 font-mono-tech text-[8px] uppercase tracking-widest text-white/40">
          map
        </span>
        {WORLDS.map((world) => {
          const active = activeView === world.id
          const visited = visitedWorlds.includes(world.id)
          return (
            <button
              key={world.id}
              type="button"
              title={`${world.index} ${world.name}`}
              aria-label={`Jump to ${world.name}`}
              onClick={() => {
                multiverseAudio.transition()
                navigateTo(world.id)
              }}
              className={`h-2.5 w-2.5 rounded-full border transition-all cursor-pointer ${
                active
                  ? 'scale-125 border-[#FF5733] bg-[#FF5733] shadow-[0_0_10px_#FF5733]'
                  : visited
                    ? 'border-white/50 bg-white/40 hover:border-[#FF5733]'
                    : 'border-white/25 bg-transparent hover:border-white'
              }`}
            />
          )
        })}
        <span className="ml-1 font-mono-tech text-[8px] uppercase text-white/45">
          {visitedWorlds.length}/{WORLDS.length}
        </span>
      </aside>

      <AnimatePresence>
        {arcadeOpen && (
          <Suspense fallback={null}>
            <ArcadeExperience
              initialGameId={arcadeGameId}
              onReturnToMultiverse={() => {
                setArcadeOpen(false)
                setArcadeGameId(null)
              }}
            />
          </Suspense>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
