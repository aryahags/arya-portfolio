import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Box,
  CheckCircle2,
  Code2,
  ExternalLink,
  Layers,
  Monitor,
  Smartphone,
  Target,
  X,
} from 'lucide-react'
import { useExperience } from '../context/experienceContextDef'
import { PROJECTS } from '../data/portfolioData'
import { soundEngine } from '../utils/soundEngine'
import { ProjectMockup } from './ProjectMockups'

function CaseStudyDialog({ project, onClose, onSelectProject }) {
  const [viewport, setViewport] = useState('desktop')
  const [activeView, setActiveView] = useState('primary')
  const [scrollPct, setScrollPct] = useState(0)
  const bodyRef = useRef(null)
  const { isDark } = useExperience()

  const handleScroll = () => {
    const el = bodyRef.current
    if (!el) return
    const max = el.scrollHeight - el.clientHeight
    setScrollPct(max > 0 ? Math.round((el.scrollTop / max) * 100) : 0)
  }

  const currentIdx = PROJECTS.findIndex((p) => p.id === project.id)
  const prevProject =
    currentIdx >= 0 ? PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length] : null
  const nextProject =
    currentIdx >= 0 ? PROJECTS[(currentIdx + 1) % PROJECTS.length] : null

  return (
    <motion.div
      initial={{ opacity: 0, y: 26, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 16, scale: 0.98 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.name} Case Study`}
      onClick={(e) => e.stopPropagation()}
      className="w-full max-w-6xl h-[92vh] rounded-3xl theme-bg border theme-border shadow-2xl flex flex-col overflow-hidden"
    >
      {/* Top Sticky Header */}
      <div className="relative flex items-center justify-between gap-4 px-5 sm:px-8 py-4 theme-surface border-b theme-border shrink-0">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-[10px] font-mono-tech uppercase tracking-widest text-[#FF5C35]">
            <span>CASE STUDY {project.index}</span>
            <span>/</span>
            <span className="truncate">{project.category}</span>
          </div>
          <h3 className="font-display font-extrabold text-lg sm:text-xl truncate">
            {project.name} — {project.subtitle}
          </h3>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <span className="hidden sm:inline-block px-2.5 py-1 rounded-md border theme-border text-[10px] font-mono-tech theme-muted tabular-nums">
            READ {String(scrollPct).padStart(3, '0')}%
          </span>
          <button
            type="button"
            aria-label="Close case study"
            onClick={() => {
              soundEngine.click()
              onClose()
            }}
            className="w-9 h-9 rounded-full border theme-border flex items-center justify-center hover:bg-[#FF5C35] hover:text-white hover:border-[#FF5C35] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-[2px] bg-[#FF5C35] transition-all duration-150"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      {/* Scrollable Case Study Body */}
      <div
        ref={bodyRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto px-5 sm:px-10 py-8 sm:py-12 space-y-14"
      >
        {/* 01. Project Introduction */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono-tech theme-muted">
            <span>01 / INTRODUCTION</span>
            <span>
              {project.role} · {project.year}
            </span>
          </div>

          <h4 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-[-0.035em] leading-[0.98]">
            {project.name}
            <span className="text-[#FF5C35]">.</span>
          </h4>

          <p className="text-lg sm:text-xl leading-relaxed theme-muted max-w-4xl">
            {project.caseStudy.introduction}
          </p>

          {/* 06. Tech Stack Pills */}
          <div className="flex flex-wrap gap-2 pt-1">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-full theme-surface border theme-border text-xs font-mono-tech"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* 02 & 07. Full-Width Visual Presentation + Interactive Screen Gallery */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center p-1 rounded-full theme-surface border theme-border">
              {[
                { id: 'desktop', label: 'Desktop', Icon: Monitor },
                { id: 'spatial', label: '3D Stage', Icon: Box },
                { id: 'mobile', label: 'Mobile', Icon: Smartphone },
              ].map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    soundEngine.click()
                    setViewport(id)
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    viewport === id
                      ? id === 'spatial'
                        ? 'bg-[#FF5C35] text-white'
                        : isDark
                          ? 'bg-[#F4F4F0] text-[#171717]'
                          : 'bg-[#171717] text-white'
                      : 'theme-muted'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{label}</span>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {project.caseStudy.views.map((view) => (
                <button
                  key={view.id}
                  type="button"
                  onClick={() => {
                    soundEngine.click()
                    setActiveView(view.id)
                  }}
                  className={`px-3 py-1.5 rounded-full text-xs font-mono-tech border transition-colors cursor-pointer ${
                    activeView === view.id
                      ? 'bg-[#FF5C35] text-white border-[#FF5C35]'
                      : 'theme-surface theme-border theme-muted hover:text-[#FF5C35]'
                  }`}
                >
                  {view.label}
                </button>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0.7, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl theme-surface-muted border theme-border p-4 sm:p-8 flex justify-center overflow-hidden [perspective:1200px]"
          >
            <div
              className={`transition-all duration-500 ${
                viewport === 'mobile'
                  ? 'w-[340px] h-[480px]'
                  : viewport === 'spatial'
                    ? 'w-full max-w-4xl h-[400px] sm:h-[450px] [transform:rotateX(8deg)_rotateY(-10deg)_scale(0.96)] hover:[transform:rotateX(0deg)_rotateY(0deg)_scale(1)] shadow-2xl'
                    : 'w-full h-[390px] sm:h-[450px]'
              }`}
            >
              <ProjectMockup
                projectId={project.id}
                compact={viewport === 'mobile'}
                controlledView={activeView}
              />
            </div>
          </motion.div>

          <div className="flex items-center justify-between text-xs font-mono-tech theme-muted">
            <span>
              VIEW: {project.caseStudy.views.find((v) => v.id === activeView)?.caption}
            </span>
          </div>
        </section>

        {/* 03 & 04. Problem Statement & Objectives */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4 border-t theme-border">
          <div className="lg:col-span-5 space-y-3">
            <div className="text-xs font-mono-tech uppercase tracking-widest text-[#FF5C35]">
              03 / PROBLEM STATEMENT
            </div>
            <h5 className="font-display font-bold text-2xl">The Challenge</h5>
            <p className="text-sm sm:text-base leading-relaxed theme-muted">
              {project.caseStudy.problemStatement}
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="text-xs font-mono-tech uppercase tracking-widest text-[#FF5C35]">
              04 / PROJECT OBJECTIVES
            </div>
            <h5 className="font-display font-bold text-2xl">What It Set Out to Solve</h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.caseStudy.objectives.map((obj, idx) => (
                <div
                  key={obj}
                  className="p-4 rounded-2xl theme-surface border theme-border space-y-1.5"
                >
                  <div className="flex items-center gap-2 text-[10px] font-mono-tech text-[#FF5C35]">
                    <Target className="w-3.5 h-3.5" />
                    <span>OBJECTIVE 0{idx + 1}</span>
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed theme-muted">{obj}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 05. Design & Development Process */}
        <section className="space-y-6 pt-4 border-t theme-border">
          <div>
            <div className="text-xs font-mono-tech uppercase tracking-widest text-[#FF5C35] mb-2">
              05 / DESIGN &amp; DEVELOPMENT PROCESS
            </div>
            <h5 className="font-display font-bold text-2xl sm:text-3xl">
              From Concept to Structured Execution
            </h5>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {project.caseStudy.processSteps.map((step) => (
              <div
                key={step.phase}
                className="p-5 rounded-2xl theme-surface border theme-border space-y-2.5"
              >
                <div className="text-[11px] font-mono-tech text-[#FF5C35]">{step.phase}</div>
                <h6 className="font-display font-bold text-base">{step.title}</h6>
                <p className="text-xs sm:text-sm leading-relaxed theme-muted">{step.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 08 & 09. Implementation Details & Outcome */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4 border-t theme-border">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-widest text-[#FF5C35]">
              <Layers className="w-3.5 h-3.5" />
              <span>08 / KEY IMPLEMENTATION DETAILS</span>
            </div>
            <ul className="space-y-2.5">
              {project.caseStudy.implementationDetails.map((detail) => (
                <li
                  key={detail}
                  className="flex items-start gap-3 p-3.5 rounded-xl theme-surface border theme-border text-sm"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#FF5C35] mt-0.5 shrink-0" />
                  <span className="theme-muted">{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="p-6 rounded-2xl bg-[#171717] text-[#F8F8F6] border border-white/15 space-y-4">
              <div className="text-xs font-mono-tech uppercase tracking-widest text-[#FF5C35]">
                09 / PROJECT OUTCOME
              </div>
              <p className="text-sm sm:text-base leading-relaxed text-white/80">
                {project.caseStudy.outcome}
              </p>

              <div className="pt-3 border-t border-white/15 flex flex-wrap gap-2.5">
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FF5C35] text-white text-xs font-semibold hover:bg-white hover:text-[#171717] transition-colors"
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>Source Code</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/25 text-white text-xs font-medium hover:border-white transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Live Deployment</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center px-3 py-2 rounded-full border border-white/15 text-[11px] font-mono-tech text-white/55">
                    Interactive Stage Active Above
                  </span>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 10. Interactive Project Navigation */}
        <section className="pt-6 border-t theme-border flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          {prevProject && (
            <button
              type="button"
              onClick={() => {
                soundEngine.click()
                onSelectProject(prevProject)
              }}
              className="group flex items-center gap-3 p-4 rounded-2xl theme-surface border theme-border hover:border-[#FF5C35] transition-colors text-left cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-[#FF5C35] transition-transform group-hover:-translate-x-1" />
              <div>
                <div className="text-[10px] font-mono-tech theme-muted">PREVIOUS CASE STUDY</div>
                <div className="font-display font-bold text-sm">{prevProject.name}</div>
              </div>
            </button>
          )}

          {nextProject && (
            <button
              type="button"
              onClick={() => {
                soundEngine.click()
                onSelectProject(nextProject)
              }}
              className="group flex items-center justify-end gap-3 p-4 rounded-2xl theme-surface border theme-border hover:border-[#FF5C35] transition-colors text-right cursor-pointer"
            >
              <div>
                <div className="text-[10px] font-mono-tech theme-muted">NEXT CASE STUDY</div>
                <div className="font-display font-bold text-sm">{nextProject.name}</div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#FF5C35] transition-transform group-hover:translate-x-1" />
            </button>
          )}
        </section>
      </div>
    </motion.div>
  )
}

export function ProjectCaseStudyModal({ project, onClose, onSelectProject }) {
  useEffect(() => {
    if (!project) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-md flex items-center justify-center p-2 sm:p-5"
        >
          <CaseStudyDialog
            key={project.id}
            project={project}
            onClose={onClose}
            onSelectProject={onSelectProject}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
