// L19 — Lokale Präpositionen: Woher? / Wo? / Wohin? mit Orten, Aktivitäten und Personen
import { det, contract, np, cap } from '../lib/de.js';

// ---------------------------------------------------------------------------
// Data. cat: 'ort' (aus/in/in+Akk) · 'auf' / 'an' (von/auf, an) · 'akt' (von/bei/zu) · 'pers' (von/bei/zu)
// alt: further prepositions that are also grammatical for a direction (accepted in gaps, never used as distractors).
const ort = (sg, g, alt = {}) => ({ sg, g, cat: 'ort', alt: { wohin: ['zu'], woher: ['von'], ...alt } });
const auf = (sg, g, alt = {}) => ({ sg, g, cat: 'auf', alt: { wohin: ['zu'], ...alt } });
const an = (sg, g) => ({ sg, g, cat: 'an', alt: { wohin: ['zu'] } });
const akt = (sg, g, alt = {}) => ({ sg, g, cat: 'akt', alt });
const EVENT = { wohin: ['auf', 'in'], wo: ['auf', 'in'], woher: ['aus'] };

const PLACES = [
  ort('Kino', 'n'), ort('Theater', 'n'), ort('Café', 'n'), ort('Museum', 'n'), ort('Schwimmbad', 'n'), ort('Restaurant', 'n'),
  ort('Büro', 'n'), ort('Krankenhaus', 'n'), ort('Kaufhaus', 'n'), ort('Fitnessstudio', 'n'), ort('Puppentheater', 'n'),
  ort('Supermarkt', 'm'), ort('Club', 'm'), ort('Zirkus', 'm'), ort('Park', 'm'), ort('Konferenzraum', 'm'),
  ort('Oper', 'f'), ort('Bäckerei', 'f'), ort('Bibliothek', 'f'), ort('Werkstatt', 'f'), ort('Kneipe', 'f'), ort('Buchhandlung', 'f'), ort('Schule', 'f'), ort('Bar', 'f'),
];
const OPEN_PLACES = [
  auf('Party', 'f', { wo: ['bei'] }), auf('Hochzeit', 'f', { wo: ['bei'] }), auf('Flohmarkt', 'm'), auf('Markt', 'm'), auf('Spielplatz', 'm'),
  an('See', 'm'), an('Strand', 'm'),
];
const ACTIVITIES = [
  akt('Sport', 'm'), akt('Schwimmen', 'n'), akt('Joggen', 'n'), akt('Einkaufen', 'n'), akt('Essen', 'n'), akt('Tanzen', 'n'), akt('Tennis', 'n'), akt('Fußball', 'm'), akt('Yoga', 'n'),
  akt('Training', 'n', EVENT), akt('Arbeit', 'f', { wohin: ['auf', 'in'], wo: ['auf', 'in'], woher: ['aus'] }),
  akt('Lesung', 'f', EVENT), akt('Vernissage', 'f', EVENT), akt('Poetry Slam', 'm', EVENT), akt('Vortrag', 'm', EVENT), akt('Stadtführung', 'f', { wo: ['auf', 'in'], wohin: ['auf', 'in'] }), akt('Fotoworkshop', 'm', EVENT),
];
const PEOPLE = [
  { sg: 'Arzt', g: 'm' }, { sg: 'Zahnarzt', g: 'm' }, { sg: 'Friseur', g: 'm' }, { sg: 'Chefin', g: 'f' }, { sg: 'Ärztin', g: 'f' }, { sg: 'Sekretärin', g: 'f' }, { sg: 'Nachbarin', g: 'f' },
  { sg: 'Anne', name: true }, { sg: 'Jana', name: true }, { sg: 'Timo', name: true }, { sg: 'Michael', name: true }, { sg: 'Tante Thea', name: true }, { sg: 'Familie Berger', name: true },
  { sg: 'Freundin', g: 'f', poss: true }, { sg: 'Tante', g: 'f', poss: true }, { sg: 'Cousin', g: 'm', poss: true }, { sg: 'Onkel', g: 'm', poss: true }, { sg: 'Großeltern', pl: 'Großeltern', g: 'pl', poss: true },
].map((x) => ({ ...x, cat: 'pers', alt: {} }));
const ALL = [...PLACES, ...OPEN_PLACES, ...ACTIVITIES, ...PEOPLE];
const pickItem = (rng) => rng.pick(rng.weighted([{ l: PLACES, weight: 5 }, { l: OPEN_PLACES, weight: 2 }, { l: ACTIVITIES, weight: 4 }, { l: PEOPLE, weight: 4 }]).l);

