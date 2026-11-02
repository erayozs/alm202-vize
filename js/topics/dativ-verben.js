// L15 — Verben mit Dativ (helfen, gefallen …) im Kontrast zu Verben mit Akkusativ; Ausnahme: fragen + Akkusativ.
import { np, cap } from '../lib/de.js';

// ---------------------------------------------------------------------------
// Personal pronouns. "hint" is shown in brackets after a gap.
const PERS = {
  '1sg': { hint: 'ich', nom: 'ich', dat: 'mir', akk: 'mich' },
  '2sg': { hint: 'du', nom: 'du', dat: 'dir', akk: 'dich' },
  '3m': { hint: 'er', nom: 'er', dat: 'ihm', akk: 'ihn' },
  '3f': { hint: 'sie', nom: 'sie', dat: 'ihr', akk: 'sie' },
  '1pl': { hint: 'wir', nom: 'wir', dat: 'uns', akk: 'uns' },
  '2pl': { hint: 'ihr', nom: 'ihr', dat: 'euch', akk: 'euch' },
  '3pl': { hint: 'sie, Pl.', nom: 'sie', dat: 'ihnen', akk: 'sie' },
  Sie: { hint: 'Sie', nom: 'Sie', dat: 'Ihnen', akk: 'Sie' },
};
const DISTINCT = ['1sg', '2sg', '3m', '3f', '3pl', 'Sie']; // Dativ ≠ Akkusativ
const pers = (k) => ({ k, ...PERS[k] });

// Verb info: case + Turkish note (Turkish case analogies help: helfen = birine, aber fragen = birine → Akk!).
const VI = {
  helfen: { c: 'dat', tr: 'birine yardım etmek' },
  gefallen: { c: 'dat', tr: 'hoşuna gitmek: beğenilen şey özne, kişi Dativ' },
  gehören: { c: 'dat', tr: 'birine ait olmak' },
  schmecken: { c: 'dat', tr: '(yemek) birine lezzetli gelmek' },
  antworten: { c: 'dat', tr: 'birine cevap vermek' },
  danken: { c: 'dat', tr: 'birine teşekkür etmek' },
  gratulieren: { c: 'dat', tr: 'birini tebrik etmek: Türkçede -i, Almancada Dativ! (zu + Dat.)' },
  passen: { c: 'dat', tr: 'birine uymak (zaman, kıyafet)' },
  fehlen: { c: 'dat', tr: 'birine eksik olmak (Du fehlst mir = seni özlüyorum)' },
  wehtun: { c: 'dat', tr: 'birinin bir yeri ağrımak: Mir tut … weh' },
  leidtun: { c: 'dat', tr: '(Es) tut mir leid = üzgünüm' },
  begegnen: { c: 'dat', tr: 'birine rastlamak (Perfekt: ist begegnet)' },
  zuhören: { c: 'dat', tr: 'birini dinlemek: Türkçede -i, Almancada Dativ!' },
  Frage: { c: 'dat', tr: 'jdm. eine Frage stellen = birine soru sormak (Dativ)', inf: 'eine Frage stellen' },
  anrufen: { c: 'akk', tr: 'birini aramak' },
  besuchen: { c: 'akk', tr: 'birini ziyaret etmek' },
  kennen: { c: 'akk', tr: 'birini tanımak' },
  sehen: { c: 'akk', tr: 'birini görmek' },
  einladen: { c: 'akk', tr: 'birini davet etmek' },
  treffen: { c: 'akk', tr: 'biriyle buluşmak: Türkçede -le, Almancada Akkusativ (mit yok)!' },
  abholen: { c: 'akk', tr: 'birini (bir yerden) almak' },
  verstehen: { c: 'akk', tr: 'birini anlamak' },
  fragen: { c: 'akk', tr: 'birine sormak: Türkçede -e ama Almancada AKKUSATIV (istisna!)' },
};
const CASE = { dat: 'Dativ', akk: 'Akkusativ' };
const vwhy = (v) => `<b>${VI[v].inf ?? v}</b> + ${CASE[VI[v].c]} (${VI[v].tr})`;

