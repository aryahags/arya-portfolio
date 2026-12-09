// Metadata catalog for ARYA® ARCADE games.

export const ARCADE_GAMES = [
  {
    id: 'neon-runner',
    index: '01',
    name: 'NEON RUNNER',
    genre: 'Endless Runner',
    difficulty: 'Medium',
    playtime: '2–5 min',
    accent: '#FF5733',
    scoreUnit: 'pts',
    description:
      'Sprint across a minimalist dark skyline, leap and slide past kinetic barriers, and harvest digital energy cells.',
    controls: 'Space / ↑ Jump (double-jump enabled) · ↓ Duck · Touch buttons',
  },
  {
    id: 'code-breaker',
    index: '02',
    name: 'CODE BREAKER',
    genre: 'Logic Puzzle',
    difficulty: 'Medium',
    playtime: '3–6 min',
    accent: '#38BDF8',
    scoreUnit: 'pts',
    description:
      'Reorder instruction blocks, trace conditionals, and deduce missing algorithmic patterns across five stages.',
    controls: 'Click / Keyboard to reorder blocks or select logic branches',
  },
  {
    id: 'pixel-invaders',
    index: '03',
    name: 'PIXEL INVADERS',
    genre: 'Arcade Shooter',
    difficulty: 'Medium–Hard',
    playtime: '3–6 min',
    accent: '#FF5733',
    scoreUnit: 'pts',
    description:
      'Pilot an original geometric interceptor against escalating drone formations, dodge enemy pulses, and grab power-ups.',
    controls: 'WASD / Arrows Move · Space Fire · Touch D-pad + Fire',
  },
  {
    id: 'memory-matrix',
    index: '04',
    name: 'MEMORY MATRIX',
    genre: 'Memory Challenge',
    difficulty: 'Easy–Hard',
    playtime: '2–4 min',
    accent: '#FFB057',
    scoreUnit: 'pts',
    description:
      'Observe luminous spatial sequences across a reactive tile matrix and reproduce them with unbroken combo streaks.',
    controls: 'Click / Tap tiles · Difficulty selector (3×3, 4×4, 5×5)',
  },
  {
    id: 'gravity-shift',
    index: '05',
    name: 'GRAVITY SHIFT',
    genre: 'Physics Puzzle',
    difficulty: 'Medium',
    playtime: '3–6 min',
    accent: '#38BDF8',
    scoreUnit: 'pts',
    description:
      'Invert directional gravity through five geometric chambers to steer the core into the extraction portal.',
    controls: 'WASD / Arrows Shift Gravity · R Reset · Touch Pad',
  },
  {
    id: 'terminal-challenge',
    index: '06',
    name: 'THE TERMINAL CHALLENGE',
    genre: 'Coding Puzzle',
    difficulty: 'Medium',
    playtime: '3–5 min',
    accent: '#FF5733',
    scoreUnit: 'pts',
    description:
      'Investigate fictional broken system nodes with safe diagnostic commands, uncover clues, and patch each anomaly.',
    controls: 'Type help, inspect, analyze, clue, solve <answer>, execute',
  },
  {
    id: 'particle-painter',
    index: '07',
    name: 'PARTICLE PAINTER',
    genre: 'Creative Sandbox',
    difficulty: 'Open',
    playtime: 'Freeform',
    accent: '#38BDF8',
    scoreUnit: 'strokes',
    description:
      'A zero-failure generative canvas toy. Sculpt orbital trails, bend gravity and speed, and export PNG compositions.',
    controls: 'Drag / Move pointer to paint · Sliders · Export PNG · Fullscreen',
  },
]

export const UNKNOWN_GAME = {
  id: 'unknown-game',
  index: '08',
  name: 'ECHO // NULL',
  genre: 'Secret Experimental Game',
  difficulty: 'Anomaly',
  playtime: '2–4 min',
  accent: '#FF2D55',
  scoreUnit: 'pts',
  description:
    'Discovered outside the standard index. Flip waveform polarity mid-flight to phase through opposing signals and absorb anomalies.',
  controls: 'Space / Click / Tap to invert phase polarity · Survive colliding waves',
}
