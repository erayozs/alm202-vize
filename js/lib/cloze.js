// Gap texts written as one string: "Sie [lebte::leben] in Köln, [bis::::neden] das Projekt fertig war."
// [answer|other accepted answer::cue shown in brackets::Turkish reason]; cue and reason are optional.

export function parseCloze(src) {
  return src.split(/(\[[^\]]+\])/).filter(Boolean).map((p) => {
    if (!p.startsWith('[')) return p;
    const [answers, cue, why] = p.slice(1, -1).split('::');
    return { gap: true, answers: answers.split('|'), cue, why };
  });
}

/** Turn parsed parts into question segments; only the gaps in `keep` stay open, the others are printed as text. */
export function toSegments(parts, keep = null, { cues = true } = {}) {
  const out = [];
  const text = (t) => { if (typeof out[out.length - 1] === 'string') out[out.length - 1] += t; else out.push(t); };
  for (const p of parts) {
    if (typeof p === 'string') text(p);
    else if (keep && !keep.has(p)) text(p.answers[0]);
    else { out.push({ gap: true, answers: p.answers }); if (cues && p.cue) text(` (${p.cue})`); }
  }
  return out;
}

export const gapsOf = (parts) => parts.filter((p) => typeof p !== 'string');

/** n random gaps of a text, as a Set for toSegments (document order is kept by the text itself). */
export const pickGaps = (rng, parts, n) => new Set(rng.sample(gapsOf(parts), n));

/** One line per open gap: the reason, or "infinitive → form" when the cue says it all. */
export const reasons = (parts, keep = null) => gapsOf(parts).filter((g) => !keep || keep.has(g))
  .map((g) => (g.why ? `<b>${g.answers[0]}</b>: ${g.why}` : g.cue ? `${g.cue} → <b>${g.answers[0]}</b>` : null)).filter(Boolean).join('<br>');
