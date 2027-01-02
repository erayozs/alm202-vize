// Flashcard decks: which cards exist, how a card is asked, and which cards a study session gets.
// No DOM here (tools/check_cards.mjs runs it in Node); the screens are in cards-ui.js.
import * as store from './store.js?v=10';
import { findCloze, headword } from './vocab.js?v=10';
import { VIZE_UNITS } from './topics/index.js?v=10';
import { NEW, dayOf, preview, retrievability } from './lib/fsrs.js';
import { tidy } from './lib/check.js';

const SOON = 20 * 6e4; // learning cards due within 20 minutes count as due (Anki's "learn ahead")
// studied first → last, same order as the Anki deck (tools/build_anki.py)
const PRIORITY = { isaretli: 0, 'kenar-notu': 0, bildlexikon: 1, 'ders-notu': 1, lernwortschatz: 2 };

let CARDS = [];
let EXAM = 0, EXAM_DAY = null;
const LABELS = new Map(); // meaning → headwords, to accept synonyms (Geldbörse / Geldbeutel)

export function initCards(vocab, exam) {
  EXAM = exam.getTime();
  EXAM_DAY = dayOf(EXAM);
  CARDS = vocab.map((v, i) => ({
    key: `${v.unit}|${v.pos}|${v.lemma}`, i, v, unit: v.unit, extra: v.deck !== 'core',
    prio: Math.min(...v.tags.map((t) => PRIORITY[t] ?? 3)), cloze: findCloze(v),
  }));
  LABELS.clear();
  for (const c of CARDS) for (const m of [`en:${c.v.en}`, `tr:${c.v.tr}`]) LABELS.set(m, [...(LABELS.get(m) ?? []), headword(c.v)]);
}

// The last 24 hours before the exam: study at the fast pace, unless it is switched off in the settings.
const LAST_DAY = 864e5;
export const isLastDay = (now = Date.now()) => now < EXAM && now >= EXAM - LAST_DAY;
export const isFast = (now = Date.now()) => isLastDay(now) && store.deckGet('pace', 'fast') === 'fast';
/** The four possible next states of a card, and whether one of them is out of the way until the exam. */
export const nextStates = (state, now) => preview(state, now, EXAM_DAY, isFast(now) ? EXAM : null);
export const isDone = (s) => s.st === 2 && s.d >= EXAM;

export const allCards = () => CARDS;
export const unitCards = (unit) => CARDS.filter((c) => c.unit === unit && !c.extra);

/** Other vocabulary words with exactly the same meaning. */
export const synonyms = (c) => [...new Set([...LABELS.get(`en:${c.v.en}`), ...(c.v.tr ? LABELS.get(`tr:${c.v.tr}`) : [])])].filter((w) => w !== headword(c.v));

// ---------------------------------------------------------------- state of a card
const stateOf = (c) => store.cardState(c.key) ?? NEW;
export const isDue = (s, now) => s.st > 0 && !s.x && s.d <= now + (s.st === 2 ? 0 : SOON);

/** 'susp' | 'new' | 'learn' | 'due' | 'known' */
export function statusOf(c, now = Date.now()) {
  const s = stateOf(c);
  return s.x ? 'susp' : s.st === 0 ? 'new' : s.st !== 2 ? 'learn' : s.d <= now ? 'due' : 'known';
}
export function countCards(cards, now = Date.now()) {
  const n = { new: 0, learn: 0, due: 0, known: 0, susp: 0, total: cards.length };
  for (const c of cards) n[statusOf(c, now)] += 1;
  n.ready = cards.filter((c) => isDue(stateOf(c), now)).length; // what a review session would show
  return n;
}
export function suspend(c, on) {
  const { x, ...s } = stateOf(c);
  store.setCard(c.key, on ? { ...s, x: 1 } : s.st ? s : null);
}