const DIRS = ['woher', 'wo', 'wohin'];
const PREP = {
  ort: { woher: 'aus', wo: 'in', wohin: 'in' },
  auf: { woher: 'von', wo: 'auf', wohin: 'auf' },
  an: { woher: 'von', wo: 'an', wohin: 'an' },
  akt: { woher: 'von', wo: 'bei', wohin: 'zu' },
  pers: { woher: 'von', wo: 'bei', wohin: 'zu' },
};
const TWO_WAY = ['in', 'auf', 'an'];
const caseOf = (prep, dir) => (dir === 'wohin' && TWO_WAY.includes(prep) ? 'akk' : 'dat');

/** Forms that fit in front of the noun: [short form, long form]. Names and possessives take the bare preposition. */
function prepForms(it, prep, dir) {
  if (it.name || it.poss) return [prep];
  const full = `${prep} ${det('def', it.g, caseOf(prep, dir))}`;
  return [...new Set([contract(...full.split(' ')), full])];
}
/** All accepted forms, the textbook form first. */
const forms = (it, dir) => [PREP[it.cat][dir], ...(it.alt[dir] ?? [])].flatMap((p) => prepForms(it, p, dir));
/** Text after the gap: "Kino", "Anne", "seiner Freundin". */
const noun = (it, poss = 'mein') => (it.poss ? np(it, poss, 'dat') : it.sg);
const phrase = (it, dir, poss) => `${forms(it, dir)[0]} ${noun(it, poss)}`;

const ART = { m: 'der', f: 'die', n: 'das', pl: 'die' };
const DIR_LABEL = { woher: 'Woher?', wo: 'Wo?', wohin: 'Wohin?' };
const CAT_LABEL = { ort: 'mekân', auf: '<i>auf</i> ile kullanılan yer/etkinlik', an: 'su kenarı', akt: 'aktivite/etkinlik', pers: 'kişi' };
function why(it, dir, poss) {
  const prep = PREP[it.cat][dir];
  const c = caseOf(prep, dir);
  const f = prepForms(it, prep, dir);
  const what = it.name ? `<i>${it.sg}</i> (kişi adı, artikelsiz)` : it.poss ? `<i>${noun(it, poss)}</i> (kişi, Dativ)` : `<i>${ART[it.g]} ${it.sg}</i> (${CAT_LABEL[it.cat]})`;
  const rule = it.name || it.poss ? `<b>${prep}</b>` : `${prep} + ${c === 'akk' ? 'Akkusativ' : 'Dativ'}: ${f.length > 1 ? `${f[1]} = <b>${f[0]}</b>` : `<b>${f[0]}</b>`}`;
  let s = `${DIR_LABEL[dir]} + ${what} → ${rule}.`;
  if (it.alt[dir]?.length && ['ort', 'auf', 'an'].includes(it.cat)) {
    const a = prepForms(it, it.alt[dir][0], dir)[0];
    s += ` (<i>${a} ${it.sg}</i> da mümkün; kitaptaki biçim: <i>${f[0]} ${it.sg}</i>.)`;
  }
  return s;
}

// ---------------------------------------------------------------------------
// Sentence frames. The direction is always unmistakable (gehen / sein, treffen / Woher …?, nach Hause kommen).
const SUBJ = [
  { de: 'ich', i: 0, poss: 'mein', pron: 'ich' }, { de: 'wir', i: 3, poss: 'unser', pron: 'wir' },
  { de: 'Paul', i: 2, poss: 'sein', pron: 'er' }, { de: 'Marie', i: 2, poss: 'ihr', pron: 'sie' },
  { de: 'mein Bruder', i: 2, poss: 'sein', pron: 'er' }, { de: 'meine Kollegin', i: 2, poss: 'ihr', pron: 'sie' }, { de: 'Herr Wagner', i: 2, poss: 'sein', pron: 'er' },
];
const DU = { poss: 'dein' };
const CJ = {
  gehen: { 0: 'gehe', 2: 'geht', 3: 'gehen' }, sein: { 0: 'bin', 2: 'ist', 3: 'sind' }, war: { 0: 'war', 2: 'war', 3: 'waren' },
  kommen: { 0: 'komme', 2: 'kommt', 3: 'kommen' }, moechten: { 0: 'möchte', 2: 'möchte', 3: 'möchten' }, muessen: { 0: 'muss', 2: 'muss', 3: 'müssen' }, haben: { 0: 'habe', 2: 'hat', 3: 'haben' },
};
const FUTURE = ['heute', 'morgen', 'am Freitag', 'am Donnerstag', 'nächste Woche'];
const PAST = ['gestern', 'am Freitag', 'letzte Woche', 'heute Morgen', 'am Dienstag'];
const TREFF = ['Timo', 'Jana', 'Frau Koch', 'unseren Lehrer', 'meine Nachbarin'];

