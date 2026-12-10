import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  Copy,
  Eye,
  FileText,
  Hash,
  Mail,
  Moon,
  Radio,
  Search,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Terminal,
  X,
} from 'lucide-react'
import { useExperience } from '../context/experienceContextDef'
import { PROFILE, PROJECTS } from '../data/portfolioData'
import { soundEngine } from '../utils/soundEngine'

export function CommandPalette({ open, onClose, onOpenCV, onOpenPreview, onOpenMessage, onEnterMultiverse }) {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [copiedNotice, setCopiedNotice] = useState(false)

  const {
    isDark,
    unknownMode,
    toggleTheme,
    toggleUnknownMode,
    setSettingsOpen,
    setTerminalOpen,
  } = useExperience()

  const handleClose = useCallback(() => {
    setQuery('')
    setSelectedIndex(0)
    setCopiedNotice(false)
    onClose()
  }, [onClose])

  const actions = useMemo(
    () => [
      {
        id: 'nav-home',
        group: 'Navigate',
        label: 'Chapter 01 — Introduction',
        shortcut: '01',
        icon: Hash,
        run: () => {
          handleClose()
          document.getElementById('introduction')?.scrollIntoView({ behavior: 'smooth' })
        },
      },
      {
        id: 'nav-playground',
        group: 'Navigate',
        label: 'Chapter 02 — Digital Playground',
        shortcut: '02',
        icon: Hash,
        run: () => {
          handleClose()
          document.getElementById('experimentation')?.scrollIntoView({ behavior: 'smooth' })
        },
      },
      {
        id: 'nav-projects',
        group: 'Navigate',
        label: 'Chapter 03 — Selected Experiments (001—002)',
        shortcut: '03',
        icon: Hash,
        run: () => {
          handleClose()
          document.getElementById('selected-works')?.scrollIntoView({ behavior: 'smooth' })
        },
      },
      {
        id: 'nav-about',
        group: 'Navigate',
        label: 'Chapter 04 — My Story & Manifesto',
        shortcut: '04',
        icon: Hash,
        run: () => {
          handleClose()
          document.getElementById('my-story')?.scrollIntoView({ behavior: 'smooth' })
        },
      },
      {
        id: 'nav-archive',
        group: 'Navigate',
        label: 'Explore Behind The Build (Field Archive)',
        shortcut: 'LAB',
        icon: Hash,
        run: () => {
          handleClose()
          document.getElementById('behind-the-build')?.scrollIntoView({ behavior: 'smooth' })
        },
      },
      {
        id: 'nav-experience',
        group: 'Navigate',
        label: 'View Experience & Learning Timeline',
        shortcut: 'EXP',
        icon: Hash,
        run: () => {
          handleClose()
          document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })
        },
      },
      {
        id: 'nav-skills',
        group: 'Navigate',
        label: 'Chapter 05 — Technology System',
        shortcut: '05',
        icon: Hash,
        run: () => {
          handleClose()
          document.getElementById('technology')?.scrollIntoView({ behavior: 'smooth' })
        },
      },
      {
        id: 'nav-contact',
        group: 'Navigate',
        label: 'Chapter 06 — Contact',
        shortcut: '06',
        icon: Hash,
        run: () => {
          handleClose()
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
        },
      },
      ...PROJECTS.map((project) => ({
        id: `preview-${project.id}`,
        group: 'Case Study',
        label: `Open Case Study: ${project.name} — ${project.subtitle}`,
        shortcut: project.year,
        icon: Eye,
        run: () => {
          handleClose()
          onOpenPreview(project)
        },
      })),
      {
        id: 'system-multiverse',
        group: 'Multiverse',
        label: 'Enter ARYA® Multiverse (5 Interactive Worlds)',
        shortcut: '3D',
        icon: Sparkles,
        run: () => {
          handleClose()
          onEnterMultiverse?.()
        },
      },
      {
        id: 'system-arcade',
        group: 'Multiverse',
        label: 'Launch ARYA® Arcade (Interactive Mini-Games)',
        shortcut: 'GAME',
        icon: Sparkles,
        run: () => {
          handleClose()
          onEnterMultiverse?.({ arcade: true })
        },
      },
      {
        id: 'system-theme',
        group: 'System',
        label: `Change Theme (Switch to ${isDark ? 'Light' : 'Dark'} Mode)`,
        shortcut: 'THEME',
        icon: isDark ? Sun : Moon,
        run: () => {
          toggleTheme()
          handleClose()
        },
      },
      {
        id: 'system-terminal',
        group: 'System',
        label: 'Launch ARYA® Digital Terminal',
        shortcut: 'Ctrl+`',
        icon: Terminal,
        run: () => {
          handleClose()
          setTerminalOpen(true)
        },
      },
      {
        id: 'system-settings',
        group: 'System',
        label: 'Open Experience Settings (Motion, Sound, Theme)',
        shortcut: 'PREFS',
        icon: SlidersHorizontal,
        run: () => {
          handleClose()
          setSettingsOpen(true)
        },
      },
      {
        id: 'system-unknown',
        group: 'System',
        label: unknownMode ? 'Deactivate UNKNOWN MODE' : 'Activate UNKNOWN MODE [Experimental]',
        shortcut: '??',
        icon: Radio,
        run: () => {
          toggleUnknownMode()
          handleClose()
        },
      },
      {
        id: 'action-cv',
        group: 'Actions',
        label: 'Open / Download CV',
        shortcut: 'PDF',
        icon: FileText,
        run: () => {
          handleClose()
          onOpenCV()
        },
      },
      {
        id: 'action-message',
        group: 'Actions',
        label: 'Send a Message',
        shortcut: 'MAIL',
        icon: Mail,
        run: () => {
          handleClose()
          onOpenMessage()
        },
      },
      {
        id: 'action-copy-email',
        group: 'Actions',
        label: `Copy Email (${PROFILE.contact.email})`,
        shortcut: 'COPY',
        icon: Copy,
        run: async () => {
          try {
            await navigator.clipboard.writeText(PROFILE.contact.email)
            setCopiedNotice(true)
            setTimeout(() => {
              handleClose()
            }, 900)
          } catch {
            handleClose()
          }
        },
      },
      {
        id: 'action-github',
        group: 'External',
        label: `Open GitHub (${PROFILE.contact.githubDisplay})`,
        shortcut: 'EXT',
        icon: ArrowUpRight,
        run: () => {
          handleClose()
          window.open(PROFILE.contact.githubUrl, '_blank', 'noopener,noreferrer')
        },
      },
    ],
    [
      handleClose,
      isDark,
      onEnterMultiverse,
      onOpenCV,
      onOpenMessage,
      onOpenPreview,
      setSettingsOpen,
      setTerminalOpen,
      toggleTheme,
      toggleUnknownMode,
      unknownMode,
    ],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return actions
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) || item.group.toLowerCase().includes(q),
    )
  }, [actions, query])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        handleClose()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
        )
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault()
        soundEngine.click()
        filtered[selectedIndex].run()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, filtered, selectedIndex, handleClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={handleClose}
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-start justify-center pt-[10vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="ARYA Operating System Command Interface"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl theme-bg border theme-border shadow-2xl overflow-hidden"
          >
            {/* OS Title Strip */}
            <div className="flex items-center justify-between px-4 py-2 theme-surface border-b theme-border text-[10px] font-mono-tech uppercase tracking-widest theme-muted">
              <span>ARYA® OS // COMMAND INTERFACE</span>
              <span>{filtered.length} COMMANDS</span>
            </div>

            {/* Search Bar */}
            <div className="flex items-center gap-3 px-4 py-3.5 theme-surface border-b theme-border">
              <Search className="w-4 h-4 text-[#FF5C35] shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setSelectedIndex(0)
                }}
                placeholder="Type a command, section, project, or 'theme'..."
                className="w-full bg-transparent text-sm focus:outline-none placeholder:opacity-55"
              />
              <button
                type="button"
                aria-label="Close command palette"
                onClick={handleClose}
                className="p-1 rounded-md theme-muted hover:text-[#FF5C35] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Action List */}
            <div className="max-h-88 overflow-y-auto p-2 space-y-1">
              {copiedNotice && (
                <div className="px-3 py-2 rounded-lg bg-[#FF5C35] text-white text-xs font-mono-tech">
                  Copied {PROFILE.contact.email} to clipboard!
                </div>
              )}

              {filtered.length === 0 ? (
                <div className="py-8 text-center text-xs font-mono-tech theme-muted">
                  No matching commands found. Try &ldquo;projects&rdquo;, &ldquo;theme&rdquo;, or &ldquo;terminal&rdquo;.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon
                  const isSelected = idx === selectedIndex
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => {
                        soundEngine.click()
                        item.run()
                      }}
                      className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left text-sm border transition-all cursor-pointer ${
                        isSelected
                          ? 'theme-surface border-[#FF5C35]/50 shadow-xs'
                          : 'border-transparent hover:theme-surface'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Icon className="w-4 h-4 text-[#FF5C35] shrink-0" />
                        <span className="truncate font-medium">{item.label}</span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[10px] font-mono-tech uppercase tracking-wider theme-muted">
                          {item.group}
                        </span>
                        <kbd className="px-1.5 py-0.5 rounded border theme-border text-[9px] font-mono-tech theme-muted">
                          {item.shortcut}
                        </kbd>
                      </div>
                    </button>
                  )
                })
              )}
            </div>

            <div className="px-4 py-2.5 theme-surface border-t theme-border flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono-tech theme-muted">
              <span>↑↓ NAVIGATE · ENTER RUN</span>
              <span>ESC TO CLOSE</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
