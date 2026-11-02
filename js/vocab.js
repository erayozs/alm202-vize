// Vocabulary practice topics (one per unit), generated from data/vocab.json.
const W = { isaretli: 3, 'kenar-notu': 3, bildlexikon: 3, 'ders-notu': 2, lernwortschatz: 2, wiederholungsstation: 2, metin: 1 };
const weightOf = (v) => Math.max(...v.tags.map((t) => W[t] ?? 1));
const STD = new Set(['-e', '-¨e', '-er', '-¨er', '-n', '-en', '-nen', '-se', '-s', '-', '-¨']);
const esc = (s) => String(s ?? '').replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

export function headword(v) {
  if (v.pos === 'Nomen') return v.article ? `${v.article} ${v.lemma}` : v.lemma;
  if (v.pos === 'Verb') return `${v.reflexive ? 'sich ' : ''}${v.lemma}`;
  return v.lemma;
}

const stripPunct = (t) => t.replace(/^[„"“(»]+|[.,!?;:"“”)«]+$/g, '');

/** Find the token in the example sentence that realises the headword. Returns { before, word, after } or null. */
export function findCloze(v) {
  const ex = v.example_de;
  if (!ex || v.pos === 'Ausdruck') return null;
  const toks = ex.split(' ');
  const lower = (s) => s.toLowerCase();
  const cands = new Set();
  const add = (s) => s && cands.add(lower(s));
  add(v.lemma);
  if (v.pos === 'Nomen') {
    const pl = (v.plural_form || '').replace(/^die /, '');
    add(pl); add(pl + 'n'); add(v.lemma + 's'); add(v.lemma + 'es'); add(v.lemma + 'n'); add(v.lemma + 'en');
  }
  if (v.pos === 'Verb') {
    const first = (s) => (s || '').replace(/^sich /, '').split(' ')[0];
    add(first(v.praesens_3sg)); add(first(v.praeteritum_3sg));
    const perf = (v.perfekt_3sg || '').split(' ');
    add(perf[perf.length - 1]);
    const base = v.separable_prefix ? v.lemma.slice(v.separable_prefix.length) : v.lemma;
    const stem = base.replace(/e?n$/, '');
    for (const t of toks) { const c = lower(stripPunct(t)); if (stem.length >= 3 && c.startsWith(lower(stem)) && c.length <= stem.length + 3) cands.add(c); }
    if (v.separable_prefix) for (const t of toks) { const c = lower(stripPunct(t)); if (c.startsWith(lower(v.lemma.replace(/e?n$/, ''))) && c.length <= v.lemma.length + 3) cands.add(c); }
  }
  if (v.pos === 'Adjektiv' || v.pos === 'Adverb') {
    for (const t of toks) { const c = lower(stripPunct(t)); if (c.startsWith(lower(v.lemma)) && c.length <= v.lemma.length + 3) cands.add(c); }
  }
  const hits = toks.map((t, i) => (cands.has(lower(stripPunct(t))) ? i : -1)).filter((i) => i >= 0);
  if (hits.length !== 1) return null;
  const i = hits[0];
  const raw = toks[i];
  const word = stripPunct(raw);
  const pre = raw.slice(0, raw.indexOf(word)), post = raw.slice(raw.indexOf(word) + word.length);
  const before = toks.slice(0, i).join(' ') + (i > 0 ? ' ' : '') + pre;
  const after = post + (i < toks.length - 1 ? ' ' + toks.slice(i + 1).join(' ') : '');
  return { before, word, after };
}

function verbLine(v) {
  return [v.praesens_3sg, v.praeteritum_3sg, v.perfekt_3sg].filter(Boolean).join(', ');
}

