import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import { ExperienceProvider } from './context/ExperienceContext'
import { useExperience } from './context/experienceContextDef'
import { About } from './components/About'
import { BehindTheBuild } from './components/BehindTheBuild'
import { ChapterSpine } from './components/ChapterSpine'
import { CommandPalette } from './components/CommandPalette'
import { Contact } from './components/Contact'
import { CustomCursor } from './components/CustomCursor'
import { DigitalPlayground } from './components/DigitalPlayground'
import { DigitalTerminal } from './components/DigitalTerminal'
import { EditorialMarquee } from './components/EditorialMarquee'
import { ExperiencePanel } from './components/ExperiencePanel'
import { Hero } from './components/Hero'
import { IntroLoader } from './components/IntroLoader'
import { LivingEnvironment } from './components/LivingEnvironment'
import { ContactModal, CVModal } from './components/Modals'
import { Navbar } from './components/Navbar'
import { ProjectCaseStudyModal } from './components/ProjectCaseStudyModal'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { Timeline } from './components/Timeline'
import { UnknownOverlay } from './components/UnknownOverlay'
import { MultiversePortalBanner, PortalTransition } from './multiverse/MultiversePortal'

const loadMultiverse = () =>
  import('./multiverse/MultiverseExperience').then((m) => ({ default: m.MultiverseExperience }))

const MultiverseExperience = lazy(loadMultiverse)

function PortfolioShell() {
  const [previewProject, setPreviewProject] = useState(null)
  const [cvOpen, setCvOpen] = useState(false)
  const [contactOpen, setContactOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [multiverseOpen, setMultiverseOpen] = useState(false)
  const [multiverseOptions, setMultiverseOptions] = useState({ arcade: false, gameId: null })
  const [portalPhase, setPortalPhase] = useState('idle')
  const transitionTimerRef = useRef(null)

  const { effectiveMotion, setTerminalOpen } = useExperience()

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current) clearTimeout(transitionTimerRef.current)
    }
  }, [])

  const enterMultiverse = useCallback(
    (options = {}) => {
      if (multiverseOpen || portalPhase !== 'idle') return
      loadMultiverse()
      setMultiverseOptions({
        arcade: Boolean(options?.arcade),
        gameId: options?.gameId || null,
      })
      if (effectiveMotion === 'off') {
        setMultiverseOpen(true)
        return
      }
      setPortalPhase('entering')
      transitionTimerRef.current = setTimeout(() => {
        setMultiverseOpen(true)
        setPortalPhase('idle')
      }, 450)
    },
    [effectiveMotion, multiverseOpen, portalPhase],
  )

  const exitMultiverse = useCallback(
    (afterExit) => {
      if (effectiveMotion === 'off') {
        setMultiverseOpen(false)
        afterExit?.()
        return
      }
      setPortalPhase('exiting')
      transitionTimerRef.current = setTimeout(() => {
        setMultiverseOpen(false)
        setPortalPhase('idle')
        afterExit?.()
      }, 380)
    },
    [effectiveMotion],
  )

  const handleContactFromMultiverse = useCallback(() => {
    exitMultiverse(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }, [exitMultiverse])

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCommandOpen((prev) => !prev)
      } else if ((e.metaKey || e.ctrlKey) && e.key === '`') {
        e.preventDefault()
        setTerminalOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [setTerminalOpen])

  return (
    <MotionConfig reducedMotion={effectiveMotion === 'off' ? 'always' : 'user'}>
      <div className="relative min-h-screen theme-bg transition-colors duration-300">
        {/* Keyboard users can bypass the exhibition chrome */}
        <a
          href="#introduction"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#FF5733] focus:text-white focus:text-xs focus:font-mono-tech focus:uppercase focus:tracking-widest"
        >
          Skip to exhibition
        </a>

        {/* Section-Reactive Living Canvas Atmosphere */}
        <LivingEnvironment />

        {/* Tactile Editorial Paper Grain Layer */}
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-30 paper-grain" />

        <IntroLoader />
        <CustomCursor />
        <ChapterSpine />

        <Navbar
          onOpenCV={() => setCvOpen(true)}
          onOpenCommand={() => setCommandOpen(true)}
          onEnterMultiverse={() => enterMultiverse()}
        />

        <main className="relative z-10">
          {/* Chapter 01 — Introduction */}
          <Hero onEnterMultiverse={() => enterMultiverse()} />
          <MultiversePortalBanner onEnter={() => enterMultiverse()} />
          <EditorialMarquee />

          {/* Chapter 02 — Experimentation */}
          <DigitalPlayground />

          {/* Chapter 03 — Selected Works */}
          <Projects onOpenPreview={(project) => setPreviewProject(project)} />

          {/* Chapter 04 — My Story */}
          <About />
          <BehindTheBuild />
          <Timeline />

          {/* Chapter 05 — Technology */}
          <Skills onOpenProject={(project) => setPreviewProject(project)} />
        </main>

        {/* Chapter 06 — Contact */}
        <Contact onOpenMessageModal={() => setContactOpen(true)} />

        <ExperiencePanel />
        <UnknownOverlay />
        <DigitalTerminal onEnterMultiverse={enterMultiverse} />

        <CommandPalette
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
          onOpenCV={() => setCvOpen(true)}
          onOpenPreview={(project) => setPreviewProject(project)}
          onOpenMessage={() => setContactOpen(true)}
          onEnterMultiverse={enterMultiverse}
        />

        <PortalTransition phase={portalPhase} />

        <AnimatePresence>
          {multiverseOpen && (
            <Suspense
              fallback={
                <div className="fixed inset-0 z-[70] flex items-center justify-center bg-[#050507] font-mono-tech text-xs uppercase tracking-[0.26em] text-[#F3F1EC]">
                  ARYA® // INITIALIZING MULTIVERSE
                </div>
              }
            >
              <MultiverseExperience
                initialArcade={multiverseOptions.arcade}
                initialArcadeGame={multiverseOptions.gameId}
                onExit={() => exitMultiverse()}
                onContactArya={handleContactFromMultiverse}
                onOpenCaseStudy={(project) => setPreviewProject(project)}
              />
            </Suspense>
          )}
        </AnimatePresence>
        <ProjectCaseStudyModal
          project={previewProject}
          onClose={() => setPreviewProject(null)}
          onSelectProject={(project) => setPreviewProject(project)}
        />
        <CVModal open={cvOpen} onClose={() => setCvOpen(false)} />
        <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
      </div>
    </MotionConfig>
  )
}

export function App() {
  return (
    <ExperienceProvider>
      <PortfolioShell />
    </ExperienceProvider>
  )
}

export default App