const F = {
  wohin: [
    (rng, s) => ({ pre: `${cap(rng.pick(FUTURE))} ${CJ.gehen[s.i]} ${s.de} `, post: '.' }),
    (rng, s) => ({ pre: `${cap(s.de)} ${CJ.moechten[s.i]} ${rng.pick(FUTURE)} `, post: ' gehen.' }),
    (rng, s) => ({ pre: `${cap(s.de)} ${CJ.sein[s.i]} ${rng.pick(PAST)} `, post: ' gegangen.' }),
    (rng) => ({ pre: `Gehst du ${rng.pick(FUTURE)} `, post: '?', s: DU }),
    (rng, s) => ({ pre: `Tut mir leid, ${s.pron} ${CJ.muessen[s.i]} jetzt `, post: ' gehen.' }),
  ],
  wo: [
    (rng, s) => ({ pre: `${cap(rng.pick(PAST))} ${CJ.war[s.i]} ${s.de} `, post: '.' }),
    (rng, s) => ({ pre: `${cap(s.de)} ${CJ.sein[s.i]} gerade `, post: '.' }),
    (rng) => ({ pre: `Warst du ${rng.pick(PAST)} `, post: '?', s: DU }),
    (rng, s) => ({ pre: `${cap(s.de)} ${CJ.war[s.i]} ${rng.pick(['lange nicht mehr', 'noch nie', 'erst letzte Woche'])} `, post: '.' }),
    (rng) => ({ pre: `Ich habe ${rng.pick(PAST)} ${rng.pick(TREFF)} `, post: ' getroffen.', s: SUBJ[0] }),
  ],
  woher: [
    (rng) => ({ pre: `■ Woher kommst du ${rng.pick(['denn', 'jetzt', 'gerade', 'denn so spät'])}?\n▲ Ich komme gerade `, post: '.', s: SUBJ[0] }),
    (rng, s) => ({ pre: `${cap(s.de)} ${CJ.sein[s.i]} ${rng.pick(['gestern', 'am Freitag', 'am Dienstag'])} erst um ${rng.pick(['fünf', 'sechs', 'sieben'])} Uhr `, post: ' nach Hause gekommen.' }),
    (rng) => ({ pre: `Wann kommst du ${rng.pick(['heute', 'morgen', 'am Freitag'])} `, post: ' nach Hause?', s: DU }),
    (rng, s) => ({ pre: `${cap(s.de)} ${CJ.kommen[s.i]} heute müde `, post: ' nach Hause.' }),
  ],
};
// "noch nie bei Anne", "treffen bei der Arbeit" etc. are fine; these combinations are not:
function badFrame(it, dir, text) {
  if (dir === 'wo' && it.cat === 'pers' && text.includes('getroffen')) return true;
  if (/noch nie|lange nicht mehr/.test(text) && ['Arbeit', 'Büro', 'Supermarkt', 'Schule', 'Einkaufen', 'Essen'].includes(it.sg)) return true;
  if (/Herr Wagner|Kollegin/.test(text) && ['Spielplatz', 'Schule', 'Puppentheater'].includes(it.sg)) return true;
  if (/nächste Woche|letzte Woche/.test(text) && ['Einkaufen', 'Essen', 'Bäckerei', 'Arbeit', 'Supermarkt', 'Büro'].includes(it.sg)) return true;
  if (text.includes('heute Morgen') && ['Kneipe', 'Club', 'Bar', 'Oper', 'Party', 'Lesung', 'Poetry Slam', 'Vernissage', 'Tanzen', 'Theater'].includes(it.sg)) return true;
  if (it.sg === 'Konferenzraum' && /nach Hause|heute|morgen|Freitag|Donnerstag|Dienstag|Woche|noch nie|lange/.test(text)) return true;
  if (['Sekretärin', 'Chefin'].includes(it.sg) && text.includes('nach Hause')) return true;
  return false;
}
function build(rng, it, dir) {
  for (let k = 0; k < 40; k++) {
    const s0 = rng.pick(SUBJ);
    const f = rng.pick(F[dir])(rng, s0);
    if (badFrame(it, dir, f.pre + f.post)) continue;
    const s = f.s ?? s0;
    return { it, dir, poss: s.poss, pre: f.pre, post: ` ${noun(it, s.poss)}${f.post}` };
  }
  return build(rng, rng.pick(PLACES), dir);
}

// ---------------------------------------------------------------------------
// MC distractors: the forms of the other two directions plus a wrong preposition/article.
function distractors(rng, it, dir) {
  const ok = new Set(forms(it, dir));
  const cand = DIRS.filter((d) => d !== dir).map((d) => forms(it, d)[0]);
  if (it.name || it.poss) cand.push('nach');
  else if (it.cat === 'akt') cand.push({ woher: ['vom', 'von der'], wo: ['beim', 'bei der'], wohin: ['zum', 'zur'] }[dir][it.g === 'f' ? 0 : 1]);
  else if (it.cat === 'pers') cand.push({ woher: 'aus dem', wo: 'im', wohin: 'in den' }[dir].replace(/^(aus dem|im|in den)$/, (m) => (it.g === 'f' ? { 'aus dem': 'aus der', im: 'in der', 'in den': 'in die' }[m] : m)));
  else cand.push(dir === 'wohin' ? prepForms(it, 'bei', 'wo')[0] : dir === 'wo' ? prepForms(it, 'zu', 'wohin')[0] : prepForms(it, 'zu', 'wohin')[0]);
  const out = [...new Set(cand)].filter((x) => !ok.has(x));
  return out.slice(0, 3);
}

