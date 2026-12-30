// Grades a typed German word. Rules taken from Lingo-bottle's German pack, reduced to what flashcards need:
//   correct  exact, or with a keyboard spelling (ae/oe/ue, ss) or a lower-case noun: both get a note
//   near     small typo, or the word is right but its article / "sich" is wrong or missing
//   wrong    everything else; a missing umlaut is wrong on purpose (schon is not schön)
const DIGRAPH = { ä: 'ae', ö: 'oe', ü: 'ue', Ä: 'Ae', Ö: 'Oe', Ü: 'Ue', ß: 'ss' };

export const tidy = (s) => String(s ?? '').normalize('NFC')
  .replace(/[’‘‚`´]/g, "'").replace(/ẞ/g, 'ß').replace(/İ/g, 'I').replace(/ı/g, 'i') // Turkish keyboard
  .replace(/[„“”"«»]/g, '').replace(/,/g, ' ').replace(/\s+/g, ' ').trim()
  .replace(/[.!?;:…\s]+$/, '');

const plainVowels = (s) => s.replace(/[äöüÄÖÜ]/g, (c) => ({ ä: 'a', ö: 'o', ü: 'u', Ä: 'A', Ö: 'O', Ü: 'U' }[c]));

function distance(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
}

/** Every accepted spelling: each umlaut / ß as itself or as its two-letter form. */
function spellings(word) {
  let out = [''];
  for (const ch of word) out = DIGRAPH[ch] && out.length < 64 ? out.flatMap((o) => [o + ch, o + DIGRAPH[ch]]) : out.map((o) => o + ch);
  return out;
}

function compare(typed, wanted, noun) {
  const notes = [];
  const forms = spellings(wanted);
  let t = typed;
  if (!forms.includes(t)) {
    // capital letters: noted for a noun, silently fine elsewhere (a gap may start the sentence)
    const i = forms.findIndex((f) => f.toLowerCase() === t.toLowerCase());
    if (i >= 0) { if (noun) notes.push('isimler büyük harfle yazılır'); t = forms[i]; }
  }
  if (forms.includes(t)) {
    if (t !== wanted) notes.push(`doğru yazımı: ${wanted}`);
    return { result: 'correct', notes };
  }
  const [a, b] = [t.toLowerCase(), wanted.toLowerCase()];
  const d = Math.min(...forms.map((f) => distance(a, f.toLowerCase())));
  if (distance(plainVowels(a), plainVowels(b)) < d) return { result: 'wrong', notes }; // the difference is an umlaut
  return { result: d <= (b.length >= 8 ? 2 : b.length >= 4 ? 1 : 0) ? 'near' : 'wrong', notes };
}

/**
 * wanted: the expected answer; a leading article or "sich" is graded separately. noun: capital letter matters.
 * Returns { result, notes, lead } with lead: undefined | 'missing' | 'wrong' (then result is at best 'near').
 */
export function checkAnswer(input, wanted, noun = false) {
  const typed = tidy(input), goal = tidy(wanted);
  if (!typed) return { result: 'wrong', notes: [] };
  const m = goal.match(/^(der|die|das|sich) (.+)$/);
  if (!m) return compare(typed, goal, noun);
  const [, lead, word] = m;
  const n = word.split(' ').length;
  const parts = typed.split(' ');
  const typedLead = parts.length > n ? parts.slice(0, -n).join(' ').toLowerCase() : '';
  const r = compare(parts.length > n ? parts.slice(-n).join(' ') : typed, word, noun);
  if (r.result === 'wrong' || typedLead === lead) return r;
  return { result: 'near', notes: r.notes, lead: typedLead ? 'wrong' : 'missing', typo: r.result === 'near' };
}

/** Grades the learner may pick after a typed answer (Lingo-bottle's rule). */
export function allowedGrades(check) {
  if (check.result === 'wrong') return [1];
  if (check.result === 'near') return check.lead ? [1, 2] : [2];
  return check.notes.length ? [2, 3] : [2, 3, 4];
}
