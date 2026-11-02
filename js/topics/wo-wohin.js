// L17 — Lokale Präpositionen: Wohin? (+ Akkusativ) / Wo? (+ Dativ) mit an, auf, in, nach
import { det, contract, cap, CASE_TR } from '../lib/de.js';

// ---------------------------------------------------------------------------
// Places. prep = preposition for this noun; art = determiner type (default 'def');
// alt = second accepted determiner type (auf eine / auf die Insel); dat = dative plural noun form;
// wp = a wrong preposition that is wrong in every frame of this place (for distractors);
// noG = genders that must not be used for wrong-gender distractors (die See = sea is correct!);
// W / D = frame keys that make sense for this place (Wohin? / Wo?).
const PLACES = [
  { id: 'meer', noun: 'Meer', g: 'n', prep: 'an', cat: 'water', W: ['fahren', 'moechte', 'perf', 'lass'], D: ['waren', 'urlaub', 'wohnen', 'direkt'] },
  { id: 'see', noun: 'See', g: 'm', prep: 'an', cat: 'water', alt: 'ein', noG: ['f'], W: ['fahren', 'gehen', 'moechte', 'perf', 'lass'], D: ['waren', 'urlaub', 'wohnen', 'zelten', 'direkt'] },
  { id: 'kueste', noun: 'Küste', g: 'f', prep: 'an', cat: 'water', wp: 'in', W: ['fahren', 'moechte', 'perf'], D: ['waren', 'urlaub', 'wohnen', 'direkt'] },
  { id: 'strand', noun: 'Strand', g: 'm', prep: 'an', cat: 'water', wp: 'in', W: ['gehen', 'perfG'], D: ['liegen', 'tanzen', 'direkt', 'warenL'] },
  { id: 'fluss', noun: 'Fluss', g: 'm', prep: 'an', cat: 'water', alt: 'ein', W: ['gehen', 'perfG'], D: ['zelten', 'direkt', 'wohnen'] },
  { id: 'nordsee', noun: 'Nordsee', g: 'f', prep: 'an', cat: 'water', W: ['fahren', 'moechte', 'perf', 'lass'], D: ['waren', 'urlaub', 'wohnen', 'direkt'] },
  { id: 'ostsee', noun: 'Ostsee', g: 'f', prep: 'an', cat: 'water', W: ['fahren', 'moechte', 'perf', 'lass'], D: ['waren', 'urlaub', 'wohnen', 'direkt'] },
  { id: 'bodensee', noun: 'Bodensee', g: 'm', prep: 'an', cat: 'water', W: ['fahren', 'moechte', 'perf'], D: ['waren', 'urlaub', 'wohnen'] },
  { id: 'insel', noun: 'Insel', g: 'f', art: 'ein', alt: 'def', prep: 'auf', cat: 'insel', wp: 'in', anBad: true, mov: 'both', W: ['fahren', 'moechte', 'perf'], D: ['waren', 'urlaub', 'wohnen', 'zelten'] },
  { id: 'land', noun: 'Land', g: 'n', prep: 'auf', cat: 'land', W: ['fahren', 'moechte', 'perf', 'lass'], D: ['wohnen', 'urlaub', 'waren'] },
  { id: 'berg', noun: 'Berg', g: 'm', art: 'ein', alt: 'def', prep: 'auf', cat: 'berg', W: ['steigen'], D: ['waren', 'zelten'] },
  { id: 'camping', noun: 'Campingplatz', g: 'm', art: 'ein', alt: 'def', prep: 'auf', cat: 'platz', wp: 'in', W: ['fahren'], D: ['zelten', 'urlaub', 'uebernachten'] },
  { id: 'bauernhof', noun: 'Bauernhof', g: 'm', art: 'ein', alt: 'def', prep: 'auf', cat: 'platz', W: ['fahren', 'perf'], D: ['urlaub', 'wohnen', 'uebernachten'] },
  { id: 'feld', noun: 'Feld', g: 'n', prep: 'auf', cat: 'platz', W: ['feldW'], D: ['feldD'] },
  { id: 'berge', noun: 'Berge', dat: 'Bergen', g: 'pl', prep: 'in', cat: 'area', W: ['fahren', 'moechte', 'perf', 'lass'], D: ['waren', 'urlaub', 'wohnen', 'zelten', 'wandern', 'mitten'] },
  { id: 'gebirge', noun: 'Gebirge', g: 'n', prep: 'in', cat: 'area', anBad: true, W: ['fahren', 'moechte', 'perf', 'lass'], D: ['waren', 'urlaub', 'wandern', 'zelten', 'mitten'] },
  { id: 'wald', noun: 'Wald', g: 'm', prep: 'in', cat: 'area', W: ['gehen', 'perfG'], D: ['wandern', 'zelten', 'warenL', 'mitten'] },
  { id: 'wueste', noun: 'Wüste', g: 'f', prep: 'in', cat: 'area', wp: 'auf', anBad: true, W: ['fahren', 'moechte', 'perf'], D: ['waren', 'zelten', 'uebernachten', 'mitten'] },
  { id: 'sueden', noun: 'Süden', g: 'm', prep: 'in', cat: 'dir', anBad: true, mov: 'both', W: ['fahren', 'reisen', 'moechte', 'perf'], D: ['urlaub', 'wohnen', 'waren'] },
  { id: 'norden', noun: 'Norden', g: 'm', prep: 'in', cat: 'dir', anBad: true, mov: 'both', W: ['fahren', 'reisen', 'moechte', 'perf'], D: ['urlaub', 'wohnen', 'waren'] },
  { id: 'stadt', noun: 'Stadt', g: 'f', prep: 'in', cat: 'stadt', wp: 'auf', anBad: true, W: ['gehen', 'perfG'], D: ['wohnen', 'warenL', 'mitten'] },
  { id: 'park', noun: 'Park', g: 'm', prep: 'in', cat: 'stadt', wp: 'auf', W: ['gehen', 'perfG'], D: ['warenL'] },
  { id: 'disco', noun: 'Disco', g: 'f', prep: 'in', cat: 'bldg', wp: 'an', anBad: true, W: ['gehen', 'perfG'], D: ['tanzen', 'warenL'] },
  { id: 'hotel', noun: 'Hotel', g: 'n', prep: 'in', cat: 'bldg', W: ['hotelW'], D: ['angekommen', 'uebernachten'] },
  { id: 'autobahn', noun: 'Autobahn', g: 'f', prep: 'auf', cat: 'road', wp: 'in', W: ['autobahnW'], D: ['panne'] },
  { id: 'schweiz', noun: 'Schweiz', g: 'f', prep: 'in', cat: 'countryArt', anBad: true, mov: 'both', W: ['fahren', 'reisen', 'moechte', 'perf', 'wann'], D: ['waren', 'urlaub', 'wohnen', 'uebernachten', 'besuchen'] },
  { id: 'tuerkei', noun: 'Türkei', g: 'f', prep: 'in', cat: 'countryArt', anBad: true, mov: 'both', W: ['fahren', 'reisen', 'moechte', 'perf', 'wann'], D: ['waren', 'urlaub', 'wohnen', 'uebernachten', 'besuchen'] },
  { id: 'usa', noun: 'USA', dat: 'USA', g: 'pl', prep: 'in', cat: 'countryArt', mov: 'fliegen', W: ['fahren', 'reisen', 'moechte', 'perf', 'wann'], D: ['waren', 'urlaub', 'wohnen', 'besuchen'] },
  { id: 'city', cat: 'nach', names: [['Berlin', 'both'], ['Hamburg', 'both'], ['München', 'both'], ['Wien', 'both'], ['Istanbul', 'both'], ['Ankara', 'both'], ['Izmir', 'both'], ['Rom', 'both'], ['Paris', 'both'], ['Zürich', 'both'], ['Bukarest', 'both'], ['New York', 'fliegen'], ['Tokio', 'fliegen']],
    W: ['fahren', 'reisen', 'perf', 'wann', 'moechte'], D: ['waren', 'wohnen', 'besuchen', 'angekommen', 'uebernachten'] },
  { id: 'country', cat: 'nach', names: [['Rumänien', 'both'], ['Italien', 'both'], ['Spanien', 'both'], ['Österreich', 'both'], ['Griechenland', 'both'], ['Kroatien', 'both'], ['Frankreich', 'both'], ['Deutschland', 'both'], ['Ungarn', 'both'], ['Japan', 'fliegen'], ['Mexiko', 'fliegen'], ['Ägypten', 'fliegen']],
    W: ['fahren', 'reisen', 'perf', 'wann', 'moechte'], D: ['waren', 'wohnen', 'urlaub', 'besuchen'] },
];
const BY = Object.fromEntries(PLACES.map((p) => [p.id, p]));

