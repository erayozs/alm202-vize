// Shared German morphology helpers used by all topic generators.
// Cases: 'nom' | 'akk' | 'dat'. Genders: 'm' | 'f' | 'n' | 'pl'.

export const CASES = ['nom', 'akk', 'dat'];
export const CASE_TR = { nom: 'Nominativ', akk: 'Akkusativ', dat: 'Dativ' };

const DEF = {
  m: { nom: 'der', akk: 'den', dat: 'dem' },
  f: { nom: 'die', akk: 'die', dat: 'der' },
  n: { nom: 'das', akk: 'das', dat: 'dem' },
  pl: { nom: 'die', akk: 'die', dat: 'den' },
};
const EIN_END = {
  m: { nom: '', akk: 'en', dat: 'em' },
  f: { nom: 'e', akk: 'e', dat: 'er' },
  n: { nom: '', akk: '', dat: 'em' },
  pl: { nom: 'e', akk: 'e', dat: 'en' },
};
const POSS_STEM = { mein: 'mein', dein: 'dein', sein: 'sein', ihr: 'ihr', unser: 'unser', euer: 'euer', Ihr: 'Ihr', kein: 'kein', ein: 'ein' };

/** Determiner form. type: 'def' | 'ein' | 'kein' | 'mein' | 'dein' | 'sein' | 'ihr' | 'unser' | 'euer' | 'Ihr' | 'none'. Returns '' for none, null if impossible (ein + plural). */
export function det(type, g, c) {
  if (type === 'none') return '';
  if (type === 'def') return DEF[g][c];
  if (type === 'ein' && g === 'pl') return null;
  const end = EIN_END[g][c];
  let stem = POSS_STEM[type];
  if (type === 'euer' && end) stem = 'eur';
  return stem + end;
}

/** Adjective ending after a determiner type. */
export function adjEnding(type, g, c) {
  if (type === 'def') {
    if (g === 'pl' || c === 'dat') return 'en';
    if (c === 'akk' && g === 'm') return 'en';
    return 'e';
  }
  if (type === 'none') {
    const strong = {
      m: { nom: 'er', akk: 'en', dat: 'em' },
      f: { nom: 'e', akk: 'e', dat: 'er' },
      n: { nom: 'es', akk: 'es', dat: 'em' },
      pl: { nom: 'e', akk: 'e', dat: 'en' },
    };
    return strong[g][c];
  }
  // ein-words (ein, kein, possessives)
  if (g === 'pl' || c === 'dat') return 'en';
  if (g === 'm') return c === 'nom' ? 'er' : 'en';
  if (g === 'n') return 'es';
  return 'e'; // f nom/akk
}

/** Explains the adjective ending in Turkish using the teacher's rule of thumb. */
export function adjEndingWhy(type, g, c) {
  const gTr = { m: 'maskulin', f: 'feminin', n: 'neutral', pl: 'Plural' }[g];
  const art = type === 'none' ? 'artikelsiz' : type === 'def' ? 'belirli artikel' : 'belirsiz/possessiv artikel';
  const end = adjEnding(type, g, c);
  let rule;
  if (type === 'def') {
    rule = g === 'pl' ? 'Belirli artikelde çoğul her zaman -en.' :
      (c === 'nom' || (c === 'akk' && g !== 'm')) ? 'Belirli artikelde artikel Nominativ\'e göre değişmediyse -e.' : 'Belirli artikelde artikel değiştiyse (den/dem) -en.';
  } else if (type === 'none') {
    rule = 'Artikel yoksa sıfat, belirli artikelin son sesini alır (der→-er, das→-es, die→-e, dem→-em, den→-en).';
  } else {
    rule = (c === 'dat' || g === 'pl') ? 'Dativ\'de ve çoğulda her zaman -en.' :
      (g === 'm' && c === 'akk') ? 'Maskulin Akkusativ\'de artikel değişti (einen) → -en.' :
        'Artikelin sonunda gösterge yok (ein/kein/mein) → sıfat belirli artikelin son sesini alır (der→-er, das→-es, die→-e).';
  }
  return `${art}, ${gTr}, ${CASE_TR[c]} → <b>-${end}</b>. ${rule}`;
}