// ---------------------------------------------------------------------------
// Sentence templates with a pronoun slot. subj: '1' = speaker is subject (no mir/mich), '2' = addressed with du (no dir/dich/Sie).
const TP = [
  { s: 'Kannst du ___ bitte helfen?', v: 'helfen', subj: '2' },
  { s: 'Ich helfe ___ gern beim Umzug.', v: 'helfen', subj: '1' },
  { s: 'Wie gefällt ___ die neue Wohnung?', v: 'gefallen', subj: '1' },
  { s: 'Der Film hat ___ sehr gut gefallen.', v: 'gefallen' },
  { s: 'Die Schuhe gefallen ___ nicht.', v: 'gefallen' },
  { s: 'Gehört die Tasche ___?', v: 'gehören', subj: '1' },
  { s: 'Das Fahrrad gehört ___ nicht.', v: 'gehören' },
  { s: 'Schmeckt ___ die Suppe?', v: 'schmecken', subj: '1' },
  { s: 'Die Pizza hat ___ gut geschmeckt.', v: 'schmecken' },
  { s: 'Warum antwortest du ___ nicht?', v: 'antworten', subj: '2' },
  { s: 'Ich antworte ___ morgen.', v: 'antworten', subj: '1' },
  { s: 'Wir danken ___ für die Einladung.', v: 'danken', subj: '1' },
  { s: 'Ich gratuliere ___ zum Geburtstag!', v: 'gratulieren', subj: '1' },
  { s: 'Passt ___ der Termin am Montag?', v: 'passen', subj: '1' },
  { s: 'Die Hose passt ___ nicht mehr.', v: 'passen' },
  { s: 'Leider fehlt ___ die Zeit.', v: 'fehlen' },
  { s: 'Du fehlst ___ sehr.', v: 'fehlen', subj: '2' },
  { s: 'Tut ___ der Kopf weh?', v: 'wehtun', subj: '1' },
  { s: 'Seit gestern tut ___ der Rücken weh.', v: 'wehtun' },
  { s: 'Das tut ___ wirklich leid.', v: 'leidtun', noSie: 1 },
  { s: 'Ich bin ___ gestern im Supermarkt begegnet.', v: 'begegnen', subj: '1' },
  { s: 'Hör ___ bitte zu!', v: 'zuhören', subj: '2' },
  { s: 'Die Kinder hören ___ nicht zu.', v: 'zuhören' },
  { s: 'Darf ich ___ eine Frage stellen?', v: 'Frage', subj: '1' },
  { s: 'Ich rufe ___ heute Abend an.', v: 'anrufen', subj: '1' },
  { s: 'Kannst du ___ morgen anrufen?', v: 'anrufen', subj: '2' },
  { s: 'Wir besuchen ___ am Wochenende.', v: 'besuchen', subj: '1' },
  { s: 'Kennst du ___?', v: 'kennen', subj: '2' },
  { s: 'Ich sehe ___ morgen im Kurs.', v: 'sehen', subj: '1' },
  { s: 'Hast du ___ gestern gesehen?', v: 'sehen', subj: '2' },
  { s: 'Wir laden ___ zu unserer Party ein.', v: 'einladen', subj: '1' },
  { s: 'Ich treffe ___ um acht vor dem Kino.', v: 'treffen', subj: '1' },
  { s: 'Ich hole ___ am Bahnhof ab.', v: 'abholen', subj: '1' },
  { s: 'Darf ich ___ etwas fragen?', v: 'fragen', subj: '1' },
  { s: 'Warum fragst du ___ nicht?', v: 'fragen', subj: '2' },
  { s: 'Ich frage ___ morgen.', v: 'fragen', subj: '1' },
].map((t) => ({ ...t, c: VI[t.v].c }));

function persOK(t, k) {
  if (t.subj === '1' && ['1sg', '1pl'].includes(k)) return false;
  if (t.subj === '2' && ['2sg', '2pl', 'Sie'].includes(k)) return false;
  if (t.noSie && k === 'Sie') return false;
  return true;
}