/** Concrete place (cities/countries get a name). */
function inst(rng, p, name) {
  if (typeof p === 'string') p = BY[p];
  if (!p.names) return p;
  const n = name ? p.names.find((x) => x[0] === name) ?? [name, 'both'] : rng.pick(p.names);
  return { ...p, noun: n[0], mov: n[1] };
}

/** Prepositional phrase split into the gap part (prep + article) and the rest (noun). */
function phrase(p, c, art = p.art ?? 'def', g = p.g, prep = p.prep) {
  if (p.cat === 'nach') return { gap: c === 'akk' ? 'nach' : 'in', rest: p.noun };
  const n = c === 'dat' && p.g === 'pl' ? p.dat : p.noun;
  const full = contract(prep, `${det(art, g, c)} ${n}`);
  return { gap: full.slice(0, full.length - n.length - 1), rest: n };
}
const full = (f) => `${f.gap} ${f.rest}`;
const caseOf = (t) => (t === 'W' ? 'akk' : 'dat');

/** All accepted gap answers (aufs = auf das; alternative determiner). */
function answersFor(p, c) {
  const a = [phrase(p, c).gap];
  if (p.alt) a.push(phrase(p, c, p.alt).gap);
  if (a.includes('aufs')) a.push('auf das');
  return [...new Set(a)];
}

// ---------------------------------------------------------------------------
// Verbs & sentence frames
const CJ = {
  fahren: ['fahre', 'fährst', 'fährt', 'fahren', 'fahrt', 'fahren'],
  fliegen: ['fliege', 'fliegst', 'fliegt', 'fliegen', 'fliegt', 'fliegen'],
  reisen: ['reise', 'reist', 'reist', 'reisen', 'reist', 'reisen'],
  gehen: ['gehe', 'gehst', 'geht', 'gehen', 'geht', 'gehen'],
  war: ['war', 'warst', 'war', 'waren', 'wart', 'waren'],
  sein: ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'],
  haben: ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'],
  machen: ['mache', 'machst', 'macht', 'machen', 'macht', 'machen'],
  wohnen: ['wohne', 'wohnst', 'wohnt', 'wohnen', 'wohnt', 'wohnen'],
  moechten: ['möchte', 'möchtest', 'möchte', 'möchten', 'möchtet', 'möchten'],
  wandern: ['wandere', 'wanderst', 'wandert', 'wandern', 'wandert', 'wandern'],
};
const PP = { fahren: 'gefahren', fliegen: 'geflogen' };
const SUBJ = [
  { de: 'ich', i: 0 }, { de: 'wir', i: 3 }, { de: 'Paul', i: 2 }, { de: 'meine Schwester', i: 2 },
  { de: 'meine Eltern', i: 5 }, { de: 'Lena und Tim', i: 5 },
];
const WOHN_SUBJ = [
  { de: 'ich', i: 0 }, { de: 'meine Tante', i: 2 }, { de: 'mein Onkel', i: 2 }, { de: 'meine Großeltern', i: 5 },
  { de: 'Paul', i: 2 }, { de: 'unsere Freunde', i: 5 },
];
const T_FUT = ['Im Sommer', 'Am Wochenende', 'Nächste Woche', 'In den Ferien', 'Im August', 'Morgen'];
const T_PAST = ['Letzten Sommer', 'Letztes Jahr', 'Im Urlaub', 'In den Ferien'];
const T_LOCAL = ['Gestern', 'Am Samstag', 'Am Wochenende'];
const low = (s) => s.charAt(0).toLowerCase() + s.slice(1);

/** "Im Sommer fahren wir " or "Wir fahren im Sommer " */
function lead(rng, times, s, v) {
  const t = rng.pick(times);
  return rng.chance(0.5) ? `${t} ${v} ${s.de} ` : `${cap(s.de)} ${v} ${low(t)} `;
}
const movVerb = (rng, p) => (p.mov === 'fliegen' ? 'fliegen' : p.mov === 'both' ? rng.pick(['fahren', 'fliegen']) : 'fahren');

