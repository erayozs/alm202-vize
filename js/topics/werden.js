// L14 — werden: Vollverb (become), Futur I (werden + Infinitiv), Passiv (werden + Partizip II)
import { np, sentence, cap } from '../lib/de.js';

const W = ['werde', 'wirst', 'wird', 'werden', 'werdet', 'werden'];
const SEIN = ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'];
const HABEN = ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'];
const MODAL = {
  möchten: ['möchte', 'möchtest', 'möchte', 'möchten', 'möchtet', 'möchten'],
  wollen: ['will', 'willst', 'will', 'wollen', 'wollt', 'wollen'],
};
const PERS_TR = ['ich', 'du', 'er/sie/es', 'wir', 'ihr', 'sie, çoğul'];
const persTr = (s) => (['ich', 'du', 'wir', 'ihr'].includes(s.de) ? '' : ` (${PERS_TR[s.p]})`);
const FORMS5 = ['werde', 'wirst', 'wird', 'werden', 'werdet'];
// typical confusion per person (always offered as a distractor)
const TYPICAL = ['wird', 'wird', 'wirst', 'werdet', 'werden', 'werdet'];

// Subjects. g: gender for professions (ich/du get a random one).
const SUBJ = {
  ich: { de: 'ich', p: 0 }, du: { de: 'du', p: 1 }, er: { de: 'er', p: 2, g: 'm' },
  paul: { de: 'Paul', p: 2, g: 'm' }, marie: { de: 'Marie', p: 2, g: 'f' }, tim: { de: 'Tim', p: 2, g: 'm' },
  bruder: { de: 'mein Bruder', p: 2, g: 'm' }, schwester: { de: 'meine Schwester', p: 2, g: 'f' },
  wir: { de: 'wir', p: 3 }, ihr: { de: 'ihr', p: 4 },
  eltern: { de: 'meine Eltern', p: 5 }, kinder: { de: 'die Kinder', p: 5 }, freunde: { de: 'meine Freunde', p: 5 },
};
const PEOPLE = ['ich', 'du', 'er', 'paul', 'marie', 'bruder', 'schwester', 'wir', 'ihr', 'eltern', 'freunde'];
const SG_PEOPLE = ['ich', 'du', 'er', 'paul', 'marie', 'tim', 'bruder', 'schwester'];
const JOB_PEOPLE = ['ich', 'du', 'er', 'paul', 'marie', 'bruder', 'schwester', 'wir', 'ihr', 'freunde'];

const BERUF = [
  ['Lehrer', 'Lehrerin', 'Lehrer'], ['Arzt', 'Ärztin', 'Ärzte'], ['Ingenieur', 'Ingenieurin', 'Ingenieure'],
  ['Koch', 'Köchin', 'Köche'], ['Pilot', 'Pilotin', 'Piloten'], ['Journalist', 'Journalistin', 'Journalisten'],
  ['Polizist', 'Polizistin', 'Polizisten'], ['Architekt', 'Architektin', 'Architekten'],
  ['Krankenpfleger', 'Krankenpflegerin', 'Krankenpfleger'], ['Informatiker', 'Informatikerin', 'Informatiker'],
  ['Tierarzt', 'Tierärztin', 'Tierärzte'], ['Übersetzer', 'Übersetzerin', 'Übersetzer'],
];
const beruf = (b, s, rng) => (s.p >= 3 ? b[2] : (s.g ?? rng.pick(['m', 'f'])) === 'm' ? b[0] : b[1]);

