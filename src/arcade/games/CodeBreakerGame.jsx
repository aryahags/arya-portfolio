import { useCallback, useEffect, useState } from 'react'
import { ArrowDown, ArrowUp, CheckCircle2, HelpCircle, Timer } from 'lucide-react'
import { GameChrome } from '../GameChrome'
import { arcadeAudio } from '../arcadeAudio'

const STAGES = [
  {
    id: 'seq-auth',
    type: 'sequence',
    title: 'Stage 01 // Protected Route Pipeline',
    prompt: 'Order the authentication steps from incoming request to dashboard render.',
    blocks: [
      'Verify user role (owner / admin)',
      'Render protected dashboard UI',
      'Read active session token',
      'Redirect to login if token missing',
    ],
    solution: [
      'Read active session token',
      'Redirect to login if token missing',
      'Verify user role (owner / admin)',
      'Render protected dashboard UI',
    ],
    hint: 'Check session existence before checking role permissions, and only render UI last.',
    explanation:
      'Auth guards always validate session presence first, enforce authorization role checks second, and render protected views only after both succeed.',
  },
  {
    id: 'pat-fib',
    type: 'choice',
    title: 'Stage 02 // Pattern Deduction',
    prompt: 'Given output sequence: 2, 6, 14, 30, 62, ? — what is the next integer?',
    options: ['94', '124', '126', '128'],
    answer: '126',
    hint: 'Compare each step difference: +4, +8, +16, +32...',
    explanation:
      'Each step doubles the previous increment (or equivalently: next = current * 2 + 2). 62 * 2 + 2 = 126.',
  },
  {
    id: 'cond-margin',
    type: 'choice',
    title: 'Stage 03 // Conditional Gate',
    prompt:
      'In JavaScript: const a = true, b = false, c = true. What does (!b && (a || !c)) evaluate to?',
    options: ['true', 'false', 'undefined', 'Throws TypeError'],
    answer: 'true',
    hint: '!b is true, and (a || !c) evaluates to true because a is true.',
    explanation:
      'Since b is false, !b is true. Inside the parentheses, (true || false) is true. true && true evaluates to true.',
  },
  {
    id: 'seq-sql',
    type: 'sequence',
    title: 'Stage 04 // SQL Execution Order',
    prompt: 'Order these SQL clauses in logical query evaluation order (not written syntax order).',
    blocks: [
      'SELECT unit_name, margin',
      'WHERE status = "available"',
      'FROM motorcycle_units',
      'ORDER BY margin DESC',
    ],
    solution: [
      'FROM motorcycle_units',
      'WHERE status = "available"',
      'SELECT unit_name, margin',
      'ORDER BY margin DESC',
    ],
    hint: 'A database must locate the table and filter rows before projecting columns or sorting output.',
    explanation:
      'Even though SELECT is written first in SQL, engines logically execute FROM -> WHERE -> SELECT -> ORDER BY.',
  },
  {
    id: 'pat-complexity',
    type: 'choice',
    title: 'Stage 05 // Algorithm Trace',
    prompt:
      'Binary search looks up an item in a sorted array of 1,024 elements. At most how many comparisons are needed?',
    options: ['10 or 11', '64', '512', '1024'],
    answer: '10 or 11',
    hint: '2^10 = 1024. Binary search halves the search space every step.',
    explanation:
      'Binary search runs in O(log2 n) time. Halving 1,024 items takes log2(1024) = 10 steps (11 including final boundary check).',
  },
]

function shuffledCopy(list) {
  const copy = [...list]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  if (copy.every((item, idx) => item === list[idx])) {
    copy.reverse()
  }
  return copy
}

