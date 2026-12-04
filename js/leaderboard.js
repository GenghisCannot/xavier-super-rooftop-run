/**
 * Persistent Family Leaderboard for Xavier's Super Rooftop Run
 * ------------------------------------------------------------
 * Stores Top 8 scores in localStorage so Xavier, Isaac, and family can enter
 * their names at the end of any level and compete across rounds.
 */

const STORAGE_KEY = 'xavier_rooftop_leaderboard_v1';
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

export function saveLeaderboardEntry({ name, score, level, character }) {
  const cleanName = String(name || '')
    .trim()
    .replace(/\s+/g, ' ')
    .slice(0, 16) || (character === 'isaac' ? 'Issac' : 'Xavier');

  const entry = {
    id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    name: cleanName,
    score: Math.max(0, Math.round(Number(score) || 0)),
    level: Math.max(1, Math.round(Number(level) || 1)),
    character: character === 'isaac' ? 'isaac' : 'xavier',
    timestamp: Date.now(),
  };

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