// Transitive verbs: Futur (person + Akk object + Infinitiv) ⇄ Passiv (object as subject + Partizip II)
const N = {
  Paket: { sg: 'Paket', pl: 'Pakete', g: 'n' }, Brief: { sg: 'Brief', pl: 'Briefe', g: 'm' },
  Geschenk: { sg: 'Geschenk', pl: 'Geschenke', g: 'n' }, Weihnachtsbaum: { sg: 'Weihnachtsbaum', pl: 'Weihnachtsbäume', g: 'm' },
  Rechnung: { sg: 'Rechnung', pl: 'Rechnungen', g: 'f' }, Test: { sg: 'Test', pl: 'Tests', g: 'm' },
  Computer: { sg: 'Computer', pl: 'Computer', g: 'm' }, Formular: { sg: 'Formular', pl: 'Formulare', g: 'n' },
  Plätzchen: { sg: 'Plätzchen', pl: 'Plätzchen', g: 'n' }, Termin: { sg: 'Termin', pl: 'Termine', g: 'm' },
  Text: { sg: 'Text', pl: 'Texte', g: 'm' }, Päckchen: { sg: 'Päckchen', pl: 'Päckchen', g: 'n' },
};
const TV = [
  { inf: 'abschicken', pp: 'abgeschickt', bad: 'geabschickt', o: ['Paket', 'sg'], time: ['morgen', 'heute'] },
  { inf: 'abholen', pp: 'abgeholt', bad: 'geabholt', o: ['Paket', 'sg'], time: ['am Montag', 'heute Nachmittag'] },
  { inf: 'schreiben', pp: 'geschrieben', bad: 'geschreibt', o: ['Brief', 'sg'], time: ['heute Abend', 'morgen'] },
  { inf: 'unterschreiben', pp: 'unterschrieben', bad: 'geunterschrieben', o: ['Brief', 'pl'], time: ['gleich', 'morgen'] },
  { inf: 'einpacken', pp: 'eingepackt', bad: 'geeinpackt', o: ['Geschenk', 'pl'], time: ['am Wochenende', 'heute Abend'] },
  { inf: 'kaufen', pp: 'gekauft', bad: 'gekäuft', o: ['Weihnachtsbaum', 'sg'], time: ['nächste Woche', 'am Samstag'] },
  { inf: 'schmücken', pp: 'geschmückt', bad: 'geschmuckt', o: ['Weihnachtsbaum', 'sg'], time: ['an Heiligabend'] },
  { inf: 'bezahlen', pp: 'bezahlt', bad: 'gebezahlt', o: ['Rechnung', 'pl'], time: ['morgen', 'am Monatsende'] },
  { inf: 'korrigieren', pp: 'korrigiert', bad: 'gekorrigiert', o: ['Test', 'pl'], time: ['am Wochenende', 'morgen'] },
  { inf: 'reparieren', pp: 'repariert', bad: 'gerepariert', o: ['Computer', 'sg'], time: ['heute', 'morgen'] },
  { inf: 'ausfüllen', pp: 'ausgefüllt', bad: 'geausfüllt', o: ['Formular', 'sg'], time: ['gleich', 'morgen'] },
  { inf: 'backen', pp: 'gebacken', bad: 'gebackt', o: ['Plätzchen', 'pl'], time: ['im Advent', 'am Sonntag'] },
  { inf: 'vereinbaren', pp: 'vereinbart', bad: 'gevereinbart', o: ['Termin', 'sg', 'ein'], time: ['morgen', 'nächste Woche'] },
  { inf: 'übersetzen', pp: 'übersetzt', bad: 'geübersetzt', o: ['Text', 'pl'], time: ['bis Freitag', 'morgen'] },
  { inf: 'verteilen', pp: 'verteilt', bad: 'geverteilt', o: ['Päckchen', 'pl'], time: ['im Dezember'] },
];
const objNP = (tv, c) => np(N[tv.o[0]], tv.o[2] ?? 'def', c, null, tv.o[1] === 'pl');

// ---------------------------------------------------------------------------
// Item builders. chunks in canonical order; kinds: subj | fin | adv (free) | dir (last in middle field) | pred (last, never Vorfeld) | end
// Each returns { fn, chunks, vf (chunk used in Vorfeld), finForm, end, why }.
const C = (t, k) => ({ t, k });

