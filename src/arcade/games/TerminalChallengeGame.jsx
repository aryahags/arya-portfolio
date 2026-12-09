import { useCallback, useEffect, useRef, useState } from 'react'
import { Terminal } from 'lucide-react'
import { GameChrome } from '../GameChrome'
import { arcadeAudio } from '../arcadeAudio'

// Fictional safe developer puzzles — no real OS commands or code execution.
const CHALLENGES = [
  {
    id: 'auth_gate',
    code: 'NODE 01 // AUTH_GATE',
    brief: 'A protected dealership route leaks owner revenue to unauthenticated guests.',
    inspectLog:
      'Route handler reads `session?.role` but defaults `role = "owner"` when session is null.',
    analyzeLog:
      'Static check: fallback string `"owner"` bypasses the guest denial check on line 14.',
    clue: 'What keyword should replace `"owner"` when no session exists? (4 letters)',
    answers: ['null', 'none', 'guest'],
    explanation:
      'Defaulting unauthenticated sessions to `null` (or explicit `guest`) guarantees protected routes fail closed rather than granting elevated privileges.',
  },
  {
    id: 'cache_drift',
    code: 'NODE 02 // CACHE_DRIFT',
    brief: 'Users still see yesterday’s mosque donation total after a new donation is logged.',
    inspectLog:
      'Mutation writes cleanly to MySQL `infaq_ledger`, yet `GET /api/summary` returns stale JSON.',
    analyzeLog:
      'Header shows `Cache-Control: max-age=86400` with no cache invalidation trigger after INSERT.',
    clue: 'Name the cache action needed immediately after a donation write (10 letters: i_________).',
    answers: ['invalidate', 'invalidation', 'purge', 'revalidate'],
    explanation:
      'Cached read models must be invalidated or revalidated whenever underlying ledger mutations commit.',
  },
  {
    id: 'schema_lock',
    code: 'NODE 03 // SCHEMA_LOCK',
    brief: 'Searching 40,000 motorcycle records by plate number causes full table scans.',
    inspectLog:
      'Query plan: `SEQ SCAN on units WHERE plate_number = $1` — 680ms per lookup.',
    analyzeLog:
      'Table has primary key on `id`, but `plate_number` has no lookup structure attached.',
    clue: 'What database structure speeds up equality lookups on `plate_number`? (5 letters)',
    answers: ['index', 'btree', 'b-tree'],
    explanation:
      'Adding a database index on `plate_number` lets PostgreSQL/MySQL locate rows in O(log n) instead of scanning every row.',
  },
  {
    id: 'signal_loop',
    code: 'NODE 04 // SIGNAL_LOOP',
    brief: 'A WebGL showcase drains battery and leaks memory when visitors switch routes.',
    inspectLog:
      'Mount log: `requestAnimationFrame` continues firing after component unmount.',
    analyzeLog:
      'Cleanup hook omits `cancelAnimationFrame` and `renderer.dispose()`.',
    clue: 'What React hook return function releases animation loops & GPU buffers? (7 letters)',
    answers: ['cleanup', 'dispose', 'unmount'],
    explanation:
      'Returning a cleanup function from `useEffect` cancels RAF loops, removes listeners, and disposes WebGL geometries/materials.',
  },
]