// ---------------------------------------------------------------------------
// Nouns (people) for article/possessive slots.
const N = (sg, g, grp, o = {}) => ({ key: sg, sg, g, grp, ...o });
const NOUNS = [
  N('Vater', 'm', 'adult'), N('Mutter', 'f', 'adult'), N('Eltern', 'pl', 'adult'),
  N('Bruder', 'm', 'sib'), N('Schwester', 'f', 'sib'),
  N('Oma', 'f', 'old'), N('Opa', 'm', 'old'), N('Großeltern', 'pl', 'old'),
  N('Sohn', 'm', 'kid'), N('Tochter', 'f', 'kid'), N('Kinder', 'pl', 'kid'), N('Kind', 'n', 'kid'),
  N('Freund', 'm', 'friend'), N('Freundin', 'f', 'friend'), N('Freunde', 'pl', 'friend'),
  N('Kollege', 'm', 'work', { nDekl: 'Kollegen' }), N('Kollegin', 'f', 'work'), N('Kollegen', 'pl', 'work'),
  N('Chef', 'm', 'work'), N('Chefin', 'f', 'work'),
  N('Nachbar', 'm', 'neigh', { nDekl: 'Nachbarn' }), N('Nachbarin', 'f', 'neigh'), N('Nachbarn', 'pl', 'neigh'),
  N('Lehrer', 'm', 'school'), N('Lehrerin', 'f', 'school'),
];
const TN = [
  { s: 'Ich helfe ___ in der Küche.', v: 'helfen', who: 'adult old sib kid', det: ['mein'] },
  { s: 'Kannst du ___ beim Umzug helfen?', v: 'helfen', who: 'sib friend neigh', det: ['mein', 'unser'] },
  { s: 'Das Fahrrad gehört ___.', v: 'gehören', who: 'sib kid friend neigh', det: ['mein'] },
  { s: 'Der Krimi hat ___ nicht gefallen.', v: 'gefallen', who: 'adult old sib friend', det: ['mein'] },
  { s: 'Die Wohnung gefällt ___ sehr gut.', v: 'gefallen', who: 'adult old friend', det: ['mein', 'unser'] },
  { s: 'Die Suppe schmeckt ___ nicht.', v: 'schmecken', who: 'kid adult old', det: ['mein'] },
  { s: 'Wir gratulieren ___ zur Hochzeit.', v: 'gratulieren', who: 'Bruder Schwester Freund Freundin Kollege Kollegin Nachbar Nachbarin Freunde Nachbarn', det: ['unser'] },
  { s: 'Ich antworte ___ morgen.', v: 'antworten', who: 'work school', det: ['mein'] },
  { s: 'Gestern bin ich ___ im Supermarkt begegnet.', v: 'begegnen', who: 'work school neigh', det: ['mein'] },
  { s: 'Die Schüler hören ___ gut zu.', v: 'zuhören', who: 'school', det: ['ihr', 'def'] },
  { s: '___ tut der Bauch weh.', v: 'wehtun', who: 'Sohn Tochter Kind', det: ['mein'], init: 1 },
  { s: 'Ich danke ___ für das Geschenk.', v: 'danken', who: 'adult old sib friend', det: ['mein'] },
  { s: 'Der Termin passt ___ leider nicht.', v: 'passen', who: 'Chef Chefin Kollege Kollegin', det: ['mein'] },
  { s: 'Die Jacke passt ___ nicht mehr.', v: 'passen', who: 'Sohn Tochter Bruder Schwester', det: ['mein'] },
  { s: 'Ich besuche ___ am Wochenende.', v: 'besuchen', who: 'adult old sib friend', det: ['mein'] },
  { s: 'Kennst du ___?', v: 'kennen', who: 'sib friend work neigh', det: ['mein'] },
  { s: 'Ich rufe ___ heute Abend an.', v: 'anrufen', who: 'adult old sib friend', det: ['mein'] },
  { s: 'Wir laden ___ zum Essen ein.', v: 'einladen', who: 'neigh work friend', det: ['unser'] },
  { s: 'Ich treffe ___ um acht im Café.', v: 'treffen', who: 'friend sib', det: ['mein'] },
  { s: 'Hast du ___ gesehen?', v: 'sehen', who: 'sib kid friend', det: ['mein'] },
  { s: 'Frag doch ___!', v: 'fragen', who: 'school adult', det: ['dein'] },
  { s: 'Ich frage ___ morgen.', v: 'fragen', who: 'school work', det: ['mein'] },
  { s: 'Ich hole ___ vom Bahnhof ab.', v: 'abholen', who: 'adult old friend sib', det: ['mein'] },
].map((t) => ({ ...t, c: VI[t.v].c, who: t.who.split(' ') }));

const nounsFor = (t) => NOUNS.filter((n) => t.who.includes(n.grp) || t.who.includes(n.key));
const G_TR = { m: 'maskulin', f: 'feminin', n: 'neutral', pl: 'Plural' };
const uniq = (a) => a.filter((x, i) => x && a.indexOf(x) === i);

/** NP slot: right form + plausible wrong forms (never accidentally correct in this slot). */
function npSlot(rng, t) {
  const noun = rng.pick(nounsFor(t));
  const det = rng.pick(t.det);
  const f = { dat: np(noun, det, 'dat'), akk: np(noun, det, 'akk'), nom: np(noun, det, 'nom') };
  const other = t.c === 'dat' ? 'akk' : 'dat';
  const wrong = [f[other], f.nom];
  if (noun.g === 'pl' && t.c === 'dat' && /[^ns]$/.test(noun.sg)) wrong.push(f.dat.replace(/n$/, ''));
  if (noun.g === 'f') wrong.push(np({ ...noun, g: 'm' }, det, 'dat'));
  if (noun.g === 'pl' && t.c === 'akk') wrong.push(f.akk.replace(/^(\S+)e /, '$1en '), f.akk.replace(/^(\S+)e /, '$1er '));
  if (noun.g === 'n' && t.c === 'akk') wrong.push(np({ ...noun, g: 'm' }, det, 'akk'));
  const right = f[t.c];
  const why = `${G_TR[noun.g]}, ${CASE[t.c]} → <b>${right}</b>${noun.g === 'pl' && t.c === 'dat' ? ' (çoğul Dativ: -en + isim -n)' : ''}${noun.nDekl ? ` (${noun.sg} → ${noun.nDekl})` : ''}`;
  return { noun, det, nom: f.nom, right, wrong: uniq(wrong).filter((w) => w !== right), why };
}
const fillInit = (t, x) => (t.init ? t.s.replace('___', cap(x)) : t.s.replace('___', x));