function vollBeruf(rng, s = SUBJ[rng.pick(JOB_PEOPLE)]) {
  const b = rng.pick(BERUF);
  const pred = beruf(b, s, rng);
  const time = rng.pick(['bald', 'nach dem Studium', 'in zwei Jahren', 'nächstes Jahr', 'nach der Ausbildung']);
  if (rng.chance(0.2)) { // modal + werden (infinitive) – still Vollverb
    const m = rng.pick(Object.keys(MODAL));
    const later = rng.pick(['später', 'nach dem Studium']);
    return { fn: 'voll', modal: true, s, chunks: [C(s.de, 'subj'), C(MODAL[m][s.p], 'fin'), C(later, 'adv'), C(pred, 'pred'), C('werden', 'end')], why: `<i>${MODAL[m][s.p]} … ${pred} werden</i>: burada <i>werden</i> mastar hâlinde ama yine "olmak" anlamında → Vollverb (+ meslek, artikelsiz).` };
  }
  return { fn: 'voll', s, chunks: [C(s.de, 'subj'), C(W[s.p], 'fin'), C(time, 'adv'), C(pred, 'pred')], why: `<i>${W[s.p]} … ${pred}</i>: werden + meslek (artikelsiz) → Vollverb = "olmak".` };
}
function vollAlter(rng) {
  const grp = rng.pick(['young', 'young', 'old', 'kid']);
  let s, age;
  if (grp === 'young') { s = SUBJ[rng.pick(SG_PEOPLE)]; age = rng.int(18, 30); }
  else if (grp === 'old') { s = rng.pick([{ de: 'meine Oma', p: 2 }, { de: 'mein Opa', p: 2 }]); age = rng.pick([70, 75, 80, 85, 90]); }
  else { s = rng.pick([{ de: 'unser Sohn', p: 2 }, { de: 'unsere Tochter', p: 2 }]); age = rng.int(3, 10); }
  const time = rng.pick(['bald', 'morgen', 'nächste Woche', 'am Sonntag', 'im Mai', 'übermorgen']);
  return { fn: 'voll', s, chunks: [C(s.de, 'subj'), C(W[s.p], 'fin'), C(time, 'adv'), C(String(age), 'pred')], why: `<i>${W[s.p]} … ${age}</i>: werden + yaş → Vollverb ("${age} yaşına giriyor").` };
}
const ADJ = [
  { pred: 'schnell müde', adv: 'am Abend', subj: PEOPLE },
  { pred: 'immer nervös', adv: 'vor der Prüfung', subj: PEOPLE },
  { pred: 'bald wieder gesund', subj: ['du', 'er', 'paul', 'marie', 'bruder', 'schwester'] },
  { pred: 'immer ungeduldig', adv: 'vor Weihnachten', subj: ['kinder', 'ich', 'wir'] },
  { pred: 'früh dunkel', adv: 'im Herbst', subj: [{ de: 'es', p: 2 }] },
  { pred: 'schnell kalt', adv: 'im Winter', subj: [{ de: 'es', p: 2 }] },
  { pred: 'kühl', adv: 'am Abend', subj: [{ de: 'es', p: 2 }] },
  { pred: 'kürzer', adv: 'im Herbst', subj: [{ de: 'die Tage', p: 5 }] },
  { pred: 'immer besser', subj: [{ de: 'mein Deutsch', p: 2 }, { de: 'dein Deutsch', p: 2 }] },
  { pred: 'besser', adv: 'morgen', subj: [{ de: 'das Wetter', p: 2 }] },
  { pred: 'so schnell groß', subj: [{ de: 'die Kinder', p: 5 }, { de: 'unsere Kinder', p: 5 }] },
  { pred: 'Großeltern', adv: 'im Sommer', subj: ['eltern'] },
  { pred: 'Vater', adv: 'bald', subj: ['bruder', 'paul', 'tim'] },
  { pred: 'Mutter', adv: 'bald', subj: ['schwester', 'marie'] },
];
function vollAdj(rng) {
  const a = rng.pick(ADJ);
  const sp = rng.pick(a.subj);
  const s = typeof sp === 'string' ? SUBJ[sp] : sp;
  const noun = /^[A-ZÄÖÜ]/.test(a.pred);
  return { fn: 'voll', s, chunks: [C(s.de, 'subj'), C(W[s.p], 'fin'), ...(a.adv ? [C(a.adv, 'adv')] : []), C(a.pred, 'pred')], why: `<i>${W[s.p]} … ${a.pred}</i>: werden + ${noun ? 'isim' : 'sıfat'} → Vollverb ("${noun ? 'olmak' : '…laşmak / olmak'}"). Sonda mastar ya da Partizip yok.` };
}
const FUT = [
  { inf: 'fliegen', dir: 'nach Deutschland', time: ['in fünf Tagen', 'nächste Woche'] },
  { inf: 'studieren', dir: 'in Wien', time: ['nächstes Jahr', 'im Herbst'] },
  { inf: 'fahren', dir: 'nach Österreich', time: ['im Sommer', 'am Wochenende'] },
  { inf: 'aufstehen', pred: 'früh', time: ['morgen'] },
  { inf: 'feiern', dir: 'mit der Familie', time: ['an Heiligabend', 'am Samstag'] },
  { inf: 'lernen', dir: 'mehr Deutsch', time: ['ab morgen', 'im neuen Jahr'] },
  { inf: 'bleiben', dir: 'zu Hause', time: ['heute Abend', 'am Wochenende'] },
  { inf: 'besuchen', dir: 'die Großeltern', time: ['am Sonntag', 'an Weihnachten'], obj: true },
];
function futur(rng, s = SUBJ[rng.pick(JOB_PEOPLE)]) {
  if (rng.chance(0.12)) {
    const [inf, time] = rng.pick([['regnen', 'morgen'], ['schneien', 'am Wochenende'], ['regnen', 'heute Nachmittag']]);
    return { fn: 'futur', s: { de: 'es', p: 2 }, chunks: [C('es', 'subj'), C('wird', 'fin'), C(time, 'adv'), C(inf, 'end')], why: `<i>wird … ${inf}</i>: sonda mastar (Infinitiv) → Futur I.` };
  }
  if (rng.chance(0.5)) {
    const tv = rng.pick(TV);
    const obj = objNP(tv, 'akk');
    return { fn: 'futur', s, tv, chunks: [C(s.de, 'subj'), C(W[s.p], 'fin'), C(rng.pick(tv.time), 'adv'), C(obj, tv.o[2] === 'ein' ? 'dir' : 'adv'), C(tv.inf, 'end')], why: `<i>${W[s.p]} … ${tv.inf}</i>: sonda mastar (Infinitiv) → Futur I. Özne (<i>${s.de}</i>) işi yapıyor.` };
  }
  const f = rng.pick(FUT);
  return { fn: 'futur', s, chunks: [C(s.de, 'subj'), C(W[s.p], 'fin'), C(rng.pick(f.time), 'adv'), f.pred ? C(f.pred, 'pred') : C(f.dir, f.obj ? 'adv' : 'dir'), C(f.inf, 'end')], why: `<i>${W[s.p]} … ${f.inf}</i>: sonda mastar (Infinitiv) → Futur I.` };
}
const PPERS = [
  { pp: 'eingeladen', inf: 'einladen', dir: 'oft zu Partys', subj: PEOPLE },
  { pp: 'abgeholt', inf: 'abholen', dir: 'vom Bahnhof', time: ['morgen', 'um acht Uhr'], subj: PEOPLE },
  { pp: 'gefragt', inf: 'fragen', dir: 'oft nach dem Weg', subj: PEOPLE },
  { pp: 'informiert', inf: 'informieren', dir: 'per E-Mail', time: ['morgen', 'heute'], subj: PEOPLE },
  { pp: 'beschenkt', inf: 'beschenken', time: ['an Weihnachten', 'an Heiligabend'], subj: ['kinder', 'ich', 'wir', 'ihr', 'du'] },
  { pp: 'operiert', inf: 'operieren', time: ['morgen', 'nächste Woche'], subj: [{ de: 'mein Opa', p: 2 }, { de: 'meine Oma', p: 2 }, 'bruder', 'schwester'] },
];
function passiv(rng) {
  if (rng.chance(0.5)) {
    const tv = rng.pick(TV);
    const subj = objNP(tv, 'nom');
    const indef = tv.o[2] === 'ein';
    const s = { de: subj, p: tv.o[1] === 'pl' ? 5 : 2 };
    return { fn: 'passiv', s, tv, indef, chunks: [C(subj, indef ? 'dir' : 'subj'), C(W[s.p], 'fin'), C(rng.pick(tv.time), 'adv'), C(tv.pp, 'end')], why: `<i>${W[s.p]} … ${tv.pp}</i>: sonda Partizip II → Passiv. Özne (<i>${subj}</i>) işi yapmıyor, iş ona yapılıyor.` };
  }
  const x = rng.pick(PPERS);
  const sp = rng.pick(x.subj);
  const s = typeof sp === 'string' ? SUBJ[sp] : sp;
  const chunks = [C(s.de, 'subj'), C(W[s.p], 'fin')];
  if (x.time) chunks.push(C(rng.pick(x.time), 'adv'));
  if (x.dir) chunks.push(C(x.dir, 'dir'));
  chunks.push(C(x.pp, 'end'));
  return { fn: 'passiv', s, chunks, why: `<i>${W[s.p]} … ${x.pp}</i>: sonda Partizip II (${x.inf} → ${x.pp}) → Passiv.` };
}
function perfekt(rng) {
  const kind = rng.pick(['beruf', 'alter', 'adj', 'eltern']);
  let s, pred, time;
  if (kind === 'beruf') { s = SUBJ[rng.pick(JOB_PEOPLE)]; pred = beruf(rng.pick(BERUF), s, rng); time = rng.pick(['letztes Jahr', 'vor zwei Jahren']); }
  else if (kind === 'alter') { s = SUBJ[rng.pick(SG_PEOPLE)]; pred = String(rng.int(18, 30)); time = rng.pick(['gestern', 'letzte Woche', 'im Mai']); }
  else if (kind === 'adj') {
    [s, pred, time] = rng.pick([
      [{ de: 'es', p: 2 }, 'kalt', 'plötzlich'], [{ de: 'es', p: 2 }, 'dunkel', 'schon'],
      [SUBJ[rng.pick(['du', 'ihr'])], 'groß', 'aber'], [SUBJ[rng.pick(['ich', 'paul', 'marie', 'wir'])], 'krank', 'am Wochenende'],
      [{ de: 'mein Deutsch', p: 2 }, 'besser', 'viel'],
    ]);
  } else { s = SUBJ.eltern; pred = 'Großeltern'; time = 'letzten Monat'; }
  return { fn: 'voll', perf: true, s, chunks: [C(s.de, 'subj'), C(SEIN[s.p], 'fin'), C(time, 'adv'), C(pred, 'pred'), C('geworden', 'end')], why: `Perfekt: <b>${SEIN[s.p]} … geworden</b> (werden → yardımcı fiil <i>sein</i>). Vollverb (+ ${/^\d/.test(pred) ? 'yaş' : /^[A-ZÄÖÜ]/.test(pred) ? 'isim' : 'sıfat'}).` };
}

