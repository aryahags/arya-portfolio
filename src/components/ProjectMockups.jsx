import { useState } from 'react'
import {
  Calendar,
  CheckCircle2,
  Clock,
  HeartHandshake,
  LayoutGrid,
} from 'lucide-react'

function BrowserFrame({ url, badge, children, dark = false, headerSlot = null }) {
  return (
    <div
      className={`w-full h-full rounded-xl overflow-hidden border flex flex-col ${
        dark
          ? 'bg-[#171717] border-white/15 text-[#F8F8F6]'
          : 'bg-white border-[#E5E5E5] text-[#171717]'
      }`}
    >
      {/* Browser Top Chrome */}
      <div
        className={`flex items-center justify-between gap-2 px-3.5 py-2.5 border-b text-[11px] font-mono-tech ${
          dark ? 'border-white/10 bg-[#1F1F1F]' : 'border-[#E5E5E5] bg-[#F8F8F6]'
        }`}
      >
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5C35]" />
          <span className={`w-2.5 h-2.5 rounded-full ${dark ? 'bg-white/20' : 'bg-[#D4D4D0]'}`} />
          <span className={`w-2.5 h-2.5 rounded-full ${dark ? 'bg-white/20' : 'bg-[#D4D4D0]'}`} />
        </div>
        <div
          className={`px-2.5 py-0.5 rounded border truncate max-w-[55%] text-[10px] ${
            dark
              ? 'bg-[#171717] border-white/10 text-white/60'
              : 'bg-white border-[#E5E5E5] text-[#777777]'
          }`}
        >
          {url}
        </div>
        {headerSlot || (
          <span className="text-[10px] uppercase tracking-wider text-[#FF5C35] font-medium shrink-0">
            {badge}
          </span>
        )}
      </div>

      {/* Rendered Product Screen */}
      <div className="flex-1 overflow-hidden">{children}</div>
    </div>
  )
}