// ---------------------------------------------------------------------------
// "Welcher Satz ist richtig?" — hand-made templates; wrong options are ungrammatical.
const HAB = { '1sg': 'habe', '2sg': 'hast', '3m': 'hat', '3f': 'hat', '3pl': 'haben', Sie: 'haben' };
const TUN = { '1sg': 'tue', '2sg': 'tust', '3m': 'tut', '3f': 'tut', '3pl': 'tun', Sie: 'tun' };
const GEF = { '2sg': 'gefällst', '3m': 'gefällt', '3f': 'gefällt', '3pl': 'gefallen', Sie: 'gefallen' };
const GEH = { '1sg': 'gehöre', '2sg': 'gehörst', '3m': 'gehört', '3f': 'gehört', '3pl': 'gehören', Sie: 'gehören' };
const SCHM = { '2sg': 'schmeckst', '3m': 'schmeckt', '3f': 'schmeckt', '3pl': 'schmecken', Sie: 'schmecken' };
const PASS = { '2sg': 'passt', '3m': 'passt', '3f': 'passt', '3pl': 'passen', Sie: 'passen' };
const FEHL = { '1sg': 'fehle', '3m': 'fehlt', '3f': 'fehlt', '3pl': 'fehlen' };

// Pronoun template: fill(x) builds the sentence, extra(p) gives structural errors.
const PT = (v, ks, fill, extra = () => []) => ({ v, ks, fill, extra, kind: 'p' });
// Noun template: uses a TN slot sentence + extra(right) errors.
const NT = (tnIdx, extra = () => []) => ({ tn: TN[tnIdx], extra, kind: 'n' });
const CT = [
  PT('gefallen', ['1sg', '2sg', '3m', '3f', 'Sie'], (x) => `Der Film hat ${x} gut gefallen.`, (p) => [`${cap(p.nom)} ${HAB[p.k]} den Film gut gefallen.`]),
  PT('gefallen', ['2sg', '3m', '3f', 'Sie'], (x) => `Gefällt ${x} die neue Wohnung?`, (p) => [`${cap(GEF[p.k])} ${p.nom} die neue Wohnung?`]),
  PT('helfen', ['1sg', '3m', '3f', '3pl'], (x) => `Kannst du ${x} bitte helfen?`, (p) => [`Kannst du bitte helfen ${p.dat}?`]),
  PT('gehören', ['1sg', '2sg', '3m', '3f', '3pl', 'Sie'], (x) => `Das Handy gehört ${x}.`, (p) => [`${cap(p.nom)} ${GEH[p.k]} das Handy.`]),
  PT('schmecken', ['2sg', '3m', '3f', '3pl', 'Sie'], (x) => `Schmeckt ${x} der Kuchen?`, (p) => [`${cap(SCHM[p.k])} ${p.nom} der Kuchen?`]),
  PT('wehtun', ['1sg', '2sg', '3m', '3f', '3pl', 'Sie'], (x) => `${cap(x)} tut der Kopf weh.`, (p) => [`${cap(p.nom)} ${TUN[p.k]} der Kopf weh.`]),
  PT('leidtun', ['1sg', '2sg', '3m', '3f'], (x) => `Das tut ${x} leid.`, (p) => [`${cap(p.nom)} ${TUN[p.k]} das leid.`]),
  PT('antworten', ['1sg', '3m', '3f', '3pl'], (x) => `Warum antwortest du ${x} nicht?`, (p) => [`Warum beantwortest du ${p.dat} nicht?`]),
  PT('gratulieren', ['2sg', '3m', '3f', '3pl', 'Sie'], (x) => `Wir gratulieren ${x} zum Geburtstag!`, (p) => [`Wir gratulieren ${p.dat} für den Geburtstag!`]),
  PT('danken', ['2sg', '3m', '3f', '3pl', 'Sie'], (x) => `Ich danke ${x} für die Hilfe.`, (p) => [`Ich danke ${p.dat} zu der Hilfe.`]),
  PT('zuhören', ['1sg', '3m', '3f', '3pl'], (x) => `Hör ${x} bitte zu!`, (p) => [`Hör bitte zu ${p.dat}!`]),
  PT('passen', ['2sg', '3m', '3f', '3pl', 'Sie'], (x) => `Passt ${x} der Termin am Montag?`, (p) => [`${cap(PASS[p.k])} ${p.nom} der Termin am Montag?`]),
  PT('fehlen', ['1sg', '3m', '3f', '3pl'], (x) => `Du fehlst ${x} sehr.`, (p) => [`${cap(p.nom)} ${FEHL[p.k]} dich sehr.`]),
  PT('fragen', ['2sg', '3m', '3f', '3pl', 'Sie'], (x) => `Darf ich ${x} etwas fragen?`, (p) => [`Darf ich ${p.akk} eine Frage stellen?`]),
  PT('Frage', ['2sg', '3m', '3f', '3pl', 'Sie'], (x) => `Darf ich ${x} eine Frage stellen?`, (p) => [`Darf ich ${p.dat} etwas fragen?`]),
  PT('anrufen', ['2sg', '3m', '3f', '3pl', 'Sie'], (x) => `Ich rufe ${x} heute Abend an.`, (p) => [`Ich anrufe ${p.akk} heute Abend.`]),
  PT('einladen', ['2sg', '3m', '3f', '3pl', 'Sie'], (x) => `Ich lade ${x} zu meiner Party ein.`, (p) => [`Ich lade ${p.akk} zu meiner Party.`]),
  NT(8, (r) => [`Gestern habe ich ${r} im Supermarkt begegnet.`]),
  NT(0),
  NT(18, (r) => [`Ich treffe mit ${r} um acht im Café.`]),
  NT(14),
  NT(20),
];

