// Spaced repetition: FSRS-6 with the default weights and 90 % target recall (same model as ts-fsrs in Lingo-bottle).
// Pure functions. tools/check_cards.mjs compares the memory model with values produced by ts-fsrs 6.
//
// Card state (short keys, the whole thing lives in localStorage and in the transfer code):
//   st 0 new · 1 learning · 2 review · 3 relearning     s stability (days)   f difficulty (1–10)
//   d due (ms)   t last review (ms)   p learning step   r reviews   l lapses   a times "Tekrar"   g last grade   x suspended
const W = [0.212, 1.2931, 2.3065, 8.2956, 6.4133, 0.8334, 3.0194, 0.001, 1.8722, 0.1666, 0.796, 1.4835, 0.0614, 0.2629, 1.6483, 0.6014, 1.8729, 0.5425, 0.0912, 0.0658, 0.1542];
const DECAY = -W[20];
const FACTOR = 0.9 ** (1 / DECAY) - 1;
const LEARN = [1, 10], RELEARN = [10]; // minutes
const MIN = 6e4, DAY = 864e5, HOUR = 36e5;
const SPRINT_LEARN = [1], SPRINT_BACK = 5 * HOUR; // fast pace: one good answer is enough; weak cards come back after this long
const NEW_DAY_AT = 4; // a study day ends at 04:00, as in Anki

const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
const round = (x) => Math.round(x * 1e4) / 1e4;

export const NEW = { st: 0, s: 0, f: 0, d: 0, t: 0, p: 0, r: 0, l: 0, a: 0, g: 0 };

/** Number of the local study day a moment belongs to; and the moment a study day starts. */
export const dayOf = (ts) => { const d = new Date(ts - NEW_DAY_AT * HOUR); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY); };
export const dayStart = (day) => { const u = new Date(day * DAY); return new Date(u.getUTCFullYear(), u.getUTCMonth(), u.getUTCDate(), NEW_DAY_AT).getTime(); };

const recall = (days, s) => (1 + (FACTOR * days) / s) ** DECAY;
const initDifficulty = (g) => W[4] - Math.exp((g - 1) * W[5]) + 1;

/** Memory after a review. mem: { s, f } or null for a new card; days: whole days since the last review; g: 1–4. */
export function nextMemory(mem, days, g) {
  if (!mem) return { s: W[g - 1], f: clamp(initDifficulty(g), 1, 10) };
  const { s, f } = mem;
  const drift = f + (-W[6] * (g - 3) * (10 - f)) / 9;
  const nf = clamp(W[7] * initDifficulty(4) + (1 - W[7]) * drift, 1, 10);
  let ns;
  if (days === 0) {
    const inc = s ** -W[19] * Math.exp(W[17] * (g - 3 + W[18]));
    ns = s * (g >= 2 ? Math.max(inc, 1) : inc);
  } else {
    const r = recall(days, s);
    if (g === 1) {
      const forget = W[11] * f ** -W[12] * ((s + 1) ** W[13] - 1) * Math.exp((1 - r) * W[14]);
      ns = Math.min(forget, s / Math.exp(W[17] * W[18]));
    } else {
      ns = s * (1 + Math.exp(W[8]) * (11 - f) * s ** -W[9] * (Math.exp((1 - r) * W[10]) - 1) * (g === 2 ? W[15] : 1) * (g === 4 ? W[16] : 1));
    }
  }
  return { s: clamp(ns, 0.001, 36500), f: nf };
}

/** Days until recall drops to 90 %, which is the stability itself. */
export const intervalOf = (s) => Math.max(1, Math.round(s));

/** Chance (0–1) that the card is remembered right now. */
export const retrievability = (c, now) => (c?.s ? recall(Math.max(0, now - c.t) / DAY, c.s) : 0);

/**
 * The card after each of the four grades: { 1: card, 2: card, 3: card, 4: card }.
 * examDay (a dayOf() number): cards that would come back only after that day are pulled forward to it,
 * so everything is seen once more on exam morning. "Kolay" is exempt: that card really is done.
 * sprintEnd (moment of the exam, only for the last day): fast pace instead. A word known at first sight is done,
 * a word that needed "Tekrar" or "Zor" comes back once more a few hours later, if that is still before the exam.
 */
export function preview(card, now, examDay = null, sprintEnd = null) {
  const c = card ?? NEW;
  const today = dayOf(now);
  const days = c.st === 0 ? 0 : Math.max(0, today - dayOf(c.t));
  const mem = [1, 2, 3, 4].map((g) => nextMemory(c.st === 0 ? null : c, days, g));
  // interval in days; a better grade never gets a shorter one
  let [, hard, good, easy] = mem.map((m) => intervalOf(m.s));
  if (c.st === 2) { hard = Math.min(hard, good); good = Math.max(good, hard + 1); }
  easy = Math.max(easy, good + 1);
  if (!sprintEnd && examDay != null && today < examDay) { hard = Math.min(hard, examDay - today); good = Math.min(good, examDay - today); }

  const steps = sprintEnd ? SPRINT_LEARN : c.st >= 2 ? RELEARN : LEARN;
  const p = c.st === 2 ? 0 : Math.min(c.p, steps.length - 1);
  const inMinutes = (min, step) => ({ st: c.st >= 2 ? 3 : 1, p: step, d: now + min * MIN });
  const inDays = (n) => ({ st: 2, p: 0, d: dayStart(today + n) });
  const back = sprintEnd && now + SPRINT_BACK <= sprintEnd - HOUR ? { st: 2, p: 0, d: now + SPRINT_BACK } : null;
  const when = {
    1: inMinutes(steps[0], 0),
    2: c.st === 2 ? back ?? inDays(hard) : inMinutes(p > 0 ? steps[p] : steps.length > 1 ? Math.round((steps[0] + steps[1]) / 2) : steps[0] * 1.5, p),
    3: c.st !== 2 && p + 1 < steps.length ? inMinutes(steps[p + 1], p + 1) : (mem[2].s < W[2] && back) || inDays(good), // W[2]: known at first sight
    4: inDays(easy),
  };
  const out = {};
  for (const g of [1, 2, 3, 4]) {
    out[g] = { ...c, ...when[g], s: round(mem[g - 1].s), f: round(mem[g - 1].f), t: now, r: c.r + 1,
      l: c.l + (c.st === 2 && g === 1 ? 1 : 0), a: c.a + (g === 1 ? 1 : 0), g };
  }
  return out;
}

/** Short Turkish label for the grade buttons: "10 dk", "5 sa", "2 g", "3 ay". */
export function intervalLabel(next, now) {
  if (next.st !== 2) return `${Math.max(1, Math.round((next.d - now) / MIN))} dk`;
  const n = dayOf(next.d) - dayOf(now);
  if (next.d !== dayStart(dayOf(next.d))) return `${Math.max(1, Math.round((next.d - now) / HOUR))} sa`; // only the fast pace plans by the hour
  return n < 31 ? `${n} g` : n < 360 ? `${Math.round(n / 30)} ay` : `${Math.round(n / 365)} yıl`;
}