const lines = (parts) => { // [{pre, answers, post}] -> segments with a), b) …
  const seg = [];
  parts.forEach((p, i) => { seg.push(`${i ? '\n' : ''}${'abcdef'[i]}) ${p.pre}`, { gap: true, answers: p.answers }, p.post); });
  return seg;
};
/** Merge neighbouring strings of a segment list. */
const mergeSeg = (seg) => seg.reduce((a, s) => { if (typeof s === 'string' && typeof a.at(-1) === 'string') a[a.length - 1] += s; else a.push(s); return a; }, []);

// ---------------------------------------------------------------------------
// Hand-written mini dialogues. {richtig|auch richtig}
const DIALOGS = [
  { t: '■ Hallo Pia! Kommst du gerade {vom|von dem} Schwimmen?\n▲ Nein, ich war {beim|bei dem} Friseur. Gefällt dir meine neue Frisur?', e: '<i>Kommst du …?</i> Woher? + aktivite → <b>vom</b>; <i>war</i> → Wo? + kişi (der Friseur) → <b>beim</b>.' },
  { t: '■ Wo ist denn Ben?\n▲ Er ist noch {in der} Schule. Danach geht er {zum|zu dem} Fußball.', e: 'Wo? + mekân (die Schule) → <b>in der</b>; Wohin? + aktivite → <b>zum</b>.' },
  { t: '■ Sollen wir heute Abend {ins|in das} Kino gehen?\n▲ Ach nein, {im|in dem} Kino waren wir doch erst gestern.\n■ Dann lass uns {zu} Lena gehen. Sie macht Pizza.', e: 'Wohin? das Kino → Akkusativ <b>ins</b>; <i>waren</i> → Wo? → <b>im</b>; Wohin? + kişi adı → <b>zu</b>.' },
  { t: '■ Warum bist du so müde?\n▲ Ich war bis zwei Uhr {auf der|bei der} Party von Tom. Und um acht musste ich schon {zur|zu der|in die|auf die} Arbeit.', e: 'Wo? + die Party → <b>auf der</b>; Wohin? + die Arbeit (aktivite) → zu der = <b>zur</b>.' },
  { t: '■ Wohin gehst du mit der großen Tasche?\n▲ {Zum|Zu dem|Ins|In das} Training. Und am Abend bin ich {bei} Timo.', e: 'Wohin? + aktivite → <b>zum</b>; <i>bin</i> → Wo? + kişi adı → <b>bei</b>.' },
  { t: '■ Hast du heute Brot gekauft?\n▲ Ja, ich komme gerade {aus der|von der} Bäckerei. Und {im|in dem} Supermarkt war ich auch schon.', e: 'Woher? + mekân (die Bäckerei) → <b>aus der</b>; <i>war</i> → Wo? (der Supermarkt) → <b>im</b>.' },
  { t: '■ Du hast Fieber. Warst du schon {beim|bei dem} Arzt?\n▲ Nein, ich gehe erst morgen {zum|zu dem} Arzt.', e: 'Aynı kişi, iki soru: <i>warst</i> → Wo? → <b>beim</b>; <i>gehe</i> → Wohin? → <b>zum</b>.' },
  { t: '■ Wie war es denn {in der} Oper?\n▲ Ausgezeichnet! Danach sind wir noch {in eine|in die} Bar gegangen.\n■ Und wann bist du {nach} Hause gekommen?', e: 'Wo? die Oper → <b>in der</b>; Wohin? eine Bar → Akkusativ <b>in eine</b>; eve doğru: <b>nach</b> Hause.', hint: 'eine Bar' },
  { t: '■ Mama, dürfen wir {in den|zum|zu dem} Zirkus gehen? Da gibt es Clowns!\n▲ Am Samstag sind wir doch {bei} Oma. Aber am Sonntag habe ich Zeit.', e: 'Wohin? der Zirkus → Akkusativ <b>in den</b>; Wo? + kişi → <b>bei</b> Oma.' },
  { t: '■ Woher hast du denn die schöne Lampe?\n▲ {Vom|Von dem} Flohmarkt.\n■ Ach, {auf dem} Flohmarkt war ich schon lange nicht mehr.', e: '<i>auf</i> ile kullanılan yerlerde Woher? → <b>vom</b>; Wo? → <b>auf dem</b>.' },
  { t: '■ Kommt Frau Seidel heute noch {ins|in das} Büro?\n▲ Nein, sie ist {beim|bei dem} Zahnarzt.', e: '<i>ins Büro kommen</i>: Wohin? → <b>ins</b>; <i>ist</i> → Wo? + kişi → <b>beim</b>.' },
  { t: '■ Was hast du am Wochenende gemacht?\n▲ Am Samstag war ich mit Eva {im|in dem} Museum und am Sonntag waren wir {bei} ihren Eltern.', e: 'Wo? das Museum → <b>im</b>; Wo? + kişi (ihre Eltern) → <b>bei</b> + Dativ.' },
  { t: '■ Lass uns heute Abend {zum|zu dem|auf den} Poetry Slam gehen!\n▲ Ich weiß nicht. Ich komme gerade erst {von der|aus der} Arbeit und bin müde.', e: 'Wohin? + etkinlik → <b>zum</b>; Woher? + die Arbeit → <b>von der</b>.' },
  { t: '■ Wo sind denn die Kinder?\n▲ {Auf dem} Spielplatz. Danach gehen sie noch {zu} ihrer Tante.', e: 'Wo? der Spielplatz → <b>auf dem</b>; Wohin? + kişi → <b>zu</b> + Dativ (ihrer Tante).' },
  { t: '■ Warst du heute schon {in der} Bibliothek?\n▲ Ja, ich komme gerade {aus der|von der} Bibliothek. Dort ist es so schön ruhig!', e: 'Aynı mekân, iki soru: Wo? → <b>in der</b>; Woher? → <b>aus der</b> (ikisi de Dativ).' },
  { t: '■ Gehst du mit {zum|zu dem} Essen?\n▲ Nein danke, ich war gerade {beim|bei dem} Essen.', e: 'Aktivite: Wohin? → <b>zum</b>; Wo? → <b>beim</b>.' },
  { t: '■ Dein Auto ist ja wieder da!\n▲ Ja, ich habe es gerade {aus der|von der} Werkstatt geholt. Drei Tage war es {in der} Werkstatt.', e: '<i>holen</i> → Woher? → <b>aus der</b>; <i>war</i> → Wo? → <b>in der</b>.' },
  { t: '■ Woher kennst du eigentlich Sophie?\n▲ {Vom|Von dem} Yoga. Wir gehen jeden Montag zusammen {zum|zu dem} Yoga.', e: 'Woher? + aktivite → <b>vom</b>; Wohin? + aktivite → <b>zum</b>.' },
  { t: '■ Kommst du mit {an den|zum|zu dem} See? Es ist so heiß!\n▲ Nein, ich war gestern schon den ganzen Tag {am|an dem} See.', e: 'Su kenarı: Wohin? → an + Akkusativ <b>an den</b>; Wo? → an dem = <b>am</b>.' },
  { t: '■ Ist deine Schwester schon {zu} Hause?\n▲ Nein, sie sitzt noch mit Freunden {im|in dem} Café.', e: 'Evde: <b>zu</b> Hause (Wo?); Wo? das Café → <b>im</b>.' },
  { t: '■ Wo warst du so lange?\n▲ {Bei der|In der|Auf der} Lesung von Karin Vogt. Sie hat ein neues Gedicht vorgetragen.\n■ Schade, ich wollte auch {zu der|zur|in die|auf die} Lesung gehen.', e: 'Etkinlik: Wo? → <b>bei der</b>; Wohin? → zu der = <b>zur</b>.' },
  { t: '■ Fährst du am Sonntag {zu} deinen Großeltern?\n▲ Nein, ich war erst letztes Wochenende {bei} meinen Großeltern.', e: 'Kişi: Wohin? → <b>zu</b>; Wo? → <b>bei</b>. İkisi de Dativ (Plural: -en).' },
  { t: '■ Hast du Herrn Lang gesehen?\n▲ Ja, er ist gerade {aus dem} Konferenzraum gekommen und {zur|zu der} Chefin gegangen.', e: 'Woher? der Konferenzraum → <b>aus dem</b>; Wohin? + kişi (die Chefin) → zu der = <b>zur</b>.' },
  { t: '■ Was machen wir heute? {Ins|In das|Zum|Zu dem} Schwimmbad können wir nicht gehen, es regnet.\n▲ Dann gehen wir eben {ins|in das|zum|zu dem} Museum.', e: 'İkisi de mekân + Wohin? + das → in das = <b>ins</b>.' },
  { t: '■ Der Film ist zu Ende. Alle Leute kommen {aus dem} Kino.\n▲ Schau mal, da ist Nina! Sie war sicher auch {im|in dem} Kino.', e: 'Woher? das Kino → <b>aus dem</b> (kısaltma yok!); Wo? → <b>im</b>.' },
  { t: '■ Sind Sie Frau Peters? Kommen Sie bitte {zu} mir ins Zimmer.\n▲ Einen Moment, meine Tochter ist noch {bei} der Sekretärin.', e: 'Kişi: Wohin? → <b>zu</b> mir; Wo? → <b>bei</b> der Sekretärin.' },
].map((d) => {
  const seg = []; let last = 0;
  for (const m of d.t.matchAll(/\{([^}]+)\}/g)) { seg.push(d.t.slice(last, m.index), { gap: true, answers: m[1].split('|') }); last = m.index + m[0].length; }
  seg.push(d.t.slice(last));
  return { ...d, seg: seg.filter((x) => x !== '') };
});