function correctItem(rng) {
  const t = rng.pick(CT);
  let right, wrong, why;
  if (t.kind === 'p') {
    const p = pers(rng.pick(t.ks));
    const c = VI[t.v].c, o = c === 'dat' ? 'akk' : 'dat';
    right = t.fill(p[c]);
    wrong = uniq([t.fill(p[o]), ...t.extra(p), t.fill(p.nom)]).filter((w) => w !== right);
    why = `${vwhy(t.v)} → <b>${p[c]}</b>.`;
  } else {
    const slot = npSlot(rng, t.tn);
    right = fillInit(t.tn, slot.right);
    const datR = np(slot.noun, slot.det, 'dat');
    wrong = uniq([...slot.wrong.slice(0, 2).map((w) => fillInit(t.tn, w)), ...t.extra(datR)]).filter((w) => w !== right);
    why = `${vwhy(t.tn.v)}: ${slot.why}.`;
  }
  const opts = rng.shuffle([right, ...rng.shuffle(wrong).slice(0, 3)]);
  return { kind: 'mc', instruction: 'Welcher Satz ist richtig?', choices: opts, answer: opts.indexOf(right), explain: why };
}

// ---------------------------------------------------------------------------
// Verb choice: "Ich ___ dir morgen." (helfe / besuche / frage)
const VF = [
  { s: 'Ich ___ {P} morgen.', dat: ['helfe', 'antworte'], akk: ['besuche', 'frage', 'sehe', 'treffe'], ks: ['2sg', '3m', '3f', '3pl', 'Sie'], inf: { helfe: 'helfen', antworte: 'antworten', besuche: 'besuchen', frage: 'fragen', sehe: 'sehen', treffe: 'treffen' } },
  { s: 'Wir ___ {P} am Wochenende.', dat: ['helfen', 'antworten'], akk: ['besuchen', 'treffen', 'fragen'], ks: ['2sg', '3m', '3f', '3pl', 'Sie'], inf: {} },
  { s: 'Warum ___ du {P} nicht?', dat: ['hilfst', 'antwortest'], akk: ['fragst', 'besuchst', 'verstehst'], ks: ['1sg', '3m', '3f', '3pl'], inf: { hilfst: 'helfen', antwortest: 'antworten', fragst: 'fragen', besuchst: 'besuchen', verstehst: 'verstehen' } },
];
function verbChoice(rng) {
  const f = rng.pick(VF);
  const p = pers(rng.pick(f.ks));
  const c = rng.pick(['dat', 'akk']);
  const o = c === 'dat' ? 'akk' : 'dat';
  const right = rng.pick(f[c]);
  const wrong = rng.sample(f[o], 2);
  const stem = f.s.replace('{P}', p[c]);
  const opts = rng.shuffle([right, ...wrong]);
  const inf = (x) => f.inf[x] ?? x;
  return {
    kind: 'mc', instruction: 'Welches Verb passt? Kreuzen Sie an.', stem, choices: opts, answer: opts.indexOf(right),
    explain: `<i>${p[c]}</i> = ${CASE[c]} → ${CASE[c]} alan fiil: ${vwhy(inf(right))}. ${wrong.map((w) => `<i>${inf(w)}</i> + ${CASE[o]}`).join(', ')}.`,
  };
}

