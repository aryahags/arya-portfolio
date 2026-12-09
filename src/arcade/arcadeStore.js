// Local progression & personal-best persistence for ARYA® ARCADE.
// All records live in browser localStorage only — zero fake global players or rankings.

const STORAGE_KEY = 'arya_arcade_progress_v1'

export const ACHIEVEMENTS = [
  {
    id: 'first_contact',
    title: 'FIRST CONTACT',
    description: 'Play your first game inside ARYA® ARCADE.',
    badge: '01',
    accent: '#FF5733',
  },
  {
    id: 'score_hunter',
    title: 'SCORE HUNTER',
    description: 'Beat an existing personal best score.',
    badge: '02',
    accent: '#FFB057',
  },
  {
    id: 'logic_master',
    title: 'LOGIC MASTER',
    description: 'Complete all Code Breaker stages.',
    badge: '03',
    accent: '#38BDF8',
  },
  {
    id: 'explorer',
    title: 'EXPLORER',
    description: 'Discover the hidden Game 08 inside the Multiverse.',
    badge: '04',
    accent: '#FF2D55',
  },
  {
    id: 'creative_mind',
    title: 'CREATIVE MIND',
    description: 'Export your first generative artwork from Particle Painter.',
    badge: '05',
    accent: '#38BDF8',
  },
  {
    id: 'wave_survivor',
    title: 'SIGNAL GUARD',
    description: 'Reach Wave 3 in Pixel Invaders.',
    badge: '06',
    accent: '#FF5733',
  },
  {
    id: 'gravity_adept',
    title: 'VECTOR BENDER',
    description: 'Clear all Gravity Shift stages.',
    badge: '07',
    accent: '#FFB057',
  },
  {
    id: 'terminal_solver',
    title: 'SYSBREAKER',
    description: 'Solve all nodes in The Terminal Challenge.',
    badge: '08',
    accent: '#38BDF8',
  },
]

const DEFAULT_STATE = {
  gamesPlayed: 0,
  completedIds: [],
  bestScores: {},
  previousBests: {},
  history: [],
  unlockedAchievements: [],
  unknownDiscovered: false,
  soundEnabled: false,
}

export function loadArcadeProgress() {
  if (typeof window === 'undefined') return { ...DEFAULT_STATE }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return { ...DEFAULT_STATE }
    const parsed = JSON.parse(raw)
    return {
      gamesPlayed: Number(parsed.gamesPlayed) || 0,
      completedIds: Array.isArray(parsed.completedIds) ? parsed.completedIds : [],
      bestScores: parsed.bestScores && typeof parsed.bestScores === 'object' ? parsed.bestScores : {},
      previousBests:
        parsed.previousBests && typeof parsed.previousBests === 'object'
          ? parsed.previousBests
          : {},
      history: Array.isArray(parsed.history) ? parsed.history.slice(0, 30) : [],
      unlockedAchievements: Array.isArray(parsed.unlockedAchievements)
        ? parsed.unlockedAchievements
        : [],
      unknownDiscovered: Boolean(parsed.unknownDiscovered),
      soundEnabled: Boolean(parsed.soundEnabled),
    }
  } catch {
    return { ...DEFAULT_STATE }
  }
}

export function saveArcadeProgress(state) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Ignore storage quota / private-browsing failures.
  }
}

export function unlockAchievement(state, achievementId) {
  if (!achievementId || state.unlockedAchievements.includes(achievementId)) {
    return { state, unlocked: null }
  }
  const next = {
    ...state,
    unlockedAchievements: [...state.unlockedAchievements, achievementId],
  }
  saveArcadeProgress(next)
  return {
    state: next,
    unlocked: ACHIEVEMENTS.find((a) => a.id === achievementId) || null,
  }
}

export function markUnknownDiscovered(state) {
  let next = state.unknownDiscovered ? state : { ...state, unknownDiscovered: true }
  const res = unlockAchievement(next, 'explorer')
  next = res.state
  saveArcadeProgress(next)
  return { state: next, unlocked: res.unlocked }
}

export function recordGameStart(state, gameId) {
  let next = {
    ...state,
    gamesPlayed: state.gamesPlayed + 1,
  }
  const newlyUnlocked = []
  const first = unlockAchievement(next, 'first_contact')
  next = first.state
  if (first.unlocked) newlyUnlocked.push(first.unlocked)
  if (gameId === 'unknown-game') {
    const disc = markUnknownDiscovered(next)
    next = disc.state
    if (disc.unlocked) newlyUnlocked.push(disc.unlocked)
  }
  saveArcadeProgress(next)
  return { state: next, newlyUnlocked }
}

export function recordGameResult(state, { gameId, score = 0, completed = false, extraAchievements = [] }) {
  const numericScore = Math.max(0, Math.round(Number(score) || 0))
  const hadBest = typeof state.bestScores[gameId] === 'number'
  const prevBest = hadBest ? state.bestScores[gameId] : 0
  const isNewBest = numericScore > prevBest

  const nextBestScores = isNewBest
    ? { ...state.bestScores, [gameId]: numericScore }
    : state.bestScores

  const nextPreviousBests =
    isNewBest && hadBest
      ? { ...state.previousBests, [gameId]: prevBest }
      : state.previousBests

  const nextCompleted =
    completed && !state.completedIds.includes(gameId)
      ? [...state.completedIds, gameId]
      : state.completedIds

  const nextHistory = [
    { gameId, score: numericScore, completed: Boolean(completed), at: Date.now() },
    ...state.history,
  ].slice(0, 30)

  let next = {
    ...state,
    bestScores: nextBestScores,
    previousBests: nextPreviousBests,
    completedIds: nextCompleted,
    history: nextHistory,
  }

  const newlyUnlocked = []
  if (isNewBest && hadBest) {
    const res = unlockAchievement(next, 'score_hunter')
    next = res.state
    if (res.unlocked) newlyUnlocked.push(res.unlocked)
  }
  for (const id of extraAchievements) {
    const res = unlockAchievement(next, id)
    next = res.state
    if (res.unlocked) newlyUnlocked.push(res.unlocked)
  }

  saveArcadeProgress(next)
  return { state: next, newlyUnlocked, isNewBest, prevBest }
}

export function setArcadeSoundPref(state, enabled) {
  const next = { ...state, soundEnabled: Boolean(enabled) }
  saveArcadeProgress(next)
  return next
}
