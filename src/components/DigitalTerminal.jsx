import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Terminal, Volume2, VolumeX, X } from 'lucide-react'
import { useExperience } from '../context/experienceContextDef'
import { ARCHIVE_ENTRIES, PROFILE, PROJECTS, SKILL_GROUPS, TIMELINE } from '../data/portfolioData'
import { soundEngine } from '../utils/soundEngine'

const AVAILABLE_COMMANDS = [
  'help',
  'multiverse',
  'arcade',
  'about',
  'projects',
  'skills',
  'experience',
  'archive',
  'contact',
  'github',
  'theme',
  'unknown',
  'whoami',
  'clear',
]

function TypewriterText({ text, speed = 8 }) {
  const { effectiveMotion } = useExperience()
  const [shown, setShown] = useState('')

  useEffect(() => {
    if (effectiveMotion === 'off') return
    let idx = 0
    const step = Math.max(1, Math.ceil(text.length / 45))
    const timer = setInterval(() => {
      idx = Math.min(text.length, idx + step)
      setShown(text.slice(0, idx))
      if (idx >= text.length) clearInterval(timer)
    }, speed)
    return () => clearInterval(timer)
  }, [text, speed, effectiveMotion])

  return (
    <pre className="whitespace-pre-wrap font-mono-tech text-xs leading-relaxed">
      {effectiveMotion === 'off' ? text : shown}
    </pre>
  )
}