// ---------------------------------------------------------------------------
// Dialogue exchanges (A asks B). Gap = { a, h } → answer + hint shown in brackets.
const g = (a, h, v) => ({ a, h, v });
const NPF = (det, key, c) => np(NOUNS.find((n) => n.key === key), det, c);
const EX = [
  (rng) => { const [x, pr] = rng.pick([['die neue Wohnung', 'Sie'], ['der Deutschkurs', 'Er'], ['das Hotel', 'Es'], ['die Stadt', 'Sie'], ['dein neuer Job', 'Er']]); return [['A', 'Wie gefällt ', g('dir', 'du', 'gefallen'), ` ${x}?`], ['B', `${pr} gefällt `, g('mir', 'ich', 'gefallen'), ' sehr gut.']]; },
  (rng) => { const [x, pr] = rng.pick([['der Kuchen', 'er'], ['die Suppe', 'sie'], ['das Essen', 'es'], ['die Pizza', 'sie']]); return [['A', 'Schmeckt ', g('dir', 'du', 'schmecken'), ` ${x}?`], ['B', `Ja, ${pr} schmeckt `, g('mir', 'ich', 'schmecken'), ' sehr gut.']]; },
  (rng) => {
    const we = rng.chance(0.4);
    const ask = we ? g('uns', 'wir', 'helfen') : g('mir', 'ich', 'helfen');
    return rng.chance(0.6)
      ? [['A', 'Kannst du ', ask, ' am Samstag beim Umzug helfen?'], ['B', 'Klar, ich helfe ', we ? g('euch', 'ihr', 'helfen') : g('dir', 'du', 'helfen'), ' gern.']]
      : [['A', 'Kannst du ', ask, ' am Samstag beim Umzug helfen?'], ['B', 'Es tut ', g('mir', 'ich', 'leidtun'), ' leid, am Samstag habe ich keine Zeit.']];
  },
  (rng) => {
    const [x, pr] = rng.pick([['der Regenschirm', 'er'], ['die Tasche', 'sie'], ['das Handy', 'es'], ['der Schlüssel', 'er']]);
    const key = rng.pick(['Bruder', 'Schwester', 'Kollege', 'Kollegin', 'Nachbar', 'Nachbarin']);
    return [['A', `Wem gehört ${x}? Gehört ${pr} `, g('dir', 'du', 'gehören'), '?'], ['B', `Nein, ${pr} gehört `, g(NPF('mein', key, 'dat'), NPF('mein', key, 'nom'), 'gehören'), '.']];
  },
  () => [['A', 'Rufst du ', g('mich', 'ich', 'anrufen'), ' heute Abend an?'], ['B', 'Ja, ich rufe ', g('dich', 'du', 'anrufen'), ' um acht an.']],
  (rng) => {
    const [key, pr] = rng.pick([['Oma', ['sie', 'sie']], ['Opa', ['ihn', 'er']], ['Eltern', ['sie', 'sie, Pl.']], ['Großeltern', ['sie', 'sie, Pl.']]]);
    return [['A', 'Besuchst du am Wochenende ', g(NPF('dein', key, 'akk'), NPF('dein', key, 'nom'), 'besuchen'), '?'], ['B', 'Ja, ich besuche ', g(pr[0], pr[1], 'besuchen'), ' am Samstag.']];
  },
  (rng) => { const key = rng.pick(['Lehrer', 'Lehrerin']); return [['A', 'Weißt du, wann der Test ist?'], ['B', 'Nein, aber ich frage ', g(NPF('unser', key, 'akk'), NPF('unser', key, 'nom'), 'fragen'), ' morgen.']]; },
  () => [['A', 'Du siehst nicht gut aus. Tut ', g('dir', 'du', 'wehtun'), ' der Kopf weh?'], ['B', 'Ja, ', g('mir', 'ich', 'wehtun'), ' tut der Kopf schon den ganzen Tag weh.']],
  (rng) => [['A', 'Alles Gute! Ich gratuliere ', g('dir', 'du', 'gratulieren'), ' zum Geburtstag!'], ['B', 'Vielen Dank! Ich danke ', g('dir', 'du', 'danken'), ` für ${rng.pick(['die Blumen', 'das Geschenk', 'die Karte'])}.`]],
  (rng) => { const d = rng.pick(['Freitag', 'Montag', 'Donnerstag']); return [['A', 'Passt ', g('dir', 'du', 'passen'), ` der Termin am ${d}?`], ['B', `Nein, ${d} passt `, g('mir', 'ich', 'passen'), ' leider nicht.']]; },
  (rng) => {
    const [key, pr] = rng.pick([['Nachbar', ['ihn', 'er']], ['Nachbarin', ['sie', 'sie']], ['Kollegen', ['sie', 'sie, Pl.']], ['Chef', ['ihn', 'er']]]);
    return [['A', 'Lädst du ', g(NPF('dein', key, 'akk'), NPF('dein', key, 'nom'), 'einladen'), ' auch zur Party ein?'], ['B', 'Ja, ich lade ', g(pr[0], pr[1], 'einladen'), ' auch ein.']];
  },
  () => [['A', 'Hörst du ', g('mir', 'ich', 'zuhören'), ' überhaupt zu?'], ['B', 'Ja, ich höre ', g('dir', 'du', 'zuhören'), ' zu!']],
  (rng) => {
    const [key, pr] = rng.pick([['Lehrer', ['ihn', 'er']], ['Lehrerin', ['sie', 'sie']]]);
    return [['A', 'Ich bin heute ', g(NPF('unser', key, 'dat'), NPF('unser', key, 'nom'), 'begegnen'), ' begegnet.'], ['B', 'Wirklich? Hast du ', g(pr[0], pr[1], 'fragen'), ' nach dem Test gefragt?']];
  },
  () => [['A', 'Ich bin so allein in Berlin. Meine Familie fehlt ', g('mir', 'ich', 'fehlen'), ' sehr.'], ['B', 'Ruf ', g('sie', 'sie', 'anrufen'), ' doch heute Abend an!']],
  (rng) => { const [key, pr] = rng.pick([['Freund', ['ihn', 'er']], ['Freundin', ['sie', 'sie']]]); return [['A', 'Wann triffst du ', g(NPF('dein', key, 'akk'), NPF('dein', key, 'nom'), 'treffen'), '?'], ['B', 'Ich treffe ', g(pr[0], pr[1], 'treffen'), ' um acht vor dem Kino.']]; },
  (rng) => { const key = rng.pick(['Bruder', 'Schwester', 'Eltern', 'Nachbarin']); return [['A', 'Was machst du am Samstag?'], ['B', 'Ich helfe ', g(NPF('mein', key, 'dat'), NPF('mein', key, 'nom'), 'helfen'), ' beim Umzug.']]; },
];
const OPP = { mir: 'mich', mich: 'mir', dir: 'dich', dich: 'dir', ihm: 'ihn', ihn: 'ihm', ihr: 'sie', sie: 'ihr', ihnen: 'sie', uns: 'euch', euch: 'uns' };
const NAMES = ['Mia', 'Ben', 'Lea', 'Jonas', 'Sara', 'Tim', 'Nina', 'Max', 'Emre', 'Elif'];
const L = (i) => String.fromCharCode(97 + i);