// ---------------------------------------------------------------- how a card is asked
export const TYPES = {
  auto: 'Otomatik', recog: 'Almanca → anlam', type: 'Anlam → Almanca (yazarak)', reverse: 'Anlam → Almanca (akıldan)', cloze: 'Cümlede boşluk',
};
// expressions with alternatives or placeholders ("einen Kurs besuchen / belegen", "eigen-") cannot be typed fairly
const typable = (c) => !/[/(…]|-$/.test(c.v.lemma) && c.v.lemma.split(' ').length <= 5;

/** Lingo-bottle's idea: recognise first, write it once it has settled, fill the sentence once it is stable. */
export function presentation(c, type = 'auto') {
  const s = stateOf(c);
  let p = type;
  if (type === 'auto') p = s.st !== 2 || isFast() ? 'recog' : s.s >= 7 && c.cloze ? 'cloze' : 'type';
  if (p === 'cloze' && !c.cloze) p = 'type';
  if (p === 'type' && !typable(c)) p = 'reverse';
  return p;
}
export const expected = (c, p) => (p === 'cloze' ? c.cloze.word : headword(c.v));
export const isSynonym = (c, typed) => synonyms(c).some((w) => tidy(w).toLowerCase() === tidy(typed).toLowerCase());

// ---------------------------------------------------------------- custom study: filters
export const POS = {
  noun: ['İsim', (v) => v.pos === 'Nomen'],
  verb: ['Fiil', (v) => v.pos === 'Verb'],
  prep: ['Edatlı (warten auf …)', (v) => /(^|[\s/(])(an|auf|bei|für|in|mit|nach|über|um|von|vor|zu)\s*\+/.test(v.rection ?? '')],
  sep: ['Ayrılabilen fiil', (v) => !!v.separable_prefix],
  adj: ['Sıfat / zarf', (v) => v.pos === 'Adjektiv' || v.pos === 'Adverb'],
  phrase: ['Kalıp ifade', (v) => v.pos === 'Ausdruck'],
  other: ['Bağlaç, edat, zamir', (v) => ['Konjunktion', 'Präposition', 'Pronomen'].includes(v.pos)],
};
const has = (...tags) => (c) => tags.some((t) => c.v.tags.includes(t));
export const SOURCES = {
  marked: ['İşaretlediklerim', has('isaretli', 'kenar-notu')],
  bild: ['Bildlexikon', has('bildlexikon')],
  notes: ['Ders notu', has('ders-notu')],
  lern: ['Lernwortschatz', has('lernwortschatz')],
  text: ['Metinlerden', has('metin', 'wiederholungsstation')],
};
export const STATUS = {
  new: ['Yeni', (s) => s.st === 0],
  due: ['Tekrarı gelen', (s, now) => isDue(s, now)],
  hard: ['Zorlandıklarım', (s) => s.a > 0 || s.g === 2],
  known: ['Öğrenilen (erken tekrar)', (s, now) => s.st === 2 && s.d > now],
};
export const ORDERS = { smart: 'Önce tekrarı gelenler', random: 'Karışık', book: 'Kitap sırası' };
export const LIMITS = [10, 20, 50, 100, 0]; // 0 = no limit
export const EMPTY = { units: [], pos: [], src: [], status: [], type: 'auto', order: 'smart', limit: 20, extra: false, plan: true };

/** Cards matching a custom study; an empty group means "no restriction". */
export function matchCards(cfg, now = Date.now()) {
  const any = (keys, table, test) => !keys.length || keys.some((k) => table[k] && test(table[k][1]));
  return CARDS.filter((c) => {
    const s = stateOf(c);
    return !s.x && (cfg.extra || !c.extra) && (!cfg.units.length || cfg.units.includes(c.unit))
      && any(cfg.pos, POS, (f) => f(c.v)) && any(cfg.src, SOURCES, (f) => f(c)) && any(cfg.status, STATUS, (f) => f(s, now));
  });
}

export function describe(cfg, units) {
  const sel = (keys, table) => keys.filter((k) => table[k]).map((k) => table[k][0].replace(/ \(.*/, '')).join(' + ');
  const same = (list) => list.length === cfg.units.length && list.every((u) => cfg.units.includes(u));
  const newUnits = units.filter((u) => !VIZE_UNITS.includes(u));
  const where = !cfg.units.length || same(units) ? 'Tüm üniteler' : same(newUnits) ? 'L18–24' : same(VIZE_UNITS) ? 'L13–17' : units.filter((u) => cfg.units.includes(u)).join(', ');
  return [where, sel(cfg.pos, POS), sel(cfg.src, SOURCES), sel(cfg.status, STATUS)].filter(Boolean).join(' · ');
}

// ---------------------------------------------------------------- queues
const weakestFirst = (now) => (a, b) => retrievability(stateOf(a), now) - retrievability(stateOf(b), now) || a.i - b.i;
// new cards: units taught after the midterm first, then by importance
const newFirst = (a, b) => VIZE_UNITS.includes(a.unit) - VIZE_UNITS.includes(b.unit) || a.prio - b.prio || a.i - b.i;

/** Spread the new cards evenly between the reviews. */
function interleave(due, fresh) {
  const out = [], step = fresh.length ? Math.max(1, Math.floor(due.length / fresh.length)) : 0;
  let k = 0;
  due.forEach((c, i) => { out.push(c); if (step && (i + 1) % step === 0 && k < fresh.length) out.push(fresh[k++]); });
  return [...out, ...fresh.slice(k)];
}

/** Normal deck session: everything due, plus up to newLimit new cards (0 = all). */
export function deckQueue(cards, newLimit, now = Date.now()) {
  const due = cards.filter((c) => isDue(stateOf(c), now)).sort(weakestFirst(now));
  const fresh = cards.filter((c) => stateOf(c).st === 0 && !stateOf(c).x).sort(newFirst);
  return interleave(due, newLimit === 0 ? fresh : fresh.slice(0, newLimit));
}

/** Early review: cards that are not due yet, weakest first. */
export const aheadQueue = (cards, limit, now = Date.now()) => cards.filter((c) => statusOf(c, now) === 'known').sort(weakestFirst(now)).slice(0, limit || undefined);

/** Due cards first (weakest ones leading), then new ones by importance, then the rest. */
function smartOrder(cards, now) {
  const seen = cards.filter((c) => stateOf(c).st > 0).sort(weakestFirst(now));
  const ready = seen.filter((c) => isDue(stateOf(c), now)), later = seen.filter((c) => !isDue(stateOf(c), now));
  return [...ready, ...cards.filter((c) => stateOf(c).st === 0).sort(newFirst), ...later];
}

/** Last run through a whole list: cards not yet finished in the 24 hours before the exam, learned ones included. */
export const sprintLeft = (cards) => cards.filter((c) => { const s = stateOf(c); return !s.x && !(s.st === 2 && s.t >= EXAM - LAST_DAY); });
export const sprintQueue = (cards, limit, now = Date.now()) => smartOrder(sprintLeft(cards), now).slice(0, limit);

/** Custom study session. */
export function customQueue(cfg, rng, now = Date.now()) {
  const cards = matchCards(cfg, now);
  let list;
  if (cfg.order === 'random') list = rng.shuffle(cards);
  else if (cfg.order === 'book') list = cards.sort((a, b) => a.i - b.i);
  else list = smartOrder(cards, now);
  return cfg.limit ? list.slice(0, cfg.limit) : list;
}
