import { AnimatePresence, motion } from 'framer-motion'
import { Moon, Radio, SlidersHorizontal, Sparkles, Sun, Volume2, VolumeX, X } from 'lucide-react'
import { useExperience } from '../context/experienceContextDef'

export function ExperiencePanel() {
  const {
    theme,
    isDark,
    motionEnabled,
    motionIntensity,
    soundEnabled,
    unknownMode,
    unknownDiscovered,
    settingsOpen,
    setSettingsOpen,
    setTheme,
    toggleMotion,
    setMotionIntensity,
    toggleSound,
    toggleUnknownMode,
  } = useExperience()

  return (
    <div className="fixed bottom-5 left-5 z-40">
      <AnimatePresence>
        {settingsOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-label="Experience Settings"
            className="mb-3 w-76 sm:w-80 rounded-2xl theme-surface border theme-border shadow-2xl p-4 space-y-4"
          >
            <div className="flex items-center justify-between pb-2.5 border-b theme-border">
              <div>
                <div className="text-[10px] font-mono-tech uppercase tracking-widest text-[#FF5C35]">
                  EXPERIENCE CONTROLS
                </div>
                <div className="font-display font-bold text-sm">Atmosphere &amp; Accessibility</div>
              </div>
              <button
                type="button"
                aria-label="Close experience settings"
                onClick={() => setSettingsOpen(false)}
                className="w-7 h-7 rounded-full border theme-border flex items-center justify-center theme-muted hover:text-[#FF5C35] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Theme Mode */}
            <div className="space-y-1.5">
              <div className="text-[11px] font-mono-tech uppercase tracking-wider theme-muted">
                Appearance
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setTheme('light')}
                  className={`flex items-center justify-center gap-2 py-2 rounded-xl border text-xs font-medium transition-colors cursor-pointer ${
                    theme === 'light' && !unknownMode
                      ? 'bg-[#171717] text-white border-[#171717]'
                      : 'theme-border theme-muted hover:text-[#FF5C35]'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5" />
                  <span>Light</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTheme('dark')}
                  className={`flex items-center justify-center gap-2 py-2 rounded-xl border text-xs font-medium transition-colors cursor-pointer ${
                    theme === 'dark' || unknownMode
                      ? 'bg-[#FF5C35] text-white border-[#FF5C35]'
                      : 'theme-border theme-muted hover:text-[#FF5C35]'
                  }`}
                >
                  <Moon className="w-3.5 h-3.5" />
                  <span>Dark</span>
                </button>
              </div>
            </div>

            {/* Motion Toggle & Intensity */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono-tech uppercase tracking-wider theme-muted">
                  Motion Effects
                </span>
                <button
                  type="button"
                  onClick={toggleMotion}
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono-tech border cursor-pointer ${
                    motionEnabled
                      ? 'bg-[#FF5C35]/15 text-[#FF5C35] border-[#FF5C35]/40'
                      : 'theme-border theme-muted'
                  }`}
                >
                  {motionEnabled ? 'ENABLED' : 'OFF'}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setMotionIntensity('full')}
                  className={`py-1.5 rounded-xl border text-xs font-medium transition-colors cursor-pointer ${
                    motionEnabled && motionIntensity === 'full'
                      ? isDark
                        ? 'bg-[#F4F4F0] text-[#171717] border-[#F4F4F0]'
                        : 'bg-[#171717] text-white border-[#171717]'
                      : 'theme-border theme-muted'
                  }`}
                >
                  Full Intensity
                </button>
                <button
                  type="button"
                  onClick={() => setMotionIntensity('reduced')}
                  className={`py-1.5 rounded-xl border text-xs font-medium transition-colors cursor-pointer ${
                    motionEnabled && motionIntensity === 'reduced'
                      ? isDark
                        ? 'bg-[#F4F4F0] text-[#171717] border-[#F4F4F0]'
                        : 'bg-[#171717] text-white border-[#171717]'
                      : 'theme-border theme-muted'
                  }`}
                >
                  Reduced
                </button>
              </div>
            </div>

            {/* Sound Effects */}
            <div className="flex items-center justify-between pt-2 border-t theme-border">
              <div className="flex items-center gap-2">
                {soundEnabled ? (
                  <Volume2 className="w-4 h-4 text-[#FF5C35]" />
                ) : (
                  <VolumeX className="w-4 h-4 theme-muted" />
                )}
                <div>
                  <div className="text-xs font-medium">Subtle Sound FX</div>
                  <div className="text-[10px] font-mono-tech theme-muted">Default: OFF</div>
                </div>
              </div>
              <button
                type="button"
                onClick={toggleSound}
                className={`px-3 py-1 rounded-full text-[10px] font-mono-tech border transition-colors cursor-pointer ${
                  soundEnabled
                    ? 'bg-[#FF5C35] text-white border-[#FF5C35]'
                    : 'theme-border theme-muted hover:border-[#FF5C35]'
                }`}
              >
                {soundEnabled ? 'ON' : 'OFF'}
              </button>
            </div>

            {/* Unknown Mode (shown once discovered or active) */}
            {(unknownDiscovered || unknownMode) && (
              <div className="flex items-center justify-between pt-2 border-t theme-border">
                <div className="flex items-center gap-2">
                  <Radio className="w-4 h-4 text-[#38BDF8]" />
                  <div>
                    <div className="text-xs font-medium">Unknown Mode</div>
                    <div className="text-[10px] font-mono-tech text-[#38BDF8]">
                      Secret Exploration Layer
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleUnknownMode()}
                  className={`px-3 py-1 rounded-full text-[10px] font-mono-tech border transition-colors cursor-pointer ${
                    unknownMode
                      ? 'bg-[#38BDF8] text-[#06070A] border-[#38BDF8] font-semibold'
                      : 'theme-border theme-muted hover:border-[#38BDF8]'
                  }`}
                >
                  {unknownMode ? 'ACTIVE' : 'ENTER'}
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle Floating Pill Trigger */}
      <button
        type="button"
        onClick={() => setSettingsOpen(!settingsOpen)}
        aria-label="Toggle experience controls"
        className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full border shadow-lg backdrop-blur-md text-[11px] font-mono-tech transition-all cursor-pointer ${
          unknownMode
            ? 'bg-[#0D1017]/90 border-[#38BDF8]/40 text-[#38BDF8]'
            : 'theme-surface border theme-border hover:border-[#FF5C35]'
        }`}
      >
        {unknownMode ? (
          <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
        ) : (
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#FF5C35]" />
        )}
        <span className="hidden 2xl:inline">{unknownMode ? 'UNKNOWN' : 'CONTROLS'}</span>
      </button>
    </div>
  )
}