// Each frame: make(rng, p) -> { pre, post, v } ; the phrase goes between pre and post.
const FR = {
  // ----- Wohin? -----
  fahren: { t: 'W', make(rng, p) { const v = movVerb(rng, p); const s = rng.pick(SUBJ); return { pre: lead(rng, T_FUT, s, CJ[v][s.i]), post: '.', v }; } },
  reisen: { t: 'W', make(rng) { const s = rng.pick(SUBJ); return { pre: lead(rng, T_FUT, s, CJ.reisen[s.i]), post: '.', v: 'reisen' }; } },
  gehen: { t: 'W', make(rng) {
    const s = rng.pick(SUBJ);
    return rng.pick([
      { pre: 'Komm, wir gehen ', post: '!', v: 'gehen' },
      { pre: 'Am Samstag gehen wir ', post: '.', v: 'gehen' },
      { pre: 'Kommst du mit ', post: '?', v: 'mitkommen' },
      { pre: `${cap(s.de)} ${CJ.gehen[s.i]} heute `, post: '.', v: 'gehen' },
    ]);
  } },
  moechte: { t: 'W', make(rng, p) {
    const v = movVerb(rng, p); const s = rng.pick(SUBJ);
    return { pre: `${cap(s.de)} ${CJ.moechten[s.i]} ${rng.pick(['im Urlaub', 'im Sommer', 'nächstes Jahr', 'gern'])} `, post: ` ${v}.`, v };
  } },
  perf: { t: 'W', make(rng, p) { const v = movVerb(rng, p); const s = rng.pick(SUBJ); return { pre: lead(rng, T_PAST, s, CJ.sein[s.i]), post: ` ${PP[v]}.`, v }; } },
  perfG: { t: 'W', make(rng) { const s = rng.pick(SUBJ); return { pre: lead(rng, T_LOCAL, s, CJ.sein[s.i]), post: ' gegangen.', v: 'gehen' }; } },
  lass: { t: 'W', make(rng) { return rng.pick([{ pre: 'Lass uns ', post: ' fahren!', v: 'fahren' }, { pre: 'Wollen wir am Wochenende ', post: ' fahren?', v: 'fahren' }]); } },
  wann: { t: 'W', make(rng, p) { const v = movVerb(rng, p); return { pre: `Wann ${CJ[v][1]} du `, post: '?', v }; } },
  steigen: { t: 'W', make(rng) {
    const s = rng.pick(SUBJ);
    return rng.pick([{ pre: 'Morgen steigen wir ', post: '.', v: 'steigen' }, { pre: `${cap(s.de)} ${CJ.sein[s.i]} gestern `, post: ' gestiegen.', v: 'steigen' }]);
  } },
  feldW: { t: 'W', make(rng) { return rng.pick([{ pre: 'Der Bauer fährt mit dem Traktor ', post: '.', v: 'fahren' }, { pre: 'Am Morgen geht der Bauer ', post: '.', v: 'gehen' }]); } },
  autobahnW: { t: 'W', make(rng) { return rng.pick([{ pre: 'Nach der Pause sind wir wieder ', post: ' gefahren.', v: 'fahren' }, { pre: 'Hinter München fahren wir ', post: '.', v: 'fahren' }]); } },
  hotelW: { t: 'W', make(rng) { return rng.pick([{ pre: 'Nach dem Abendessen gehen wir zurück ', post: '.', v: 'gehen' }, { pre: 'Es regnet, lass uns zurück ', post: ' gehen!', v: 'gehen' }]); } },
  // ----- Wo? -----
  waren: { t: 'D', make(rng) { const s = rng.pick(SUBJ); return { pre: lead(rng, T_PAST, s, CJ.war[s.i]), post: '.', v: 'sein (war)' }; } },
  warenL: { t: 'D', make(rng) { const s = rng.pick(SUBJ); return { pre: lead(rng, T_LOCAL, s, CJ.war[s.i]), post: '.', v: 'sein (war)' }; } },
  urlaub: { t: 'D', make(rng) {
    const s = rng.pick(SUBJ);
    return { pre: `${cap(s.de)} ${CJ.machen[s.i]} ${rng.pick(['dieses Jahr', 'im Sommer', 'gern', 'oft'])} Urlaub `, post: '.', v: 'Urlaub machen' };
  } },
  wohnen: { t: 'D', make(rng) {
    const s = rng.pick(WOHN_SUBJ);
    return { pre: [cap(s.de), CJ.wohnen[s.i], rng.pick(['', 'seit zwei Jahren', 'jetzt'])].filter(Boolean).join(' ') + ' ', post: '.', v: 'wohnen' };
  } },
  zelten: { t: 'D', make(rng) {
    const s = rng.pick(SUBJ);
    return { pre: `${cap(s.de)} ${CJ.haben[s.i]} ${rng.pick(['letzten Sommer', 'im Urlaub', 'zwei Nächte', 'eine Woche'])} `, post: ' gezeltet.', v: 'zelten' };
  } },
  direkt: { t: 'D', make(rng) {
    return rng.pick([
      { pre: 'Unser Hotel liegt direkt ', post: '.', v: 'liegen' },
      { pre: 'Das Restaurant liegt direkt ', post: '.', v: 'liegen' },
      { pre: 'Wir haben ein kleines Haus direkt ', post: ' gemietet.', v: 'mieten (yer bildirir)' },
    ]);
  } },
  mitten: { t: 'D', make(rng) { return rng.pick([{ pre: 'Unser Hotel liegt mitten ', post: '.', v: 'liegen' }, { pre: 'Wir haben eine Nacht mitten ', post: ' übernachtet.', v: 'übernachten' }]); } },
  wandern: { t: 'D', make(rng) {
    const s = rng.pick(SUBJ);
    return rng.pick([{ pre: `${cap(s.de)} ${CJ.wandern[s.i]} gern `, post: '.', v: 'wandern (orada yürümek)' }, { pre: 'Wir wandern gerade ', post: '.', v: 'wandern (orada yürümek)' }]);
  } },
  angekommen: { t: 'D', make(rng) {
    const s = rng.pick(SUBJ);
    return rng.pick([{ pre: `${cap(s.de)} ${CJ.sein[s.i]} gestern Abend `, post: ' angekommen.', v: 'ankommen' }, { pre: 'Wann seid ihr ', post: ' angekommen?', v: 'ankommen' }]);
  } },
  besuchen: { t: 'D', make(rng) {
    const x = rng.pick(['eine Freundin', 'einen alten Freund', 'eine Kollegin', 'einen Cousin']);
    const s = rng.pick(SUBJ);
    return rng.pick([
      { pre: `Ich besuche nächste Woche ${x} `, post: '.', v: 'besuchen' },
      { pre: `${cap(s.de)} ${CJ.haben[s.i]} letzten Sommer ${x} `, post: ' besucht.', v: 'besuchen' },
    ]);
  } },
  tanzen: { t: 'D', make(rng) {
    const s = rng.pick(SUBJ);
    return rng.pick([{ pre: `${cap(s.de)} ${CJ.haben[s.i]} gestern `, post: ' getanzt.', v: 'tanzen' }, { pre: 'Wir haben die ganze Nacht ', post: ' getanzt.', v: 'tanzen' }]);
  } },
  panne: { t: 'D', make(rng) {
    return rng.pick([
      { pre: '', post: ' hatten wir eine Panne.', v: 'eine Panne haben' },
      { pre: 'Wir standen zwei Stunden ', post: ' im Stau.', v: 'stehen' },
      { pre: 'Kurz vor Wien hatten wir ', post: ' eine Reifenpanne.', v: 'eine Reifenpanne haben' },
    ]);
  } },
  liegen: { t: 'D', make(rng) { return rng.pick([{ pre: 'Ich liege den ganzen Tag ', post: ' in der Sonne.', v: 'liegen' }, { pre: 'Wir haben den ganzen Nachmittag ', post: ' gelegen.', v: 'liegen' }]); } },
  uebernachten: { t: 'D', make(rng) { const s = rng.pick(SUBJ); return { pre: `${cap(s.de)} ${CJ.haben[s.i]} zwei Nächte `, post: ' übernachtet.', v: 'übernachten' }; } },
  feldD: { t: 'D', make(rng) { return rng.pick([{ pre: 'Der Bauer arbeitet den ganzen Tag ', post: '.', v: 'arbeiten' }, { pre: 'Im Sommer helfen die Kinder ', post: '.', v: 'helfen (orada)' }]); } },
};

