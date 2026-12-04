/**
 * Persistent Family Leaderboard for Xavier's Super Rooftop Run
 * ------------------------------------------------------------
 * Stores Top 8 scores in localStorage so Xavier, Isaac, and family can enter
 * their names at the end of any level and compete across rounds.
 */

const STORAGE_KEY = 'xavier_rooftop_leaderboard_v1';
const HIGH_SCORE_KEY = 'xavier_rooftop_high_score_v1';
const MAX_ENTRIES = 8;

export function loadLeaderboard() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((e) => e && typeof e.name === 'string' && typeof e.score === 'number')
      .sort((a, b) => b.score - a.score)
      .slice(0, MAX_ENTRIES);
  } catch {
    return [];
  }
}

export function getHighScore() {
  let best = 0;
  try {
    const stored = Number(localStorage.getItem(HIGH_SCORE_KEY) || 0);
    if (Number.isFinite(stored) && stored > best) best = Math.round(stored);
  } catch {
    // Ignore storage errors
  }
  const list = loadLeaderboard();
  if (list.length > 0 && list[0].score > best) {
    best = list[0].score;
  }
  return best;
}

export function recordHighScore(score) {
  const cleanScore = Math.max(0, Math.round(Number(score) || 0));
  const prevBest = getHighScore();
  const isNewRecord = cleanScore > 0 && cleanScore > prevBest;
  const highScore = Math.max(prevBest, cleanScore);
  try {
    localStorage.setItem(HIGH_SCORE_KEY, String(highScore));
  } catch {
    // Ignore storage errors
  }
  return { highScore, prevBest, isNewRecord };
}

export function saveLeaderboardEntry({ name, score, level, character }) {
  const defaultName =
    character === 'isaac' ? 'Issac' : character === 'kaia' ? 'Kaia' : 'Xavier';
  const cleanName = String(name || '')
    .trim()
    .replace(/\s+/g, ' ')
    .slice(0, 16) || defaultName;

  const entry = {
    id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    name: cleanName,
    score: Math.max(0, Math.round(Number(score) || 0)),
    level: Math.max(1, Math.round(Number(level) || 1)),
    character: character === 'isaac' ? 'isaac' : character === 'kaia' ? 'kaia' : 'xavier',
    timestamp: Date.now(),
  };

  recordHighScore(entry.score);

  const list = loadLeaderboard();
  list.push(entry);
  list.sort((a, b) => b.score - a.score || b.level - a.level);
  const trimmed = list.slice(0, MAX_ENTRIES);

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
  } catch {
    // Gracefully handle private browsing / storage quota limits
  }

  const rank = trimmed.findIndex((e) => e.id === entry.id) + 1;
  return { entries: trimmed, entry, rank };
}