/** Noun form for a case. noun: { sg, pl, g, nDekl? (oblique sg form, e.g. 'Herrn'), datPl? } g==='pl' means plural-only use. */
export function nounForm(noun, c, plural = noun.g === 'pl') {
  if (plural) {
    const p = noun.pl ?? noun.sg;
    if (c === 'dat') return noun.datPl ?? (/[ns]$/.test(p) ? p : p + 'n');
    return p;
  }
  if (noun.nDekl && c !== 'nom') return noun.nDekl;
  return noun.sg;
}

/** Full noun phrase, e.g. np({sg:'Vater',g:'m'}, 'mein', 'dat') -> 'meinem Vater'. Optional adjective (base form). */
export function np(noun, type, c, adj = null, plural = noun.g === 'pl') {
  const g = plural ? 'pl' : noun.g;
  const d = det(type, g, c);
  if (d === null) return null;
  const a = adj ? adj + adjEnding(type, g, c) : '';
  return [d, a, nounForm(noun, c, plural)].filter(Boolean).join(' ');
}

export const PERSONS = ['1sg', '2sg', '3sg', '1pl', '2pl', '3pl'];
const PIDX = { '1sg': 0, '2sg': 1, '3sg': 2, '1pl': 3, '2pl': 4, '3pl': 5 };
export const pidx = (p) => PIDX[p];

export const PRON = {
  nom: { '1sg': 'ich', '2sg': 'du', m: 'er', f: 'sie', n: 'es', '1pl': 'wir', '2pl': 'ihr', pl: 'sie', Sie: 'Sie' },
  akk: { '1sg': 'mich', '2sg': 'dich', m: 'ihn', f: 'sie', n: 'es', '1pl': 'uns', '2pl': 'euch', pl: 'sie', Sie: 'Sie' },
  dat: { '1sg': 'mir', '2sg': 'dir', m: 'ihm', f: 'ihr', n: 'ihm', '1pl': 'uns', '2pl': 'euch', pl: 'ihnen', Sie: 'Ihnen' },
};
export const REFL = ['mich', 'dich', 'sich', 'uns', 'euch', 'sich'];
export const POSS_FOR = ['mein', 'dein', null, 'unser', 'euer', 'ihr']; // 3sg depends on gender: sein/ihr

/** Third-person pronoun for a noun gender in a case. */
export const pron3 = (g, c) => PRON[c][g];

const CONTRACT = { 'an dem': 'am', 'an das': 'ans', 'in dem': 'im', 'in das': 'ins', 'von dem': 'vom', 'zu dem': 'zum', 'zu der': 'zur', 'bei dem': 'beim', 'auf das': 'aufs' };
/** Contract preposition + article where standard (an dem -> am). Returns the phrase string. */
export function contract(prep, rest) {
  const [art, ...tail] = rest.split(' ');
  const key = `${prep} ${art}`;
  if (CONTRACT[key]) return [CONTRACT[key], ...tail].join(' ');
  return `${prep} ${rest}`;
}

// ---------------------------------------------------------------------------
// Verbs & clause engine

const VOWEL_END_T = /(t|d|chn|ffn|gn|dm|tm)$/; // stems needing -e- (arbeit-et, öffn-et)

/** Regular present forms from infinitive (no stem change). */
export function regPres(inf) {
  const stem = inf.replace(/(e?n)$/, '');
  const e = VOWEL_END_T.test(stem) ? 'e' : '';
  const s = /(s|ß|z|x)$/.test(stem) ? '' : 's';
  if (/(el|er)n$/.test(inf)) { // sammeln, wandern
    const st = inf.slice(0, -1);
    return [st.replace(/eln$/, 'le').replace(/ern$/, 'ere').replace(/el$/, 'le').replace(/er$/, 'ere'), st + 'st', st + 't', inf, st + 't', inf];
  }
  return [stem + 'e', stem + e + s + 't', stem + e + 't', inf, stem + e + 't', inf];
}