export default function TerminalChallengeGame({
  game,
  bestScore,
  soundEnabled,
  onToggleSound,
  onStartRun,
  onCompleteRun,
  onExit,
}) {
  const [phase, setPhase] = useState('start')
  const [stageIdx, setStageIdx] = useState(0)
  const [score, setScore] = useState(0)
  const [clueUsed, setClueUsed] = useState(false)
  const [solved, setSolved] = useState(false)
  const [input, setInput] = useState('')
  const [logs, setLogs] = useState([])
  const [isNewBest, setIsNewBest] = useState(false)

  const scrollRef = useRef(null)
  const challenge = CHALLENGES[stageIdx]

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [logs])

  const pushLog = useCallback((kind, text) => {
    setLogs((prev) => [...prev, { id: `${Date.now()}-${Math.random()}`, kind, text }])
  }, [])

  const bootStage = useCallback((idx) => {
    const item = CHALLENGES[idx]
    setStageIdx(idx)
    setClueUsed(false)
    setSolved(false)
    setLogs([
      { id: 'sys-1', kind: 'sys', text: `${item.code} // DIAGNOSTIC SESSION OPEN` },
      { id: 'sys-2', kind: 'sys', text: `BRIEF: ${item.brief}` },
      {
        id: 'sys-3',
        kind: 'hint',
        text: 'Commands: help · inspect · analyze · clue · solve <answer> · execute',
      },
    ])
  }, [])

  const startGame = useCallback(() => {
    setScore(0)
    setIsNewBest(false)
    bootStage(0)
    setPhase('playing')
    onStartRun?.()
  }, [bootStage, onStartRun])

  const togglePause = useCallback(() => {
    setPhase((p) => (p === 'playing' ? 'paused' : p === 'paused' ? 'playing' : p))
  }, [])

  const advanceStage = useCallback(() => {
    if (stageIdx + 1 >= CHALLENGES.length) {
      const res = onCompleteRun?.({
        score,
        completed: true,
        extraAchievements: ['terminal_solver'],
      })
      setIsNewBest(Boolean(res?.isNewBest))
      setPhase('won')
      arcadeAudio.achievement()
    } else {
      bootStage(stageIdx + 1)
    }
  }, [bootStage, onCompleteRun, score, stageIdx])

  const runCmd = (raw) => {
    const trimmed = raw.trim()
    if (!trimmed) return
    arcadeAudio.click()
    pushLog('cmd', `> ${trimmed}`)

    const [cmd, ...rest] = trimmed.toLowerCase().split(/\s+/)
    const arg = rest.join(' ')

    if (cmd === 'help') {
      pushLog(
        'out',
        [
          'SAFE DIAGNOSTIC COMMANDS:',
          '  inspect        — Read system runtime symptom',
          '  analyze        — Run static & query trace',
          '  clue           — Reveal puzzle clue (-40 pts bonus)',
          '  solve <answer> — Submit fix keyword',
          '  execute        — Apply verified patch & advance',
        ].join('\n'),
      )
    } else if (cmd === 'inspect') {
      pushLog('out', `INSPECT: ${challenge.inspectLog}`)
    } else if (cmd === 'analyze') {
      pushLog('out', `ANALYZE: ${challenge.analyzeLog}`)
    } else if (cmd === 'clue') {
      setClueUsed(true)
      pushLog('hint', `CLUE: ${challenge.clue}`)
    } else if (cmd === 'solve') {
      if (!arg) {
        pushLog('err', 'Usage: solve <keyword>')
        return
      }
      if (challenge.answers.includes(arg)) {
        if (!solved) {
          const pts = clueUsed ? 160 : 220
          setScore((s) => s + pts)
          setSolved(true)
          arcadeAudio.score()
        }
        pushLog('ok', `PATCH ACCEPTED: ${challenge.explanation}`)
        pushLog('hint', 'Run "execute" (or click Advance) to deploy and move to next node.')
      } else {
        arcadeAudio.hit()
        pushLog('err', `"${arg}" did not resolve ${challenge.code}. Try "inspect" or "clue".`)
      }
    } else if (cmd === 'execute') {
      if (!solved) {
        arcadeAudio.hit()
        pushLog('err', 'Cannot execute unverified patch — run "solve <answer>" first.')
      } else {
        advanceStage()
      }
    } else {
      pushLog('err', `Unknown command "${cmd}". Type "help".`)
    }
  }

  return (
    <GameChrome
      game={game}
      phase={phase}
      score={score}
      bestScore={bestScore}
      isNewBest={isNewBest}
      metrics={[{ label: 'node', value: `${stageIdx + 1}/${CHALLENGES.length}` }]}
      soundEnabled={soundEnabled}
      onToggleSound={onToggleSound}
      onStart={startGame}
      onPauseToggle={togglePause}
      onRestart={startGame}
      onExit={onExit}
      summaryText={`Diagnosed and patched all ${CHALLENGES.length} fictional system nodes.`}
    >
      <div className="space-y-3 p-1 sm:p-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {['help', 'inspect', 'analyze', 'clue', ...(solved ? ['execute'] : [])].map((quick) => (
            <button
              key={quick}
              type="button"
              onClick={() => runCmd(quick)}
              className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono-tech text-[10px] uppercase tracking-wider text-white/80 hover:border-[#FF5733] hover:text-[#FF5733] cursor-pointer"
            >
              {quick}
            </button>
          ))}
        </div>

        <div
          ref={scrollRef}
          className="h-64 overflow-y-auto rounded-2xl border border-white/12 bg-black/70 p-4 font-mono-tech text-xs space-y-2"
        >
          {logs.map((entry) => (
            <pre
              key={entry.id}
              className={`whitespace-pre-wrap leading-relaxed ${
                entry.kind === 'cmd'
                  ? 'text-[#FF5733]'
                  : entry.kind === 'err'
                    ? 'text-[#FF2D55]'
                    : entry.kind === 'ok'
                      ? 'text-[#38BDF8]'
                      : entry.kind === 'hint'
                        ? 'text-[#FFB057]'
                        : 'text-white/85'
              }`}
            >
              {entry.text}
            </pre>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            const v = input
            setInput('')
            runCmd(v)
          }}
          className="flex items-center gap-2 rounded-2xl border border-white/15 bg-black/60 px-4 py-2.5 font-mono-tech text-xs"
        >
          <Terminal className="h-3.5 w-3.5 shrink-0 text-[#FF5733]" />
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="type command (e.g. inspect, analyze, solve null)..."
            className="w-full bg-transparent text-white placeholder:text-white/35 focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-full bg-[#FF5733] px-3.5 py-1 text-[10px] uppercase tracking-wider text-white cursor-pointer"
          >
            run
          </button>
        </form>
      </div>
    </GameChrome>
  )
}
