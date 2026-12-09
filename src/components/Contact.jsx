import { lazy, Suspense, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUp, ArrowUpRight, Check, Copy, Mail, Radio, Send } from 'lucide-react'
import { useExperience } from '../context/experienceContextDef'
import { PROFILE } from '../data/portfolioData'
import { soundEngine } from '../utils/soundEngine'
import { MagneticButton } from './MagneticButton'
import { SplitText } from './SplitText'

const Contact3DScene = lazy(() =>
  import('./Contact3DScene').then((m) => ({ default: m.Contact3DScene })),
)

const CURRENT_YEAR = new Date().getFullYear()

export function Contact({ onOpenMessageModal }) {
  const [copied, setCopied] = useState(false)
  const [secretRevealed, setSecretRevealed] = useState(false)
  const { unknownMode, toggleUnknownMode, effectiveMotion } = useExperience()
  const reduced = effectiveMotion === 'off'

  const handleCopyEmail = async () => {
    soundEngine.click()
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${PROFILE.contact.email}`
    }
  }

  const scrollToTop = () => {
    soundEngine.click()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer
      id="contact"
      className={`relative z-10 text-[#F3F1EC] pt-24 sm:pt-32 pb-10 overflow-hidden ${
        unknownMode ? 'bg-[#05070C]' : 'bg-[#101010]'
      }`}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 swiss-grid-dark opacity-50" />

      {/* Atmospheric radial glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[380px] rounded-full blur-3xl ${
          unknownMode ? 'bg-[#38BDF8]/14' : 'bg-[#FF5733]/15'
        }`}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Chapter 06 Closing Exhibition */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="space-y-10 pb-16 border-b border-white/15"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono-tech uppercase tracking-[0.22em]">
            <span className="text-[#FF5733] font-semibold">CHAPTER 06 — CONTACT</span>
            <span className="text-white/50">MAGELANG, INDONESIA</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-8">
              <div className="space-y-5">
                <div className="space-y-2.5">
                  <div className="inline-flex items-center gap-2.5 text-[11px] font-mono-tech uppercase tracking-[0.24em] text-[#FF5733]">
                    <span className="w-1.5 h-1.5 bg-[#FF5733] inline-block" />
                    <span>End of Exhibition — Signal Open</span>
                  </div>
                  <SplitText
                    as="p"
                    segments={[
                      { text: 'THE NEXT IDEA' },
                      { text: 'STARTS HERE.', className: 'text-[#FF5733]' },
                    ]}
                    className="font-display font-extrabold text-[clamp(1.65rem,4.4vw,2.9rem)] tracking-[-0.035em] leading-[1.04] uppercase"
                    stagger={0.06}
                  />
                </div>

                <h2 className="font-display font-extrabold text-[clamp(2.8rem,8vw,5.75rem)] tracking-[-0.048em] leading-[0.86] uppercase">
                  <SplitText
                    as="span"
                    segments={[{ text: "LET'S MAKE" }]}
                    className="block"
                    stagger={0.07}
                    delay={0.05}
                  />
                  <SplitText
                    as="span"
                    segments={[
                      {
                        text: 'SOMETHING',
                        className:
                          'text-stroke-light hover:text-[#F3F1EC] transition-colors duration-300',
                      },
                    ]}
                    className="block"
                    stagger={0.07}
                    delay={0.12}
                  />
                  <SplitText
                    as="span"
                    segments={[
                      {
                        text: 'MATTER',
                        suffix: '.',
                        suffixClassName: unknownMode ? 'text-[#38BDF8]' : 'text-[#FF5733]',
                      },
                    ]}
                    className="block"
                    stagger={0.07}
                    delay={0.19}
                  />
                </h2>
                <p className="text-base sm:text-lg text-white/65 max-w-xl leading-relaxed">
                  {PROFILE.contact.subheadline}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <MagneticButton
                  type="button"
                  data-cursor="MESSAGE"
                  onClick={() => {
                    soundEngine.open()
                    onOpenMessageModal()
                  }}
                  className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#FF5733] text-white text-sm font-semibold hover:bg-[#F3F1EC] hover:text-[#101010] transition-all duration-300 cursor-pointer shadow-lg"
                >
                  <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  <span>Start a Conversation</span>
                </MagneticButton>

                <MagneticButton
                  as="a"
                  href={`mailto:${PROFILE.contact.email}`}
                  className="inline-flex items-center gap-2.5 px-6 py-4 rounded-full border border-white/25 text-sm font-medium text-[#F3F1EC] hover:border-[#FF5733] hover:text-[#FF5733] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email Direct</span>
                </MagneticButton>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2.5 px-5 py-4 rounded-full border border-white/15 bg-white/[0.04] text-xs font-mono-tech text-white/80 hover:border-white transition-colors cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4 text-[#FF5733]" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Email Copied!' : PROFILE.contact.email}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-4">
              <Suspense
                fallback={
                  <div className="h-64 sm:h-80 w-full flex items-center justify-center">
                    <div className="w-36 h-36 rounded-full border border-white/15 flex items-center justify-center font-mono-tech text-xs text-[#FF5733]">
                      MAGELANG 3D
                    </div>
                  </div>
                }
              >
                <Contact3DScene />
              </Suspense>
            </div>
          </div>
        </motion.div>

        {/* Contact Channels Bento Row */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-3 gap-5 border-b border-white/15">
          {/* Email */}
          <a
            href={`mailto:${PROFILE.contact.email}`}
            className="group p-6 rounded-2xl bg-white/[0.04] border border-white/15 hover:border-[#FF5733] transition-colors flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between text-xs font-mono-tech text-white/50">
              <span>{PROFILE.contact.emailIsPlaceholder ? 'EMAIL (PLACEHOLDER)' : 'EMAIL'}</span>
              <Mail className="w-4 h-4 text-white/60 group-hover:text-[#FF5733] transition-colors" />
            </div>
            <div>
              <div className="font-display font-bold text-lg text-[#F3F1EC] group-hover:text-[#FF5733] transition-colors break-all">
                {PROFILE.contact.email}
              </div>
              <p className="text-xs text-white/50 mt-1">Direct inquiries &amp; collaboration</p>
            </div>
          </a>

          {/* GitHub */}
          <a
            href={PROFILE.contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-6 rounded-2xl bg-white/[0.04] border border-white/15 hover:border-[#FF5733] transition-colors flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between text-xs font-mono-tech text-white/50">
              <span>GITHUB</span>
              <ArrowUpRight className="w-4 h-4 text-white/60 group-hover:text-[#FF5733] transition-colors" />
            </div>
            <div>
              <div className="font-display font-bold text-lg text-[#F3F1EC] group-hover:text-[#FF5733] transition-colors">
                {PROFILE.contact.githubDisplay}
              </div>
              <p className="text-xs text-white/50 mt-1">Repositories, experiments &amp; open code</p>
            </div>
          </a>

          {/* Instagram */}
          <a
            href={PROFILE.contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-6 rounded-2xl bg-white/[0.04] border border-white/15 hover:border-[#FF5733] transition-colors flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between text-xs font-mono-tech text-white/50">
              <span>{PROFILE.contact.instagramIsPlaceholder ? 'INSTAGRAM (PLACEHOLDER)' : 'INSTAGRAM'}</span>
              <ArrowUpRight className="w-4 h-4 text-white/60 group-hover:text-[#FF5733] transition-colors" />
            </div>
            <div>
              <div className="font-display font-bold text-lg text-[#F3F1EC] group-hover:text-[#FF5733] transition-colors">
                {PROFILE.contact.instagramDisplay}
              </div>
              <p className="text-xs text-white/50 mt-1">Design notes &amp; daily updates</p>
            </div>
          </a>
        </div>

        {/* Interactive Footer Identity + Secret Visual Detail */}
        <div className="pt-12 pb-8 border-b border-white/15 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => {
                soundEngine.click()
                setSecretRevealed((prev) => !prev)
              }}
              data-cursor="SECRET"
              title="Click to inspect hidden colophon proof"
              className="group text-left cursor-pointer select-none"
            >
              <div className="font-display font-extrabold tracking-[-0.055em] leading-[0.84] text-[15vw] sm:text-[5.5rem] lg:text-[7.25rem] text-[#F3F1EC] group-hover:text-[#FF5733] transition-colors duration-300">
                {PROFILE.footer.brand}
              </div>
            </button>

            <div className="font-mono-tech text-xs sm:text-sm uppercase tracking-[0.22em] text-white/75 space-y-1">
              {PROFILE.footer.lines.map((line) => (
                <div key={line}>{line}</div>
              ))}
            </div>
          </div>

          {/* Secret Colophon Detail revealed on click or Unknown Mode */}
          <div className="space-y-2 text-left md:text-right font-mono-tech text-[11px]">
            {(secretRevealed || unknownMode) && (
              <div className="inline-block px-3.5 py-2 rounded-xl bg-white/[0.05] border border-[#FF5733]/40 text-[#FF5733]">
                PROOF // MAGELANG STUDIO · {PROFILE.coordinates} · TIP: TYPE &ldquo;ARYA&rdquo;
              </div>
            )}
            <div className="text-white/45">
              &copy; {CURRENT_YEAR} {PROFILE.name}. ALL RIGHTS RESERVED.
            </div>
          </div>
        </div>

        {/* Footer Bottom Colophon */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <div className="flex items-center gap-3 font-mono-tech text-[11px] uppercase tracking-wider">
            <span>SMKN 2 MAGELANG · PPLG</span>
            <span className="opacity-30">/</span>
            <span>{PROFILE.creativeDirection}</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => toggleUnknownMode()}
              title="Toggle secret telemetry mode"
              aria-label="Toggle secret exploration mode"
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-mono-tech transition-colors cursor-pointer ${
                unknownMode
                  ? 'border-[#38BDF8] text-[#38BDF8] bg-[#38BDF8]/10'
                  : 'border-white/15 text-white/45 hover:text-[#38BDF8] hover:border-[#38BDF8]/50'
              }`}
            >
              <Radio className="w-3 h-3" />
              <span>{unknownMode ? 'UNKNOWN:ON' : '[?]'}</span>
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-xs font-mono-tech uppercase tracking-wider text-white/80 hover:text-[#FF5733] transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
