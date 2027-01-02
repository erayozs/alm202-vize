// Turkish help shown under every answer: full-sentence translations (where known) + a word-by-word glossary.
// Used both in the browser and by tools/gloss_extract.mjs (pure functions, no DOM access).
import { getJson } from './lib/load.js';

const plain = (s) => String(s ?? '').replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '');
const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const LABEL = /^(?:[▲■●•–-]\s*)*(?:\(?[a-z0-9]{1,2}[.)]\s+)?(?:[▲■●•–-]\s*)*/;

export const cleanLine = (s) => s.replace(LABEL, '').replace(/\s+/g, ' ').trim();

/** The correct, fully filled-in sentences/lines of a question. */
export function sentencesOf(q) {
  const out = [];
  if (q.kind === 'mc') {
    const c = plain(q.choices[q.answer]);
    if (q.stem) {
      // stems may hold several lines (<br>); Turkish helper lines in (...) are skipped
      const lines = q.stem.split(/<br\s*\/?>/).map(plain).map((x) => x.trim()).filter((x) => x && !/^\(.*\)$/.test(x));
      const hasBlank = lines.some((l) => l.includes('___'));
      if (hasBlank) out.push(...lines.map((l) => l.replace('___', c)));
      else if (lines[0]?.startsWith('„')) out.push(c);   // English prompt -> the German answer is the sentence
      else out.push(...lines);                           // headword + example sentence
    } else out.push(c);
  } else if (q.kind === 'gaps') {
    let cur = '';
    for (const s of q.segments) cur += typeof s === 'string' ? s : s.answers[0];
    out.push(...cur.split('\n'));
  } else if (q.kind === 'order') {
    out.push([q.prefix, q.accept[0].join(' '), q.suffix].filter(Boolean).join(' '));
  } else if (q.kind === 'match') {
    q.left.forEach((l, i) => out.push(`${plain(l)} → ${plain(q.right[q.pairs[i]])}`));
  } else if (q.kind === 'rf') {
    out.push(...q.text.split('\n'), ...q.items.map((x) => x.s));
  }
  return out.map(cleanLine).filter(Boolean);
}

export const tokenize = (s) => s.split(/\s+/)
  .map((t) => t.replace(/^[„"“(\[»]+|[.,!?;:"“”)\]…«]+$/g, '').toLowerCase())
  .filter((w) => w && /[a-zäöüß]/.test(w));

/** Extra words worth glossing: short choices (e.g. als / wenn / wann), box words. */
function extraWords(q) {
  const w = [];
  if (q.kind === 'mc' && !q.choicesEn) for (const c of q.choices) { const t = tokenize(plain(c)); if (t.length <= 4) w.push(...t); }
  if (q.kind === 'gaps' && q.box) for (const b of q.box) w.push(...tokenize(b));
  if (q.kind === 'order') for (const t of q.tokens) w.push(...tokenize(t));
  return w;
}

let GLOSS = {}, TM = {};
export async function loadGloss() {
  const get = (u) => getJson(u, {});
  [GLOSS, TM] = await Promise.all([get('data/gloss.json?v=10'), get('data/tm.json?v=10')]);
}

/** Turkish translation of a whole German sentence, '' if there is none. */
export const translationOf = (s) => TM[s] ?? TM[cleanLine(s ?? '')] ?? '';

/** Gloss for a word; "breit-es" (stem + ending, as shown in ending exercises) is composed from both parts. */
function lookup(w) {
  if (GLOSS[w]) return GLOSS[w];
  const m = w.match(/^([a-zäöüß]+)-([a-zäöüß]+)$/);
  if (m && GLOSS[m[1]]) return `${GLOSS[m[1]]} + sıfat eki -${m[2]}`;
  return '';
}

/** HTML block with Turkish meanings for a question (always shown, right or wrong). */
export function turkishBlock(q) {
  const sents = sentencesOf(q);
  const full = sents.map((s) => ({ de: s, tr: TM[s] })).filter((x) => x.tr);
  const seen = new Set();
  const words = [];
  for (const w of [...sents.flatMap(tokenize), ...extraWords(q)]) {
    if (seen.has(w)) continue; seen.add(w);
    const g = lookup(w);
    if (g) words.push([w, g]);
  }
  if (!full.length && !words.length && !q.tr) return '';
  let h = '<div class="trblock"><div class="trh">🇹🇷 Türkçesi</div>';
  if (q.tr) h += `<div class="trs">${esc(q.tr).replace(/\n/g, '<br>')}</div>`; // whole text translated by hand
  else if (full.length) h += '<div class="trs">' + full.map((x) => `<div><span class="de">${esc(x.de)}</span><br><b>${esc(x.tr)}</b></div>`).join('') + '</div>';
  if (words.length) h += `<details class="trw"${q.kind === 'rf' ? '' : ' open'}><summary>Kelimeler</summary><div class="wl">` + words.map(([w, t]) => `<span><b>${esc(w)}</b> ${esc(t)}</span>`).join('') + '</div></details>';
  return h + '</div>';
}