export default {
  id: 'dativ-verben',
  unit: 'L15',
  title: 'Dativ fiilleri (helfen, gefallen …)',
  short: 'helfen, gefallen, gehören, schmecken, danken … + Dativ (mir, dir, ihm); sehen, besuchen, anrufen … + Akkusativ (mich, dich, ihn). Dikkat: fragen + Akkusativ!',
  explanation: `
<p>Çoğu fiilin nesnesi <b>Akkusativ</b>'tir. Ama bazı fiiller <b>sadece Dativ</b> alır – bunları ezberleyin:</p>
<table class="tbl"><tr><th>+ Dativ (wem?)</th><th>+ Akkusativ (wen?)</th></tr>
<tr><td>helfen, danken, antworten, gratulieren (zu), zuhören, begegnen (ist begegnet)<br>gefallen, gehören, schmecken, passen, fehlen, wehtun, leidtun<br><i>jdm. eine Frage stellen</i></td>
<td>sehen, besuchen, kennen, anrufen, einladen, treffen, abholen<br><b>fragen</b> (istisna!)</td></tr></table>
<table class="tbl"><tr><th></th><th>ich</th><th>du</th><th>er</th><th>sie</th><th>wir</th><th>ihr</th><th>sie (Pl.)</th><th>Sie</th></tr>
<tr><td>Dativ</td><td>mir</td><td>dir</td><td>ihm</td><td>ihr</td><td>uns</td><td>euch</td><td>ihnen</td><td>Ihnen</td></tr>
<tr><td>Akkusativ</td><td>mich</td><td>dich</td><td>ihn</td><td>sie</td><td>uns</td><td>euch</td><td>sie</td><td>Sie</td></tr></table>
<p>Artikel: Dativ <i>dem/meinem</i> (m, n), <i>der/meiner</i> (f), <i>den/meinen + -n</i> (Pl.) – Akkusativ <i>den/meinen</i> (m), <i>die/meine</i> (f), <i>das/mein</i> (n), <i>die/meine</i> (Pl.).</p>
<ul>
<li><i>Kannst du mir helfen?</i> – <i>Ich helfe meinen Eltern.</i> (birine yardım etmek → Dativ)</li>
<li><i>Der Film hat mir gefallen.</i> (Beğenilen şey özne! <s>Ich habe den Film gefallen.</s>)</li>
<li><i>Mir tut der Kopf weh. / Es tut mir leid. / Die Zeit fehlt mir. / Du fehlst mir.</i></li>
<li><i>Ich rufe dich an. / Wir besuchen unsere Oma. / Ich treffe meinen Freund.</i> (<s>mit</s> yok)</li>
<li><i>Darf ich <b>dich</b> etwas fragen?</i> – ama: <i>Darf ich <b>Ihnen</b> eine Frage stellen?</i></li>
</ul>
<p><b>Türkçe tuzakları:</b> <i>birine sormak</i> → Almancada <b>Akk.</b> (Ich frage dich, <s>dir</s>); <i>birini tebrik etmek / birini dinlemek</i> → Almancada <b>Dativ</b> (Ich gratuliere dir, Ich höre dir zu).</p>`,
  generators: [
    {
      id: 'pron', label: 'Zamir: Dativ mi Akkusativ mi?', weight: 3,
      make(rng) {
        const nDat = rng.int(2, 3);
        const plan = rng.shuffle([...Array(nDat).fill('dat'), ...Array(5 - nDat).fill('akk')]);
        const segs = [], why = [], usedV = [];
        plan.forEach((c, i) => {
          const t = rng.pick(TP.filter((x) => x.c === c && !usedV.includes(x.v)));
          usedV.push(t.v);
          const p = pers(rng.pick(DISTINCT.filter((k) => persOK(t, k))));
          const [a, b] = t.s.split('___');
          segs.push(`${L(i)}) ${a}`, { gap: true, answers: [p[c]] }, ` (${p.hint})${b}${i < 4 ? '\n' : ''}`);
          why.push(`${L(i)}) ${vwhy(t.v)} → <b>${p[c]}</b>`);
        });
        return { kind: 'gaps', instruction: 'Ergänzen Sie die Pronomen im Dativ oder Akkusativ.', segments: segs, explain: why.join('<br>') };
      },
    },
    {
      id: 'np', label: 'Artikel / Possessiv: Dat mi Akk mı?', weight: 2,
      make(rng) {
        const nDat = rng.int(2, 3);
        const plan = rng.shuffle([...Array(nDat).fill('dat'), ...Array(5 - nDat).fill('akk')]);
        const segs = [], why = [], usedV = [];
        plan.forEach((c, i) => {
          const t = rng.pick(TN.filter((x) => x.c === c && !usedV.includes(x.v)));
          usedV.push(t.v);
          const slot = npSlot(rng, t);
          const [a, b] = t.s.split('___');
          const right = t.init ? cap(slot.right) : slot.right;
          segs.push(`${L(i)}) ${a}`, { gap: true, answers: [right] }, ` (${slot.nom})${b}${i < 4 ? '\n' : ''}`);
          why.push(`${L(i)}) ${vwhy(t.v)}: ${slot.why}`);
        });
        return { kind: 'gaps', instruction: 'Ergänzen Sie in der richtigen Form.', segments: segs, hint: 'Parantezdeki kelime Nominativ\'de. Fiile bakın: Dativ mi, Akkusativ mi?', explain: why.join('<br>') };
      },
    },
    {
      id: 'mc', label: 'Seçmeli', weight: 3,
      make(rng) {
        const r = rng.next();
        if (r < 0.2) return verbChoice(rng);
        if (r < 0.6) {
          const t = rng.pick(TP);
          const p = pers(rng.pick(DISTINCT.filter((k) => persOK(t, k))));
          const o = t.c === 'dat' ? 'akk' : 'dat';
          const third = p.nom !== p.dat && p.nom !== p.akk ? p.nom : { '3f': 'ihnen', '3pl': 'ihr', Sie: 'euch' }[p.k];
          const opts = rng.shuffle([p[t.c], p[o], third]);
          return {
            kind: 'mc', instruction: 'Dativ oder Akkusativ? Kreuzen Sie an.', stem: `${t.s} <small>(${p.hint})</small>`, choices: opts, answer: opts.indexOf(p[t.c]),
            explain: `${vwhy(t.v)} → <b>${p[t.c]}</b>.`,
          };
        }
        const t = rng.pick(TN);
        const slot = npSlot(rng, t);
        const right = t.init ? cap(slot.right) : slot.right;
        const opts = rng.shuffle([right, ...rng.shuffle(slot.wrong).slice(0, 2).map((w) => (t.init ? cap(w) : w))]);
        return {
          kind: 'mc', instruction: 'Was ist richtig? Kreuzen Sie an.', stem: t.s, choices: opts, answer: opts.indexOf(right),
          explain: `${vwhy(t.v)}: ${slot.why}.`,
        };
      },
    },
    {
      id: 'correct', label: 'Doğru cümleyi seç', weight: 2,
      make: correctItem,
    },
    {
      id: 'dialog', label: 'Diyalog (kutudan seç)', weight: 2,
      make(rng) {
        const [nA, nB] = rng.sample(NAMES, 2);
        const lines = [];
        let gaps = 0;
        for (const ex of rng.shuffle(EX)) {
          const ls = ex(rng);
          const vs = ls.flat().filter((x) => x && x.a).map((x) => x.v);
          if (lines.some((l) => l.flat().some((x) => x && x.a && vs.includes(x.v)))) continue;
          lines.push(...ls);
          gaps += vs.length;
          if (gaps >= 6 || lines.length >= 8) break;
        }
        const segs = [], ans = [], why = [];
        lines.forEach((ln, i) => {
          const [who, ...parts] = ln;
          let text = `${who === 'A' ? nA : nB}: `;
          parts.forEach((pc) => {
            if (typeof pc === 'string') { text += pc; return; }
            segs.push(text, { gap: true, answers: [pc.a] });
            text = ` (${pc.h})`;
            ans.push(pc.a);
            why.push(`<b>${pc.a}</b> ← ${vwhy(pc.v)}`);
          });
          segs.push(text + (i < lines.length - 1 ? '\n' : ''));
        });
        const extra = uniq(ans.map((a) => OPP[a]).filter((x) => x && !ans.includes(x)));
        const box = rng.shuffle([...ans, ...rng.sample(extra.length ? extra : ['ihm', 'dich'], Math.min(2, Math.max(1, extra.length)))]);
        return { kind: 'gaps', instruction: 'Ergänzen Sie. Dativ oder Akkusativ?', box, segments: segs, explain: why.join('<br>') };
      },
    },
  ],
};
