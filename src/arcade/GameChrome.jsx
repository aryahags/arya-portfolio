import { Pause, Play, RotateCcw, Trophy, Volume2, VolumeX, X } from 'lucide-react'
import { arcadeAudio } from './arcadeAudio'

export function GameChrome({
  game,
  phase, // 'start' | 'playing' | 'paused' | 'gameover' | 'won'
  score = 0,
  bestScore = 0,
  isNewBest = false,
  metrics = [],
  soundEnabled,
  onToggleSound,
  onStart,
  onPauseToggle,
  onRestart,
  onExit,
  summaryText = '',
  allowPause = true,
  children,
}) {
  const showOverlay = phase !== 'playing'

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-3">
      {/* Arcade Cabinet Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/15 bg-black/65 px-4 py-3 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <span
            className="rounded-md border px-2 py-0.5 font-mono-tech text-[10px] font-bold uppercase tracking-widest"
            style={{ borderColor: `${game.accent}66`, color: game.accent }}
          >
            {game.index}
          </span>
          <div>
            <h2 className="font-display text-base font-extrabold uppercase tracking-tight text-white sm:text-lg">
              {game.name}
            </h2>
            <div className="font-mono-tech text-[9px] uppercase tracking-widest text-white/45">
              {game.genre}
            </div>
          </div>
        </div>

        {/* Live Telemetry Metrics */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono-tech text-[10px] uppercase tracking-wider text-white">
            score <span className="ml-1 font-bold text-[#FF5733]">{score}</span>
          </div>
          <div className="hidden rounded-full border border-white/12 bg-white/[0.03] px-3 py-1 font-mono-tech text-[10px] uppercase tracking-wider text-white/70 sm:block">
            best <span className="ml-1 text-white">{Math.max(bestScore, score)}</span>
          </div>
          {metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-full border border-white/12 bg-white/[0.03] px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-wider text-white/70"
            >
              {m.label} <span className="ml-1 text-white">{m.value}</span>
            </div>
          ))}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute game audio' : 'Enable game audio'}
            aria-pressed={soundEnabled}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/75 transition-colors hover:border-[#FF5733] hover:text-[#FF5733] cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="h-3.5 w-3.5 text-[#FF5733]" /> : <VolumeX className="h-3.5 w-3.5" />}
          </button>

          {allowPause && (phase === 'playing' || phase === 'paused') && (
            <button
              type="button"
              onClick={() => {
                arcadeAudio.click()
                onPauseToggle?.()
              }}
              aria-label={phase === 'paused' ? 'Resume game' : 'Pause game'}
              className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 font-mono-tech text-[9px] uppercase tracking-wider text-white/80 hover:border-[#FF5733] cursor-pointer"
            >
              {phase === 'paused' ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
              <span className="hidden sm:inline">{phase === 'paused' ? 'resume' : 'pause'}</span>
            </button>
          )}

          {phase !== 'start' && (
            <button
              type="button"
              onClick={() => {
                arcadeAudio.click()
                onRestart?.()
              }}
              aria-label="Restart game"
              className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 font-mono-tech text-[9px] uppercase tracking-wider text-white/80 hover:border-[#FF5733] cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              <span className="hidden sm:inline">restart</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              arcadeAudio.click()
              onExit?.()
            }}
            aria-label="Exit to Arcade"
            className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/[0.06] px-3 py-1.5 font-mono-tech text-[9px] uppercase tracking-wider text-white hover:border-[#FF5733] hover:bg-[#FF5733] cursor-pointer"
          >
            <span>arcade</span>
            <X className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* Playfield Stage + State Overlays */}
      <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#07080C] p-3 sm:p-4">
        {children}

        {showOverlay && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#050507]/86 p-5 backdrop-blur-md">
            <div className="w-full max-w-md space-y-5 rounded-3xl border border-white/15 bg-[#0C0E14] p-6 text-center shadow-2xl">
              <div
                className="mx-auto inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono-tech text-[10px] uppercase tracking-widest"
                style={{ borderColor: `${game.accent}66`, color: game.accent }}
              >
                <span>
                  {phase === 'start'
                    ? `game ${game.index} // ready`
                    : phase === 'paused'
                      ? 'simulation paused'
                      : phase === 'won'
                        ? 'sequence complete'
                        : 'game over'}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-white sm:text-3xl">
                  {phase === 'start'
                    ? game.name
                    : phase === 'paused'
                      ? 'PAUSED'
                      : phase === 'won'
                        ? 'STAGE CLEARED'
                        : 'SIGNAL ENDED'}
                </h3>
                <p className="text-xs leading-relaxed text-white/65">
                  {phase === 'start' ? game.description : summaryText || game.description}
                </p>
              </div>

              {phase === 'start' ? (
                <div className="rounded-2xl border border-white/10 bg-black/45 p-3 text-left font-mono-tech text-[10px] leading-relaxed text-white/65">
                  <div className="text-[#FF5733]">CONTROLS</div>
                  <div className="mt-1">{game.controls}</div>
                  {bestScore > 0 && (
                    <div className="mt-2 border-t border-white/10 pt-2 text-white/80">
                      PERSONAL BEST: {bestScore} {game.scoreUnit}
                    </div>
                  )}
                </div>
              ) : (
                phase !== 'paused' && (
                  <div className="grid grid-cols-2 gap-2 rounded-2xl border border-white/10 bg-black/45 p-3 font-mono-tech">
                    <div>
                      <div className="text-[9px] uppercase text-white/45">score</div>
                      <div className="mt-0.5 text-xl font-bold text-white">{score}</div>
                    </div>
                    <div>
                      <div className="text-[9px] uppercase text-white/45">personal best</div>
                      <div className="mt-0.5 flex items-center justify-center gap-1 text-xl font-bold text-[#FF5733]">
                        {isNewBest && <Trophy className="h-4 w-4" />}
                        {Math.max(bestScore, score)}
                      </div>
                    </div>
                  </div>
                )
              )}

              <div className="flex flex-wrap items-center justify-center gap-2.5">
                {phase === 'start' && (
                  <button
                    type="button"
                    onClick={() => {
                      arcadeAudio.start()
                      onStart?.()
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-[#FF5733] px-6 py-3 font-mono-tech text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#F3F1EC] hover:text-[#101010] cursor-pointer"
                  >
                    <Play className="h-3.5 w-3.5" />
                    <span>start game</span>
                  </button>
                )}

                {phase === 'paused' && (
                  <button
                    type="button"
                    onClick={() => {
                      arcadeAudio.click()
                      onPauseToggle?.()
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-[#FF5733] px-6 py-3 font-mono-tech text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#F3F1EC] hover:text-[#101010] cursor-pointer"
                  >
                    <Play className="h-3.5 w-3.5" />
                    <span>resume</span>
                  </button>
                )}

                {(phase === 'gameover' || phase === 'won' || phase === 'paused') && (
                  <button
                    type="button"
                    onClick={() => {
                      arcadeAudio.start()
                      onRestart?.()
                    }}
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-5 py-3 font-mono-tech text-xs uppercase tracking-wider text-white transition-colors hover:border-[#FF5733] hover:text-[#FF5733] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>{phase === 'paused' ? 'restart' : 'play again'}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    arcadeAudio.click()
                    onExit?.()
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 font-mono-tech text-xs uppercase tracking-wider text-white/70 transition-colors hover:border-white hover:text-white cursor-pointer"
                >
                  <span>back to arcade</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