// ---------------------------------------------------------------------------
// Wo / Woher / Wohin questions
const Q = {
  wohin: ['gehst du heute', 'möchtest du morgen gehen', 'geht ihr am Freitag', 'ist Paul gegangen', 'musst du jetzt gehen'],
  wo: ['warst du gestern', 'ist Marie gerade', 'habt ihr euch getroffen', 'warst du so lange', 'bist du jetzt'],
  woher: ['kommst du gerade', 'kommt Paul so spät', 'kommst du denn jetzt', 'kommt ihr denn gerade'],
};
const Q_EXTRA = [
  ['Woher', 'kennst du Sophie', 'Vom Tanzkurs.'], ['Woher', 'hast du die schönen Blumen', 'Von meiner Nachbarin.'], ['Woher', 'hast du die alte Uhr', 'Vom Flohmarkt.'],
  ['Woher', 'kennst du das Gedicht', 'Aus der Schule.'], ['Wo', 'findet die Lesung statt', 'In der Bibliothek.'], ['Wo', 'hast du deine Jacke vergessen', 'Bei Anne.'],
  ['Wo', 'treffen wir uns am Samstag', 'Vor dem Theater.'], ['Wo', 'hast du Karten gekauft', 'An der Kasse.'], ['Wohin', 'fährst du mit dem Rad', 'Zum Sport.'],
  ['Wohin', 'hast du die Karten gelegt', 'Auf den Tisch.'], ['Wohin', 'bringst du das Auto', 'In die Werkstatt.'], ['Wohin', 'gehen wir nach dem Konzert', 'Nach Hause.'],
];

