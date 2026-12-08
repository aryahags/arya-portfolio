import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Download, Printer, Send, X } from 'lucide-react'
import { PROFILE, PROJECTS, SKILL_GROUPS, TIMELINE } from '../data/portfolioData'

function ModalShell({ open, onClose, title, subtitle, maxWidth = 'max-w-4xl', children }) {
  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            onClick={(e) => e.stopPropagation()}
            className={`w-full ${maxWidth} rounded-3xl theme-bg border theme-border shadow-2xl overflow-hidden my-auto`}
          >
            <div className="flex items-center justify-between px-6 py-4 theme-surface border-b theme-border">
              <div>
                <h3 className="font-display font-bold text-lg">{title}</h3>
                {subtitle && <p className="text-xs font-mono-tech theme-muted">{subtitle}</p>}
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={onClose}
                className="w-9 h-9 rounded-full border theme-border flex items-center justify-center hover:bg-[#FF5C35] hover:text-white hover:border-[#FF5C35] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[82vh] overflow-y-auto">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function CVModal({ open, onClose }) {
  const handleDownloadHTML = () => {
    const htmlContent = `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>${PROFILE.name} — CV</title>
<style>
  body { font-family: Inter, Arial, sans-serif; color: #171717; background: #fff; max-width: 800px; margin: 40px auto; padding: 0 24px; line-height: 1.5; }
  h1 { margin: 0; font-size: 28px; }
  .accent { color: #FF5C35; }
  .meta { color: #666; font-size: 13px; margin-top: 4px; }
  h2 { font-size: 13px; letter-spacing: 0.12em; text-transform: uppercase; border-bottom: 1px solid #E5E5E5; padding-bottom: 6px; margin-top: 28px; }
  .item { margin-top: 12px; }
  .item strong { display: block; }
  .muted { color: #666; font-size: 13px; }
</style>
</head>
<body>
  <h1>${PROFILE.name} <span class="accent">.</span></h1>
  <div class="meta">${PROFILE.role} · ${PROFILE.location} · ${PROFILE.contact.githubDisplay} · ${PROFILE.contact.email}</div>
  <h2>Profile</h2>
  <p>${PROFILE.about.description}</p>
  <h2>Education &amp; Experience</h2>
  ${TIMELINE.map(
    (t) => `<div class="item"><strong>${t.title} (${t.period})</strong><div class="muted">${t.organization} — ${t.location}</div><p>${t.description}</p></div>`,
  ).join('')}
  <h2>Selected Projects</h2>
  ${PROJECTS.map(
    (p) => `<div class="item"><strong>${p.name} — ${p.subtitle}</strong><div class="muted">${p.techStack.join(' · ')}</div><p>${p.description}</p></div>`,
  ).join('')}
  <h2>Technical Skills</h2>
  ${SKILL_GROUPS.map(
    (g) => `<div class="item"><strong>${g.title}:</strong> ${g.items.map((i) => i.name).join(', ')}</div>`,
  ).join('')}
</body>
</html>`

    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'Arya-Shafa-Akbar-CV.html'
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
  }

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Curriculum Vitae"
      subtitle="SWISS A4 EDITION · PRINTABLE / DOWNLOADABLE"
      maxWidth="max-w-3xl"
    >
      <div className="p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b theme-border">
          <span className="text-xs font-mono-tech theme-muted">
            Save as PDF via Print or download portable HTML copy.
          </span>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#171717] text-white text-xs font-medium hover:bg-[#FF5C35] transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadHTML}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border theme-border theme-surface text-xs font-medium hover:border-[#FF5C35] transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download HTML</span>
            </button>
          </div>
        </div>

        {/* Printable CV Sheet (Always high-contrast paper for clean print) */}
        <div
          id="cv-printable"
          className="rounded-2xl bg-white text-[#171717] border border-[#E5E5E5] p-6 sm:p-8 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#E5E5E5]">
            <div>
              <h4 className="font-display font-extrabold text-2xl text-[#171717]">
                {PROFILE.name}
                <span className="text-[#FF5C35]">.</span>
              </h4>
              <p className="text-sm font-medium text-[#777777]">{PROFILE.role}</p>
            </div>
            <div className="text-xs font-mono-tech text-[#777777] sm:text-right space-y-0.5">
              <div>{PROFILE.location}</div>
              <div>{PROFILE.contact.githubDisplay}</div>
              <div>{PROFILE.contact.email}</div>
            </div>
          </div>

          <div>
            <div className="text-[11px] font-mono-tech uppercase tracking-widest text-[#FF5C35] mb-2">
              Summary
            </div>
            <p className="text-sm text-[#171717]/85 leading-relaxed">
              {PROFILE.about.description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <div className="text-[11px] font-mono-tech uppercase tracking-widest text-[#FF5C35] mb-2.5">
                Education &amp; Experience
              </div>
              <div className="space-y-3">
                {TIMELINE.map((t) => (
                  <div key={t.index} className="text-xs">
                    <div className="font-semibold text-[#171717]">{t.title}</div>
                    <div className="text-[#777777]">
                      {t.organization} · {t.period}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="text-[11px] font-mono-tech uppercase tracking-widest text-[#FF5C35] mb-2.5">
                Core Tech Stack
              </div>
              <div className="space-y-2.5 text-xs">
                {SKILL_GROUPS.map((g) => (
                  <div key={g.id}>
                    <span className="font-semibold text-[#171717]">{g.title}: </span>
                    <span className="text-[#777777]">
                      {g.items.map((item) => item.name).join(', ')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="text-[11px] font-mono-tech uppercase tracking-widest text-[#FF5C35] mb-2.5">
              Selected Projects
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {PROJECTS.map((p) => (
                <div key={p.id} className="p-3 rounded-xl bg-[#F8F8F6] border border-[#E5E5E5] text-xs">
                  <div className="font-bold text-[#171717]">{p.name}</div>
                  <div className="text-[#777777] mt-0.5">{p.subtitle}</div>
                  <div className="font-mono-tech text-[10px] text-[#FF5C35] mt-2">
                    {p.techStack.join(' · ')}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </ModalShell>
  )
}

export function ContactModal({ open, onClose }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: 'Web Project Inquiry',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return
    setSubmitted(true)
  }

  const resetAndClose = () => {
    setSubmitted(false)
    setForm({ name: '', email: '', subject: 'Web Project Inquiry', message: '' })
    onClose()
  }

  const mailtoHref = `mailto:${PROFILE.contact.email}?subject=${encodeURIComponent(
    `[${form.subject}] from ${form.name || 'Visitor'}`,
  )}&body=${encodeURIComponent(`${form.message}\n\nReply to: ${form.email}`)}`

  return (
    <ModalShell
      open={open}
      onClose={resetAndClose}
      title="Send a Message"
      subtitle={`TO: ${PROFILE.contact.email}`}
      maxWidth="max-w-xl"
    >
      <div className="p-6 sm:p-8">
        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="font-display font-bold text-xl">Message Prepared!</h4>
            <p className="text-sm theme-muted max-w-sm mx-auto">
              Thank you, <span className="font-medium">{form.name}</span>. Launch your email client
              directly below to send your note.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FF5C35] text-white text-xs font-medium hover:opacity-90 transition-opacity"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Open Email App</span>
              </a>
              <button
                type="button"
                onClick={resetAndClose}
                className="px-5 py-2.5 rounded-full border theme-border theme-surface text-xs font-medium hover:border-[#FF5C35] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1.5">
                <span className="text-xs font-mono-tech uppercase tracking-wider theme-muted">
                  Your Name
                </span>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Alex Rivera"
                  className="w-full px-3.5 py-2.5 rounded-xl theme-surface border theme-border text-sm focus:outline-none focus:border-[#FF5C35]"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-mono-tech uppercase tracking-wider theme-muted">
                  Email Address
                </span>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@domain.com"
                  className="w-full px-3.5 py-2.5 rounded-xl theme-surface border theme-border text-sm focus:outline-none focus:border-[#FF5C35]"
                />
              </label>
            </div>

            <label className="block space-y-1.5">
              <span className="text-xs font-mono-tech uppercase tracking-wider theme-muted">
                Topic
              </span>
              <select
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl theme-surface border theme-border text-sm focus:outline-none focus:border-[#FF5C35]"
              >
                <option>Web Project Inquiry</option>
                <option>Internship / PKL Opportunity</option>
                <option>UI/UX Collaboration</option>
                <option>General Hello</option>
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-mono-tech uppercase tracking-wider theme-muted">
                Message
              </span>
              <textarea
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project, timeline, or idea..."
                className="w-full px-3.5 py-2.5 rounded-xl theme-surface border theme-border text-sm focus:outline-none focus:border-[#FF5C35] resize-none"
              />
            </label>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={resetAndClose}
                className="px-4 py-2.5 rounded-full text-xs font-medium theme-muted hover:text-[#FF5C35] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#FF5C35] text-white text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send Message</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </ModalShell>
  )
}