export function ProjectMockup({
  projectId,
  interactive = false,
  controlledView = null,
}) {
  const [internalView, setInternalView] = useState('primary')
  const subView = controlledView || internalView

  if (projectId === 'emasjid') {
    const viewSwitcher = interactive && !controlledView ? (
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => setInternalView('primary')}
          className={`px-2 py-0.5 rounded text-[10px] cursor-pointer ${
            subView === 'primary' ? 'bg-[#171717] text-white' : 'text-[#777777]'
          }`}
        >
          Portal
        </button>
        <button
          type="button"
          onClick={() => setInternalView('secondary')}
          className={`px-2 py-0.5 rounded text-[10px] cursor-pointer ${
            subView === 'secondary' ? 'bg-[#FF5C35] text-white' : 'text-[#777777]'
          }`}
        >
          Admin CMS
        </button>
      </div>
    ) : null

    return (
      <BrowserFrame url="emasjid.id/portal" badge="PORTAL + CMS" headerSlot={viewSwitcher}>
        <div className="h-full p-4 sm:p-5 bg-[#F8F8F6] text-[#171717] flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-[#171717] text-white flex items-center justify-center text-[11px] font-bold">
                eM
              </div>
              <div>
                <div className="text-xs font-bold">eMasjid Portal</div>
                <div className="text-[10px] text-[#777777] font-mono-tech">
                  Community Information &amp; CMS
                </div>
              </div>
            </div>
            <div className="flex gap-1.5 text-[10px] font-mono-tech">
              <span className="px-2 py-0.5 rounded bg-white border border-[#E5E5E5]">Jadwal</span>
              <span className="px-2 py-0.5 rounded bg-white border border-[#E5E5E5]">Donasi</span>
              <span className="px-2 py-0.5 rounded bg-[#FF5C35] text-white">Admin</span>
            </div>
          </div>

          {subView === 'secondary' ? (
            <div className="flex-1 rounded-lg bg-white border border-[#E5E5E5] p-4 flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-2">
                <span className="text-xs font-bold">Admin Ledger &amp; CMS Console</span>
                <span className="text-[10px] font-mono-tech text-emerald-600">TAKMIR PANEL</span>
              </div>
              <div className="space-y-2 text-[11px]">
                {[
                  { item: 'Pencatatan Donasi Masuk', type: 'Infaq & Campaign', value: 'Ledger' },
                  { item: 'Kelola Berita & Artikel', type: 'CMS Module', value: 'Publish' },
                  { item: 'Program & Galeri Foto', type: 'Community Media', value: 'Album' },
                ].map((entry) => (
                  <div
                    key={entry.item}
                    className="flex items-center justify-between p-2 rounded bg-[#F8F8F6] border border-[#E5E5E5]"
                  >
                    <div>
                      <div className="font-medium">{entry.item}</div>
                      <div className="text-[10px] text-[#777777] font-mono-tech">{entry.type}</div>
                    </div>
                    <span className="font-mono-tech text-[10px] font-semibold text-[#FF5C35]">
                      {entry.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <>
              <div className="rounded-lg bg-[#171717] text-white p-3">
                <div className="flex items-center justify-between text-[10px] font-mono-tech text-white/60 mb-2">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#FF5C35]" />
                    AUTO JADWAL SHOLAT · MAGELANG
                  </span>
                  <span>SYURUQ 05:38</span>
                </div>
                <div className="grid grid-cols-5 gap-1.5 text-center">
                  {[
                    { name: 'Subuh', time: '04:22' },
                    { name: 'Dzuhur', time: '11:46', active: true },
                    { name: 'Ashar', time: '15:04' },
                    { name: 'Maghrib', time: '17:52' },
                    { name: 'Isya', time: '19:03' },
                  ].map((s) => (
                    <div
                      key={s.name}
                      className={`py-1.5 px-1 rounded ${
                        s.active ? 'bg-[#FF5C35] text-white' : 'bg-white/5 text-white/90'
                      }`}
                    >
                      <div className="text-[9px] opacity-80">{s.name}</div>
                      <div className="text-[11px] font-mono-tech font-semibold">{s.time}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 flex-1">
                <div className="rounded-lg bg-white border border-[#E5E5E5] p-3 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono-tech text-[#777777] uppercase">
                      Daftar Donasi
                    </span>
                    <HeartHandshake className="w-3.5 h-3.5 text-[#FF5C35]" />
                  </div>
                  <div>
                    <div className="text-sm font-bold font-display">Transparent Ledger</div>
                    <div className="w-full h-1.5 bg-[#EFEFEA] rounded-full mt-1.5 overflow-hidden">
                      <div className="w-3/4 h-full bg-[#FF5C35] rounded-full" />
                    </div>
                    <div className="text-[10px] text-[#777777] mt-1">
                      Incoming Infaq &amp; Campaign Tracking
                    </div>
                  </div>
                </div>

                <div className="rounded-lg bg-white border border-[#E5E5E5] p-3 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono-tech text-[#777777] uppercase">
                      Program &amp; Berita
                    </span>
                    <Calendar className="w-3.5 h-3.5 text-[#171717]" />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1.5 text-[10px]">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                      <span className="truncate font-medium">Program Masjid &amp; Berita</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px]">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                      <span className="truncate font-medium">Artikel &amp; Galeri Foto</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px]">
                      <CheckCircle2 className="w-3 h-3 text-[#FF5C35] shrink-0" />
                      <span className="truncate text-[#777777]">Modular PKL Theme</span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </BrowserFrame>
    )
  }

  const blueprintSwitcher = interactive && !controlledView ? (
    <div className="flex items-center gap-1">
      <button
        type="button"
        onClick={() => setInternalView('primary')}
        className={`px-2 py-0.5 rounded text-[10px] cursor-pointer ${
          subView === 'primary' ? 'bg-[#FF5C35] text-white' : 'text-white/60'
        }`}
      >
        Editorial
      </button>
      <button
        type="button"
        onClick={() => setInternalView('secondary')}
        className={`px-2 py-0.5 rounded text-[10px] cursor-pointer ${
          subView === 'secondary' ? 'bg-white text-[#171717]' : 'text-white/60'
        }`}
      >
        Blueprint
      </button>
    </div>
  ) : null

  return (
    <BrowserFrame url="aryashafa.dev" badge="SWISS GRID" dark headerSlot={blueprintSwitcher}>
      <div
        className={`h-full p-4 sm:p-5 flex flex-col justify-between ${
          subView === 'secondary'
            ? 'bg-[#171717] text-[#F8F8F6] swiss-grid-dark'
            : 'bg-[#F8F8F6] text-[#171717] swiss-grid-bg'
        }`}
      >
        <div
          className={`flex items-center justify-between border-b pb-2.5 ${
            subView === 'secondary' ? 'border-white/15' : 'border-[#E5E5E5]'
          }`}
        >
          <span className="font-display font-extrabold text-xs tracking-tight">
            ARYA<span className="text-[#FF5733]">®</span>
          </span>
          <div className="flex items-center gap-3 text-[9px] font-mono-tech opacity-65">
            <span>ABOUT</span>
            <span>WORKS</span>
            <span>CONSTELLATION</span>
            <span className="px-2 py-0.5 rounded bg-[#FF5C35] text-white opacity-100">CLI</span>
          </div>
        </div>

        <div className="my-auto py-3">
          <div className="flex items-center gap-2 text-[9px] font-mono-tech text-[#FF5733] mb-1.5">
            <span>01 / DESIGNING THE UNEXPECTED</span>
            <span>—</span>
            <span>MAGELANG, ID</span>
          </div>
          <div className="font-display font-extrabold text-lg sm:text-xl leading-[0.95] tracking-tight uppercase">
            NOT JUST ANOTHER
            <br />
            DEVELOPER<span className="text-[#FF5733]">.</span>
          </div>
          <div className="mt-2.5 flex items-center gap-2">
            <span
              className={`px-2.5 py-1 rounded-full text-[9px] font-medium ${
                subView === 'secondary' ? 'bg-[#FF5733] text-white' : 'bg-[#101010] text-white'
              }`}
            >
              Explore Exhibitions
            </span>
            <span className="px-2.5 py-1 rounded-full border border-current/20 text-[9px] font-medium">
              ⌘K Palette
            </span>
          </div>
        </div>

        <div
          className={`grid grid-cols-3 gap-2 pt-2 border-t ${
            subView === 'secondary' ? 'border-white/15' : 'border-[#E5E5E5]'
          }`}
        >
          <div
            className={`p-2 rounded border ${
              subView === 'secondary'
                ? 'bg-white/5 border-white/10'
                : 'bg-white border-[#E5E5E5]'
            }`}
          >
            <div className="text-[9px] font-mono-tech opacity-60">GRID</div>
            <div className="text-[11px] font-semibold flex items-center gap-1 mt-0.5">
              <LayoutGrid className="w-3 h-3 text-[#FF5C35]" /> 12-Col
            </div>
          </div>
          <div
            className={`p-2 rounded border ${
              subView === 'secondary'
                ? 'bg-white/5 border-white/10'
                : 'bg-white border-[#E5E5E5]'
            }`}
          >
            <div className="text-[9px] font-mono-tech opacity-60">3D</div>
            <div className="text-[11px] font-semibold mt-0.5">Three.js</div>
          </div>
          <div className="p-2 rounded bg-[#101010] text-white border border-white/15">
            <div className="text-[9px] font-mono-tech text-white/60">ACCENT</div>
            <div className="text-[11px] font-mono-tech text-[#FF5733] mt-0.5">#FF5733</div>
          </div>
        </div>
      </div>
    </BrowserFrame>
  )
}
