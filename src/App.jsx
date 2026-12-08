import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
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

function PortfolioShell() {
  const [previewProject, setPreviewProject] = useState(null)
  const [cvOpen, setCvOpen] = useState(false)
  const [contactOpen, setContactOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)

  const { effectiveMotion, setTerminalOpen } = useExperience()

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
        />

        <main className="relative z-10">
          {/* Chapter 01 — Introduction */}
          <Hero />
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
        <DigitalTerminal />

        <CommandPalette
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
          onOpenCV={() => setCvOpen(true)}
          onOpenPreview={(project) => setPreviewProject(project)}
          onOpenMessage={() => setContactOpen(true)}
        />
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