const EXPLANATION = `
<p>Almancada yer sorusu <b>üç</b> tanedir: <b>Woher?</b> (nereden?), <b>Wo?</b> (nerede?), <b>Wohin?</b> (nereye?). Doğru edat iki şeye bağlıdır:
<b>1)</b> soru hangisi, <b>2)</b> kelime bir <b>mekân</b> mı, <b>aktivite</b> mi, yoksa <b>kişi</b> mi?</p>
<table class="tbl">
<tr><th></th><th>Woher? (kommen)</th><th>Wo? (sein)</th><th>Wohin? (gehen)</th></tr>
<tr><td><b>Orte</b> (mekân)</td><td><b>aus</b> + Dat.<br>aus dem Kino<br>aus der Oper</td><td><b>in</b> + Dat.<br>im Kino<br>in der Oper</td><td><b>in</b> + <u>Akk.</u><br>ins Kino<br>in die Oper<br>in den Club</td></tr>
<tr><td><b>Aktivitäten</b></td><td><b>von</b> + Dat.<br>vom Sport<br>von der Arbeit</td><td><b>bei</b> + Dat.<br>beim Sport<br>bei der Arbeit</td><td><b>zu</b> + Dat.<br>zum Sport<br>zur Arbeit</td></tr>
<tr><td><b>Personen</b> (kişi)</td><td><b>von</b> + Dat.<br>vom Arzt<br>von Jana</td><td><b>bei</b> + Dat.<br>beim Arzt<br>bei Jana</td><td><b>zu</b> + Dat.<br>zum Arzt<br>zu Jana</td></tr>
</table>
<p><b>Akkusativ yalnızca tek kutuda var:</b> mekân + Wohin? (<i>ins, in die, in den</i>). Diğer her yer Dativ.</p>
<p><b>Kısaltmalar</b></p>
<table class="tbl">
<tr><td>in dem = <b>im</b></td><td>in das = <b>ins</b></td><td>bei dem = <b>beim</b></td></tr>
<tr><td>von dem = <b>vom</b></td><td>zu dem = <b>zum</b></td><td>zu der = <b>zur</b></td></tr>
</table>
<p>Kısalmaz: <i>aus dem, aus der, von der, bei der, in der, in die, in den</i>.</p>
<p><b><i>auf</i> ve <i>an</i> ile kullanılan yerler:</b> Woher? sorusunda <b>von</b> alırlar.</p>
<table class="tbl">
<tr><th>Woher?</th><th>Wo?</th><th>Wohin?</th></tr>
<tr><td>von der Party</td><td>auf der Party</td><td>auf die Party</td></tr>
<tr><td>vom Flohmarkt</td><td>auf dem Flohmarkt</td><td>auf den Flohmarkt</td></tr>
<tr><td>vom See</td><td>am See</td><td>an den See</td></tr>
<tr><td>von zu Hause</td><td>zu Hause</td><td>nach Hause</td></tr>
</table>
<p><b>Örnekler</b></p>
<ul>
<li>Marie geht <b>ins</b> Theater. – Sie ist <b>im</b> Theater. – Sie kommt <b>aus dem</b> Theater.</li>
<li>Paul geht <b>zum</b> Training. – Er ist <b>beim</b> Training. – Er kommt <b>vom</b> Training.</li>
<li>Ich gehe <b>zu</b> Anne. – Ich bin <b>bei</b> Anne. – Ich komme <b>von</b> Anne.</li>
<li>Wir waren gestern <b>bei</b> unser<b>en</b> Großeltern.</li>
<li>Fiilden isim (das Schwimmen, das Einkaufen) her zaman aktivitedir: <b>zum</b> Einkaufen, <b>beim</b> Schwimmen.</li>
</ul>
<p><b>Sık yapılan hatalar</b></p>
<ul>
<li>✗ Ich gehe <s>im Kino</s>. → <b>ins Kino</b> (gehen = Wohin? → Akkusativ)</li>
<li>✗ Ich komme <s>vom</s> Anne. → <b>von Anne</b> (kişi adında artikel yok)</li>
<li>✗ Ich gehe <s>zu Arzt</s> / <s>in den Arzt</s>. → <b>zum Arzt</b></li>
<li>✗ Ich bin <s>zum Sport</s>. → <b>beim Sport</b> (sein = Wo?)</li>
<li>✗ Ich komme <s>aus dem Sport</s>. → <b>vom Sport</b> (aktivite)</li>
</ul>
<p><small><i>zum Kino gehen</i>, <i>vom Supermarkt kommen</i> da doğrudur (binaya doğru / o yönden); kitap mekânlarda <i>in / aus</i> ister, sınavda onu yaz.</small></p>`;