/** Linearise: Vorfeld chunk, finite verb, rest in canonical order (subject first in the middle field). */
function linear(it, vfChunk) {
  const fin = it.chunks.find((c) => c.k === 'fin');
  const subj = it.chunks[0];
  const vf = vfChunk ?? subj;
  const mf = it.chunks.filter((c) => c !== fin && c !== vf && c.k !== 'end');
  const mfOrdered = vf === subj ? mf : [subj, ...mf.filter((c) => c !== subj)];
  return [vf.t, fin.t, ...mfOrdered.map((c) => c.t), ...it.chunks.filter((c) => c.k === 'end').map((c) => c.t)];
}
/** Pick a natural Vorfeld: subject or time adverbial (never 'aber/schon/viel' particles). */
function pickVf(rng, it, p = 0.4) {
  const adv = it.chunks.find((c) => c.k === 'adv' && !['aber', 'schon', 'viel', 'bald', 'gleich'].includes(c.t) && !/^(den|die|das|einen|eine)\b/.test(c.t));
  if (it.indef && adv) return adv;
  return adv && rng.chance(p) ? adv : it.chunks[0];
}

function* perms(a) {
  if (a.length <= 1) { yield a.slice(); return; }
  for (let i = 0; i < a.length; i++) for (const p of perms([...a.slice(0, i), ...a.slice(i + 1)])) yield [a[i], ...p];
}
function orders(chunks) {
  const fin = chunks.find((c) => c.k === 'fin');
  const ends = chunks.filter((c) => c.k === 'end');
  const mids = chunks.filter((c) => c !== fin && c.k !== 'end');
  const out = [], seen = new Set();
  for (const first of mids) {
    if (first.k === 'pred') continue;
    for (const p of perms(mids.filter((c) => c !== first))) {
      if (p.findIndex((c) => c.k === 'subj') > 0) continue;
      const li = p.findIndex((c) => c.k === 'dir' || c.k === 'pred');
      if (li >= 0 && li !== p.length - 1) continue;
      const arr = [first.t, fin.t, ...p.map((c) => c.t), ...ends.map((c) => c.t)];
      const key = arr.join('|');
      if (!seen.has(key)) { seen.add(key); out.push(arr); }
    }
  }
  return out;
}

