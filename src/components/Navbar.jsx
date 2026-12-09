import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import {
  ArrowDownToLine,
  Command,
  Menu,
  Moon,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Terminal,
  X,
} from 'lucide-react'
import { useExperience } from '../context/experienceContextDef'
import { CHAPTERS } from '../data/portfolioData'
import { soundEngine } from '../utils/soundEngine'

export function Navbar({ onOpenCV, onOpenCommand, onEnterMultiverse }) {
  const [scrolled, setScrolled] = useState(false)
  const [scrollPct, setScrollPct] = useState(0)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [logoClicks, setLogoClicks] = useState(0)

  const {
    activeSection,
    isDark,
    unknownMode,
    toggleTheme,
    toggleUnknownMode,
    showNotice,
    setSettingsOpen,
    settingsOpen,
    setTerminalOpen,
  } = useExperience()

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 280, damping: 32, restDelta: 0.001 })

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setScrollPct(docHeight > 0 ? Math.min(100, Math.round((y / docHeight) * 100)) : 0)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    soundEngine.click()
    setMobileOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleLogoInteraction = (e) => {
    e.preventDefault()
    const next = logoClicks + 1
    if (next >= 5) {
      setLogoClicks(0)
      toggleUnknownMode(undefined, 'ARYA® SIGNATURE OVERRIDE // 5X GLYPH UNLOCK')
    } else {
      setLogoClicks(next)
      if (next === 3) {
        showNotice('KEEP CLICKING ARYA® LOGO... [3/5]')
      }
      scrollToSection('introduction')
    }
  }

  const currentChapter = CHAPTERS.find((c) => c.id === activeSection) || CHAPTERS[0]

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 border-b ${
        scrolled ? 'backdrop-blur-md theme-border' : 'backdrop-blur-sm border-transparent'
      }`}
      style={{
        backgroundColor: unknownMode
          ? scrolled
            ? 'rgba(7, 9, 14, 0.9)'
            : 'rgba(7, 9, 14, 0.74)'
          : isDark
            ? scrolled
              ? 'rgba(16, 16, 16, 0.9)'
              : 'rgba(16, 16, 16, 0.76)'
            : scrolled
              ? 'rgba(243, 241, 236, 0.92)'
              : 'rgba(243, 241, 236, 0.78)',
      }}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-18 flex items-center justify-between gap-3"
      >
        {/* Interactive ARYA® Brand Logo + Live Chapter Counter */}
        <div className="flex items-center gap-3 min-w-0">
          <a
            href="#introduction"
            onClick={handleLogoInteraction}
            data-cursor="ARYA®"
            title="ARYA® — Scroll to top (or tap 5x for secret mode)"
            className="group inline-flex items-baseline font-display text-xl font-extrabold tracking-[-0.04em] shrink-0"
          >
            <span className="transition-transform duration-300 group-hover:-skew-x-6">ARYA</span>
            <span
              className={`transition-transform duration-300 group-hover:rotate-45 inline-block ${
                unknownMode ? 'text-[#38BDF8]' : 'text-[#FF5733]'
              }`}
            >
              ®
            </span>
          </a>

          <div className="hidden xl:flex items-center gap-2 pl-3 border-l theme-border text-[10px] font-mono-tech uppercase tracking-widest theme-muted">
            <span className="text-[#FF5733] font-semibold">CH.{currentChapter.num}</span>
            <span>/</span>
            <span className="truncate max-w-[100px]">{currentChapter.short}</span>
          </div>
        </div>

        {/* Desktop Chapter Links */}
        <ul className="hidden lg:flex items-center gap-1 p-1 rounded-full border theme-border theme-surface/85">
          {CHAPTERS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection(item.id)
                  }}
                  onMouseEnter={() => soundEngine.hover()}
                  className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-medium transition-colors duration-200 ${
                    isActive
                      ? isDark
                        ? 'text-[#101010]'
                        : 'text-[#F3F1EC]'
                      : 'theme-muted hover:text-[#FF5733]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className={`absolute inset-0 rounded-full ${
                        unknownMode
                          ? 'bg-[#38BDF8]'
                          : isDark
                            ? 'bg-[#F3F1EC]'
                            : 'bg-[#101010]'
                      }`}
                    />
                  )}
                  <span
                    className={`relative z-10 font-mono-tech text-[10px] ${
                      isActive
                        ? unknownMode
                          ? 'text-[#07090E]'
                          : 'text-[#FF5733]'
                        : 'opacity-55'
                    }`}
                  >
                    {item.num}
                  </span>
                  <span className="relative z-10">{item.short}</span>
                </a>
              </li>
            )
          })}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="hidden xl:inline-flex items-center px-2 py-1 rounded-md border theme-border text-[10px] font-mono-tech theme-muted tabular-nums">
            {String(scrollPct).padStart(3, '0')}%
          </span>

          <button
            type="button"
            onClick={toggleTheme}
            title={isDark ? 'Switch to Paper Light Mode' : 'Switch to Obsidian Dark Mode'}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="hidden sm:inline-flex w-9 h-9 rounded-full border theme-border theme-surface items-center justify-center theme-muted hover:text-[#FF5733] hover:border-[#FF5733] transition-colors cursor-pointer"
          >
            {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.open()
              setTerminalOpen(true)
            }}
            title="Open ARYA® Terminal (Ctrl+`)"
            aria-label="Open ARYA Terminal"
            className="hidden sm:inline-flex w-9 h-9 rounded-full border theme-border theme-surface items-center justify-center theme-muted hover:text-[#FF5733] hover:border-[#FF5733] transition-colors cursor-pointer"
          >
            <Terminal className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.click()
              setSettingsOpen(!settingsOpen)
            }}
            title="Experience Controls"
            aria-label="Experience Controls"
            aria-expanded={settingsOpen}
            className={`hidden sm:inline-flex w-9 h-9 rounded-full border items-center justify-center transition-colors cursor-pointer ${
              settingsOpen
                ? 'border-[#FF5733] bg-[#FF5733] text-white'
                : 'theme-border theme-surface theme-muted hover:text-[#FF5733] hover:border-[#FF5733]'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.open()
              onOpenCommand()
            }}
            title="Command Interface (Ctrl+K)"
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-full border theme-border theme-surface text-[11px] font-mono-tech theme-muted hover:text-[#FF5733] hover:border-[#FF5733] transition-colors cursor-pointer"
          >
            <Command className="w-3 h-3 text-[#FF5733]" />
            <span>K</span>
          </button>

          {onEnterMultiverse && (
            <button
              type="button"
              onClick={() => {
                soundEngine.open()
                onEnterMultiverse()
              }}
              title="Enter ARYA® Multiverse"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-[#FF5733]/45 bg-[#FF5733]/10 text-[11px] font-mono-tech uppercase tracking-wider text-[#FF5733] hover:bg-[#FF5733] hover:text-white transition-colors cursor-pointer"
            >
              <Sparkles className="w-3 h-3" />
              <span className="hidden md:inline">Multiverse</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              soundEngine.open()
              onOpenCV()
            }}
            className={`hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-colors duration-300 cursor-pointer ${
              isDark
                ? 'bg-[#F3F1EC] text-[#101010] hover:bg-[#FF5733] hover:text-white'
                : 'bg-[#101010] text-[#F3F1EC] hover:bg-[#FF5733]'
            }`}
          >
            <ArrowDownToLine className="w-3.5 h-3.5" />
            <span>CV</span>
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden w-10 h-10 rounded-full border theme-border theme-surface flex items-center justify-center hover:border-[#FF5733] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Scroll Reading Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: 'left' }}
        className={`h-[2px] w-full absolute bottom-0 left-0 ${
          unknownMode ? 'bg-[#38BDF8]' : 'bg-[#FF5733]'
        }`}
      />

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="lg:hidden overflow-hidden border-t theme-border theme-bg"
          >
            <div className="px-5 py-6 space-y-1">
              {CHAPTERS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection(item.id)
                  }}
                  className={`flex items-center justify-between py-3.5 border-b theme-border text-sm font-display font-bold tracking-tight transition-colors ${
                    activeSection === item.id ? 'text-[#FF5733]' : 'hover:text-[#FF5733]'
                  }`}
                >
                  <span>{item.title}</span>
                  <span className="font-mono-tech text-xs theme-muted">{item.num}</span>
                </a>
              ))}

              <div className="pt-4 flex flex-wrap gap-2">
                {onEnterMultiverse && (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false)
                      onEnterMultiverse()
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-[#FF5733]/50 bg-[#FF5733]/15 text-[#FF5733] text-sm font-mono-tech uppercase tracking-wider cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Enter Multiverse</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    onOpenCV()
                  }}
                  className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#FF5733] text-white text-sm font-medium cursor-pointer"
                >
                  <ArrowDownToLine className="w-4 h-4" />
                  <span>Download CV</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    toggleTheme()
                  }}
                  aria-label="Toggle theme"
                  className="px-4 py-3 rounded-full border theme-border theme-surface cursor-pointer"
                >
                  {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    setTerminalOpen(true)
                  }}
                  aria-label="Open terminal"
                  className="px-4 py-3 rounded-full border theme-border theme-surface cursor-pointer"
                >
                  <Terminal className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    onOpenCommand()
                  }}
                  aria-label="Open command palette"
                  className="px-4 py-3 rounded-full border theme-border theme-surface cursor-pointer"
                >
                  <Command className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    setSettingsOpen(true)
                  }}
                  aria-label="Open experience settings"
                  className="px-4 py-3 rounded-full border theme-border theme-surface cursor-pointer"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