export default {
  id: 'woher-wo-wohin',
  unit: 'L19',
  title: 'Woher? – Wo? – Wohin?',
  short: 'aus/von · in/bei · in/zu: mekân, aktivite, kişi',
  explanation: EXPLANATION,
  generators: [
    {
      id: 'mc', label: 'Seçmeli', weight: 3,
      make(rng) {
        const it = pickItem(rng); const dir = rng.pick(DIRS);
        const b = build(rng, it, dir);
        const ans = forms(b.it, dir)[0];
        const choices = rng.shuffle([ans, ...distractors(rng, b.it, dir)]);
        return { kind: 'mc', instruction: 'Was ist richtig? Kreuzen Sie an.', stem: `${b.pre}___${b.post}`.replace(/\n/g, '<br>'), choices, answer: choices.indexOf(ans), explain: why(b.it, dir, b.poss) };
      },
    },
    {
      id: 'trio', label: 'Woher – wo – wohin', weight: 3,
      make(rng) {
        const it = pickItem(rng);
        const s = rng.pick(SUBJ);
        const S = cap(s.de); const P = cap(s.pron);
        const n = noun(it, s.poss);
        const t = rng.shuffle([
          { dir: 'wohin', pre: `${CJ.gehen[s.i]} `, post: ` ${n}.` },
          { dir: 'wo', pre: `${CJ.sein[s.i]} `, post: ` ${n}.` },
          { dir: 'woher', pre: `${CJ.kommen[s.i]} gerade `, post: ` ${n}.` },
        ]);
        const TAG = { wohin: '(Wohin?) ', wo: '(Wo?) ', woher: '(Woher?) ' };
        return {
          kind: 'gaps', instruction: 'Woher, wo oder wohin? Ergänzen Sie die Präposition und den Artikel, wo nötig.',
          segments: mergeSeg(lines(t.map((x, i) => ({ pre: `${TAG[x.dir]}${i ? P : S} ${x.pre}`, answers: forms(it, x.dir), post: x.post })))),
          explain: DIRS.map((d) => why(it, d, s.poss)).join('<br>'),
        };
      },
    },
    {
      id: 'frage', label: 'Wo, woher, wohin?', weight: 2,
      make(rng) {
        const dirs = rng.shuffle(['wo', 'woher', 'wohin', rng.pick(DIRS)]);
        const used = new Set();
        const seg = []; const ex = [];
        dirs.forEach((d, i) => {
          let q, a;
          do {
            if (rng.chance(0.3)) { const x = rng.pick(Q_EXTRA.filter((y) => y[0].toLowerCase() === d)); [, q, a] = x; }
            else {
              q = rng.pick(Q[d]);
              const it = rng.pick(ALL);
              const poss = /Paul/.test(q) ? 'sein' : /Marie/.test(q) ? 'ihr' : /ihr|euch/.test(q) ? 'unser' : 'mein';
              a = badFrame(it, d, q) || (/getroffen/.test(q) && it.cat === 'pers') ? '' : `${cap(phrase(it, d, poss))}.`;
            }
          } while (!a || used.has(q) || used.has(a));
          used.add(q); used.add(a);
          seg.push(`${i ? '\n' : ''}${'abcd'[i]}) ■ `, { gap: true, answers: [cap(d)] }, ` ${q}?\n▲ ${a}`);
          ex.push(`${'abcd'[i]}) <i>${a.replace(/\.$/, '')}</i> → <b>${cap(d)}?</b>`);
        });
        return { kind: 'gaps', instruction: 'Ergänzen Sie: Wo, woher oder wohin?', segments: mergeSeg(seg), explain: `${ex.join('; ')}. Woher = nereden (aus, von), Wo = nerede (Dativ), Wohin = nereye (zu, nach, in/auf/an + Akkusativ).` };
      },
    },
    {
      id: 'kasten', label: 'Kutudan doldur', weight: 3,
      make(rng) {
        for (;;) {
          const its = [rng.pick(PLACES), rng.pick(ACTIVITIES), rng.pick(PEOPLE), rng.pick(PLACES), pickItem(rng)];
          if (new Set(its.map((x) => x.sg)).size < 5) continue;
          const bs = rng.shuffle(its).map((it, i) => build(rng, it, DIRS[i % 3]));
          const ans = bs.map((b) => forms(b.it, b.dir)[0]);
          if (new Set(ans).size < 5 || new Set(bs.map((b) => b.pre)).size < 5) continue;
          // each gap accepts exactly one entry of the box
          if (!bs.every((b, i) => ans.every((a, j) => i === j || !forms(b.it, b.dir).includes(a)))) continue;
          const order = rng.shuffle(bs);
          return {
            kind: 'gaps', instruction: 'Ordnen Sie zu.', box: rng.shuffle(ans),
            segments: mergeSeg(lines(order.map((b) => ({ pre: b.pre, answers: [forms(b.it, b.dir)[0]], post: b.post })))),
            explain: order.map((b, i) => `${'abcde'[i]}) ${why({ ...b.it, alt: {} }, b.dir, b.poss)}`).join('<br>'),
          };
        }
      },
    },
    {
      id: 'dialog', label: 'Diyalog', weight: 3,
      make(rng) {
        const ds = rng.sample(DIALOGS, 2);
        const seg = [];
        ds.forEach((d, i) => { seg.push(`${i ? '\n' : ''}${'ab'[i]}) `, ...d.seg.map((s) => (typeof s === 'string' ? s : { ...s }))); });
        return { kind: 'gaps', instruction: 'Ergänzen Sie die Präposition und den Artikel, wo nötig.', segments: mergeSeg(seg), hint: ds.find((d) => d.hint) ? 'belirsiz artikel gerekebilir: eine Bar' : undefined, explain: ds.map((d, i) => `${'ab'[i]}) ${d.e}`).join('<br>') };
      },
    },
    {
      id: 'satz', label: 'Cümle kur', weight: 2,
      make(rng) {
        for (;;) {
          const it = pickItem(rng); const dir = rng.pick(DIRS);
          const s = rng.pick([{ de: 'ich', i: 0, poss: 'mein' }, { de: 'wir', i: 3, poss: 'unser' }, { de: 'er', i: 2, poss: 'sein' }]);
          const P = phrase(it, dir, s.poss);
          let v, t, end;
          if (dir === 'wohin') {
            const k = rng.pick(['pres', 'modal', 'perf']);
            v = { pres: CJ.gehen, modal: CJ.moechten, perf: CJ.sein }[k][s.i];
            t = rng.pick(k === 'perf' ? PAST : FUTURE);
            end = { pres: null, modal: 'gehen', perf: 'gegangen' }[k];
          } else if (dir === 'wo') { v = CJ.war[s.i]; t = rng.pick(PAST); }
          else { v = CJ.sein[s.i]; t = rng.pick(['gestern', 'am Freitag', 'am Dienstag']); end = 'nach Hause gekommen'; }
          if (badFrame(it, dir, `${t} ${end ?? ''}`)) continue;
          const e = end ? [end] : [];
          const accept = [[s.de, v, t, P, ...e], [t, v, s.de, P, ...e], [P, v, s.de, t, ...e]];
          return { kind: 'order', instruction: 'Schreiben Sie Sätze.', tokens: rng.shuffle(accept[0]), accept, answerText: `${cap(accept[0].join(' '))}.`, explain: `${why({ ...it, alt: {} }, dir, s.poss)} Çekimli fiil 2. sırada; zaman yerden önce gelir${end ? `, <i>${end}</i> en sonda` : ''}.` };
        }
      },
    },
  ],
};
