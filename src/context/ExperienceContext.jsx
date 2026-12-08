import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { CHAPTERS } from '../data/portfolioData'
import { soundEngine } from '../utils/soundEngine'
import { ExperienceContext } from './experienceContextDef'

const STORAGE_KEY = 'arya_experience_prefs_v1'

function getInitialPrefs() {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches

  const defaults = {
    theme: 'light',
    motionEnabled: !prefersReduced,
    motionIntensity: prefersReduced ? 'reduced' : 'full',
    soundEnabled: false,
    unknownDiscovered: false,
  }

  if (typeof window === 'undefined') return defaults

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaults
    const parsed = JSON.parse(raw)
    return {
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
      motionEnabled:
        typeof parsed.motionEnabled === 'boolean' ? parsed.motionEnabled : defaults.motionEnabled,
      motionIntensity: parsed.motionIntensity === 'reduced' ? 'reduced' : 'full',
      soundEnabled: Boolean(parsed.soundEnabled),
      unknownDiscovered: Boolean(parsed.unknownDiscovered),
    }
  } catch {
    return defaults
  }
}

export function ExperienceProvider({ children }) {
  const [prefs, setPrefs] = useState(getInitialPrefs)
  const [unknownMode, setUnknownMode] = useState(false)
  const [activeSection, setActiveSection] = useState('introduction')
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [terminalOpen, setTerminalOpen] = useState(false)
  const [easterEggNotice, setEasterEggNotice] = useState('')
  const keyBufferRef = useRef('')

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs))
    } catch {
      // Ignore storage failures in private browsing
    }
  }, [prefs])

  useEffect(() => {
    soundEngine.setEnabled(prefs.soundEnabled)
  }, [prefs.soundEnabled])

  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = unknownMode ? 'dark' : prefs.theme
    root.dataset.unknown = unknownMode ? 'true' : 'false'
    root.dataset.motion = !prefs.motionEnabled
      ? 'off'
      : prefs.motionIntensity === 'reduced'
        ? 'reduced'
        : 'full'
  }, [prefs.theme, prefs.motionEnabled, prefs.motionIntensity, unknownMode])

  useEffect(() => {
    const sectionIds = CHAPTERS.map((c) => c.id)
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean)
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        }
      },
      { rootMargin: '-34% 0px -48% 0px', threshold: 0.02 },
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  const showNotice = useCallback((msg) => {
    setEasterEggNotice(msg)
    setTimeout(() => {
      setEasterEggNotice((curr) => (curr === msg ? '' : curr))
    }, 3400)
  }, [])

  const toggleTheme = useCallback(() => {
    setPrefs((prev) => {
      const nextTheme = prev.theme === 'light' ? 'dark' : 'light'
      soundEngine.click()
      return { ...prev, theme: nextTheme }
    })
  }, [])

  const setTheme = useCallback((theme) => {
    setPrefs((prev) => ({ ...prev, theme: theme === 'dark' ? 'dark' : 'light' }))
    soundEngine.click()
  }, [])

  const toggleMotion = useCallback(() => {
    setPrefs((prev) => {
      const next = !prev.motionEnabled
      soundEngine.click()
      return { ...prev, motionEnabled: next }
    })
  }, [])

  const setMotionIntensity = useCallback((intensity) => {
    setPrefs((prev) => ({
      ...prev,
      motionEnabled: true,
      motionIntensity: intensity === 'reduced' ? 'reduced' : 'full',
    }))
    soundEngine.click()
  }, [])

  const toggleSound = useCallback(() => {
    setPrefs((prev) => {
      const next = !prev.soundEnabled
      soundEngine.setEnabled(next)
      if (next) soundEngine.open()
      return { ...prev, soundEnabled: next }
    })
  }, [])

  const toggleUnknownMode = useCallback(
    (forceState, reason = '') => {
      setUnknownMode((prev) => {
        const next = typeof forceState === 'boolean' ? forceState : !prev
        if (next) {
          setPrefs((p) => (p.unknownDiscovered ? p : { ...p, unknownDiscovered: true }))
          soundEngine.unknownPulse()
          showNotice(reason || 'SIGNAL LOCKED // UNKNOWN TELEMETRY LAYER ACTIVE')
        } else {
          soundEngine.click()
          showNotice('RETURNED TO STANDARD EXHIBITION LAYER')
        }
        return next
      })
    },
    [showNotice],
  )

  // Secret keyboard sequence Easter egg: type "arya" or "2026" outside form inputs
  useEffect(() => {
    const onKeyPress = (e) => {
      const tag = e.target?.tagName?.toLowerCase()
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.metaKey || e.ctrlKey) {
        return
      }
      if (e.key.length !== 1) return
      const nextBuf = (keyBufferRef.current + e.key.toLowerCase()).slice(-8)
      keyBufferRef.current = nextBuf
      if (nextBuf.endsWith('arya') || nextBuf.endsWith('2026')) {
        keyBufferRef.current = ''
        toggleUnknownMode(undefined, 'KEYBOARD SEQUENCE DETECTED // EXHIBITION OVERRIDE')
      }
    }
    window.addEventListener('keydown', onKeyPress)
    return () => window.removeEventListener('keydown', onKeyPress)
  }, [toggleUnknownMode])

  const effectiveMotion = !prefs.motionEnabled
    ? 'off'
    : prefs.motionIntensity === 'reduced'
      ? 'reduced'
      : 'full'

  const isDark = unknownMode || prefs.theme === 'dark'

  const value = useMemo(
    () => ({
      theme: prefs.theme,
      isDark,
      motionEnabled: prefs.motionEnabled,
      motionIntensity: prefs.motionIntensity,
      effectiveMotion,
      soundEnabled: prefs.soundEnabled,
      unknownMode,
      unknownDiscovered: prefs.unknownDiscovered,
      activeSection,
      settingsOpen,
      setSettingsOpen,
      terminalOpen,
      setTerminalOpen,
      easterEggNotice,
      showNotice,
      toggleTheme,
      setTheme,
      toggleMotion,
      setMotionIntensity,
      toggleSound,
      toggleUnknownMode,
    }),
    [
      prefs.theme,
      prefs.motionEnabled,
      prefs.motionIntensity,
      prefs.soundEnabled,
      prefs.unknownDiscovered,
      isDark,
      effectiveMotion,
      unknownMode,
      activeSection,
      settingsOpen,
      terminalOpen,
      easterEggNotice,
      showNotice,
      toggleTheme,
      setTheme,
      toggleMotion,
      setMotionIntensity,
      toggleSound,
      toggleUnknownMode,
    ],
  )

  return <ExperienceContext.Provider value={value}>{children}</ExperienceContext.Provider>
}