// The student's workbook mistakes (AB 32/33) — practised more often.
const FOCUS = [
  { id: 'berge', t: 'D', note: 'Arbeitsbuch\'ta <i>in die Bergen</i> yazmıştın: konum → <b>in den Bergen</b>.' },
  { id: 'kueste', t: 'W', note: 'Arbeitsbuch\'ta <i>in die Küste</i> yazmıştın: su kenarı → <b>an</b> die Küste.' },
  { id: 'gebirge', t: 'D', note: 'Arbeitsbuch\'ta <i>ins Gebirge</i> yazmıştın: <i>ins</i> sadece Wohin? için; konum → <b>im</b> Gebirge.' },
  { id: 'disco', t: 'W', note: 'Arbeitsbuch\'ta <i>an die Disco</i> yazmıştın: kapalı mekân → <b>in</b> die Disco.' },
  { id: 'autobahn', t: 'D', note: 'Arbeitsbuch\'ta <i>in der Autobahn</i> yazmıştın: yol → <b>auf</b> der Autobahn.' },
  { id: 'sueden', t: 'W', note: 'Arbeitsbuch\'ta <i>in die Süden</i> yazmıştın: <i>der</i> Süden (maskulin) → <b>in den</b> Süden.' },
  { id: 'fluss', t: 'D', note: 'Arbeitsbuch\'ta <i>an den Fluss</i> yazmıştın: o Akkusativ (Wohin?); konum → <b>am</b> Fluss.' },
  { id: 'city', t: 'D', fk: 'besuchen', name: 'New York', note: 'Arbeitsbuch\'ta <i>nach New York</i> yazmıştın: <i>besuchen</i> yön bildirmez → <b>in</b> New York.' },
];
const FOCUS_NOTE = Object.fromEntries(FOCUS.map((f) => [`${f.id}|${f.t}`, f.note]));

const PREP_WHY = {
  water: 'Su kenarı (Meer, See, Küste, Strand, Fluss) → <b>an</b>.',
  insel: 'Ada → <b>auf</b>.',
  land: '„Kırsal bölge, köy“ anlamında <i>das Land</i> → <b>auf</b>.',
  berg: 'Tek bir dağın üstü → <b>auf</b> (çoğul <i>die Berge</i> = dağlık bölge → in).',
  platz: 'Açık alan / çiftlik (Campingplatz, Bauernhof, Feld) → <b>auf</b>.',
  road: 'Yol (Straße, Autobahn) → <b>auf</b>.',
  area: 'Bir bölgenin içi (Berge, Gebirge, Wald, Wüste) → <b>in</b>.',
  dir: 'Yön (der Süden, der Norden) → <b>in</b> + artikel.',
  bldg: 'Kapalı mekân / bina (Disco, Hotel) → <b>in</b>.',
  stadt: 'Şehir merkezi, park → <b>in</b>.',
  countryArt: 'Artikelli ülke (die Schweiz, die Türkei, die USA) → her iki soruda da <b>in</b> + artikel, <b>nach değil</b>.',
};

/** "das Meer → Akkusativ: an das = ans Meer." */
function artWhy(p, c, f) {
  if (p.cat === 'nach') return '';
  const n = c === 'dat' && p.g === 'pl' ? p.dat : p.noun;
  const un = `${p.prep} ${det(p.art ?? 'def', p.g, c)}`;
  const nom = p.g === 'pl' ? `die ${p.noun} (Plural)` : `${det('def', p.g, 'nom')} ${p.noun}`;
  let s = `${nom} → ${CASE_TR[c]}: ${f.gap !== un ? `${un} = <b>${f.gap}</b>` : `<b>${un}</b>`} ${n}`;
  if (p.g === 'pl' && c === 'dat' && p.dat !== p.noun) s += ' (Dativ Plural: isim de <b>-n</b> alır)';
  return `${s}.`;
}
function frameNote(fk) {
  if (fk === 'angekommen') return ' Dikkat: <i>ankommen</i> bir varış yeri bildirir ama soru <b>Wo?</b> → Dativ.';
  if (fk === 'besuchen') return ' <i>besuchen</i> bir yöne gitmeyi değil, orada birini ziyaret etmeyi anlatır → Wo?';
  return '';
}
/** Full item explanation. */
function why(it) {
  const { p, t, c, f, v, fk } = it;
  const q = t === 'W' ? `<i>${v}</i> → yön/hareket (<b>Wohin?</b>)` : `<i>${v}</i> → konum (<b>Wo?</b>)`;
  const focus = FOCUS_NOTE[`${p.id}|${t}`];
  const extra = frameNote(fk) + (focus && (p.id !== 'city' || p.noun === 'New York') ? ` ${focus}` : '');
  if (p.cat === 'nach') {
    return t === 'W' ? `${q}. Artikelsiz şehir/ülkeye gidiş → <b>nach ${p.noun}</b>.${extra}`
      : `${q}. Artikelsiz şehir/ülkede bulunma → <b>in ${p.noun}</b> (nach sadece Wohin? için).${extra}`;
  }
  return `${q} → <b>${CASE_TR[c]}</b>. ${PREP_WHY[p.cat]} ${artWhy(p, c, f)}${extra}`;
}
/** One-line version for multi-gap exercises. */
function shortWhy(it) {
  const { p, t, c, f, v } = it;
  const head = `<b>${full(f)}</b>: <i>${v}</i> → ${t === 'W' ? 'Wohin? → Akk.' : 'Wo? → Dat.'}`;
  if (p.cat === 'nach') return `${head} ${t === 'W' ? 'Artikelsiz yer → nach.' : 'Konumda artikelsiz yer → in (nach değil).'}`;
  const n = c === 'dat' && p.g === 'pl' ? p.dat : p.noun;
  const un = `${p.prep} ${det(p.art ?? 'def', p.g, c)}`;
  const nom = p.g === 'pl' ? 'Plural' : det('def', p.g, 'nom');
  return `${head} (${nom} ${p.noun}${f.gap !== un ? `; ${un} = ${f.gap}` : ''}${p.g === 'pl' && c === 'dat' && n !== p.noun ? '; Dat. Pl. -n' : ''}). ${PREP_WHY[p.cat].replace(/<\/?b>/g, '')}`;
}