export function makeVocabTopics(vocab, units) {
  const topics = [];
  for (const unit of Object.keys(units)) {
    const list = vocab.filter((v) => v.unit === unit && v.deck === 'core');
    if (!list.length) continue;
    const nouns = list.filter((v) => v.pos === 'Nomen' && v.article && v.plural_pattern);
    const verbs = list.filter((v) => v.pos === 'Verb' && v.praesens_3sg && v.perfekt_3sg);
    const clozes = list.map((v) => ({ v, c: findCloze(v) })).filter((x) => x.c);
    const pickW = (rng, arr) => rng.weighted(arr, weightOf);
    const distract = (rng, v, n, f) => {
      const pool = list.filter((x) => x !== v && x.pos === v.pos && f(x) && f(x) !== f(v));
      const fallback = list.filter((x) => x !== v && f(x) && f(x) !== f(v));
      const out = [];
      for (const x of rng.shuffle(pool.length >= n ? pool : fallback)) { if (!out.includes(f(x))) out.push(f(x)); if (out.length === n) break; }
      return out;
    };
    const gens = [
      {
        id: 'meaning', label: 'Anlamı ne?', weight: 3,
        make(rng) {
          const v = pickW(rng, list);
          const choices = rng.shuffle([v.en, ...distract(rng, v, 3, (x) => x.en)]);
          return { kind: 'mc', choicesEn: true, instruction: 'Was bedeutet das Wort?', stem: `<b>${esc(headword(v))}</b>${v.example_de ? `<br><small><i>${esc(v.example_de)}</i></small>` : ''}`, choices: choices.map(esc), answer: choices.indexOf(v.en),
            explain: `<b>${esc(headword(v))}</b> = ${esc(v.en)}${v.example_en ? `<br><small>${esc(v.example_en)}</small>` : ''}` };
        },
      },
      {
        id: 'reverse', label: 'Almancası ne?', weight: 2,
        make(rng) {
          const v = pickW(rng, list);
          const choices = rng.shuffle([headword(v), ...distract(rng, v, 3, headword)]);
          return { kind: 'mc', instruction: 'Welches Wort passt?', stem: `„${esc(v.en)}“`, choices: choices.map(esc), answer: choices.indexOf(headword(v)),
            explain: `${esc(v.en)} = <b>${esc(headword(v))}</b>` };
        },
      },
      {
        id: 'cloze', label: 'Toplu boşluk doldurma', weight: clozes.length >= 5 ? 4 : 0,
        make(rng) {
          const picked = [];
          const seen = new Set();
          let guard = 0;
          while (picked.length < 5 && guard++ < 200) {
            const x = rng.weighted(clozes, (y) => weightOf(y.v));
            const k = x.c.word.toLowerCase();
            if (seen.has(k)) continue; seen.add(k); picked.push(x);
          }
          const segments = [];
          picked.forEach((x, i) => { segments.push(`${i + 1}. ${x.c.before}`, { gap: true, answers: [x.c.word] }, `${x.c.after}\n`); });
          const extra = clozes.filter((y) => !seen.has(y.c.word.toLowerCase()));
          const box = rng.shuffle([...picked.map((x) => x.c.word), ...(extra.length ? [rng.pick(extra).c.word] : [])]);
          return { kind: 'gaps', instruction: 'Ergänzen Sie.', box, segments,
            explain: picked.map((x) => `<b>${esc(x.c.word)}</b> ← ${esc(headword(x.v))} (${esc(x.v.en)})`).join('<br>') };
        },
      },
      {
        id: 'article', label: 'Artikel', weight: nouns.length >= 4 ? 2 : 0,
        make(rng) {
          const v = pickW(rng, nouns);
          const arts = ['der', 'die', 'das'];
          return { kind: 'mc', instruction: 'Welcher Artikel ist richtig?', stem: `___ ${esc(v.lemma)} <small class="muted">(${esc(v.en)})</small>`, choices: arts, answer: arts.indexOf(v.article),
            explain: `<b>${v.article} ${esc(v.lemma)}</b>${v.plural_form ? `, Plural: ${esc(v.plural_form)}` : ''}` };
        },
      },
      {
        id: 'plural', label: 'Çoğul', weight: nouns.filter((v) => STD.has(v.plural_pattern) && v.plural_form).length >= 4 ? 1 : 0,
        make(rng) {
          const v = pickW(rng, nouns.filter((x) => STD.has(x.plural_pattern) && x.plural_form));
          const pl = v.plural_form.replace(/^die /, '');
          return { kind: 'gaps', instruction: 'Schreiben Sie den Plural.', segments: [`${v.article} ${v.lemma} → die `, { gap: true, answers: [pl] }],
            explain: `${v.article} ${esc(v.lemma)}, <b>${esc(v.plural_pattern)}</b> → die <b>${esc(pl)}</b>` };
        },
      },
      {
        id: 'verbforms', label: 'Fiil çekimleri', weight: verbs.length >= 3 ? 2 : 0,
        make(rng) {
          const v = pickW(rng, verbs);
          const segs = [`${headword(v)} (${v.en})\n`];
          segs.push('er/sie/es (Präsens): ', { gap: true, answers: [v.praesens_3sg] }, '\n');
          if (v.praeteritum_3sg) segs.push('er/sie/es (Präteritum): ', { gap: true, answers: [v.praeteritum_3sg] }, '\n');
          segs.push('er/sie/es (Perfekt): ', { gap: true, answers: [v.perfekt_3sg] });
          return { kind: 'gaps', instruction: 'Ergänzen Sie die Verbformen.', segments: segs,
            explain: `<b>${esc(headword(v))}</b> – ${esc(verbLine(v))}${v.rection ? ` (${esc(v.rection)})` : ''}` };
        },
      },
    ].filter((g) => g.weight > 0);
    topics.push({
      id: `wort-${unit}`, unit, kind: 'vocab', title: `Wortschatz ${unit}`,
      short: `${list.length} kelime: anlam, artikel, çoğul, fiil çekimleri ve toplu boşluk doldurma.`,
      explanation: `<p>Bu ünitenin kelimeleri (${list.length}). İşaretlediğin kelimeler ve Bildlexikon kelimeleri daha sık sorulur.</p>`,
      generators: gens,
      words: list,
    });
  }
  return topics;
}