const FN_LABEL = {
  voll: 'Vollverb: werden + Nomen / Adjektiv / Alter',
  futur: 'Futur: werden + Infinitiv',
  passiv: 'Passiv: werden + Partizip II',
};
const FN_KEYS = ['voll', 'futur', 'passiv'];
function anyItem(rng, fn) {
  if (fn === 'voll') return rng.pick([vollBeruf, vollAlter, vollAdj, vollAdj, perfekt])(rng);
  if (fn === 'futur') return futur(rng);
  return passiv(rng);
}
const shownSentence = (rng, it) => sentence(linear(it, pickVf(rng, it)), it.chunks[0].t === 'du' && it.perf && it.chunks[2].t === 'aber' ? '!' : '.');
const bold = (s, it) => {
  const words = new Set([it.chunks.find((c) => c.k === 'fin').t, ...(it.modal ? ['werden'] : []), ...(it.perf ? ['geworden'] : [])]);
  return s.replace(/[A-Za-zÄÖÜäöüß]+/g, (w) => (words.has(w) || words.has(w.toLowerCase()) ? `<b>${w}</b>` : w));
};

// ---------------------------------------------------------------------------
// Bulk dialogue texts with a word box. Gap markers: {a: 'wirst'} → gap.
const NAMES = ['Tim', 'Lena', 'Jonas', 'Sara', 'Ali', 'Elif', 'Max', 'Anna'];
const FEM = new Set(['Lena', 'Sara', 'Elif', 'Anna']);
const greet = (n) => `${FEM.has(n) ? 'Liebe' : 'Lieber'} ${n},`;
const DAYS = ['am Samstag', 'am Sonntag', 'am Freitag', 'nächste Woche', 'im Juni'];
const g = (a, inf = false) => ({ a, inf });
const TEXTS = [
  (rng) => { // Geburtstag
    const name = rng.pick(NAMES), age = rng.int(19, 29), day = rng.pick(DAYS);
    const sib = rng.pick([['meine Schwester', 'sie'], ['mein Bruder', 'er']]);
    const who = rng.pick([['Ich', 'werde', 'einen Kuchen backen'], ['Ich', 'werde', 'Musik mitbringen'], ['Meine Freundin und ich', 'werden', 'einen Kuchen backen']]);
    return ['■ ', name, ', du ', g('wirst'), ` ${day} ${age}, oder?\n▲ Ja, genau! Und ${sib[0]} `, g('wird'), ` im Mai ${age + rng.pick([2, 3, 4])}.\n■ Toll! Was `, g('werdet'), ' ihr machen?\n▲ Wir ', g('werden'), ` zusammen eine Party feiern. Kommst du auch?\n■ Klar! ${who[0]} `, g(who[1]), ` ${who[2]}.`];
  },
  (rng) => { // Berufe
    const b1 = rng.pick(BERUF), b2 = rng.pick(BERUF.filter((x) => x !== b1));
    const meG = rng.pick([0, 1]), sib = rng.pick([['Meine Schwester', 1, 'Meine Schwester bekommt'], ['Mein Bruder', 0, 'Mein Bruder und seine Frau bekommen']]);
    const uncle = rng.pick(['Tante', 'Onkel']);
    return ['■ Was möchtest du nach dem Studium ', g('werden', true), `?\n▲ Ich `, g('werde'), ` ${b1[meG]}. ${sib[0]} ist schon ${b2[sib[1]]} `, g('geworden'), '.\n■ Und deine Eltern?\n▲ Sie ', g('werden'), ` bald Großeltern! ${sib[2]} im Sommer ein Baby.\n■ Wie schön! Dann `, g('wirst'), ` du ja ${uncle}!`];
  },
  (rng) => { // Weihnachten im Schuhkarton
    const helper = rng.pick([['meine Freundin Lena', 'wird'], ['mein Freund Ali', 'wird'], ['meine Eltern', 'werden'], ['meine Freunde', 'werden']]);
    const one = rng.pick([['Jedes Päckchen', 'wird'], ['Jeder Karton', 'wird']]);
    const when = rng.pick(['Jedes Jahr', 'Im November', 'Vor Weihnachten']);
    return [`${when} `, g('werden'), ' in unserer Schule Päckchen für arme Kinder gepackt. ', one[0], ' ', g(one[1]), ' mit Geschenkpapier beklebt. Im Dezember ', g('werden'), ' die Päckchen nach Osteuropa geschickt. Dieses Jahr ', g('werde'), ' ich auch mitmachen, und ', helper[0], ' ', g(helper[1]), ' mir helfen.'];
  },
  (rng) => { // Herbst / Wetter
    const plan = rng.pick(['zu Hause bleiben', 'einen Film sehen', 'Tee trinken und lesen']);
    const friend = rng.pick(NAMES);
    return ['Im Herbst ', g('wird'), ' es früh dunkel und die Tage ', g('werden'), ' kürzer. Morgen ', g('wird'), ' es wieder regnen. Ich ', g('werde'), ` dann ${plan}. ${friend}, was `, g('wirst'), ' du am Wochenende machen?'];
  },
  (rng) => { // Pläne / Postkarte
    const city = rng.pick(['Wien', 'Berlin', 'Hamburg', 'Salzburg']), name = rng.pick(NAMES);
    const comp = rng.pick([['Mein Bruder', 'wird'], ['Meine Schwester', 'wird'], ['Meine Eltern', 'werden']]);
    const days = rng.pick(['fünf', 'zehn', 'zwei']);
    const me = rng.pick(NAMES.filter((n) => n !== name));
    return [`${greet(name)}\nin ${days} Tagen `, g('werde'), ` ich nach ${city} fliegen! ${comp[0]} `, g(comp[1]), ' mitkommen. Wir ', g('werden'), ' dort eine Woche bleiben. Was ', g('werdet'), ' ihr im Sommer machen? Ich ', g('werde'), ` dir eine Postkarte schreiben!\nViele Grüße\n${me}`];
  },
  (rng) => { // Geburtstag Oma + Perfekt
    const age = rng.pick([70, 75, 80, 85, 90]), cous = rng.pick([['Mein Cousin', 'ist', 'Vater'], ['Meine Cousine', 'ist', 'Mutter']]);
    const gift = rng.pick(['ein Fotoalbum machen', 'einen Kuchen backen', 'ein Bild malen']);
    return ['■ Meine Oma ', g('wird'), ` am Sonntag ${age}!\n▲ Wow! Und was `, g('wirst'), ' du ihr schenken?\n■ Ich ', g('werde'), ` ihr ${gift}. Die ganze Familie kommt. ${cous[0]} ${cous[1]} letztes Jahr ${cous[2]} `, g('geworden'), ', also kommt auch das Baby.\n▲ Toll! Das ', g('wird'), ' bestimmt ein schönes Fest.'];
  },
];