/** Build one sentence item. opts: { focus: bool|undefined, filter(p), t, exclude: Set of ids } */
function item(rng, opts = {}) {
  const useFocus = opts.focus ?? rng.chance(0.3);
  for (let tries = 0; tries < 200; tries++) {
    let base, t, fk, name;
    if (useFocus && tries < 20) {
      const f = rng.pick(FOCUS);
      base = BY[f.id]; t = f.t; fk = f.fk; name = f.name;
    } else {
      base = rng.pick(PLACES);
      t = opts.t ?? rng.pick(['W', 'D']);
    }
    if (opts.t && t !== opts.t) continue;
    if (opts.exclude?.has(base.id)) continue;
    if (opts.filter && !opts.filter(base)) continue;
    if (!base[t]?.length) continue;
    const p = inst(rng, base, name);
    fk = fk ?? rng.pick(p[t]);
    const fr = FR[fk].make(rng, p);
    const c = caseOf(t);
    const f = phrase(p, c);
    return { p, t, c, f, fk, ...fr, answers: answersFor(p, c) };
  }
  throw new Error('no item');
}
const sentenceOf = (it) => `${it.pre}${full(it.f)}${it.post}`.replace(/^./, (m) => m.toUpperCase());

// ---------------------------------------------------------------------------
// Distractors for multiple choice (full phrases).
function wrongPhrases(p, c) {
  const right = full(phrase(p, c));
  const other = c === 'akk' ? 'dat' : 'akk';
  const out = { swap: full(phrase(p, other)) };
  if (p.cat === 'nach') { out.extra = `zu ${p.noun}`; return out; }
  if (p.cat === 'countryArt') {
    out.extra = c === 'akk' ? `nach ${p.noun}` : `in ${p.noun}`;
    return out;
  }
  if (p.g === 'pl') {
    // mixed article/noun: "in die Bergen" (the student's error) / "in den Berge"
    out.gender = c === 'dat' ? `${p.prep} die ${p.dat}` : `${p.prep} den ${p.noun}`;
  } else {
    const gs = rng0(['m', 'f', 'n'].filter((g) => g !== p.g && !(p.noG ?? []).includes(g)));
    for (const g of gs) {
      const x = full(phrase(p, c, p.art ?? 'def', g));
      if (x !== right && x !== out.swap) { out.gender = x; break; }
    }
  }
  if (p.wp) out.wp = full(phrase(p, c, p.art ?? 'def', p.g, p.wp));
  return out;
}
// deterministic order helper (kept simple: m, f, n order is fine for distractors)
const rng0 = (a) => a;

// ---------------------------------------------------------------------------
// Bulk texts (postcards, e-mails, dialogues). Each template returns parts: strings and slots.
const NAMES_TO = ['Anna', 'Lisa', 'Sophie', 'Marie', 'Elif', 'Julia'];
const NAMES_TO_M = ['Jonas', 'Tim', 'Can', 'Felix', 'David', 'Max'];
const SENDERS = ['Paul', 'Eva', 'Murat', 'Lena', 'Tom', 'Selin', 'Deine Ayşe', 'Dein Ben'];
const greet = (rng) => (rng.chance(0.5) ? `Liebe ${rng.pick(NAMES_TO)}` : `Lieber ${rng.pick(NAMES_TO_M)}`);
const hello = (rng) => `Hallo ${rng.pick([...NAMES_TO, ...NAMES_TO_M])}`;
const S = (rng, p, t, v, name) => ({ slot: true, p: inst(rng, p, name), t, v });
const aus = (p) => (p.cat === 'countryArt' ? `aus ${det('def', p.g, 'dat')} ${p.g === 'pl' ? p.dat : p.noun}` : `aus ${p.noun}`);

