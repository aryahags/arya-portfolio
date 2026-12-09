import { useCallback, useEffect, useRef, useState } from 'react'
import { GameChrome } from '../GameChrome'
import { arcadeAudio } from '../arcadeAudio'

const DIFFICULTIES = [
  { id: 'easy', label: '3×3 EASY', size: 3, speedMs: 460 },
  { id: 'normal', label: '4×4 NORMAL', size: 4, speedMs: 360 },
  { id: 'hard', label: '5×5 HARD', size: 5, speedMs: 280 },
]

const TONES = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25]

export default function MemoryMatrixGame({
  game,
  bestScore,
  soundEnabled,
  onToggleSound,
  onStartRun,
  onCompleteRun,
  onExit,
}) {
  const [phase, setPhase] = useState('start')
  const [difficultyId, setDifficultyId] = useState('normal')
  const [level, setLevel] = useState(1)
  const [score, setScore] = useState(0)
  const [combo, setCombo] = useState(0)
  const [sequence, setSequence] = useState([])
  const [inputIndex, setInputIndex] = useState(0)
  const [litTile, setLitTile] = useState(-1)
  const [playingBack, setPlayingBack] = useState(false)
  const [isNewBest, setIsNewBest] = useState(false)

  const timersRef = useRef([])
  const diff = DIFFICULTIES.find((d) => d.id === difficultyId) || DIFFICULTIES[1]
  const totalTiles = diff.size * diff.size

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => clearTimeout(id))
    timersRef.current = []
  }, [])

  useEffect(() => clearTimers, [clearTimers])

  const playSequence = useCallback(
    (seq, speedMs) => {
      clearTimers()
      setPlayingBack(true)
      setLitTile(-1)
      seq.forEach((tile, idx) => {
        const onId = setTimeout(() => {
          setLitTile(tile)
          arcadeAudio.tone({ freq: TONES[tile % TONES.length], duration: 0.14, gain: 0.06 })
        }, idx * (speedMs + 120) + 260)
        const offId = setTimeout(() => {
          setLitTile(-1)
          if (idx === seq.length - 1) setPlayingBack(false)
        }, idx * (speedMs + 120) + 260 + speedMs)
        timersRef.current.push(onId, offId)
      })
    },
    [clearTimers],
  )

  const startRun = useCallback(
    (selectedDiff = diff) => {
      clearTimers()
      const firstTile = Math.floor(Math.random() * (selectedDiff.size * selectedDiff.size))
      const seq = [firstTile]
      setScore(0)
      setCombo(0)
      setLevel(1)
      setSequence(seq)
      setInputIndex(0)
      setIsNewBest(false)
      setPhase('playing')
      onStartRun?.()
      playSequence(seq, selectedDiff.speedMs)
    },
    [clearTimers, diff, onStartRun, playSequence],
  )

  const togglePause = useCallback(() => {
    setPhase((p) => (p === 'playing' ? 'paused' : p === 'paused' ? 'playing' : p))
  }, [])

  const handleTileClick = (tileIndex) => {
    if (phase !== 'playing' || playingBack) return

    setLitTile(tileIndex)
    setTimeout(() => setLitTile((curr) => (curr === tileIndex ? -1 : curr)), 180)

    const expected = sequence[inputIndex]
    if (tileIndex !== expected) {
      arcadeAudio.gameOver()
      const res = onCompleteRun?.({ score, completed: level >= 5 })
      setIsNewBest(Boolean(res?.isNewBest))
      setPhase('gameover')
      return
    }

    arcadeAudio.tone({ freq: TONES[tileIndex % TONES.length], duration: 0.11, gain: 0.06 })
    const nextInput = inputIndex + 1
    const nextCombo = combo + 1
    setCombo(nextCombo)
    setScore((prev) => prev + 25 + nextCombo * 5)

    if (nextInput >= sequence.length) {
      const nextLevel = level + 1
      setLevel(nextLevel)
      setInputIndex(0)
      const nextTile = Math.floor(Math.random() * totalTiles)
      const nextSeq = [...sequence, nextTile]
      setSequence(nextSeq)
      arcadeAudio.score()
      const id = setTimeout(() => playSequence(nextSeq, diff.speedMs), 380)
      timersRef.current.push(id)
    } else {
      setInputIndex(nextInput)
    }
  }

  return (
    <GameChrome
      game={game}
      phase={phase}
      score={score}
      bestScore={bestScore}
      isNewBest={isNewBest}
      metrics={[
        { label: 'level', value: level },
        { label: 'combo', value: `x${combo}` },
      ]}
      soundEnabled={soundEnabled}
      onToggleSound={onToggleSound}
      onStart={() => startRun(diff)}
      onPauseToggle={togglePause}
      onRestart={() => startRun(diff)}
      onExit={onExit}
      summaryText={`Memorized ${level} matrix sequences with a ${combo} combo streak.`}
    >
      <div className="space-y-4 p-2 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#FFB057]">
            {playingBack ? 'observe sequence...' : `repeat sequence (${inputIndex}/${sequence.length})`}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {DIFFICULTIES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  arcadeAudio.click()
                  setDifficultyId(item.id)
                  if (phase === 'playing') startRun(item)
                }}
                aria-pressed={difficultyId === item.id}
                className={`rounded-full border px-2.5 py-1 font-mono-tech text-[9px] uppercase tracking-wider cursor-pointer ${
                  difficultyId === item.id
                    ? 'border-[#FFB057] bg-[#FFB057] text-[#050507]'
                    : 'border-white/15 text-white/60 hover:border-white/40'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div
          className="mx-auto grid max-w-sm gap-2.5"
          style={{ gridTemplateColumns: `repeat(${diff.size}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: totalTiles }).map((_, idx) => {
            const lit = litTile === idx
            return (
              <button
                key={idx}
                type="button"
                disabled={playingBack}
                onClick={() => handleTileClick(idx)}
                aria-label={`Matrix tile ${idx + 1}`}
                className={`aspect-square rounded-2xl border transition-all duration-150 cursor-pointer ${
                  lit
                    ? 'scale-95 border-[#FFB057] bg-[#FFB057] shadow-[0_0_28px_rgba(255,176,87,0.75)]'
                    : 'border-white/15 bg-white/[0.04] hover:border-white/40'
                }`}
              />
            )
          })}
        </div>
      </div>
    </GameChrome>
  )
}