export default function CodeBreakerGame({
  game,
  bestScore,
  soundEnabled,
  onToggleSound,
  onStartRun,
  onCompleteRun,
  onExit,
}) {
  const [phase, setPhase] = useState('start')
  const [stageIndex, setStageIndex] = useState(0)
  const [sequence, setSequence] = useState(() => shuffledCopy(STAGES[0].solution))
  const [selectedChoice, setSelectedChoice] = useState(null)
  const [showHint, setShowHint] = useState(false)
  const [solvedFeedback, setSolvedFeedback] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [score, setScore] = useState(0)
  const [timerOn, setTimerOn] = useState(false)
  const [seconds, setSeconds] = useState(0)
  const [isNewBest, setIsNewBest] = useState(false)

  const stage = STAGES[stageIndex]

  useEffect(() => {
    if (phase !== 'playing' || !timerOn || solvedFeedback) return undefined
    const t = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(t)
  }, [phase, timerOn, solvedFeedback])

  const loadStage = useCallback((idx) => {
    const next = STAGES[idx]
    setStageIndex(idx)
    setSequence(next.type === 'sequence' ? shuffledCopy(next.solution) : [])
    setSelectedChoice(null)
    setShowHint(false)
    setSolvedFeedback(false)
    setErrorMsg('')
  }, [])

  const startGame = useCallback(() => {
    setScore(0)
    setSeconds(0)
    setIsNewBest(false)
    loadStage(0)
    setPhase('playing')
    onStartRun?.()
  }, [loadStage, onStartRun])

  const togglePause = useCallback(() => {
    setPhase((p) => (p === 'playing' ? 'paused' : p === 'paused' ? 'playing' : p))
  }, [])

  const moveBlock = (index, dir) => {
    const target = index + dir
    if (target < 0 || target >= sequence.length || solvedFeedback) return
    arcadeAudio.click()
    const next = [...sequence]
    ;[next[index], next[target]] = [next[target], next[index]]
    setSequence(next)
    setErrorMsg('')
  }

  const submitAnswer = () => {
    if (solvedFeedback) return
    const correct =
      stage.type === 'sequence'
        ? sequence.every((line, idx) => line === stage.solution[idx])
        : selectedChoice === stage.answer

    if (!correct) {
      arcadeAudio.hit()
      setErrorMsg('Sequence or branch mismatch — inspect the hint and try again.')
      return
    }

    arcadeAudio.score()
    const stagePoints = showHint ? 120 : 200
    setScore((prev) => prev + stagePoints)
    setSolvedFeedback(true)
    setErrorMsg('')
  }

  const nextStage = () => {
    arcadeAudio.click()
    if (stageIndex + 1 >= STAGES.length) {
      const timeBonus = timerOn ? Math.max(0, 150 - seconds) : 0
      const finalScore = score + timeBonus
      setScore(finalScore)
      const res = onCompleteRun?.({
        score: finalScore,
        completed: true,
        extraAchievements: ['logic_master'],
      })
      setIsNewBest(Boolean(res?.isNewBest))
      setPhase('won')
      arcadeAudio.achievement()
    } else {
      loadStage(stageIndex + 1)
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
        { label: 'stage', value: `${stageIndex + 1}/${STAGES.length}` },
        ...(timerOn ? [{ label: 'time', value: `${seconds}s` }] : []),
      ]}
      soundEnabled={soundEnabled}
      onToggleSound={onToggleSound}
      onStart={startGame}
      onPauseToggle={togglePause}
      onRestart={startGame}
      onExit={onExit}
      summaryText="Completed all five programming logic stages."
    >
      <div className="space-y-4 p-2 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#38BDF8]">
              {stage.title}
            </div>
            <p className="mt-1 text-sm font-medium text-white">{stage.prompt}</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                arcadeAudio.click()
                setTimerOn((t) => !t)
              }}
              aria-pressed={timerOn}
              className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 font-mono-tech text-[9px] uppercase tracking-wider cursor-pointer ${
                timerOn ? 'border-[#38BDF8] text-[#38BDF8]' : 'border-white/15 text-white/55'
              }`}
            >
              <Timer className="h-3 w-3" />
              timer {timerOn ? 'on' : 'off'}
            </button>
            <button
              type="button"
              onClick={() => {
                arcadeAudio.click()
                setShowHint(true)
              }}
              className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1 font-mono-tech text-[9px] uppercase tracking-wider text-white/70 hover:border-[#FFB057] hover:text-[#FFB057] cursor-pointer"
            >
              <HelpCircle className="h-3 w-3" />
              hint
            </button>
          </div>
        </div>

        {showHint && (
          <div className="rounded-xl border border-[#FFB057]/40 bg-[#FFB057]/10 px-4 py-2.5 text-xs text-[#FFB057]">
            HINT: {stage.hint}
          </div>
        )}

        {stage.type === 'sequence' ? (
          <div className="space-y-2">
            {sequence.map((line, index) => (
              <div
                key={line}
                className="flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono-tech text-xs text-[#38BDF8]">0{index + 1}</span>
                  <span className="font-mono-tech text-xs text-white sm:text-sm">{line}</span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label={`Move ${line} up`}
                    disabled={index === 0 || solvedFeedback}
                    onClick={() => moveBlock(index, -1)}
                    className="rounded-lg border border-white/15 p-1.5 text-white/70 hover:border-[#38BDF8] disabled:opacity-25 cursor-pointer"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Move ${line} down`}
                    disabled={index === sequence.length - 1 || solvedFeedback}
                    onClick={() => moveBlock(index, 1)}
                    className="rounded-lg border border-white/15 p-1.5 text-white/70 hover:border-[#38BDF8] disabled:opacity-25 cursor-pointer"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid gap-2 sm:grid-cols-2">
            {stage.options.map((opt) => {
              const active = selectedChoice === opt
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={solvedFeedback}
                  onClick={() => {
                    arcadeAudio.click()
                    setSelectedChoice(opt)
                    setErrorMsg('')
                  }}
                  aria-pressed={active}
                  className={`rounded-xl border px-4 py-3.5 text-left font-mono-tech text-xs transition-colors cursor-pointer sm:text-sm ${
                    active
                      ? 'border-[#38BDF8] bg-[#38BDF8]/15 text-white'
                      : 'border-white/15 bg-white/[0.03] text-white/75 hover:border-white/40'
                  }`}
                >
                  {opt}
                </button>
              )
            })}
          </div>
        )}

        {errorMsg && (
          <div className="rounded-xl border border-[#FF5733]/40 bg-[#FF5733]/10 px-4 py-2 font-mono-tech text-xs text-[#FF5733]">
            {errorMsg}
          </div>
        )}

        {solvedFeedback ? (
          <div className="space-y-3 rounded-2xl border border-[#38BDF8]/40 bg-[#38BDF8]/10 p-4">
            <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-[#38BDF8]">
              <CheckCircle2 className="h-4 w-4" />
              <span>verified logic</span>
            </div>
            <p className="text-xs leading-relaxed text-white/80">{stage.explanation}</p>
            <button
              type="button"
              onClick={nextStage}
              className="rounded-full bg-[#38BDF8] px-5 py-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#050507] hover:bg-white cursor-pointer"
            >
              {stageIndex + 1 >= STAGES.length ? 'finish stages' : 'next stage'}
            </button>
          </div>
        ) : (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={submitAnswer}
              className="rounded-full bg-[#FF5733] px-6 py-2.5 font-mono-tech text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#F3F1EC] hover:text-[#101010] cursor-pointer"
            >
              verify solution
            </button>
          </div>
        )}
      </div>
    </GameChrome>
  )
}