/**
 * Verb definition: { inf, pres?: [6], prat?: [6], pp, aux: 'haben'|'sein', sep?: 'an' }
 * pres/prat given without the separable prefix (e.g. 'kommt' for ankommen).
 */
export function verb(def) {
  const v = { ...def };
  const base = v.sep ? v.inf.slice(v.sep.length) : v.inf;
  v.base = base;
  v.pres = v.pres ?? regPres(base);
  return v;
}

/** Common irregular verbs used across topics. */
export const V = {};
const def = (o) => { V[o.key ?? o.inf] = verb(o); };
def({ inf: 'sein', pres: ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'], prat: ['war', 'warst', 'war', 'waren', 'wart', 'waren'], pp: 'gewesen', aux: 'sein' });
def({ inf: 'haben', pres: ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'], prat: ['hatte', 'hattest', 'hatte', 'hatten', 'hattet', 'hatten'], pp: 'gehabt', aux: 'haben' });
def({ inf: 'können', pres: ['kann', 'kannst', 'kann', 'können', 'könnt', 'können'], prat: ['konnte', 'konntest', 'konnte', 'konnten', 'konntet', 'konnten'], pp: 'gekonnt', aux: 'haben' });
def({ inf: 'müssen', pres: ['muss', 'musst', 'muss', 'müssen', 'müsst', 'müssen'], prat: ['musste', 'musstest', 'musste', 'mussten', 'musstet', 'mussten'], pp: 'gemusst', aux: 'haben' });
def({ inf: 'wollen', pres: ['will', 'willst', 'will', 'wollen', 'wollt', 'wollen'], prat: ['wollte', 'wolltest', 'wollte', 'wollten', 'wolltet', 'wollten'], pp: 'gewollt', aux: 'haben' });
def({ inf: 'dürfen', pres: ['darf', 'darfst', 'darf', 'dürfen', 'dürft', 'dürfen'], prat: ['durfte', 'durftest', 'durfte', 'durften', 'durftet', 'durften'], pp: 'gedurft', aux: 'haben' });
def({ inf: 'werden', pres: ['werde', 'wirst', 'wird', 'werden', 'werdet', 'werden'], prat: ['wurde', 'wurdest', 'wurde', 'wurden', 'wurdet', 'wurden'], pp: 'geworden', aux: 'sein' });
def({ inf: 'kommen', pres: ['komme', 'kommst', 'kommt', 'kommen', 'kommt', 'kommen'], prat: ['kam', 'kamst', 'kam', 'kamen', 'kamt', 'kamen'], pp: 'gekommen', aux: 'sein' });
def({ inf: 'ankommen', sep: 'an', pres: ['komme', 'kommst', 'kommt', 'kommen', 'kommt', 'kommen'], prat: ['kam', 'kamst', 'kam', 'kamen', 'kamt', 'kamen'], pp: 'angekommen', aux: 'sein' });
def({ inf: 'fahren', pres: ['fahre', 'fährst', 'fährt', 'fahren', 'fahrt', 'fahren'], prat: ['fuhr', 'fuhrst', 'fuhr', 'fuhren', 'fuhrt', 'fuhren'], pp: 'gefahren', aux: 'sein' });
def({ inf: 'gehen', pres: ['gehe', 'gehst', 'geht', 'gehen', 'geht', 'gehen'], prat: ['ging', 'gingst', 'ging', 'gingen', 'gingt', 'gingen'], pp: 'gegangen', aux: 'sein' });
def({ inf: 'sprechen', pres: ['spreche', 'sprichst', 'spricht', 'sprechen', 'sprecht', 'sprechen'], prat: ['sprach', 'sprachst', 'sprach', 'sprachen', 'spracht', 'sprachen'], pp: 'gesprochen', aux: 'haben' });
def({ inf: 'lesen', pres: ['lese', 'liest', 'liest', 'lesen', 'lest', 'lesen'], prat: ['las', 'last', 'las', 'lasen', 'last', 'lasen'], pp: 'gelesen', aux: 'haben' });
def({ inf: 'sehen', pres: ['sehe', 'siehst', 'sieht', 'sehen', 'seht', 'sehen'], prat: ['sah', 'sahst', 'sah', 'sahen', 'saht', 'sahen'], pp: 'gesehen', aux: 'haben' });
def({ inf: 'verstehen', pres: regPres('verstehen'), prat: ['verstand', 'verstandest', 'verstand', 'verstanden', 'verstandet', 'verstanden'], pp: 'verstanden', aux: 'haben' });
def({ inf: 'bekommen', pres: regPres('bekommen'), prat: ['bekam', 'bekamst', 'bekam', 'bekamen', 'bekamt', 'bekamen'], pp: 'bekommen', aux: 'haben' });
def({ inf: 'bestehen', pres: regPres('bestehen'), prat: ['bestand', 'bestandest', 'bestand', 'bestanden', 'bestandet', 'bestanden'], pp: 'bestanden', aux: 'haben' });
def({ inf: 'kennenlernen', sep: 'kennen', pres: regPres('lernen'), pp: 'kennengelernt', aux: 'haben' });
def({ inf: 'lernen', pp: 'gelernt', aux: 'haben' });
def({ inf: 'studieren', pp: 'studiert', aux: 'haben' });
def({ inf: 'feiern', pp: 'gefeiert', aux: 'haben' });
def({ inf: 'kaufen', pp: 'gekauft', aux: 'haben' });
def({ inf: 'wohnen', pp: 'gewohnt', aux: 'haben' });
def({ inf: 'arbeiten', pp: 'gearbeitet', aux: 'haben' });
def({ inf: 'spielen', pp: 'gespielt', aux: 'haben' });
def({ inf: 'machen', pp: 'gemacht', aux: 'haben' });
def({ inf: 'besuchen', pp: 'besucht', aux: 'haben' });
def({ inf: 'reisen', pp: 'gereist', aux: 'sein' });
def({ inf: 'umziehen', sep: 'um', pres: ['ziehe', 'ziehst', 'zieht', 'ziehen', 'zieht', 'ziehen'], prat: ['zog', 'zogst', 'zog', 'zogen', 'zogt', 'zogen'], pp: 'umgezogen', aux: 'sein' });
def({ inf: 'anrufen', sep: 'an', pres: ['rufe', 'rufst', 'ruft', 'rufen', 'ruft', 'rufen'], prat: ['rief', 'riefst', 'rief', 'riefen', 'rieft', 'riefen'], pp: 'angerufen', aux: 'haben' });
def({ inf: 'schauen', pp: 'geschaut', aux: 'haben' });
def({ inf: 'hören', pp: 'gehört', aux: 'haben' });
def({ inf: 'schreiben', pres: regPres('schreiben'), prat: ['schrieb', 'schriebst', 'schrieb', 'schrieben', 'schriebt', 'schrieben'], pp: 'geschrieben', aux: 'haben' });
def({ inf: 'verpassen', pp: 'verpasst', aux: 'haben' });
def({ inf: 'vergessen', pres: ['vergesse', 'vergisst', 'vergisst', 'vergessen', 'vergesst', 'vergessen'], prat: ['vergaß', 'vergaßt', 'vergaß', 'vergaßen', 'vergaßt', 'vergaßen'], pp: 'vergessen', aux: 'haben' });
def({ inf: 'bleiben', pres: regPres('bleiben'), prat: ['blieb', 'bliebst', 'blieb', 'blieben', 'bliebt', 'blieben'], pp: 'geblieben', aux: 'sein' });
def({ inf: 'schlafen', pres: ['schlafe', 'schläfst', 'schläft', 'schlafen', 'schlaft', 'schlafen'], prat: ['schlief', 'schliefst', 'schlief', 'schliefen', 'schlieft', 'schliefen'], pp: 'geschlafen', aux: 'haben' });
def({ inf: 'sich verspäten', key: 'verspäten', pres: regPres('verspäten'), pp: 'verspätet', aux: 'haben' });
def({ inf: 'sich freuen', key: 'freuen', pres: regPres('freuen'), pp: 'gefreut', aux: 'haben' });

const HABEN = { pres: ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'], prat: ['hatte', 'hattest', 'hatte', 'hatten', 'hattet', 'hatten'] };
const SEIN = { pres: ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'], prat: ['war', 'warst', 'war', 'waren', 'wart', 'waren'] };
const WERDEN = { pres: ['werde', 'wirst', 'wird', 'werden', 'werdet', 'werden'] };
export const AUX = { haben: HABEN, sein: SEIN, werden: WERDEN };

/**
 * Conjugate a verb phrase for a person & tense.
 * vp: { verb, mid: string[] | (person)=>string[] }  -- mid = objects/adverbials in neutral order
 * tense: 'pres' | 'perf' | 'prat'
 * Returns { v2, mid: string[], end: string, nsVerb: string }
 *   main clause:    subj v2 ...mid end
 *   subordinate:    conj subj ...mid nsVerb
 */
export function conj(vp, person, tense) {
  const i = PIDX[person];
  const v = vp.verb;
  const mid = typeof vp.mid === 'function' ? vp.mid(person) : (vp.mid ?? []);
  if (tense === 'perf') {
    const aux = AUX[v.aux].pres[i];
    return { v2: aux, mid, end: v.pp, nsVerb: `${v.pp} ${aux}` };
  }
  const forms = tense === 'prat' ? v.prat : v.pres;
  if (!forms) throw new Error(`no ${tense} for ${v.inf}`);
  const f = forms[i];
  if (vp.inf) return { v2: f, mid, end: vp.inf, nsVerb: `${vp.inf} ${f}` }; // modal + infinitive
  if (v.sep) return { v2: f, mid, end: v.sep, nsVerb: v.sep + f };
  return { v2: f, mid, end: '', nsVerb: f };
}

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
export { cap };

/** Join tokens into a sentence string, capitalising the first letter. */
export function sentence(tokens, punct = '.') {
  const s = tokens.filter(Boolean).join(' ').replace(/\s+,/g, ',');
  return cap(s) + punct;
}

/** Token arrays for clause orders. subj is a string. */
export const clause = {
  main: (subj, c) => [subj, c.v2, ...c.mid, c.end].filter(Boolean),
  inverted: (first, subj, c) => [first, c.v2, subj, ...c.mid, c.end].filter(Boolean),
  invertedNoFirst: (subj, c) => [c.v2, subj, ...c.mid, c.end].filter(Boolean),
  sub: (conjunction, subj, c) => [conjunction, subj, ...c.mid, ...c.nsVerb.split(' ')].filter(Boolean),
};

/** Subjects with person + the pronoun to use when the subject is repeated. */
export const SUBJECTS = [
  { de: 'ich', p: '1sg', pron: 'ich' },
  { de: 'du', p: '2sg', pron: 'du' },
  { de: 'er', p: '3sg', pron: 'er', g: 'm' },
  { de: 'sie', p: '3sg', pron: 'sie', g: 'f' },
  { de: 'wir', p: '1pl', pron: 'wir' },
  { de: 'ihr', p: '2pl', pron: 'ihr' },
  { de: 'Paul', p: '3sg', pron: 'er', g: 'm' },
  { de: 'Marie', p: '3sg', pron: 'sie', g: 'f' },
  { de: 'meine Schwester', p: '3sg', pron: 'sie', g: 'f' },
  { de: 'mein Bruder', p: '3sg', pron: 'er', g: 'm' },
  { de: 'meine Eltern', p: '3pl', pron: 'sie', g: 'pl' },
];

/** Normalise an answer for comparison (case-insensitive, whitespace + quotes + final punctuation). */
export function norm(s) {
  return String(s ?? '')
    .replace(/[„“”"]/g, '"').replace(/[’‘`´]/g, "'")
    .replace(/[,;:]/g, ' ') // punctuation inside the answer is not graded
    .replace(/\s+/g, ' ')
    .replace(/\s*([,.!?])\s*/g, '$1 ')
    .trim()
    .replace(/[.!?]+$/, '')
    .trim()
    .toLowerCase();
}
