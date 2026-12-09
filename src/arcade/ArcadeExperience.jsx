import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Award,
  Clock,
  Gamepad2,
  Play,
  Radio,
  RotateCcw,
  Sparkles,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { useExperience } from '../context/experienceContextDef'
import { GameCover } from './GameCover'
import { arcadeAudio } from './arcadeAudio'
import { ARCADE_GAMES, UNKNOWN_GAME } from './arcadeData'
import {
  ACHIEVEMENTS,
  loadArcadeProgress,
  markUnknownDiscovered,
  recordGameResult,
  recordGameStart,
  setArcadeSoundPref,
  unlockAchievement,
} from './arcadeStore'

const LAZY_GAMES = {
  'neon-runner': lazy(() => import('./games/NeonRunnerGame')),
  'code-breaker': lazy(() => import('./games/CodeBreakerGame')),
  'pixel-invaders': lazy(() => import('./games/PixelInvadersGame')),
  'memory-matrix': lazy(() => import('./games/MemoryMatrixGame')),
  'gravity-shift': lazy(() => import('./games/GravityShiftGame')),
  'terminal-challenge': lazy(() => import('./games/TerminalChallengeGame')),
  'particle-painter': lazy(() => import('./games/ParticlePainterGame')),
  'unknown-game': lazy(() => import('./games/UnknownGame')),
}

