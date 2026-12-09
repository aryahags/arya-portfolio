import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Compass,
  Cpu,
  ExternalLink,
  Layers,
  Mail,
  Radio,
  RefreshCw,
  RotateCcw,
  Sparkles,
} from 'lucide-react'
import {
  ARCHIVE_ENTRIES,
  CONSTELLATION_CATEGORIES,
  CONSTELLATION_EDGES,
  CONSTELLATION_NODES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolioData'
import { ArchitectureLab } from './ArchitectureLab'
import { DigitalTwin } from './DigitalTwin'
import { GenerativeUniverse } from './GenerativeUniverse'
import { MemoryMachine } from './MemoryMachine'
import { ProjectXRay } from './ProjectXRay'
import { multiverseAudio } from './multiverseAudio'
import {
  FUTURE_SIGNALS,
  JOURNEY_NOTES,
  NULL_MESSAGES,
  NULL_WORLD,
  VERIFIED_NOW,
  WORLDS,
} from './multiverseData'

function WorldHeader({ number, title, subtitle, accent = '#FF5733', nextWorld, onNavigate }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/15 pb-5">
      <div className="space-y-2">
        <div
          className="inline-flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.24em]"
          style={{ color: accent }}
        >
          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: accent }} />
          <span>WORLD {number} // {subtitle}</span>
        </div>
        <motion.h2
          initial={{ opacity: 0, letterSpacing: '0.16em' }}
          animate={{ opacity: 1, letterSpacing: '-0.04em' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-3xl font-extrabold uppercase leading-[0.9] text-white sm:text-5xl lg:text-6xl"
        >
          {title}
        </motion.h2>
      </div>

      {nextWorld && (
        <button
          type="button"
          onClick={() => {
            multiverseAudio.transition()
            onNavigate(nextWorld.id)
          }}
          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-4 py-2 font-mono-tech text-[10px] uppercase tracking-wider text-white/80 transition-colors hover:border-[#FF5733] hover:text-[#FF5733] cursor-pointer"
        >
          <span>next: {nextWorld.index} {nextWorld.name.replace('THE ', '')}</span>
          <ArrowRight className="h-3 w-3" />
        </button>
      )}
    </div>
  )
}

export function OriginWorld({ onLog, onNavigate }) {
  const [activePrinciple, setActivePrinciple] = useState(PROFILE.principles[0].index)

  return (
    <div className="space-y-8">
      <WorldHeader
        number="01"
        title="THE ORIGIN"
        subtitle="Where the signal began"
        accent="#FF5733"
        nextWorld={WORLDS[1]}
        onNavigate={onNavigate}
      />

      {/* Personal Introduction & Education */}
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="rounded-2xl border border-white/15 bg-white/[0.03] p-5 lg:col-span-7">
          <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#FF5733]">
            introduction &amp; education
          </div>
          <h3 className="mt-2 font-display text-2xl font-extrabold text-white">
            {PROFILE.name} — {PROFILE.role}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-white/70">{PROFILE.about.description}</p>
          <p className="mt-2 text-xs leading-relaxed text-white/50">{PROFILE.about.secondary}</p>

          <div className="mt-4 grid gap-2 border-t border-white/10 pt-4 sm:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-black/40 p-3">
              <div className="font-mono-tech text-[9px] uppercase tracking-widest text-white/40">
                vocational education
              </div>
              <div className="mt-1 font-display text-sm font-bold text-white">
                {PROFILE.education}
              </div>
              <div className="font-mono-tech text-[10px] text-white/55">{PROFILE.major}</div>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/40 p-3">
              <div className="font-mono-tech text-[9px] uppercase tracking-widest text-white/40">
                base coordinates
              </div>
              <div className="mt-1 font-display text-sm font-bold text-white">
                {PROFILE.location}
              </div>
              <div className="font-mono-tech text-[10px] text-[#FF5733]">{PROFILE.coordinates}</div>
            </div>
          </div>
        </div>

        {/* Development Philosophy */}
        <div className="rounded-2xl border border-white/15 bg-white/[0.03] p-5 lg:col-span-5">
          <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#FF5733]">
            development philosophy
          </div>
          <div className="mt-3 space-y-2">
            {PROFILE.principles.map((principle) => {
              const open = principle.index === activePrinciple
              return (
                <button
                  key={principle.index}
                  type="button"
                  onClick={() => {
                    multiverseAudio.select()
                    setActivePrinciple(principle.index)
                    onLog?.('philosophy')
                  }}
                  aria-expanded={open}
                  className={`w-full rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                    open
                      ? 'border-[#FF5733] bg-[#FF5733]/10'
                      : 'border-white/10 bg-black/30 hover:border-white/30'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-bold text-white">
                      <span className="mr-2 font-mono-tech text-[10px] text-[#FF5733]">
                        {principle.index}
                      </span>
                      {principle.title}
                    </span>
                  </div>
                  {open && (
                    <p className="mt-2 text-xs leading-relaxed text-white/65">{principle.note}</p>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* 07. The Digital Twin */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="font-mono-tech text-[10px] uppercase tracking-widest text-white/50">
            07 // the digital twin — arya identity sculpture
          </span>
          <span className="font-mono-tech text-[9px] uppercase tracking-widest text-[#FF5733]">
            interactive entity
          </span>
        </div>
        <DigitalTwin onLog={onLog} />
      </section>

      {/* 06. The Memory Machine */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="font-mono-tech text-[10px] uppercase tracking-widest text-white/50">
            06 // the memory machine — spatial chronology
          </span>
          <span className="font-mono-tech text-[9px] uppercase tracking-widest text-white/40">
            ← → arrow keys supported
          </span>
        </div>
        <MemoryMachine onLog={onLog} />
      </section>
    </div>
  )
}

export function CodeWorld({ onLog, onNavigate }) {
  const [category, setCategory] = useState('all')
  const [selectedNodeId, setSelectedNodeId] = useState('react')
  const [openLogId, setOpenLogId] = useState(ARCHIVE_ENTRIES[0].id)

  const filteredNodes = useMemo(
    () =>
      category === 'all'
        ? CONSTELLATION_NODES
        : CONSTELLATION_NODES.filter((node) => node.category === category),
    [category],
  )

  const selectedNode =
    CONSTELLATION_NODES.find((node) => node.id === selectedNodeId) || CONSTELLATION_NODES[0]

  const connectedIds = useMemo(() => {
    const set = new Set([selectedNode.id])
    CONSTELLATION_EDGES.forEach(([a, b]) => {
      if (a === selectedNode.id) set.add(b)
      if (b === selectedNode.id) set.add(a)
    })
    return set
  }, [selectedNode.id])

  return (
    <div className="space-y-8">
      <WorldHeader
        number="02"
        title="THE CODE DIMENSION"
        subtitle="Structure, systems, signals"
        accent="#38BDF8"
        nextWorld={WORLDS[2]}
        onNavigate={onNavigate}
      />

      {/* Interactive Data Structure & Tech Graph Explorer */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-widest text-[#38BDF8]">
            <Cpu className="h-3.5 w-3.5" />
            <span>interactive dependency graph &amp; technologies</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {CONSTELLATION_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  multiverseAudio.select()
                  setCategory(cat.id)
                }}
                aria-pressed={category === cat.id}
                className={`rounded-full border px-2.5 py-1 font-mono-tech text-[9px] uppercase tracking-wider transition-colors cursor-pointer ${
                  category === cat.id
                    ? 'border-[#38BDF8] bg-[#38BDF8] text-[#050507]'
                    : 'border-white/15 text-white/60 hover:border-white/40'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          <div className="relative h-[320px] overflow-hidden rounded-2xl border border-white/15 bg-black/50 lg:col-span-7 sm:h-[360px]">
            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              {CONSTELLATION_EDGES.map(([aId, bId], index) => {
                const a = CONSTELLATION_NODES.find((n) => n.id === aId)
                const b = CONSTELLATION_NODES.find((n) => n.id === bId)
                if (!a || !b) return null
                const active = aId === selectedNode.id || bId === selectedNode.id
                return (
                  <line
                    key={index}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={active ? '#38BDF8' : 'rgba(255,255,255,0.14)'}
                    strokeWidth={active ? '0.45' : '0.22'}
                  />
                )
              })}
            </svg>

            {filteredNodes.map((node) => {
              const isSelected = node.id === selectedNode.id
              const isConnected = connectedIds.has(node.id)
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => {
                    multiverseAudio.select()
                    setSelectedNodeId(node.id)
                    onLog?.('code-node', node.id)
                  }}
                  style={{ left: `${node.x}%`, top: `${node.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border px-2.5 py-1 font-mono-tech text-[9px] uppercase tracking-wider transition-all cursor-pointer ${
                    isSelected
                      ? 'z-20 border-[#FF5733] bg-[#FF5733] text-white scale-110 shadow-[0_0_20px_rgba(255,87,51,0.55)]'
                      : isConnected
                        ? 'z-10 border-[#38BDF8] bg-[#38BDF8]/15 text-[#38BDF8]'
                        : 'border-white/15 bg-black/75 text-white/60 hover:border-white/45 hover:text-white'
                  }`}
                >
                  {node.name}
                </button>
              )
            })}
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.04] p-5 lg:col-span-5">
            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#38BDF8]">
                {selectedNode.categoryLabel}
              </div>
              <h3 className="mt-1 font-display text-2xl font-extrabold text-white">
                {selectedNode.name}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-white/70">{selectedNode.summary}</p>

              <div className="mt-4 space-y-2 border-t border-white/10 pt-3">
                <div className="font-mono-tech text-[9px] uppercase tracking-widest text-white/40">
                  connected nodes ({selectedNode.related.length})
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedNode.related.map((relId) => (
                    <button
                      key={relId}
                      type="button"
                      onClick={() => {
                        multiverseAudio.select()
                        setSelectedNodeId(relId)
                      }}
                      className="rounded-full border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-2.5 py-0.5 font-mono-tech text-[9px] uppercase text-[#38BDF8] hover:bg-[#38BDF8] hover:text-[#050507] cursor-pointer"
                    >
                      {relId}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 border-t border-white/10 pt-3">
              <div className="font-mono-tech text-[9px] uppercase tracking-widest text-white/40">
                used in real builds
              </div>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {selectedNode.projects.map((projId) => {
                  const proj = PROJECTS.find((p) => p.id === projId)
                  return (
                    <span
                      key={projId}
                      className="rounded border border-white/15 bg-black/40 px-2 py-1 font-mono-tech text-[9px] text-white/80"
                    >
                      {proj ? proj.name : projId}
                    </span>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05. Digital Architecture Lab */}
      <section className="space-y-3">
        <div className="font-mono-tech text-[10px] uppercase tracking-widest text-white/50">
          05 // the digital architecture lab — ideas to software strata
        </div>
        <ArchitectureLab onLog={onLog} />
      </section>

      {/* Code Fragments & Development Tools */}
      <section className="grid gap-4 lg:grid-cols-12">
        <div className="space-y-2 lg:col-span-7">
          <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-widest text-white/50">
            <Code2 className="h-3.5 w-3.5 text-[#38BDF8]" />
            <span>code experiments &amp; field logs</span>
          </div>
          {ARCHIVE_ENTRIES.map((entry) => {
            const open = entry.id === openLogId
            return (
              <div
                key={entry.id}
                className="rounded-2xl border border-white/15 bg-white/[0.03] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => {
                    multiverseAudio.select()
                    setOpenLogId(open ? '' : entry.id)
                    onLog?.('code-log')
                  }}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-3 p-4 text-left hover:bg-white/[0.03] cursor-pointer"
                >
                  <div>
                    <div className="font-mono-tech text-[9px] uppercase tracking-widest text-[#38BDF8]">
                      {entry.index} · {entry.category}
                    </div>
                    <div className="mt-0.5 font-display text-sm font-bold text-white sm:text-base">
                      {entry.title}
                    </div>
                  </div>
                  <span className="font-mono-tech text-[10px] text-white/40">
                    {open ? '−' : '+'}
                  </span>
                </button>
                {open && (
                  <div className="space-y-3 border-t border-white/10 px-4 pb-4 pt-3">
                    <p className="text-xs leading-relaxed text-white/65">{entry.content}</p>
                    {entry.snippet && (
                      <pre className="overflow-x-auto rounded-xl border border-white/10 bg-black/60 p-3 font-mono-tech text-[11px] leading-relaxed text-[#38BDF8]">
                        {entry.snippet}
                      </pre>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <div className="space-y-2 lg:col-span-5">
          <div className="font-mono-tech text-[10px] uppercase tracking-widest text-white/50">
            engineering &amp; design domains
          </div>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.id}
                className="rounded-2xl border border-white/15 bg-white/[0.03] p-3.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-bold text-white">{group.title}</span>
                  <span className="font-mono-tech text-[9px] text-[#38BDF8]">{group.index}</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-1">
                  {group.items.map((item) => (
                    <span
                      key={item.name}
                      className="rounded border border-white/12 bg-black/40 px-2 py-0.5 font-mono-tech text-[9px] text-white/70"
                    >
                      {item.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export function CreationWorld({ onOpenCaseStudy, onLog, onNavigate }) {
  const [selectedId, setSelectedId] = useState(PROJECTS[0].id)
  const selectedProject = PROJECTS.find((p) => p.id === selectedId) || PROJECTS[0]

  return (
    <div className="space-y-8">
      <WorldHeader
        number="03"
        title="THE CREATION LAB"
        subtitle="Three built exhibitions"
        accent="#FF5733"
        nextWorld={WORLDS[3]}
        onNavigate={onNavigate}
      />

      {/* Architectural Project Portals */}
      <div className="grid gap-3 md:grid-cols-3">
        {PROJECTS.map((project) => {
          const active = project.id === selectedProject.id
          return (
            <button
              key={project.id}
              type="button"
              onClick={() => {
                multiverseAudio.select()
                setSelectedId(project.id)
                onLog?.('project-select', project.id)
              }}
              aria-pressed={active}
              className={`group rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                active
                  ? 'border-[#FF5733] bg-[#FF5733]/12 shadow-[0_0_28px_rgba(255,87,51,0.18)]'
                  : 'border-white/15 bg-white/[0.03] hover:border-white/35'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#FF5733]">
                  EXHIBITION {project.exhibitionCode} · {project.year}
                </span>
                <Layers className="h-3.5 w-3.5 text-white/40" />
              </div>
              <h3 className="mt-2 font-display text-xl font-extrabold tracking-tight text-white">
                {project.name}
              </h3>
              <p className="mt-0.5 text-xs text-white/60">{project.subtitle}</p>
              <div className="mt-3 flex flex-wrap gap-1">
                {project.techStack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-white/10 px-1.5 py-0.5 font-mono-tech text-[8px] text-white/55"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </button>
          )
        })}
      </div>

      {/* 03. Project X-Ray */}
      <section className="space-y-3 rounded-3xl border border-white/15 bg-black/45 p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#FF5733]">
              03 // project x-ray — disassemble {selectedProject.name}
            </div>
            <p className="mt-1 text-xs text-white/60">{selectedProject.description}</p>
          </div>
          {selectedProject.repoUrl && !selectedProject.repoIsPlaceholder && (
            <a
              href={selectedProject.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono-tech text-[10px] uppercase tracking-wider text-white/65 hover:text-[#FF5733]"
            >
              repo <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>

        <ProjectXRay
          key={selectedProject.id}
          project={selectedProject}
          onOpenCaseStudy={onOpenCaseStudy}
          onLog={onLog}
        />
      </section>
    </div>
  )
}

export function VoidWorld({ scrollRatio, onLog, onNavigate }) {
  return (
    <div className="space-y-6">
      <WorldHeader
        number="04"
        title="THE EXPERIMENTAL VOID"
        subtitle="Real-time generative universe"
        accent="#38BDF8"
        nextWorld={WORLDS[4]}
        onNavigate={onNavigate}
      />

      <p className="max-w-2xl text-xs leading-relaxed text-white/60 sm:text-sm">
        An interactive generative engine reacting to cursor movement, scroll depth, dragged light
        attractors, and five procedural algorithms. Switch modes, bend parameters, or export your
        composition as a PNG.
      </p>

      <GenerativeUniverse scrollRatio={scrollRatio} onLog={onLog} />
    </div>
  )
}

export function FutureWorld({ onLog, onNavigate }) {
  return (
    <div className="space-y-8">
      <WorldHeader
        number="05"
        title="THE FUTURE ARCHIVE"
        subtitle="Aspirations, clearly labelled"
        accent="#FFB057"
        onNavigate={onNavigate}
      />

      <div className="grid gap-5 lg:grid-cols-12">
        {/* Verified Present */}
        <div className="rounded-2xl border border-white/15 bg-white/[0.03] p-5 lg:col-span-5">
          <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-widest text-[#38BDF8]">
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>verified accomplishments (present)</span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-white/55">
            Everything in this column is already documented in the portfolio and backed by actual
            work.
          </p>
          <ul className="mt-4 space-y-2.5 border-t border-white/10 pt-4">
            {VERIFIED_NOW.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-xs leading-relaxed text-white/80"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Future Signals */}
        <div className="space-y-3 lg:col-span-7">
          <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-widest text-[#FFB057]">
            <Radio className="h-3.5 w-3.5" />
            <span>ongoing learning &amp; future aspirations (not yet shipped)</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {FUTURE_SIGNALS.map((signal) => (
              <button
                key={signal.id}
                type="button"
                onClick={() => {
                  multiverseAudio.select()
                  onLog?.('future-signal', signal.id)
                }}
                className="flex flex-col justify-between rounded-2xl border border-[#FFB057]/25 bg-[#FFB057]/[0.04] p-4 text-left transition-colors hover:border-[#FFB057]/60 cursor-pointer"
              >
                <div>
                  <span className="inline-block rounded-full border border-[#FFB057]/40 px-2 py-0.5 font-mono-tech text-[8px] uppercase tracking-widest text-[#FFB057]">
                    {signal.label}
                  </span>
                  <h3 className="mt-2 font-display text-base font-bold text-white">
                    {signal.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/60">{signal.note}</p>
                </div>
                <div className="mt-3 flex flex-wrap gap-1 border-t border-white/10 pt-2.5">
                  {signal.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-white/12 px-2 py-0.5 font-mono-tech text-[9px] text-white/60"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Gateway to Final Experience */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#FF5733]/35 bg-gradient-to-r from-[#FF5733]/15 via-black/40 to-[#FFB057]/10 p-6">
        <div>
          <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#FF5733]">
            end of multiverse sequence
          </div>
          <h3 className="mt-1 font-display text-2xl font-extrabold text-white">
            ENTER THE INFINITE EXIT
          </h3>
          <p className="mt-1 text-xs text-white/60">
            Review your local exploration summary and step back into the standard portfolio.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            multiverseAudio.finish()
            onNavigate('finale')
          }}
          className="inline-flex items-center gap-2 rounded-full bg-[#FF5733] px-5 py-3 font-mono-tech text-[11px] uppercase tracking-wider text-white transition-colors hover:bg-[#F3F1EC] hover:text-[#101010] cursor-pointer"
        >
          <span>proceed to exit</span>
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}

export function NullWorld({ onNavigate, onEnterUnknownGame }) {
  const [msgIndex, setMsgIndex] = useState(0)
  const [distort, setDistort] = useState(0)

  const cycleSignal = () => {
    multiverseAudio.anomaly()
    setMsgIndex((prev) => (prev + 1) % NULL_MESSAGES.length)
    setDistort((prev) => (prev + 1) % 3)
  }

  return (
    <div className="space-y-8 py-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#FF2D55]/30 pb-4">
        <div className="inline-flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.28em] text-[#FF2D55]">
          <Sparkles className="h-3.5 w-3.5 animate-spin" />
          <span>SECRET DIMENSION // {NULL_WORLD.name}</span>
        </div>
        <button
          type="button"
          onClick={() => {
            multiverseAudio.transition()
            onNavigate('hub')
          }}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/40 px-3.5 py-1.5 font-mono-tech text-[10px] uppercase tracking-wider text-[#38BDF8] hover:bg-[#38BDF8] hover:text-[#050507] cursor-pointer"
        >
          <RotateCcw className="h-3 w-3" />
          return to atlas
        </button>
      </div>

      {/* Impossible Geometry + Distorted Typography */}
      <div className="relative overflow-hidden rounded-3xl border border-[#FF2D55]/35 bg-black/65 p-8 text-center sm:p-12">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,45,85,0.18),transparent_55%),radial-gradient(circle_at_70%_70%,rgba(56,189,248,0.16),transparent_55%)]" />

        <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center space-y-6">
          <div
            className="relative flex h-36 w-36 items-center justify-center"
            style={{ perspective: '600px' }}
          >
            <div
              className="absolute inset-0 border border-[#FF2D55]/60 transition-transform duration-500"
              style={{ transform: `rotateX(${45 + distort * 22}deg) rotateY(${distort * 35}deg)` }}
            />
            <div
              className="absolute inset-4 border border-[#38BDF8]/60 transition-transform duration-500"
              style={{ transform: `rotateZ(${45 - distort * 18}deg) rotateX(60deg)` }}
            />
            <span className="font-mono-tech text-xs font-bold tracking-[0.35em] text-white">
              000
            </span>
          </div>

          <h2
            className="font-display text-5xl font-extrabold uppercase tracking-[-0.06em] text-white sm:text-7xl select-none"
            style={{
              textShadow: '3px 0 rgba(255,45,85,0.75), -3px 0 rgba(56,189,248,0.75)',
              transform: `skewX(${distort === 1 ? -8 : distort === 2 ? 6 : 0}deg)`,
            }}
          >
            NULL / 000
          </h2>

          <AnimatePresence mode="wait">
            <motion.p
              key={msgIndex}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="font-mono-tech text-xs uppercase tracking-widest text-[#38BDF8] sm:text-sm"
            >
              {NULL_MESSAGES[msgIndex]}
            </motion.p>
          </AnimatePresence>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={cycleSignal}
              className="inline-flex items-center gap-2 rounded-full border border-[#FF2D55] bg-[#FF2D55]/15 px-5 py-2.5 font-mono-tech text-[10px] uppercase tracking-widest text-white transition-colors hover:bg-[#FF2D55] cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              probe anomaly signal ({msgIndex + 1}/{NULL_MESSAGES.length})
            </button>

            {onEnterUnknownGame && (
              <button
                type="button"
                onClick={onEnterUnknownGame}
                className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/60 bg-[#38BDF8]/15 px-5 py-2.5 font-mono-tech text-[10px] uppercase tracking-widest text-[#38BDF8] transition-colors hover:bg-[#38BDF8] hover:text-[#050507] cursor-pointer"
              >
                <span>enter echo // null [08]</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export function InfiniteExit({
  visitedWorlds,
  interactions,
  dominantWorld,
  nullUnlocked,
  onReturnToPortfolio,
  onContactArya,
  onBackToAtlas,
}) {
  const summaryNote =
    JOURNEY_NOTES[dominantWorld] ||
    'You stepped through the multiverse with curiosity across systems and craft.'

  return (
    <div className="mx-auto max-w-4xl space-y-10 py-8 text-center">
      <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1 font-mono-tech text-[10px] uppercase tracking-[0.26em] text-[#FF5733]">
        <Compass className="h-3 w-3" />
        <span>12 // the infinite exit</span>
      </div>

      {/* Giant Typographic Sculpture */}
      <div className="space-y-4">
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[clamp(2.4rem,7vw,5.4rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.048em] text-white"
        >
          EVERYTHING STARTS
          <br />
          WITH AN <span className="text-[#FF5733]">IDEA.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25, duration: 0.6 }}
          className="font-mono-tech text-xs uppercase tracking-[0.28em] text-[#38BDF8] sm:text-sm"
        >
          WHAT WILL YOU BUILD NEXT?
        </motion.p>
      </div>

      {/* Local Session Exploration Summary */}
      <div className="mx-auto max-w-2xl rounded-2xl border border-white/15 bg-black/55 p-5 text-left backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#FF5733]">
            local session exploration summary
          </span>
          <span className="font-mono-tech text-[9px] uppercase tracking-widest text-white/40">
            stored in memory only
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-white/80">{summaryNote}</p>

        <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/10 pt-3 font-mono-tech">
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
            <div className="text-[9px] uppercase text-white/40">worlds</div>
            <div className="mt-0.5 text-base font-bold text-white">
              {visitedWorlds.length} / {WORLDS.length}
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
            <div className="text-[9px] uppercase text-white/40">interactions</div>
            <div className="mt-0.5 text-base font-bold text-white">{interactions}</div>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
            <div className="text-[9px] uppercase text-white/40">null / 000</div>
            <div className="mt-0.5 text-base font-bold text-[#FF5733]">
              {nullUnlocked ? 'FOUND' : 'SEALED'}
            </div>
          </div>
        </div>
      </div>

      {/* Final Destinations */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={onReturnToPortfolio}
          className="inline-flex items-center gap-2 rounded-full bg-[#F3F1EC] px-6 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#101010] transition-colors hover:bg-[#FF5733] hover:text-white cursor-pointer"
        >
          <span>RETURN TO PORTFOLIO</span>
          <ArrowUpRight className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={onContactArya}
          className="inline-flex items-center gap-2 rounded-full bg-[#FF5733] px-6 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-[#101010] cursor-pointer"
        >
          <Mail className="h-4 w-4" />
          <span>CONTACT ARYA</span>
        </button>

        <button
          type="button"
          onClick={onBackToAtlas}
          className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3.5 font-mono-tech text-xs uppercase tracking-wider text-white/75 transition-colors hover:border-white hover:text-white cursor-pointer"
        >
          <span>BACK TO ATLAS</span>
        </button>
      </div>
    </div>
  )
}
