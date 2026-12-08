import { Layers, Move3d, Sparkles } from 'lucide-react'
import { useExperience } from '../context/experienceContextDef'
import { soundEngine } from '../utils/soundEngine'

export function Hero3DControls({ mode, onChangeMode }) {
  const { isDark, unknownMode } = useExperience()

  const modes = [
    { id: 'studio', label: 'Obsidian' },
    { id: 'chrome', label: 'Chrome' },
    { id: 'prism', label: 'Prism' },
    { id: 'wire', label: 'Wire' },
  ]

  return (
    <div
      className={`inline-flex items-center gap-1.5 sm:gap-2 p-1.5 rounded-full backdrop-blur-md border shadow-sm transition-colors ${
        unknownMode
          ? 'bg-[#0D1119]/90 border-[#38BDF8]/30 text-[#F3F1EC]'
          : isDark
            ? 'bg-[#171719]/90 border-white/15 text-[#F3F1EC]'
            : 'bg-white/90 border-black/15 text-[#101010]'
      }`}
    >
      <span className="pl-2 pr-1 inline-flex items-center gap-1.5 text-[10px] font-mono-tech theme-muted">
        <Move3d className="w-3.5 h-3.5 text-[#FF5733]" />
        <span className="hidden sm:inline">DRAG / CLICK</span>
      </span>
      <span className="w-px h-4 bg-current opacity-15" />
      {modes.map((m) => (
        <button
          key={m.id}
          type="button"
          onClick={() => {
            soundEngine.click()
            onChangeMode(m.id)
          }}
          className={`px-2 sm:px-2.5 py-1 rounded-full text-[10px] font-mono-tech uppercase tracking-wider transition-colors cursor-pointer ${
            mode === m.id
              ? unknownMode
                ? 'bg-[#38BDF8] text-[#07090E] font-semibold'
                : isDark
                  ? 'bg-[#F3F1EC] text-[#101010] font-semibold'
                  : 'bg-[#101010] text-[#F3F1EC]'
              : 'theme-muted hover:text-[#FF5733]'
          }`}
        >
          {m.label}
        </button>
      ))}
      {unknownMode ? (
        <Sparkles className="w-3 h-3 text-[#38BDF8] mr-1.5 hidden sm:inline" />
      ) : (
        <Layers className="w-3 h-3 theme-muted mr-1.5 hidden sm:inline" />
      )}
    </div>
  )
}
