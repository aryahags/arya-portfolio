// Original geometric SVG cover art for each ARYA® ARCADE title.

export function GameCover({ gameId, accent = '#FF5733' }) {
  return (
    <div className="relative h-32 w-full overflow-hidden rounded-2xl border border-white/12 bg-[#07080C]">
      <svg
        aria-hidden="true"
        viewBox="0 0 320 128"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id={`g-${gameId}`} cx="50%" cy="50%" r="65%">
            <stop offset="0%" stopColor={accent} stopOpacity="0.28" />
            <stop offset="100%" stopColor="#07080C" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="320" height="128" fill="#07080C" />
        <rect width="320" height="128" fill={`url(#g-${gameId})`} />

        {gameId === 'neon-runner' && (
          <>
            <line x1="0" y1="98" x2="320" y2="98" stroke="#F3F1EC" strokeOpacity="0.35" strokeWidth="1.5" />
            <polygon points="74,98 88,68 102,98" fill={accent} />
            <rect x="190" y="72" width="14" height="26" fill="#F3F1EC" fillOpacity="0.85" />
            <rect x="245" y="64" width="12" height="34" fill={accent} fillOpacity="0.65" />
            <circle cx="148" cy="54" r="6" fill="none" stroke="#F3F1EC" strokeWidth="2" />
          </>
        )}

        {gameId === 'code-breaker' && (
          <>
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(${54 + i * 76}, ${28 + (i % 2) * 16})`}>
                <rect width="62" height="26" rx="6" fill="none" stroke={i === 1 ? accent : '#F3F1EC'} strokeOpacity="0.6" />
                <line x1="10" y1="13" x2="44" y2="13" stroke={i === 1 ? accent : '#38BDF8'} strokeWidth="2" />
              </g>
            ))}
            <path d="M116 41 L130 57 M192 57 L206 41" stroke="#38BDF8" strokeDasharray="3 3" />
          </>
        )}

        {gameId === 'pixel-invaders' && (
          <>
            {[0, 1, 2, 3, 4].map((col) => (
              <polygon
                key={col}
                points={`${70 + col * 44},26 ${78 + col * 44},40 ${62 + col * 44},40`}
                fill="none"
                stroke="#F3F1EC"
                strokeOpacity="0.55"
              />
            ))}
            <line x1="160" y1="54" x2="160" y2="82" stroke={accent} strokeWidth="2" strokeDasharray="4 4" />
            <polygon points="160,84 176,108 144,108" fill={accent} />
          </>
        )}

        {gameId === 'memory-matrix' && (
          <g transform="translate(114, 18)">
            {[0, 1, 2].map((r) =>
              [0, 1, 2].map((c) => {
                const lit = (r === 0 && c === 1) || (r === 1 && c === 2) || (r === 2 && c === 0)
                return (
                  <rect
                    key={`${r}-${c}`}
                    x={c * 32}
                    y={r * 32}
                    width="24"
                    height="24"
                    rx="5"
                    fill={lit ? accent : 'rgba(255,255,255,0.06)'}
                    stroke="rgba(255,255,255,0.22)"
                  />
                )
              }),
            )}
          </g>
        )}

        {gameId === 'gravity-shift' && (
          <>
            <rect x="44" y="22" width="232" height="84" rx="10" fill="none" stroke="rgba(255,255,255,0.2)" />
            <line x1="110" y1="22" x2="110" y2="76" stroke="#F3F1EC" strokeOpacity="0.5" strokeWidth="2" />
            <line x1="205" y1="52" x2="205" y2="106" stroke="#F3F1EC" strokeOpacity="0.5" strokeWidth="2" />
            <circle cx="78" cy="48" r="9" fill={accent} />
            <circle cx="244" cy="80" r="10" fill="none" stroke="#38BDF8" strokeWidth="2" strokeDasharray="3 2" />
          </>
        )}

        {gameId === 'terminal-challenge' && (
          <>
            <rect x="36" y="20" width="248" height="88" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.2)" />
            <line x1="54" y1="46" x2="170" y2="46" stroke={accent} strokeWidth="2.5" />
            <line x1="54" y1="64" x2="230" y2="64" stroke="#F3F1EC" strokeOpacity="0.45" strokeWidth="2" />
            <line x1="54" y1="82" x2="140" y2="82" stroke="#38BDF8" strokeOpacity="0.7" strokeWidth="2" />
          </>
        )}

        {gameId === 'particle-painter' && (
          <>
            <circle cx="160" cy="64" r="38" fill="none" stroke="#38BDF8" strokeOpacity="0.35" strokeDasharray="3 4" />
            <circle cx="160" cy="64" r="22" fill="none" stroke={accent} strokeOpacity="0.65" />
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <circle
                key={i}
                cx={100 + i * 20}
                cy={64 + Math.sin(i * 1.1) * 24}
                r={2.5 + (i % 3)}
                fill={i % 2 ? '#38BDF8' : '#F3F1EC'}
              />
            ))}
          </>
        )}

        {gameId === 'unknown-game' && (
          <>
            <path d="M0 64 Q80 20 160 64 T320 64" fill="none" stroke="#FF2D55" strokeWidth="2" />
            <path d="M0 64 Q80 108 160 64 T320 64" fill="none" stroke="#38BDF8" strokeOpacity="0.75" strokeWidth="1.5" />
            <polygon points="160,34 184,64 160,94 136,64" fill="none" stroke="#F3F1EC" strokeOpacity="0.6" />
          </>
        )}
      </svg>
    </div>
  )
}