export function ArcadeExperience({ initialGameId = null, onReturnToMultiverse }) {
  const { effectiveMotion } = useExperience()
  const [progress, setProgress] = useState(() => {
    const base = loadArcadeProgress()
    return initialGameId === 'unknown-game' ? markUnknownDiscovered(base).state : base
  })
  const [activeGameId, setActiveGameId] = useState(initialGameId)
  const [tab, setTab] = useState('games') // 'games' | 'achievements' | 'records'
  const [ambientOn, setAmbientOn] = useState(false)
  const [toast, setToast] = useState(null)
  const keyBufRef = useRef('')

  useEffect(() => {
    arcadeAudio.setEnabled(progress.soundEnabled)
    return () => arcadeAudio.dispose()
  }, [progress.soundEnabled])

  const showAchievementToast = useCallback((items) => {
    if (!items?.length) return
    const latest = items[items.length - 1]
    setToast(latest)
    arcadeAudio.achievement()
    setTimeout(() => {
      setToast((curr) => (curr?.id === latest.id ? null : curr))
    }, 3400)
  }, [])

  // Secret keyboard buffer inside Arcade ("echo" or "008")
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        if (activeGameId) {
          arcadeAudio.click()
          setActiveGameId(null)
        } else {
          onReturnToMultiverse?.()
        }
        return
      }
      const tag = e.target?.tagName?.toLowerCase()
      if (tag === 'input' || tag === 'textarea' || e.metaKey || e.ctrlKey) return
      if (e.key.length === 1) {
        const next = (keyBufRef.current + e.key.toLowerCase()).slice(-8)
        keyBufRef.current = next
        if (next.endsWith('echo') || next.endsWith('008')) {
          keyBufRef.current = ''
          setProgress((prev) => {
            const res = markUnknownDiscovered(prev)
            if (res.unlocked) showAchievementToast([res.unlocked])
            return res.state
          })
          setActiveGameId('unknown-game')
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeGameId, onReturnToMultiverse, showAchievementToast])

  const toggleSound = () => {
    const next = !progress.soundEnabled
    arcadeAudio.setEnabled(next)
    if (next) arcadeAudio.click()
    setProgress((prev) => setArcadeSoundPref(prev, next))
  }

  const toggleAmbient = () => {
    const next = !ambientOn
    setAmbientOn(next)
    arcadeAudio.setAmbient(next)
  }

  const handleStartRun = useCallback(
    (gameId) => {
      setProgress((prev) => {
        const res = recordGameStart(prev, gameId)
        if (res.newlyUnlocked.length) showAchievementToast(res.newlyUnlocked)
        return res.state
      })
    },
    [showAchievementToast],
  )

  const handleCompleteRun = useCallback(
    (gameId, payload) => {
      let resultMeta = { isNewBest: false }
      setProgress((prev) => {
        const res = recordGameResult(prev, { gameId, ...payload })
        resultMeta = { isNewBest: res.isNewBest, prevBest: res.prevBest }
        if (res.newlyUnlocked.length) showAchievementToast(res.newlyUnlocked)
        return res.state
      })
      return resultMeta
    },
    [showAchievementToast],
  )

  const handleUnlockAchievement = useCallback(
    (id) => {
      setProgress((prev) => {
        const res = unlockAchievement(prev, id)
        if (res.unlocked) showAchievementToast([res.unlocked])
        return res.state
      })
    },
    [showAchievementToast],
  )

  const visibleGames = progress.unknownDiscovered
    ? [...ARCADE_GAMES, UNKNOWN_GAME]
    : ARCADE_GAMES
  const allCatalog = [...ARCADE_GAMES, UNKNOWN_GAME]
  const activeGameMeta = allCatalog.find((g) => g.id === activeGameId) || null
  const ActiveGameComponent = activeGameId ? LAZY_GAMES[activeGameId] : null

  return (
    <motion.div
      initial={effectiveMotion === 'off' ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={effectiveMotion === 'off' ? undefined : { opacity: 0 }}
      transition={{ duration: 0.28 }}
      role="dialog"
      aria-modal="true"
      aria-label="ARYA Arcade Interactive Gaming Dimension"
      className="fixed inset-0 z-[75] flex flex-col bg-[#050507] text-[#F3F1EC]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 swiss-grid-dark opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(255,87,51,0.16),transparent_45%),radial-gradient(circle_at_85%_80%,rgba(56,189,248,0.12),transparent_48%)]"
      />

      {/* Top Arcade Bar */}
      <header className="relative z-20 border-b border-white/12 bg-[#050507]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-10">
          <div className="flex items-center gap-3">
            <motion.span
              animate={effectiveMotion === 'off' ? undefined : { rotate: [0, 8, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#FF5733]/50 bg-[#FF5733]/15 text-[#FF5733]"
            >
              <Gamepad2 className="h-4 w-4" />
            </motion.span>
            <div>
              <div className="font-display text-base font-extrabold tracking-tight text-white">
                ARYA<span className="text-[#FF5733]">®</span> ARCADE
              </div>
              <div className="font-mono-tech text-[9px] uppercase tracking-[0.22em] text-white/45">
                interactive gaming dimension
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={progress.soundEnabled}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 font-mono-tech text-[9px] uppercase tracking-wider text-white/80 hover:border-[#FF5733] cursor-pointer"
            >
              {progress.soundEnabled ? (
                <Volume2 className="h-3 w-3 text-[#FF5733]" />
              ) : (
                <VolumeX className="h-3 w-3 text-white/45" />
              )}
              <span>{progress.soundEnabled ? 'sfx on' : 'sfx off'}</span>
            </button>

            {progress.soundEnabled && (
              <button
                type="button"
                onClick={toggleAmbient}
                aria-pressed={ambientOn}
                className={`inline-flex items-center gap-1 rounded-full border px-3 py-1.5 font-mono-tech text-[9px] uppercase tracking-wider cursor-pointer ${
                  ambientOn ? 'border-[#38BDF8] text-[#38BDF8]' : 'border-white/15 text-white/55'
                }`}
              >
                <Radio className="h-3 w-3" />
                <span>ambient</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                arcadeAudio.click()
                if (activeGameId) setActiveGameId(null)
                else onReturnToMultiverse?.()
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#F3F1EC] bg-[#F3F1EC] px-4 py-2 font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#101010] shadow-[0_0_20px_rgba(243,241,236,0.2)] transition-colors hover:border-[#FF5733] hover:bg-[#FF5733] hover:text-white cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              <span>{activeGameId ? 'all games' : 'return to multiverse'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Achievement Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="fixed right-4 top-20 z-[85] flex items-center gap-3 rounded-2xl border border-[#FFB057]/50 bg-[#0D1017]/95 px-4 py-3 shadow-2xl backdrop-blur-md"
          >
            <Award className="h-5 w-5 text-[#FFB057]" />
            <div>
              <div className="font-mono-tech text-[9px] uppercase tracking-widest text-[#FFB057]">
                achievement unlocked
              </div>
              <div className="font-display text-sm font-bold text-white">{toast.title}</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scrollable Arcade Body */}
      <div className="relative z-10 flex-1 overflow-y-auto px-4 py-6 sm:px-6 lg:px-10">
        {activeGameId && ActiveGameComponent && activeGameMeta ? (
          <Suspense
            fallback={
              <div className="flex h-72 items-center justify-center font-mono-tech text-xs uppercase tracking-widest text-white/55">
                loading {activeGameMeta.name} engine...
              </div>
            }
          >
            <ActiveGameComponent
              game={activeGameMeta}
              bestScore={progress.bestScores[activeGameMeta.id] || 0}
              soundEnabled={progress.soundEnabled}
              onToggleSound={toggleSound}
              onStartRun={() => handleStartRun(activeGameMeta.id)}
              onCompleteRun={(payload) => handleCompleteRun(activeGameMeta.id, payload)}
              onUnlockAchievement={handleUnlockAchievement}
              onExit={() => setActiveGameId(null)}
            />
          </Suspense>
        ) : (
          <div className="mx-auto max-w-6xl space-y-7 pb-12">
            {/* Hero Banner + Player Statistics */}
            <div className="grid gap-5 rounded-3xl border border-white/15 bg-black/55 p-5 backdrop-blur-md lg:grid-cols-12 sm:p-7">
              <div className="space-y-3 lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#FF5733]/40 bg-[#FF5733]/10 px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#FF5733]">
                  <Sparkles className="h-3 w-3" />
                  <span>the arcade // 07 playable systems</span>
                </div>
                <h1 className="font-display text-3xl font-extrabold uppercase tracking-[-0.04em] leading-[0.9] text-white sm:text-5xl">
                  ARYA<span className="text-[#FF5733]">®</span> ARCADE
                </h1>
                <p className="max-w-xl text-xs leading-relaxed text-white/65 sm:text-sm">
                  Experimental mini-games, logic puzzles, physics chambers, and generative toys built
                  directly inside the Multiverse. All scores and badges are saved locally in your
                  browser.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 lg:col-span-5">
                <div className="rounded-2xl border border-white/12 bg-white/[0.03] p-3.5">
                  <div className="font-mono-tech text-[9px] uppercase tracking-widest text-white/45">
                    games played
                  </div>
                  <div className="mt-1 font-display text-2xl font-extrabold text-white">
                    {progress.gamesPlayed}
                  </div>
                </div>
                <div className="rounded-2xl border border-white/12 bg-white/[0.03] p-3.5">
                  <div className="font-mono-tech text-[9px] uppercase tracking-widest text-white/45">
                    completed
                  </div>
                  <div className="mt-1 font-display text-2xl font-extrabold text-[#38BDF8]">
                    {progress.completedIds.length}
                  </div>
                </div>
                <div className="rounded-2xl border border-white/12 bg-white/[0.03] p-3.5">
                  <div className="font-mono-tech text-[9px] uppercase tracking-widest text-white/45">
                    achievements
                  </div>
                  <div className="mt-1 font-display text-2xl font-extrabold text-[#FFB057]">
                    {progress.unlockedAchievements.length}/{ACHIEVEMENTS.length}
                  </div>
                </div>
                <div className="rounded-2xl border border-white/12 bg-white/[0.03] p-3.5">
                  <div className="font-mono-tech text-[9px] uppercase tracking-widest text-white/45">
                    personal bests
                  </div>
                  <div className="mt-1 font-display text-2xl font-extrabold text-[#FF5733]">
                    {Object.keys(progress.bestScores).length}
                  </div>
                </div>
              </div>
            </div>

            {/* Section Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex rounded-full border border-white/15 bg-white/[0.04] p-1">
                {[
                  { id: 'games', label: 'games' },
                  { id: 'achievements', label: 'achievements' },
                  { id: 'records', label: 'local records' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      arcadeAudio.click()
                      setTab(item.id)
                    }}
                    aria-pressed={tab === item.id}
                    className={`rounded-full px-4 py-1.5 font-mono-tech text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${
                      tab === item.id
                        ? 'bg-[#FF5733] text-white'
                        : 'text-white/60 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <span className="font-mono-tech text-[9px] uppercase tracking-widest text-white/40">
                localStorage persistence · no account required
              </span>
            </div>

            {tab === 'games' && (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {visibleGames.map((game) => {
                  const best = progress.bestScores[game.id]
                  const done = progress.completedIds.includes(game.id)
                  return (
                    <div
                      key={game.id}
                      className="group flex flex-col justify-between rounded-3xl border border-white/15 bg-white/[0.03] p-4 transition-colors hover:border-white/35"
                    >
                      <div className="space-y-3">
                        <GameCover gameId={game.id} accent={game.accent} />

                        <div className="flex items-center justify-between">
                          <span
                            className="font-mono-tech text-[10px] uppercase tracking-widest"
                            style={{ color: game.accent }}
                          >
                            {game.index} · {game.genre}
                          </span>
                          {done && (
                            <span className="rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-2 py-0.5 font-mono-tech text-[8px] uppercase text-[#38BDF8]">
                              cleared
                            </span>
                          )}
                        </div>

                        <div>
                          <h2 className="font-display text-xl font-extrabold uppercase tracking-tight text-white">
                            {game.name}
                          </h2>
                          <p className="mt-1 text-xs leading-relaxed text-white/60">
                            {game.description}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 space-y-3 border-t border-white/10 pt-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[9px] uppercase tracking-wider text-white/50">
                          <span>difficulty: {game.difficulty}</span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-2.5 w-2.5" />
                            {game.playtime}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono-tech text-[10px] text-white/75">
                            {typeof best === 'number' ? `BEST: ${best} ${game.scoreUnit}` : 'NO RECORD YET'}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              arcadeAudio.start()
                              setActiveGameId(game.id)
                            }}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5733] px-4 py-2 font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#F3F1EC] hover:text-[#101010] cursor-pointer"
                          >
                            <Play className="h-3 w-3" />
                            <span>play</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}

            {tab === 'achievements' && (
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {ACHIEVEMENTS.map((ach) => {
                  const unlocked = progress.unlockedAchievements.includes(ach.id)
                  return (
                    <div
                      key={ach.id}
                      className={`rounded-2xl border p-4 transition-colors ${
                        unlocked
                          ? 'border-[#FFB057]/50 bg-[#FFB057]/10'
                          : 'border-white/12 bg-white/[0.02] opacity-60'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className="font-mono-tech text-[10px] font-bold uppercase tracking-widest"
                          style={{ color: unlocked ? ach.accent : 'rgba(255,255,255,0.4)' }}
                        >
                          BADGE {ach.badge}
                        </span>
                        <Award
                          className="h-4 w-4"
                          style={{ color: unlocked ? ach.accent : 'rgba(255,255,255,0.25)' }}
                        />
                      </div>
                      <h3 className="mt-2 font-display text-base font-extrabold text-white">
                        {ach.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-white/60">{ach.description}</p>
                      <div className="mt-3 font-mono-tech text-[9px] uppercase tracking-widest text-white/45">
                        {unlocked ? 'unlocked' : 'locked'}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}

            {tab === 'records' && (
              <div className="grid gap-5 lg:grid-cols-12">
                <div className="space-y-3 rounded-2xl border border-white/15 bg-white/[0.03] p-5 lg:col-span-7">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-widest text-[#FF5733]">
                      <Trophy className="h-3.5 w-3.5" />
                      <span>local personal bests</span>
                    </div>
                    <span className="font-mono-tech text-[9px] uppercase text-white/40">
                      local device only
                    </span>
                  </div>

                  <div className="space-y-2">
                    {visibleGames.map((game) => {
                      const best = progress.bestScores[game.id]
                      const prev = progress.previousBests[game.id]
                      return (
                        <div
                          key={game.id}
                          className="flex items-center justify-between rounded-xl border border-white/10 bg-black/40 px-4 py-2.5 font-mono-tech text-xs"
                        >
                          <span className="text-white/85">
                            {game.index} · {game.name}
                          </span>
                          <div className="flex items-center gap-3">
                            {typeof prev === 'number' && (
                              <span className="text-[10px] text-white/40">prev: {prev}</span>
                            )}
                            <span className="font-bold text-[#FF5733]">
                              {typeof best === 'number' ? `${best} ${game.scoreUnit}` : '—'}
                            </span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                <div className="space-y-3 rounded-2xl border border-white/15 bg-white/[0.03] p-5 lg:col-span-5">
                  <div className="border-b border-white/10 pb-3 font-mono-tech text-[10px] uppercase tracking-widest text-[#38BDF8]">
                    recent local sessions
                  </div>
                  {progress.history.length === 0 ? (
                    <p className="py-6 text-xs text-white/45">
                      No local runs recorded yet. Launch any game to start logging personal scores.
                    </p>
                  ) : (
                    <ul className="space-y-2 max-h-72 overflow-y-auto">
                      {progress.history.slice(0, 12).map((entry, idx) => {
                        const g = allCatalog.find((x) => x.id === entry.gameId)
                        return (
                          <li
                            key={`${entry.at}-${idx}`}
                            className="flex items-center justify-between rounded-xl border border-white/10 bg-black/40 px-3 py-2 font-mono-tech text-[10px]"
                          >
                            <span className="text-white/80">{g ? g.name : entry.gameId}</span>
                            <span className="text-[#38BDF8]">{entry.score}</span>
                          </li>
                        )
                      })}
                    </ul>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </motion.div>
  )
}
