// Progress persistence (localStorage). One record per topic + a mistake log.
const KEY = 'alm202.progress.v1';
const HIST = 30; // results kept per topic

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
}
let state = load();
state.topics ??= {};
state.mistakes ??= [];
state.sessions ??= 0;
const withCards = () => { state.cards ??= {}; state.deck ??= {}; };
withCards();

const save = () => localStorage.setItem(KEY, JSON.stringify(state));
// another open tab saved something: take it over instead of overwriting it with this tab's old copy
globalThis.addEventListener?.('storage', (e) => { if (e.key === KEY && e.newValue) { state = JSON.parse(e.newValue); withCards(); } });

export function topicStats(id) {
  return state.topics[id] ?? { n: 0, ok: 0, hist: [], byGen: {} };
}

/** Record one answer. result: 1 (correct) | 0 (wrong). Returns a handle for amend(). */
export function record(topicId, genId, result, mistake = null) {
  const t = state.topics[topicId] ?? { n: 0, ok: 0, hist: [], byGen: {} };
  t.n += 1; t.ok += result;
  t.hist = [...t.hist, result].slice(-HIST);
  t.last = Date.now();
  const g = t.byGen[genId] ?? { n: 0, ok: 0 };
  g.n += 1; g.ok += result; t.byGen[genId] = g;
  state.topics[topicId] = t;
  let entry = null;
  if (mistake) {
    entry = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, topicId, genId, at: Date.now(), ...mistake };
    state.mistakes.unshift(entry);
    state.mistakes = state.mistakes.slice(0, 300);
  }
  save();
  return { topicId, genId, result, nth: t.n, entry };
}

/** Change a recorded result: the learner accepted the answer by hand, or took that back. Its mistake entry goes or returns. */
export function amend(rec, result) {
  const t = state.topics[rec.topicId];
  if (!t || rec.result === result) return;
  const g = t.byGen[rec.genId], i = t.hist.length - 1 - (t.n - rec.nth);
  t.ok += result - rec.result;
  if (g) g.ok += result - rec.result;
  if (i >= 0 && i < t.hist.length) t.hist[i] = result;
  if (rec.entry) {
    state.mistakes = state.mistakes.filter((m) => m.id !== rec.entry.id);
    if (!result) state.mistakes = [rec.entry, ...state.mistakes].sort((a, b) => b.at - a.at);
  }
  rec.result = result;
  save();
}

/** Mastery 0..1 from the recent history (recent answers weigh more), null if too little data. */
export function mastery(id) {
  const { hist } = topicStats(id);
  if (hist.length === 0) return null;
  const recent = hist.slice(-12);
  let w = 0, s = 0;
  recent.forEach((r, i) => { const wt = 1 + i / recent.length; w += wt; s += r * wt; });
  const acc = s / w;
  const confidence = Math.min(1, hist.length / 8); // fewer than 8 answers -> pulled toward 0
  return acc * confidence;
}

export function level(m, n) {
  if (m === null || n === 0) return { key: 'none', label: 'Başlanmadı' };
  if (n < 5) return { key: 'few', label: 'Az veri' };
  if (m >= 0.85) return { key: 'ready', label: 'Hazır' };
  if (m >= 0.7) return { key: 'good', label: 'İyi' };
  if (m >= 0.45) return { key: 'mid', label: 'Gelişiyor' };
  return { key: 'weak', label: 'Zayıf' };
}

export const mistakes = () => state.mistakes;
export function resolveMistake(id, on = true) {
  const m = state.mistakes.find((x) => x.id === id);
  if (m) { if (on) m.resolved = Date.now(); else delete m.resolved; save(); }
}
export function clearResolved() {
  state.mistakes = state.mistakes.filter((m) => !m.resolved);
  save();
}

export function exportState() { return btoa(unescape(encodeURIComponent(JSON.stringify(state)))); }
export function importState(code) {
  const s = JSON.parse(decodeURIComponent(escape(atob(code.trim()))));
  if (!s || typeof s !== 'object' || !s.topics) throw new Error('Geçersiz kod');
  // codes made before the flashcards existed carry no cards: keep the ones on this device
  s.cards ??= state.cards; s.deck ??= state.deck;
  state = s; state.mistakes ??= []; save();
}
export function resetAll() { state = { topics: {}, mistakes: [], sessions: 0, cards: {}, deck: {} }; save(); }

// Flashcards: one scheduling record per card (js/lib/fsrs.js), plus settings, saved custom decks and a daily count.
export const cardState = (key) => state.cards[key];
export const cardDay = (day) => state.deck.days?.[day] ?? 0;
/** Save a card (null removes it) and add `count` to the number of cards answered on that study day. */
export function setCard(key, card, day = null, count = 0) {
  if (card) state.cards[key] = card; else delete state.cards[key];
  if (count) state.deck.days = { [day]: Math.max(0, cardDay(day) + count) }; // only today is ever shown
  save();
}
export const deckGet = (name, fallback) => state.deck[name] ?? fallback;
export function deckSet(name, value) { state.deck[name] = value; save(); }

// Unit test results (curated tests): best score per test id. recordTest returns the best score before this try, for amendTest.
export function recordTest(testId, score, max) {
  state.tests ??= {};
  const prev = state.tests[testId];
  state.tests[testId] = { score, max, at: Date.now(), best: Math.max(score, prev?.best ?? 0), tries: (prev?.tries ?? 0) + 1 };
  save();
  return prev?.best ?? 0;
}
/** The last try got another score because answers were accepted by hand. */
export function amendTest(testId, score, bestBefore) {
  const t = state.tests?.[testId];
  if (t) { t.score = score; t.best = Math.max(score, bestBefore); save(); }
}
export const testStats = (id) => (state.tests ?? {})[id];