const BULK = [
  // 1 postcard from a country at the sea
  (rng) => {
    const [cid, cname, city] = rng.pick([['tuerkei', null, 'Ankara'], ['country', 'Italien', 'Florenz'], ['country', 'Spanien', 'Madrid'], ['country', 'Kroatien', 'Zagreb'], ['country', 'Frankreich', 'Paris'], ['country', 'Griechenland', 'Athen']]);
    const C = inst(rng, cid, cname);
    return [`${greet(rng)},\nviele Grüße ${aus(C)}! Am Samstag sind wir `, S(rng, C, 'W', 'fliegen'), ' geflogen. Die ersten zwei Tage waren wir ',
      S(rng, 'city', 'D', 'sein (war)', city), ' und haben viel besichtigt. Dann sind wir ', S(rng, rng.pick(['meer', 'kueste']), 'W', 'fahren'),
      ' gefahren. Jetzt wohnen wir in einem kleinen Hotel direkt ', S(rng, 'strand', 'D', 'wohnen'), '. Morgen machen wir einen Ausflug ',
      S(rng, rng.pick(['berge', 'gebirge']), 'W', 'einen Ausflug machen'), `. Bis bald!\n${rng.pick(SENDERS)}`];
  },
  // 2 e-mail from the mountains
  (rng) => {
    const C = rng.chance(0.5) ? inst(rng, 'schweiz') : inst(rng, 'country', 'Österreich');
    const home = rng.pick(['Hamburg', 'Berlin', 'Köln', 'Frankfurt', 'Bremen']);
    return [`${hello(rng)},\nich bin seit einer Woche im Urlaub `, S(rng, C, 'D', 'sein'), '. Wir wohnen in einer kleinen Hütte mitten ',
      S(rng, rng.pick(['berge', 'gebirge', 'wald']), 'D', 'wohnen'), '. Jeden Tag wandern wir viel, und gestern sind wir sogar ',
      S(rng, 'berg', 'W', 'steigen'), ' gestiegen. Morgen fahren wir ', S(rng, rng.pick(['see', 'bodensee']), 'W', 'fahren'),
      ' und gehen schwimmen. Am Sonntag fahre ich dann wieder ', S(rng, 'city', 'W', 'fahren', home), `.\nLiebe Grüße\n${rng.pick(SENDERS)}`];
  },
  // 3 summer holidays in the countryside
  (rng) => {
    const city = rng.pick(['München', 'Nürnberg', 'Salzburg', 'Regensburg', 'Stuttgart']);
    return ['In den Sommerferien bin ich ', S(rng, 'land', 'W', 'fahren'), ' gefahren. Meine Großeltern haben dort einen Bauernhof. Jeden Morgen bin ich mit meinem Opa ',
      S(rng, 'feld', 'W', 'gehen'), ' gegangen, und wir haben bis Mittag zusammen gearbeitet. Nachmittags bin ich oft ',
      S(rng, rng.pick(['see', 'fluss']), 'W', 'gehen'), ' gegangen und habe gebadet. Am letzten Wochenende waren wir alle zusammen ',
      S(rng, 'city', 'D', 'sein (war)', city), '. Das war auch schön, aber ich finde es ', S(rng, 'land', 'D', 'sein / es schön finden'), ' viel schöner!'];
  },
  // 4 dialogue: holiday plans
  (rng) => {
    const c1 = rng.pick([['usa'], ['tuerkei'], ['schweiz'], ['country', 'Japan'], ['country', 'Mexiko'], ['country', 'Ungarn'], ['country', 'Rumänien'], ['country', 'Ägypten']]);
    const c2 = rng.pick([['country', 'Kroatien'], ['country', 'Italien'], ['country', 'Griechenland'], ['country', 'Spanien'], ['tuerkei']].filter((x) => x[0] !== c1[0]));
    const other = rng.pick(['Tom', 'mein Mann', 'meine Frau', 'mein Freund', 'meine Freundin']);
    return ['■ Wohin fahrt ihr dieses Jahr in Urlaub?\n▲ Wir fliegen ', S(rng, c1[0], 'W', 'fliegen', c1[1]), '. Wir waren noch nie ', S(rng, c1[0], 'D', 'sein (war)', c1[1]),
      '. Und ihr?\n■ Wir wissen es noch nicht. Ich möchte gern ', S(rng, rng.pick(['kueste', 'nordsee', 'ostsee']), 'W', 'fahren'),
      ` fahren, aber ${other} findet das langweilig.\n▲ Fahrt doch `, S(rng, c2[0], 'W', 'fahren', c2[1]), '! Da könnt ihr morgens ',
      S(rng, 'meer', 'D', 'baden'), ' baden und nachmittags ', S(rng, 'berge', 'D', 'wandern'), ' wandern.'];
  },
  // 5 postcard from the North Sea / Baltic Sea
  (rng) => {
    const sea = rng.pick(['nordsee', 'ostsee']);
    const city = rng.pick(sea === 'nordsee' ? ['Hamburg', 'Bremen', 'Bremerhaven'] : ['Kiel', 'Lübeck', 'Rostock']);
    return [`${hello(rng)},\nwir sind seit Montag `, S(rng, sea, 'D', 'sein'), '. Am ersten Tag sind wir mit der Fähre ', S(rng, 'insel', 'W', 'fahren'),
      ' gefahren. Dort haben wir zwei Nächte ', S(rng, 'camping', 'D', 'zelten'), ' gezeltet. Gestern waren wir ', S(rng, 'city', 'D', 'sein (war)', city),
      ', aber es hat leider den ganzen Tag geregnet. Morgen fahren wir weiter ', S(rng, 'sueden', 'W', 'fahren'), `.\nViele Grüße\n${rng.pick(SENDERS)}`];
  },
  // 6 road trip with breakdown and desert
  (rng) => {
    const [c1, c2] = rng.pick([['Spanien', 'Marokko'], ['Italien', 'Tunesien'], ['Griechenland', 'Ägypten']]);
    return [`${greet(rng)},\nwir sind mit dem Auto `, S(rng, 'sueden', 'W', 'fahren'), ' gefahren. ', S(rng, 'autobahn', 'D', 'eine Panne haben'),
      ' hatten wir leider eine Panne, aber zum Glück war eine Werkstatt in der Nähe. Jetzt sind wir schon drei Tage ', S(rng, 'country', 'D', 'sein', c1),
      '. Morgen fliegen wir ', S(rng, 'country', 'W', 'fliegen', c2), ' und fahren dann mit einem Jeep ', S(rng, 'wueste', 'W', 'fahren'),
      '. Wir übernachten zwei Nächte in einem Zelt mitten ', S(rng, 'wueste', 'D', 'übernachten'), `!\nLiebe Grüße\n${rng.pick(SENDERS)}`];
  },
  // 7 weekend dialogue (local places)
  (rng) => {
    const day = rng.pick(['Samstag', 'Freitag']);
    return [`■ Was machst du am Wochenende?\n▲ Am ${day} gehe ich mit Freunden `, S(rng, 'disco', 'W', 'gehen'), '. Und am Sonntag möchte ich ',
      S(rng, 'wald', 'W', 'gehen'), ' gehen – oder ', S(rng, rng.pick(['see', 'strand', 'fluss']), 'W', 'gehen'), ', wenn das Wetter schön ist.\n■ Toll! Ich muss leider ',
      S(rng, 'stadt', 'W', 'fahren'), ' fahren und Geschenke kaufen. Danach bin ich mit meinem Hund ', S(rng, 'park', 'D', 'sein'), '.'];
  },
];