export function DigitalTerminal({ onEnterMultiverse }) {
  const {
    terminalOpen,
    setTerminalOpen,
    soundEnabled,
    toggleSound,
    toggleTheme,
    theme,
    unknownMode,
    toggleUnknownMode,
  } = useExperience()

  const [input, setInput] = useState('')
  const [history, setHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const [entries, setEntries] = useState([
    {
      id: 'boot',
      kind: 'system',
      text: [
        'ARYA® DIGITAL TERMINAL // EDITION 2026',
        `PROFILE: ${PROFILE.name} — ${PROFILE.role}`,
        'Type "help" to inspect available portfolio commands.',
      ].join('\n'),
    },
  ])

  const scrollRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (terminalOpen) {
      setTimeout(() => inputRef.current?.focus(), 60)
    }
  }, [terminalOpen])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [entries])

  useEffect(() => {
    if (!terminalOpen) return
    const onEsc = (e) => {
      if (e.key === 'Escape') setTerminalOpen(false)
    }
    window.addEventListener('keydown', onEsc)
    return () => window.removeEventListener('keydown', onEsc)
  }, [terminalOpen, setTerminalOpen])

  const appendEntry = useCallback((kind, text) => {
    setEntries((prev) => [...prev, { id: `${Date.now()}-${Math.random()}`, kind, text }])
  }, [])

  const runCommand = (raw) => {
    const trimmed = raw.trim()
    if (!trimmed) return

    soundEngine.click()
    appendEntry('input', `arya@magelang:~$ ${trimmed}`)
    setHistory((prev) => [trimmed, ...prev.slice(0, 29)])
    setHistoryIndex(-1)

    const [cmd, ...args] = trimmed.toLowerCase().split(/\s+/)
    const argStr = args.join(' ')

    switch (cmd) {
      case 'help':
        appendEntry(
          'output',
          [
            'AVAILABLE COMMANDS:',
            '  multiverse  — Enter ARYA® Multiverse (5 interactive worlds)',
            '  arcade      — Enter ARYA® Arcade (interactive gaming dimension)',
            '  about       — Developer summary, school & focus areas',
            '  projects    — List portfolio builds (or "projects mokascore")',
            '  skills      — Inspect technical categories & tools',
            '  experience  — Learning journey, PKL & education timeline',
            '  archive     — Browse "Behind the Build" lab logs',
            '  contact     — Email, GitHub & location coordinates',
            '  github      — Open github.com/aryahags in a new tab',
            '  theme       — Toggle Light / Dark appearance',
            '  unknown     — Toggle secret UNKNOWN MODE layer',
            '  whoami      — Current session identity',
            '  clear       — Clear terminal output',
          ].join('\n'),
        )
        break

      case 'multiverse':
        appendEntry('output', '>> Opening ARYA® MULTIVERSE portal...')
        setTerminalOpen(false)
        onEnterMultiverse?.()
        break

      case 'arcade':
        appendEntry('output', '>> Launching ARYA® ARCADE gaming dimension...')
        setTerminalOpen(false)
        onEnterMultiverse?.({ arcade: true })
        break

      case 'echo':
        appendEntry('easter', '>> SIGNAL ANOMALY: Opening hidden Game 08 (ECHO // NULL)...')
        setTerminalOpen(false)
        onEnterMultiverse?.({ arcade: true, gameId: 'unknown-game' })
        break

      case 'whoami':
        appendEntry(
          'output',
          [
            `name      : ${PROFILE.name}`,
            `role      : ${PROFILE.role}`,
            `education : ${PROFILE.education} (${PROFILE.major})`,
            `location  : ${PROFILE.location} [${PROFILE.coordinates}]`,
            `mode      : ${unknownMode ? 'UNKNOWN_LAYER' : theme.toUpperCase()}`,
          ].join('\n'),
        )
        break

      case 'about':
        appendEntry(
          'output',
          [
            `${PROFILE.name} — ${PROFILE.role}`,
            '',
            PROFILE.about.description,
            '',
            PROFILE.about.secondary,
            '',
            `Focus: ${PROFILE.focusAreas.join(' · ')}`,
          ].join('\n'),
        )
        break

      case 'projects': {
        if (argStr) {
          const match = PROJECTS.find(
            (p) => p.id.includes(argStr) || p.name.toLowerCase().includes(argStr),
          )
          if (match) {
            appendEntry(
              'output',
              [
                `[${match.index}] ${match.name} — ${match.subtitle} (${match.year})`,
                `Category : ${match.category}`,
                `Stack    : ${match.techStack.join(', ')}`,
                '',
                match.caseStudy.introduction,
                '',
                'Key Highlights:',
                ...match.highlights.map((h) => `  • ${h}`),
              ].join('\n'),
            )
            break
          }
        }
        appendEntry(
          'output',
          PROJECTS.map(
            (p) =>
              `[${p.index}] ${p.name} (${p.year}) — ${p.subtitle}\n    Stack: ${p.techStack.join(', ')}`,
          ).join('\n\n') + '\n\nTip: Run "projects mokascore" or "projects emasjid" for details.',
        )
        break
      }

      case 'skills':
        appendEntry(
          'output',
          SKILL_GROUPS.map(
            (g) =>
              `[${g.index}] ${g.title.toUpperCase()}\n    ${g.items.map((i) => i.name).join(' · ')}`,
          ).join('\n\n'),
        )
        break

      case 'experience':
        appendEntry(
          'output',
          TIMELINE.map(
            (t) => `[${t.period}] ${t.title}\n    ${t.organization} — ${t.location}`,
          ).join('\n\n'),
        )
        break

      case 'archive':
        appendEntry(
          'output',
          ARCHIVE_ENTRIES.map(
            (a) => `[${a.index}] ${a.title} (${a.category})\n    ${a.summary}`,
          ).join('\n\n'),
        )
        break

      case 'contact':
        appendEntry(
          'output',
          [
            `Email     : ${PROFILE.contact.email}${PROFILE.contact.emailIsPlaceholder ? ' (placeholder)' : ''}`,
            `GitHub    : ${PROFILE.contact.githubUrl}`,
            `Instagram : ${PROFILE.contact.instagramDisplay}${PROFILE.contact.instagramIsPlaceholder ? ' (placeholder)' : ''}`,
            `Location  : ${PROFILE.location}`,
          ].join('\n'),
        )
        break

      case 'github':
        appendEntry('output', `Opening ${PROFILE.contact.githubUrl} ...`)
        window.open(PROFILE.contact.githubUrl, '_blank', 'noopener,noreferrer')
        break

      case 'theme':
        toggleTheme()
        appendEntry(
          'output',
          `Theme switched to ${theme === 'light' ? 'DARK' : 'LIGHT'} mode.`,
        )
        break

      case 'unknown':
        toggleUnknownMode()
        appendEntry(
          'output',
          !unknownMode
            ? '>> SIGNAL LOCKED: UNKNOWN MODE ACTIVATED. Look around the canvas.'
            : '>> Returning to standard editorial atmosphere.',
        )
        break

      case 'clear':
        setEntries([])
        break

      default:
        appendEntry(
          'easter',
          [
            `[SIGNAL UNRECOGNIZED]: "${trimmed}"`,
            'This terminal is a curated portfolio interface (no arbitrary shell execution).',
            'Easter Egg: Try typing "unknown" to unlock the hidden experimental mode, or "help" for real commands.',
          ].join('\n'),
        )
        break
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      const current = input
      setInput('')
      runCommand(current)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (!history.length) return
      const nextIdx = Math.min(history.length - 1, historyIndex + 1)
      setHistoryIndex(nextIdx)
      setInput(history[nextIdx])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIndex <= 0) {
        setHistoryIndex(-1)
        setInput('')
      } else {
        const nextIdx = historyIndex - 1
        setHistoryIndex(nextIdx)
        setInput(history[nextIdx])
      }
    } else if (e.key === 'Tab') {
      e.preventDefault()
      const q = input.trim().toLowerCase()
      if (!q) return
      const match = AVAILABLE_COMMANDS.find((c) => c.startsWith(q))
      if (match) setInput(match)
    } else if (e.key.length === 1) {
      soundEngine.key()
    }
  }

  return (
    <AnimatePresence>
      {terminalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={() => setTerminalOpen(false)}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="ARYA Digital Terminal"
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-3xl h-[min(78vh,620px)] rounded-2xl border shadow-2xl flex flex-col overflow-hidden ${
              unknownMode
                ? 'bg-[#060911] border-[#38BDF8]/40 text-[#E2F1FF]'
                : 'bg-[#121214] border-white/15 text-[#F4F4F0]'
            }`}
          >
            {/* Terminal Chrome Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-black/40 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Close terminal"
                    onClick={() => setTerminalOpen(false)}
                    className="w-3 h-3 rounded-full bg-[#FF5C35] cursor-pointer"
                  />
                  <span className="w-3 h-3 rounded-full bg-white/20" />
                  <span className="w-3 h-3 rounded-full bg-white/20" />
                </div>
                <div className="inline-flex items-center gap-2 text-[11px] font-mono-tech text-white/75">
                  <Terminal className="w-3.5 h-3.5 text-[#FF5C35]" />
                  <span>ARYA® DIGITAL TERMINAL — magelang/id</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleSound}
                  title={soundEnabled ? 'Mute terminal & UI sound' : 'Enable terminal & UI sound'}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono-tech text-white/75 hover:border-[#FF5C35] hover:text-white transition-colors cursor-pointer"
                >
                  {soundEnabled ? (
                    <Volume2 className="w-3 h-3 text-[#FF5C35]" />
                  ) : (
                    <VolumeX className="w-3 h-3" />
                  )}
                  <span className="hidden sm:inline">{soundEnabled ? 'SFX ON' : 'SFX OFF'}</span>
                </button>
                <button
                  type="button"
                  aria-label="Close terminal"
                  onClick={() => setTerminalOpen(false)}
                  className="p-1 rounded-md text-white/60 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Quick Command Chips */}
            <div className="px-4 py-2 bg-white/[0.03] border-b border-white/10 flex items-center gap-1.5 overflow-x-auto">
              <span className="text-[10px] font-mono-tech text-white/40 mr-1 shrink-0">QUICK:</span>
              {['help', 'about', 'projects', 'skills', 'experience', 'unknown', 'clear'].map(
                (cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={() => runCommand(cmd)}
                    className="px-2 py-0.5 rounded bg-white/5 hover:bg-[#FF5C35] text-[10px] font-mono-tech text-white/80 hover:text-white transition-colors shrink-0 cursor-pointer"
                  >
                    {cmd}
                  </button>
                ),
              )}
            </div>

            {/* Output Stream */}
            <div
              ref={scrollRef}
              onClick={() => inputRef.current?.focus()}
              className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3.5 cursor-text"
            >
              {entries.map((entry) => (
                <div
                  key={entry.id}
                  className={
                    entry.kind === 'input'
                      ? 'text-[#FF5C35] font-mono-tech text-xs'
                      : entry.kind === 'easter'
                        ? 'text-[#38BDF8] bg-[#38BDF8]/10 border border-[#38BDF8]/25 rounded-xl p-3'
                        : entry.kind === 'system'
                          ? 'text-white/75 border-l-2 border-[#FF5C35] pl-3'
                          : 'text-white/90'
                  }
                >
                  {entry.kind === 'input' ? (
                    <div className="font-mono-tech text-xs">{entry.text}</div>
                  ) : (
                    <TypewriterText text={entry.text} />
                  )}
                </div>
              ))}
            </div>

            {/* Input Prompt with Blinking Cursor */}
            <div className="px-4 py-3 bg-black/50 border-t border-white/10 flex items-center gap-2 font-mono-tech text-xs">
              <span className="text-[#FF5C35] shrink-0">arya@magelang:~$</span>
              <div className="relative flex-1 flex items-center">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  spellCheck={false}
                  autoCapitalize="off"
                  autoComplete="off"
                  placeholder="type a command (e.g. help, projects, unknown)..."
                  className="w-full bg-transparent text-white placeholder:text-white/30 focus:outline-none pr-4"
                />
                <span
                  aria-hidden="true"
                  className="inline-block w-2 h-4 bg-[#FF5C35] animate-pulse shrink-0"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