// ---------------------------------------------------------------------------
export default {
  id: 'werden',
  unit: 'L14',
  title: 'werden: Vollverb, Futur, Passiv',
  short: 'werde, wirst, wird, werden, werdet, werden — tek başına "olmak", + Infinitiv = Futur, + Partizip II = Passiv.',
  explanation: `
<p><b>werden</b> düzensiz bir fiildir ve üç farklı görevi vardır.</p>
<table class="tbl"><tr><th></th><th>Präsens</th><th>Präteritum</th><th>Perfekt</th></tr>
<tr><td>ich</td><td>werde</td><td>wurde</td><td>bin geworden</td></tr>
<tr><td>du</td><td><b>wirst</b></td><td>wurdest</td><td>bist geworden</td></tr>
<tr><td>er/sie/es</td><td><b>wird</b></td><td>wurde</td><td>ist geworden</td></tr>
<tr><td>wir</td><td>werden</td><td>wurden</td><td>sind geworden</td></tr>
<tr><td>ihr</td><td>werdet</td><td>wurdet</td><td>seid geworden</td></tr>
<tr><td>sie/Sie</td><td>werden</td><td>wurden</td><td>sind geworden</td></tr></table>
<table class="tbl"><tr><th>Görev</th><th>Yapı</th><th>Örnek</th></tr>
<tr><td><b>Vollverb</b> (olmak, …laşmak)</td><td>werden + isim / sıfat / yaş</td><td>Ich werde bald 20. Er wird Lehrer. Im Herbst wird es früh dunkel.</td></tr>
<tr><td><b>Futur I</b> (gelecek zaman)</td><td>werden + <b>Infinitiv</b> (sonda)</td><td>Ich werde in fünf Tagen nach Deutschland fliegen.</td></tr>
<tr><td><b>Passiv</b> (edilgen)</td><td>werden + <b>Partizip II</b> (sonda)</td><td>Der Brief wird unterschrieben.</td></tr></table>
<ul>
<li><i>Ich bin jetzt Studentin, aber ich werde bald Lehrerin.</i> — meslekten önce <b>artikel yok</b> (<s>eine Lehrerin</s>).</li>
<li><i>Morgen wird es <u>kalt</u>.</i> (Vollverb + sıfat) ↔ <i>Morgen wird es <u>regnen</u>.</i> (Futur + Infinitiv)</li>
<li><i>Die Kinder werden <u>ungeduldig</u>.</i> (Vollverb) ↔ <i>Die Kinder werden <u>beschenkt</u>.</i> (Passiv)</li>
<li><i>Ich möchte Ärztin <u>werden</u>.</i> — modal fiille <i>werden</i> mastar olarak sona gider, yine Vollverb.</li>
<li><i>Mein Bruder <u>ist</u> letztes Jahr Vater <u>geworden</u>.</i> — Perfekt <b>sein</b> ile.</li>
</ul>
<p><b>Nasıl ayırt edilir?</b> Cümlenin sonuna bak: mastar (fliegen, regnen) → Futur; Partizip II (unterschrieben, gepackt) → Passiv; isim / sıfat / sayı → Vollverb.</p>
<p><b>Tipik hatalar:</b> <s>du wird</s> → du <b>wirst</b>; <s>ihr werden</s> → ihr <b>werdet</b>; <s>Er hat Lehrer geworden</s> → Er <b>ist</b> Lehrer geworden.
Gelecek için "… gün sonra" = <b>in</b> + Dativ: <i>in fünf Tagen</i> (<s>nach fünf Tagen</s>).</p>`,
  generators: [
    {
      id: 'form', label: 'werden çekimi', weight: 3,
      make(rng) {
        if (rng.chance(0.2)) {
          const it = perfekt(rng);
          const toks = linear(it, pickVf(rng, it, 0.3));
          const fi = toks.indexOf(SEIN[it.s.p]);
          const stem = sentence(toks.map((t, i) => (i === fi || i === toks.length - 1 ? '___' : t)), it.chunks[2].t === 'aber' ? '!' : '.');
          const right = `${SEIN[it.s.p]} … geworden`;
          const choices = rng.shuffle([right, `${HABEN[it.s.p]} … geworden`, `${SEIN[it.s.p]} … gewordet`, `${SEIN[it.s.p]} … werden`]);
          return { kind: 'mc', instruction: 'Perfekt: Was ist richtig? Kreuzen Sie an.', stem, choices, answer: choices.indexOf(right), explain: `${it.why} <i>${it.s.de}</i> → ${SEIN[it.s.p]}.` };
        }
        const fn = rng.pick(FN_KEYS);
        let it;
        do { it = fn === 'voll' ? rng.pick([vollBeruf, vollAlter, vollAdj])(rng) : fn === 'futur' ? futur(rng) : passiv(rng); } while (it.modal);
        const fin = it.chunks.find((c) => c.k === 'fin').t;
        const toks = linear(it, pickVf(rng, it));
        const stem = sentence(toks.map((t) => (t === fin ? '___' : t)));
        const typical = TYPICAL[it.s.p];
        const others = FORMS5.filter((f) => f !== fin && f !== typical);
        const choices = rng.shuffle([fin, typical, ...rng.sample(others, 2)]);
        return {
          kind: 'mc', instruction: 'Ergänzen Sie werden in der richtigen Form.', stem, choices, answer: choices.indexOf(fin),
          explain: `Özne <i>${it.s.de}</i>${persTr(it.s)} → <b>${fin}</b>.${it.s.p === 1 ? ' Dikkat: du <b>wirst</b> (‑st), <s>du wird</s> değil.' : it.s.p === 4 ? ' ihr → <b>werdet</b>.' : ''} ${it.why}`,
        };
      },
    },
    {
      id: 'funktion', label: 'Hangi görev?', weight: 3,
      make(rng) {
        const fn = rng.pick(FN_KEYS);
        const it = anyItem(rng, fn);
        const stem = bold(shownSentence(rng, it), it);
        const choices = FN_KEYS.map((k) => FN_LABEL[k]);
        return { kind: 'mc', instruction: 'Welche Funktion hat „werden“? Kreuzen Sie an.', stem, choices, answer: FN_KEYS.indexOf(fn), explain: it.why };
      },
    },
    {
      id: 'zuordnen', label: 'Eşleştir: görevler', weight: 1,
      make(rng) {
        const fns = rng.shuffle([...FN_KEYS, rng.pick(FN_KEYS), rng.pick(FN_KEYS)]);
        const items = [], seen = new Set();
        for (const fn of fns) {
          let it, s, n = 0;
          do { it = anyItem(rng, fn); s = shownSentence(rng, it); n++; } while (seen.has(s.split(' ').slice(-1)[0]) && n < 10);
          seen.add(s.split(' ').slice(-1)[0]);
          items.push({ it, s });
        }
        return {
          kind: 'match', instruction: 'Vollverb, Futur oder Passiv? Ordnen Sie zu.',
          left: items.map((x) => bold(x.s, x.it)), right: FN_KEYS.map((k) => FN_LABEL[k]), pairs: items.map((x) => FN_KEYS.indexOf(x.it.fn)),
          explain: 'Cümlenin sonuna bak: mastar → Futur, Partizip II → Passiv, isim/sıfat/yaş → Vollverb.<br>' + items.map((x) => x.it.why).join('<br>'),
        };
      },
    },
    {
      id: 'infpp', label: 'Infinitiv mi Partizip II mi?', weight: 3,
      make(rng) {
        const tv = rng.pick(TV);
        const isFut = rng.chance(0.5);
        const time = rng.pick(tv.time);
        let toks, subj, aux;
        if (isFut) {
          const s = SUBJ[rng.pick(PEOPLE)];
          subj = s.de; aux = W[s.p];
          const obj = objNP(tv, 'akk');
          toks = rng.chance(0.4) && time !== 'gleich' ? [time, aux, subj, obj, '___'] : [subj, aux, time, obj, '___'];
        } else {
          const nom = objNP(tv, 'nom');
          subj = nom; aux = tv.o[1] === 'pl' ? 'werden' : 'wird';
          toks = tv.o[2] === 'ein' || rng.chance(0.4) ? [time, aux, nom, '___'] : [nom, aux, time, '___'];
          if (time === 'gleich' || time === 'bis Freitag') toks = [nom, aux, time, '___'];
        }
        const choices = rng.shuffle([tv.inf, tv.pp, tv.bad]);
        const right = isFut ? tv.inf : tv.pp;
        return {
          kind: 'mc', instruction: 'Infinitiv oder Partizip II? Kreuzen Sie an.', stem: sentence(toks), choices, answer: choices.indexOf(right),
          explain: isFut
            ? `Özne <i>${subj}</i> işi kendisi yapıyor ve Akkusativ nesne var (<i>${objNP(tv, 'akk')}</i>) → Futur: werden + <b>Infinitiv</b> (${tv.inf}).`
            : `Özne <i>${subj}</i> işi yapmıyor, iş ona yapılıyor → Passiv: werden + <b>Partizip II</b> (${tv.pp}). <i>${tv.bad}</i> yanlış yazım.`,
        };
      },
    },
    {
      id: 'text', label: 'Metin: werden formları', weight: 3,
      make(rng) {
        const parts = rng.pick(TEXTS)(rng);
        const segments = [];
        const used = [];
        for (const p of parts) {
          if (typeof p === 'string') {
            if (typeof segments[segments.length - 1] === 'string') segments[segments.length - 1] += p; else segments.push(p);
          } else { segments.push({ gap: true, answers: [p.a] }); used.push(p.inf ? 'inf' : p.a); }
        }
        const box = rng.shuffle(['werde', 'wirst', 'wird', 'werden', 'werdet', 'geworden']);
        const rule = [...new Set(used)].map((f) => ({
          werde: 'ich → werde', wirst: 'du → wirst', wird: 'er/sie/es, tekil isim → wird', werden: 'wir / sie / çoğul isim → werden',
          inf: '<i>möchtest … werden</i>: modal fiille <i>werden</i> mastar olarak sonda',
          werdet: 'ihr → werdet', geworden: 'Perfekt: ist/sind … geworden',
        }[f])).join('; ');
        return { kind: 'gaps', instruction: 'Ergänzen Sie die Formen von werden.', segments, box, explain: `${rule}.` };
      },
    },
    {
      id: 'bauen', label: 'Cümle kur', weight: 2,
      make(rng) {
        const fn = rng.pick(FN_KEYS);
        let it;
        do { it = anyItem(rng, fn); } while (it.perf || it.modal || it.chunks.length < 4);
        const vf = pickVf(rng, it, 0.5);
        const canon = linear(it, vf);
        const end = it.chunks.find((c) => c.k === 'end');
        const infOf = fn === 'passiv' ? (it.tv?.inf ?? PPERS.find((x) => x.pp === end.t).inf) : end?.t;
        const parts = it.chunks.filter((c) => c.k !== 'fin' && c.k !== 'end').map((c) => (c === vf ? cap(c.t) : c.t));
        const stem = `${parts.join(' – ')} – werden${infOf ? ` + ${infOf}` : ''} <small>(${{ voll: 'Vollverb', futur: 'Futur', passiv: 'Passiv' }[fn]})</small>`;
        return {
          kind: 'order', instruction: 'Schreiben Sie Sätze mit werden.', stem,
          tokens: it.chunks.map((c) => c.t), accept: orders(it.chunks), answerText: sentence(canon),
          explain: `${it.why} Çekimli <i>${it.chunks.find((c) => c.k === 'fin').t}</i> 2. pozisyonda${end ? `, <i>${end.t}</i> en sonda` : ', isim/sıfat sonda'}.`,
        };
      },
    },
  ],
};