// ---------------------------------------------------------------------------
export default {
  id: 'wo-wohin',
  unit: 'L17',
  title: 'Wo? / Wohin? (in, an, auf, nach)',
  short: 'Hareket/yön (Wohin?) → Akkusativ: ans Meer, in die Berge, nach Berlin. Konum (Wo?) → Dativ: am Meer, in den Bergen, in Berlin.',
  explanation: `
<p><b>an, auf, in</b> iki yönlü (Wechsel-) edatlardır. Fiile bak:</p>
<ul>
<li>Hareket / yön (fahren, fliegen, gehen, reisen, steigen) → soru <b>Wohin?</b> → <b>Akkusativ</b></li>
<li>Konum (sein, wohnen, liegen, zelten, übernachten, Urlaub machen, <b>ankommen</b>, besuchen) → soru <b>Wo?</b> → <b>Dativ</b></li>
</ul>
<table class="tbl"><tr><th></th><th>Wohin? (+ Akk.)</th><th>Wo? (+ Dat.)</th></tr>
<tr><td>Su kenarı → <b>an</b></td><td>ans Meer, an den See, an die Küste, an den Strand, an den Fluss</td><td>am Meer, am See, an der Küste, am Strand, am Fluss</td></tr>
<tr><td>Ada, kırsal, dağın üstü, açık alan, yol → <b>auf</b></td><td>auf eine Insel, aufs Land, auf den Berg, auf den Campingplatz, auf die Autobahn</td><td>auf einer Insel, auf dem Land, auf dem Berg, auf dem Campingplatz, auf der Autobahn</td></tr>
<tr><td>Bölge, yön, bina, şehir içi → <b>in</b></td><td>in die Berge, ins Gebirge, in den Wald, in die Wüste, in den Süden, in die Stadt, in die Disco</td><td>in den Bergen, im Gebirge, im Wald, in der Wüste, im Süden, in der Stadt, in der Disco</td></tr>
<tr><td>Artikelsiz şehir/ülke</td><td><b>nach</b> Berlin, nach Rumänien</td><td><b>in</b> Berlin, in Rumänien</td></tr>
<tr><td>Artikelli ülke</td><td><b>in die</b> Schweiz, in die Türkei, in die USA</td><td><b>in der</b> Schweiz, in der Türkei, in den USA</td></tr></table>
<p><b>Kısaltmalar:</b> an das = <b>ans</b>, an dem = <b>am</b>, in das = <b>ins</b>, in dem = <b>im</b>, auf das = <b>aufs</b>.</p>
<p class="ex">Wir fahren ans Meer. – Wir sind am Meer.<br>Ich möchte ins Gebirge fahren. – Wir wandern im Gebirge.<br>Wir fliegen in die Türkei. – Wir machen Urlaub in der Türkei.<br>Ich fahre nach Wien. – Ich besuche eine Freundin in Wien.</p>
<p><b>Senin tipik hataların:</b> <s>in die Bergen</s> → in den Bergen · <s>in die Küste</s> → an die Küste · <s>ins Gebirge</s> (Wo?) → im Gebirge ·
<s>an die Disco</s> → in die Disco · <s>in der Autobahn</s> → auf der Autobahn · <s>in die Süden</s> → in den Süden (der Süden!) ·
<s>an den Fluss</s> (Wo?) → am Fluss · <s>nach New York</s> (besuchen) → in New York.</p>
<p><b>Dikkat:</b> <i>in den</i> iki anlama gelebilir: maskulin Akkusativ (<i>in den Süden</i> → Wohin?) veya Dativ Plural (<i>in den Bergen, in den USA</i> → Wo?).</p>`,
  generators: [
    {
      id: 'gap', label: 'Boşluk: edat + artikel', weight: 3,
      make(rng) {
        const segments = [];
        const its = [];
        if (rng.chance(0.25)) {
          // Kettenübung-style mini dialogues: Wo? → Wohin?
          const used = new Set();
          const shapes = rng.sample(['urlaub', 'wohnen', 'gerade'], 2);
          for (const sh of shapes) {
            if (sh === 'urlaub') {
              const a = item(rng, { t: 'D', focus: false, filter: (p) => p.D.includes('waren') && !used.has(p.id) }); used.add(a.p.id);
              const b = item(rng, { t: 'W', focus: false, filter: (p) => p.W.includes('fahren') && !used.has(p.id) }); used.add(b.p.id);
              a.v = 'sein (war)';
              const bv = movVerb(rng, b.p); b.v = bv;
              segments.push('■ Wo wart ihr letzten Sommer?\n▲ Wir waren ', { gap: true, answers: a.answers }, ` ${a.f.rest}.\n■ Und wohin ${CJ[bv][4]} ihr dieses Jahr?\n▲ Dieses Jahr ${CJ[bv][3]} wir `, { gap: true, answers: b.answers }, ` ${b.f.rest}.\n`);
              its.push(a, b);
            } else if (sh === 'wohnen') {
              const a = item(rng, { t: 'D', focus: false, filter: (p) => p.D.includes('wohnen') && !used.has(p.id) }); used.add(a.p.id);
              const b = item(rng, { t: 'W', focus: false, filter: (p) => p.D.includes('wohnen') && !used.has(p.id) }); used.add(b.p.id);
              a.v = 'wohnen'; b.v = 'ziehen (taşınmak)';
              const who = rng.pick([['dein Bruder', 'Er'], ['deine Schwester', 'Sie']]);
              segments.push(`■ Wo wohnt ${who[0]} jetzt?\n▲ ${who[1]} wohnt jetzt `, { gap: true, answers: a.answers }, ` ${a.f.rest}.\n■ Und wohin zieht ${who[1].toLowerCase()} nächstes Jahr?\n▲ Nächstes Jahr zieht ${who[1].toLowerCase()} `, { gap: true, answers: b.answers }, ` ${b.f.rest}.\n`);
              its.push(a, b);
            } else {
              const a = item(rng, { t: 'D', focus: false, filter: (p) => p.D.includes('waren') && p.cat !== 'dir' && !used.has(p.id) }); used.add(a.p.id);
              const b = item(rng, { t: 'W', focus: false, filter: (p) => p.W.includes('fahren') && !used.has(p.id) }); used.add(b.p.id);
              a.v = 'sein'; const bv = movVerb(rng, b.p); b.v = bv;
              segments.push('■ Wo seid ihr gerade?\n▲ Wir sind gerade ', { gap: true, answers: a.answers }, ` ${a.f.rest}.\n■ Und wohin ${CJ[bv][4]} ihr morgen?\n▲ Morgen ${CJ[bv][3]} wir `, { gap: true, answers: b.answers }, ` ${b.f.rest}.\n`);
              its.push(a, b);
            }
          }
        } else {
          const used = new Set();
          for (let k = 0; k < 5; k++) {
            const it = item(rng, { exclude: used });
            used.add(it.p.id);
            its.push(it);
            const answers = it.pre ? it.answers : [cap(it.answers[0]), ...it.answers];
            segments.push(`${String.fromCharCode(97 + k)}) ${it.pre}`, { gap: true, answers }, ` ${it.f.rest}${it.post}\n`);
          }
        }
        return {
          kind: 'gaps', instruction: 'Ergänzen Sie die Präpositionen und die Artikel, wo nötig.', segments,
          explain: its.map(shortWhy).join('<br>'),
        };
      },
    },
    {
      id: 'mc', label: 'Seçmeli: Wohin? oder Wo?', weight: 3,
      make(rng) {
        const it = item(rng);
        const right = full(it.f);
        const w = wrongPhrases(it.p, it.c);
        const pool = [w.swap, w.gender, w.wp, w.extra].filter(Boolean).filter((x) => x !== right);
        // always keep the case swap (Wohin/Wo is the point), add 1–2 more
        const rest = rng.shuffle(pool.slice(1)).slice(0, rng.chance(0.5) ? 2 : 1);
        let choices = [...new Set([right, pool[0], ...rest])];
        const start = !it.pre;
        if (start) choices = choices.map(cap);
        choices = rng.shuffle(choices);
        const stem = `${it.pre}___${it.post}`;
        return {
          kind: 'mc', instruction: 'Was ist richtig? Kreuzen Sie an.', stem,
          choices, answer: choices.indexOf(start ? cap(right) : right), explain: why(it),
        };
      },
    },
    {
      id: 'sort', label: 'Wohin? / Wo? sınıflandır', weight: 2,
      make(rng) {
        const variantB = rng.chance(0.4);
        const used = new Set(), phr = new Set();
        const rows = [];
        const n = variantB ? 5 : 6;
        const traps = rng.shuffle([['berge', 'D'], ['sueden', 'W'], ['usa', 'D'], ['norden', 'W'], ['wald', 'W'], ['see', 'W'], ['strand', 'W'], ['fluss', 'W'], ['land', 'W'], ['gebirge', 'D']]);
        const want = variantB ? null : rng.shuffle(['W', 'W', 'W', 'D', 'D', 'D']);
        let guard = 0;
        while (rows.length < n && guard++ < 500) {
          let base, t;
          if (rows.length < 2) [base, t] = [BY[traps[rows.length][0]], traps[rows.length][1]];
          else { base = rng.pick(PLACES); t = rng.pick(['W', 'D']); }
          if (variantB && base.cat === 'nach') continue;
          if (used.has(base.id)) continue;
          const p = inst(rng, base);
          const c = caseOf(t);
          const s = full(phrase(p, c));
          if (phr.has(s)) continue;
          used.add(base.id); phr.add(s);
          rows.push({ p, t, c, f: phrase(p, c), s });
        }
        if (!variantB) {
          // force the 3/3 split by flipping cases where needed
          rows.forEach((r, i) => { if (r.t !== want[i]) { r.t = want[i]; r.c = caseOf(r.t); r.f = phrase(r.p, r.c); r.s = full(r.f); } });
        }
        const order = rng.shuffle(rows);
        const reason = (r) => {
          if (r.p.cat === 'nach') return r.t === 'W' ? 'nach → yön' : 'in + artikelsiz yer → konum';
          const un = `${r.p.prep} ${det(r.p.art ?? 'def', r.p.g, r.c)}`;
          if (r.f.gap !== un) return `${r.f.gap} = ${un}`;
          if (r.p.g === 'pl') return r.c === 'dat' ? 'Dativ Plural' : 'Akkusativ Plural';
          return `${det('def', r.p.g, 'nom')} ${r.p.noun} → ${un.split(' ')[1]}`;
        };
        const listW = order.filter((r) => r.t === 'W').map((r) => `<i>${r.s}</i> (${reason(r)})`).join(', ');
        const listD = order.filter((r) => r.t === 'D').map((r) => `<i>${r.s}</i> (${reason(r)})`).join(', ');
        const explain = `Akkusativ (Wohin?): ${listW || '–'}.<br>Dativ (Wo?): ${listD || '–'}.`;
        if (!variantB) {
          return {
            kind: 'match', instruction: 'Wohin? oder Wo? Ordnen Sie zu.',
            left: order.map((r) => r.s), right: ['Wohin? (+ Akkusativ)', 'Wo? (+ Dativ)'],
            pairs: order.map((r) => (r.t === 'W' ? 0 : 1)), explain,
          };
        }
        const right = ['an + Akkusativ', 'an + Dativ', 'auf + Akkusativ', 'auf + Dativ', 'in + Akkusativ', 'in + Dativ'];
        const P_IDX = { an: 0, auf: 2, in: 4 };
        return {
          kind: 'match', instruction: 'Welche Präposition, welcher Kasus? Ordnen Sie zu.',
          left: order.map((r) => r.s), right,
          pairs: order.map((r) => P_IDX[r.p.prep] + (r.c === 'dat' ? 1 : 0)), explain,
        };
      },
    },
    {
      id: 'text', label: 'Kartpostal / e-posta (kelime kutusu)', weight: 3,
      make(rng) {
        const parts = rng.pick(BULK)(rng);
        const segments = [];
        const its = [];
        let buf = '';
        for (let k = 0; k < parts.length; k++) {
          const x = parts[k];
          if (typeof x === 'string') { buf += x; continue; }
          const c = caseOf(x.t);
          const f = phrase(x.p, c);
          const it = { p: x.p, t: x.t, c, f, v: x.v, answers: answersFor(x.p, c) };
          its.push(it);
          segments.push(buf);
          segments.push({ gap: true, answers: it.answers });
          buf = ` ${f.rest}`;
        }
        segments.push(buf);
        const all = new Set(its.flatMap((it) => it.answers.map((a) => a.toLowerCase())));
        const cands = [...new Set(its.flatMap((it) => {
          const w = wrongPhrases(it.p, it.c);
          const other = it.c === 'akk' ? 'dat' : 'akk';
          const out = [phrase(it.p, other).gap];
          if (it.p.wp) out.push(phrase(it.p, it.c, it.p.art ?? 'def', it.p.g, it.p.wp).gap);
          if (it.p.cat === 'countryArt') out.push('nach');
          return w ? out : [];
        }))].filter((d) => !all.has(d.toLowerCase()));
        const box = rng.shuffle([...its.map((it) => it.answers[0]), ...rng.sample(cands, Math.min(cands.length, rng.chance(0.5) ? 2 : 1))]);
        return {
          kind: 'gaps', instruction: 'Ergänzen Sie die Präpositionen und Artikel aus dem Kasten. Zwei Wörter passen nicht.'.replace('Zwei Wörter passen nicht.', box.length - its.length === 1 ? 'Ein Wort passt nicht.' : 'Zwei Wörter passen nicht.'),
          segments: segments.filter((s) => s !== ''), box, explain: its.map(shortWhy).join('<br>'),
        };
      },
    },
    {
      id: 'inauf', label: 'in, auf oder an?', weight: 2,
      make(rng) {
        const OK = new Set(['insel', 'camping', 'berg', 'autobahn', 'land', 'kueste', 'gebirge', 'wald', 'wueste', 'sueden', 'norden', 'stadt', 'park', 'disco', 'hotel', 'schweiz', 'tuerkei']);
        let it;
        do it = item(rng, { filter: (p) => OK.has(p.id) }); while (it.p.id === 'land' && it.t === 'D');
        const p = it.p;
        const preps = ['in', 'auf'];
        if (p.prep === 'an' || p.anBad) preps.push('an');
        const choices = rng.shuffle(preps.map((q) => phrase(p, it.c, p.art ?? 'def', p.g, q).gap)).map((x) => (it.pre ? x : cap(x)));
        const right = it.pre ? it.f.gap : cap(it.f.gap);
        return {
          kind: 'mc', instruction: 'In, auf oder an? Was ist richtig? Kreuzen Sie an.',
          stem: `${it.pre}___ ${it.f.rest}${it.post}`, choices, answer: choices.indexOf(right), explain: why(it),
        };
      },
    },
  ],
};
