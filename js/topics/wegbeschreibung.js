// L16 — Wegbeschreibung: gegenüber von + Dativ, an … vorbei + Dativ, durch + Akkusativ (im Hotel, in der Volkshochschule, in der Stadt)
import { det, nounForm, contract, cap } from '../lib/de.js';

// ---------------------------------------------------------------------------
// Places. sets: H = Hotel, V = Volkshochschule, S = Stadt. fl = floors where the place is
// (eg = Erdgeschoss, keller, og1 = erster Stock, out = draußen). f = flags: t = durch (you can pass through it),
// p = an … vorbei, o = gegenüber von (landmark), T = can be the destination.
// tr / gen / abl = Turkish noun, genitive (…nın yanından / karşısında), ablative (…dan geçin).

const P = (sg, g, sets, fl, f, tr, gen, abl) => ({ sg, g, pl: g === 'pl' ? sg : undefined, sets, fl: fl.split(' '), t: f.includes('t'), p: f.includes('p'), o: f.includes('o'), T: f.includes('T'), tr, gen, abl });
const ALL = 'eg keller og1';

const PLACES = [
  // hotel
  P('Rezeption', 'f', 'H', 'eg', 'po', 'resepsiyon', 'resepsiyonun', 'resepsiyondan'),
  P('Empfangshalle', 'f', 'H', 'eg', 't', 'lobi', 'lobinin', 'lobiden'),
  P('Halle', 'f', 'H', 'eg', 't', 'salon', 'salonun', 'salondan'),
  P('Glastür', 'f', 'HV', ALL, 't', 'cam kapı', 'cam kapının', 'cam kapıdan'),
  P('Flur', 'm', 'HV', ALL, 't', 'koridor', 'koridorun', 'koridordan'),
  P('Eingang', 'm', 'HV', 'eg', 'tpo', 'giriş', 'girişin', 'girişten'),
  P('Bar', 'f', 'H', 'eg', 'poT', 'bar', 'barın', 'bardan'),
  P('Restaurant', 'n', 'H', 'eg', 'tpoT', 'restoran', 'restoranın', 'restorandan'),
  P('Frühstücksraum', 'm', 'H', 'eg', 'tpoT', 'kahvaltı salonu', 'kahvaltı salonunun', 'kahvaltı salonundan'),
  P('Kiosk', 'm', 'H', 'eg', 'poT', 'büfe', 'büfenin', 'büfeden'),
  P('Café', 'n', 'H', 'eg', 'poT', 'kafe', 'kafenin', 'kafeden'),
  P('Gepäckaufbewahrung', 'f', 'H', 'eg', 'poT', 'emanet', 'emanetin', 'emanetten'),
  P('Aufzug', 'm', 'HV', ALL, 'po', 'asansör', 'asansörün', 'asansörden'),
  P('Treppe', 'f', 'HV', ALL, 'po', 'merdiven', 'merdivenin', 'merdivenden'),
  P('Toiletten', 'pl', 'HV', ALL, 'po', 'tuvaletler', 'tuvaletlerin', 'tuvaletlerden'),
  P('Sauna', 'f', 'H', 'keller', 'poT', 'sauna', 'saunanın', 'saunadan'),
  P('Schwimmbad', 'n', 'H', 'keller', 'poT', 'yüzme havuzu', 'yüzme havuzunun', 'yüzme havuzundan'),
  P('Fitnessraum', 'm', 'H', 'keller', 'poT', 'spor salonu', 'spor salonunun', 'spor salonundan'),
  P('Keller-Bar', 'f', 'H', 'keller', 'poT', 'bodrum bar', 'bodrum barın', 'bodrum bardan'),
  P('Konferenzraum', 'm', 'H', 'og1', 'poT', 'konferans salonu', 'konferans salonunun', 'konferans salonundan'),
  P('Konferenzräume', 'pl', 'H', 'og1', 'po', 'konferans salonları', 'konferans salonlarının', 'konferans salonlarından'),
  P('Büro', 'n', 'HV', 'og1', 'poT', 'ofis', 'ofisin', 'ofisten'),
  P('Bibliothek', 'f', 'HV', 'og1', 'poT', 'kütüphane', 'kütüphanenin', 'kütüphaneden'),
  P('Parkplatz', 'm', 'H', 'out', 'poT', 'otopark', 'otoparkın', 'otoparktan'),
  P('Garten', 'm', 'H', 'out', 'tpoT', 'bahçe', 'bahçenin', 'bahçeden'),
  P('Terrasse', 'f', 'H', 'out', 'poT', 'teras', 'terasın', 'terastan'),
  P('Tennisplatz', 'm', 'H', 'out', 'poT', 'tenis kortu', 'tenis kortunun', 'tenis kortundan'),
  P('Spielplatz', 'm', 'H', 'out', 'poT', 'çocuk parkı', 'çocuk parkının', 'çocuk parkından'),
  P('Bushaltestelle', 'f', 'HS', 'out', 'poT', 'otobüs durağı', 'otobüs durağının', 'otobüs durağından'),
  // Volkshochschule
  P('Sekretariat', 'n', 'V', 'eg', 'poT', 'sekreterlik', 'sekreterliğin', 'sekreterlikten'),
  P('Cafeteria', 'f', 'V', 'eg', 'tpoT', 'kafeterya', 'kafeteryanın', 'kafeteryadan'),
  P('Kursraum', 'm', 'V', 'eg og1', 'poT', 'derslik', 'dersliğin', 'derslikten'),
  P('Kursräume', 'pl', 'V', 'og1', 'po', 'derslikler', 'dersliklerin', 'dersliklerden'),
  P('Computerraum', 'm', 'V', 'og1', 'poT', 'bilgisayar odası', 'bilgisayar odasının', 'bilgisayar odasından'),
  P('Lehrerzimmer', 'n', 'V', 'og1', 'poT', 'öğretmenler odası', 'öğretmenler odasının', 'öğretmenler odasından'),
  P('Hof', 'm', 'V', 'out', 'tp', 'avlu', 'avlunun', 'avludan'),
  // Stadt
  P('Park', 'm', 'S', 'out', 'tpo', 'park', 'parkın', 'parktan'),
  P('Bahnhof', 'm', 'S', 'out', 'poT', 'istasyon', 'istasyonun', 'istasyondan'),
  P('Post', 'f', 'S', 'out', 'poT', 'postane', 'postanenin', 'postaneden'),
  P('Apotheke', 'f', 'S', 'out', 'poT', 'eczane', 'eczanenin', 'eczaneden'),
  P('Bank', 'f', 'S', 'out', 'poT', 'banka', 'bankanın', 'bankadan'),
  P('Supermarkt', 'm', 'S', 'out', 'poT', 'süpermarket', 'süpermarketin', 'süpermarketten'),
  P('Kirche', 'f', 'S', 'out', 'poT', 'kilise', 'kilisenin', 'kiliseden'),
  P('Museum', 'n', 'S', 'out', 'poT', 'müze', 'müzenin', 'müzeden'),
  P('Kino', 'n', 'S', 'out', 'poT', 'sinema', 'sinemanın', 'sinemadan'),
  P('Rathaus', 'n', 'S', 'out', 'poT', 'belediye binası', 'belediye binasının', 'belediye binasından'),
  P('Marktplatz', 'm', 'S', 'out', 'po', 'pazar yeri', 'pazar yerinin', 'pazar yerinden'),
  P('Altstadt', 'f', 'S', 'out', 't', 'eski şehir', 'eski şehrin', 'eski şehirden'),
  P('Fußgängerzone', 'f', 'S', 'out', 't', 'yaya bölgesi', 'yaya bölgesinin', 'yaya bölgesinden'),
  P('Unterführung', 'f', 'S', 'out', 't', 'alt geçit', 'alt geçidin', 'alt geçitten'),
];
// Places that should not appear together (Konferenzraum / Konferenzräume).
const stem = (p) => p.sg.slice(0, 9);
const clash = (a, b) => a === b || stem(a) === stem(b);

// ---------------------------------------------------------------------------
// Forms & explanations

const DEF_NOM = { m: 'der', f: 'die', n: 'das', pl: 'die' };
const G_TR = { m: 'maskulin', f: 'feminin', n: 'neutral', pl: 'Plural' };
const PRON = { m: 'Er', f: 'Sie', n: 'Es', pl: 'Sie' };
const art = (p, c) => det('def', p.g, c);
const form = (p, c) => nounForm(p, c);
const np = (p, c) => `${art(p, c)} ${form(p, c)}`;
const anForm = (p) => contract('an', art(p, 'dat'));
const vonForm = (p) => contract('von', art(p, 'dat'));
const anAnswers = (p) => (anForm(p) === 'am' ? ['am', 'an dem'] : [anForm(p)]);
const vonAnswers = (p) => (vonForm(p) === 'vom' ? ['vom', 'von dem', 'dem'] : [vonForm(p), art(p, 'dat')]);
const nomLabel = (p) => `${DEF_NOM[p.g]} ${p.sg}`;
const plNote = (p) => (p.g === 'pl' && form(p, 'dat') !== p.sg ? ` Çoğul Dativ'de isim de <b>-n</b> alır (${p.sg} → ${form(p, 'dat')}).` : '');

const WHY = {
  durch: (p) => `<i>durch</i> + Akkusativ: <i>${nomLabel(p)}</i> (${G_TR[p.g]}) → durch <b>${art(p, 'akk')}</b> ${p.sg}.`
    + (p.g === 'm' ? ' Sadece maskulin değişir (der → den).' : ' Feminin/neutral Akkusativ\'de artikel değişmez.'),
  an: (p) => `<i>an … vorbei</i> + Dativ: <i>${nomLabel(p)}</i> (${G_TR[p.g]}) → an ${art(p, 'dat')} ${form(p, 'dat')}`
    + (anForm(p) === 'am' ? ` = <b>am</b> ${p.sg} vorbei (an + dem = am).` : ` → <b>${anForm(p)}</b> ${form(p, 'dat')} vorbei.`) + plNote(p),
  von: (p) => `<i>gegenüber von</i> + Dativ: <i>${nomLabel(p)}</i> (${G_TR[p.g]}) → von ${art(p, 'dat')} ${form(p, 'dat')}`
    + (vonForm(p) === 'vom' ? ` = gegenüber <b>vom</b> ${p.sg} (von + dem = vom).` : ` → gegenüber <b>${vonForm(p)}</b> ${form(p, 'dat')}.`) + plNote(p),
};
const DIR_TR = { rechts: 'sağa dönün', links: 'sola dönün', geradeaus: 'düz gidin' };
const FLOOR_DE = { eg: 'im Erdgeschoss', keller: 'im Keller', og1: 'im ersten Stock' };

// ---------------------------------------------------------------------------
// Picking places that fit together (same setting, same floor)

function pickSetting(rng) {
  return rng.weighted([{ s: 'H', weight: 6 }, { s: 'V', weight: 2 }, { s: 'S', weight: 2 }]).s;
}
const placesIn = (set, fl, pred) => PLACES.filter((p) => p.sets.includes(set) && (!fl || p.fl.includes(fl)) && pred(p));

/** One sentence with a gap. kind: 'durch' | 'an' | 'von'. avoid: Set of place names already used. */
function pickSentence(rng, kind, avoid = new Set()) {
  for (let tries = 0; tries < 300; tries++) {
    const set = pickSetting(rng);
    const flag = kind === 'durch' ? 't' : kind === 'an' ? 'p' : 'o';
    const cands = placesIn(set, null, (p) => p[flag] && !avoid.has(p.sg));
    if (!cands.length) continue;
    const L = rng.pick(cands);
    const fl = rng.pick(L.fl);
    const targets = placesIn(set, fl, (p) => p.T && !clash(p, L) && !avoid.has(p.sg));
    const T = targets.length ? rng.pick(targets) : null;
    const dir = rng.pick(['rechts', 'links', 'geradeaus']);
    let frames;
    if (kind === 'durch') {
      frames = [
        [`Gehen Sie hier durch `, ` und dann ${dir}.`, `${cap(L.abl)} geçin, sonra ${DIR_TR[dir]}.`],
        [`Am besten gehen Sie ${set === 'S' ? '' : 'geradeaus '}durch `, '.', `En iyisi ${L.abl} geçin.`],
        ['Gehen Sie zuerst durch ', '.', `Önce ${L.abl} geçin.`],
      ];
      if (T) frames.push(['Gehen Sie durch ', `, dann sehen Sie schon ${np(T, 'akk')}.`, null]);
      if (set === 'H' && ['Eingang', 'Glastür'].includes(L.sg) && fl === 'eg') frames.push(['Gehen Sie durch ', ' nach draußen.', `${cap(L.abl)} dışarı çıkın.`]);
    } else if (kind === 'an') {
      frames = [
        ['Gehen Sie ', ' vorbei.', `${cap(L.gen)} yanından geçin.`],
        ['Dann gehen Sie ', ` vorbei und dann ${dir}.`, `Sonra ${L.gen} yanından geçin ve ${DIR_TR[dir]}.`],
        ['Sie kommen dann ', ' vorbei.', `Sonra ${L.gen} yanından geçersiniz.`],
      ];
      if (T) {
        frames.push(['Gehen Sie ', ` vorbei, dann sehen Sie schon ${np(T, 'akk')}.`, null]);
        frames.push(['Wenn Sie ', ` vorbeigehen, sehen Sie ${np(T, 'akk')}.`, null]);
      }
    } else {
      frames = [['Wir treffen uns gegenüber ', '.', `${cap(L.gen)} karşısında buluşalım.`]];
      if (T) {
        frames.push([`${cap(np(T, 'nom'))} ist gegenüber `, '.', `${cap(T.tr)}, ${L.gen} karşısında.`]);
        frames.push([`${cap(np(T, 'nom'))} liegt direkt gegenüber `, '.', `${cap(T.tr)}, ${L.gen} tam karşısında.`]);
        if (FLOOR_DE[fl]) frames.push([`${cap(np(T, 'nom'))} ist ${FLOOR_DE[fl]}, gegenüber `, '.', null]);
      }
      if (set === 'H' && ['Aufzug', 'Treppe', 'Toiletten'].includes(L.sg)) frames.push(['Ihr Zimmer ist im zweiten Stock, gegenüber ', '.', `Odanız ikinci katta, ${L.gen} karşısında.`]);
    }
    const [before, after, tr] = rng.pick(frames);
    return { kind, L, T, set, fl, before, after, tr };
  }
  throw new Error('wegbeschreibung: no sentence');
}

/** Correct prepositional form + full phrase for a sentence item. */
function core(it) {
  const L = it.L;
  if (it.kind === 'durch') return { gapForm: art(L, 'akk'), answers: [art(L, 'akk')], phrase: `durch ${np(L, 'akk')}`, why: WHY.durch(L) };
  if (it.kind === 'an') return { gapForm: anForm(L), answers: anAnswers(L), phrase: `${anForm(L)} ${form(L, 'dat')} vorbei`, why: WHY.an(L) };
  return { gapForm: vonForm(L), answers: vonAnswers(L), phrase: `gegenüber ${vonForm(L)} ${form(L, 'dat')}`, why: WHY.von(L) };
}

/** Wrong forms (never accidentally correct) for multiple choice. */
function wrongForms(it) {
  const L = it.L;
  const g = L.g;
  if (it.kind === 'durch') {
    const ok = art(L, 'akk');
    const pool = { m: ['dem', 'der', 'das'], n: ['dem', 'den', 'der'], f: ['der', 'dem', 'den'], pl: ['den', 'der', 'dem'] }[g];
    return pool.filter((x) => x !== ok);
  }
  if (it.kind === 'an') return { m: ['an den', 'an der', 'an das'], n: ['an das', 'an der', 'an den'], f: ['an die', 'am', 'an das'], pl: ['an die', 'am', 'an der'] }[g];
  return { m: ['von den', 'von der', 'von das'], n: ['von das', 'von der', 'von den'], f: ['von die', 'vom', 'von den'], pl: ['von die', 'vom', 'von der'] }[g];
}

function gapSentence(it, label = '') {
  const c = core(it);
  const L = it.L;
  if (it.kind === 'durch') return [`${label}${it.before}`, { gap: true, answers: c.answers }, ` ${form(L, 'akk')}${it.after}`];
  if (it.kind === 'an') return [`${label}${it.before}`, { gap: true, answers: c.answers }, ` ${form(L, 'dat')}${it.after}`];
  return [`${label}${it.before}`, { gap: true, answers: c.answers }, ` ${form(L, 'dat')}${it.after}`];
}

function fullSentence(it, f) {
  const L = it.L;
  if (it.kind === 'durch') return `${it.before}${f} ${form(L, 'akk')}${it.after}`;
  return `${it.before}${f} ${form(L, 'dat')}${it.after}`;
}

// ---------------------------------------------------------------------------
// Receptionist dialogue (hotel), word box

const H = PLACES.filter((p) => p.sets.includes('H'));
const on = (fl, pred) => H.filter((p) => p.fl.includes(fl) && pred(p));
const FUN = ['Sauna', 'Schwimmbad', 'Fitnessraum', 'Bar', 'Keller-Bar', 'Tennisplatz', 'Spielplatz'];

function makeDialog(rng) {
  const F = rng.pick(['eg', 'keller', 'keller', 'og1', 'out']);
  const T = rng.pick(on(F, (p) => p.T));
  const used = new Set([T.sg, 'Rezeption']);
  const segs = [];
  const notes = [];
  const gap = (answers, note) => { segs.push({ gap: true, answers }); notes.push(note); };
  const txt = (s) => segs.push(s);

  const Tn = np(T, 'nom');
  txt(rng.pick([
    `▲ Entschuldigung, können Sie mir sagen, wo ${Tn} ist?`,
    `▲ Guten Abend! Wissen Sie, wo ${Tn} ist?`,
    `▲ Entschuldigung, wie komme ich ${contract('zu', art(T, 'dat'))} ${form(T, 'dat')}?`,
    `▲ Hallo! Ich suche ${np(T, 'akk')}.`,
  ]) + `\n■ ${rng.pick(['Ja, gern. ', 'Das ist ganz einfach. ', 'Kein Problem. '])}`);

  // level change (decided first: it influences whether the direction word is a gap)
  let level = null;
  if (F === 'keller' || F === 'og1') {
    const down = F === 'keller';
    level = rng.pick(down
      ? [{ pre: 'Dann gehen Sie die Treppe ', ans: ['runter', 'hinunter', 'nach unten'], post: ' in den Keller. ', adv: true, via: 'Treppe' },
        { pre: 'Nehmen Sie dann die Treppe nach ', ans: ['unten'], post: ' in den Keller. ', adv: true, via: 'Treppe' },
        { pre: 'Dann fahren Sie mit dem Aufzug in den ', ans: ['Keller'], post: '. ', adv: false, via: 'Aufzug' }]
      : [{ pre: 'Dann gehen Sie die Treppe ', ans: ['hoch', 'hinauf', 'nach oben'], post: ' in den ersten Stock. ', adv: true, via: 'Treppe' },
        { pre: 'Nehmen Sie dann die Treppe nach ', ans: ['oben'], post: ' in den ersten Stock. ', adv: true, via: 'Treppe' },
        { pre: 'Dann fahren Sie mit dem Aufzug in den ersten ', ans: ['Stock'], post: '. ', adv: false, via: 'Aufzug' }]);
    used.add(level.via);
  }
  const dirGap = !level || !level.adv;

  // 1) start at the reception: durch …
  const X = rng.pick(F === 'out' ? on('eg', (p) => ['Eingang', 'Glastür'].includes(p.sg)) : on('eg', (p) => p.t && !used.has(p.sg) && p.sg !== 'Eingang'));
  used.add(X.sg);
  const outside = F === 'out' ? ' nach draußen' : '';
  const durchNote = WHY.durch(X);
  if (dirGap && rng.chance(0.6)) {
    const dir = rng.pick(['rechts', 'links', 'geradeaus']);
    txt('Gehen Sie hier ');
    gap([`durch ${art(X, 'akk')}`], durchNote);
    txt(` ${X.sg}${outside} und dann `);
    gap([dir], `<i>${dir}</i> = ${DIR_TR[dir].replace(/ (dönün|gidin)$/, '')} (yön).`);
    txt('. ');
  } else if (dirGap) {
    txt('Gehen Sie hier ');
    gap(['geradeaus'], '<i>geradeaus</i> = dümdüz (yön).');
    txt(' und dann ');
    gap([`durch ${art(X, 'akk')}`], durchNote);
    txt(` ${X.sg}${outside}. `);
  } else {
    txt('Gehen Sie hier ');
    gap([`durch ${art(X, 'akk')}`], durchNote);
    txt(` ${X.sg}${outside}. `);
  }

  if (level) {
    txt(level.pre);
    gap(level.ans, level.adv
      ? (F === 'keller' ? '<i>die Treppe runter / nach unten</i> = merdivenden aşağı (Keller = bodrum).' : '<i>die Treppe hoch / nach oben</i> = merdivenden yukarı (erster Stock = birinci kat).')
      : (F === 'keller' ? '<i>in den Keller</i> = bodrum kata.' : '<i>in den ersten Stock</i> = birinci kata.'));
    txt(level.post);
  }

  // 2) an … vorbei, 3) noch ein Stück geradeaus, 4) gegenüber von
  const fl = F;
  const lm = on(fl, (p) => (p.p || p.o) && !used.has(p.sg) && p.sg !== 'Eingang' && !clash(p, T));
  const Y = rng.pick(lm.filter((p) => p.p));
  used.add(Y.sg);
  const prefix = { keller: 'Unten', og1: 'Oben', eg: 'Dann', out: 'Draußen' }[F];
  txt(`${prefix} gehen Sie `);
  gap(anAnswers(Y), WHY.an(Y));
  txt(` ${form(Y, 'dat')} vorbei. `);

  const Zfree = (not) => lm.filter((p) => p.o && !used.has(p.sg) && p !== not);
  const Wc = lm.filter((p) => p.p && !used.has(p.sg) && p.g !== 'pl' && Zfree(p).length);
  let W = null;
  if (Wc.length) {
    W = rng.pick(Wc);
    used.add(W.sg);
    txt(`Nach ${np(W, 'dat')} gehen Sie noch ein `);
    gap(['Stück'], `<i>noch ein Stück geradeaus</i> = biraz daha düz; <i>nach</i> + Dativ (nach ${np(W, 'dat')}).`);
    txt(' geradeaus. ');
  }

  const Z = rng.pick(Zfree(null));
  const side = rng.pick(['rechts', 'links', 'auf der rechten Seite', 'auf der linken Seite']);
  const end = rng.int(0, 2);
  if (end === 0) txt(`${cap(Tn)} ist dann ${side}, gegenüber `);
  else if (end === 1) txt(`Dann sehen Sie schon ${np(T, 'akk')}. ${PRON[T.g]} ist gegenüber `);
  else txt(`${cap(Tn)} ist direkt gegenüber `);
  gap(vonAnswers(Z), WHY.von(Z));
  txt(` ${form(Z, 'dat')}.\n▲ Vielen Dank!\n■ ${FUN.includes(T.sg) ? 'Gern geschehen. Viel Spaß!' : 'Gern geschehen.'}`);

  // distractor: a wrong-case form of one of the preposition gaps
  const answers0 = segs.filter((s) => typeof s !== 'string').map((s) => s.answers[0]);
  const dCands = [`durch ${art(X, 'dat')}`, ...wrongForms({ kind: 'an', L: Y }).slice(0, 1), ...wrongForms({ kind: 'von', L: Z }).slice(0, 1)]
    .filter((d) => !answers0.includes(d));
  const box = rng.shuffle([...answers0, rng.pick(dCands)]);

  // merge adjacent strings
  const merged = [];
  for (const s of segs) {
    if (typeof s === 'string' && typeof merged[merged.length - 1] === 'string') merged[merged.length - 1] += s;
    else merged.push(s);
  }
  return { segments: merged, box, notes, T };
}

// ---------------------------------------------------------------------------
// Sentence building (imperative directions)

function makeOrder(rng) {
  const type = rng.pick(['an', 'an', 'durch', 'treppe', 'stueck', 'von', 'von', 'wenn', 'kombi']);
  const set = rng.chance(0.75) ? 'H' : 'V';
  const fl = rng.pick(['eg', 'keller', 'og1'].filter((f) => placesIn(set, f, (p) => p.T).length >= 2));
  const T = rng.pick(placesIn(set, fl, (p) => p.T));
  const pick = (pred, not = []) => rng.pick(placesIn(set, fl, (p) => pred(p) && !clash(p, T) && !not.includes(p)));
  if (type === 'an') {
    const Y = pick((p) => p.p);
    const am = `${anForm(Y)} ${form(Y, 'dat')}`;
    if (rng.chance(0.5)) {
      return { tokens: ['gehen', 'Sie', am, 'vorbei'], accept: [['gehen', 'Sie', am, 'vorbei']], text: `Gehen Sie ${am} vorbei.`, tr: `${cap(Y.gen)} yanından geçin.`, why: WHY.an(Y), imp: true };
    }
    return {
      tokens: ['dann', 'gehen', 'Sie', am, 'vorbei'],
      accept: [['dann', 'gehen', 'Sie', am, 'vorbei'], ['gehen', 'Sie', 'dann', am, 'vorbei']],
      text: `Dann gehen Sie ${am} vorbei. / Gehen Sie dann ${am} vorbei.`, tr: `Sonra ${Y.gen} yanından geçin.`, why: WHY.an(Y), imp: true,
    };
  }
  if (type === 'durch') {
    const X = pick((p) => p.t);
    const dir = rng.pick(['rechts', 'links', 'geradeaus']);
    const d = `durch ${np(X, 'akk')}`;
    return { tokens: ['gehen', 'Sie', d, 'und dann', dir], accept: [['gehen', 'Sie', d, 'und dann', dir]], text: `Gehen Sie ${d} und dann ${dir}.`, tr: `${cap(X.abl)} geçin, sonra ${DIR_TR[dir]}.`, why: WHY.durch(X), imp: true };
  }
  if (type === 'treppe') {
    const v = rng.int(0, 2);
    if (v === 0) {
      const up = rng.chance(0.5);
      const w = up ? 'hoch' : 'runter';
      return { tokens: ['gehen', 'Sie', 'die Treppe', w], accept: [['gehen', 'Sie', 'die Treppe', w]], text: `Gehen Sie die Treppe ${w}.`, tr: up ? 'Merdivenden yukarı çıkın.' : 'Merdivenden aşağı inin.', why: `<i>die Treppe ${w}</i>: yön kelimesi (${w}) sonda; emir cümlesinde fiil başta: <i>Gehen Sie …</i>`, imp: true };
    }
    if (v === 1) {
      const dest = rng.pick([['in den ersten Stock', 'birinci kata çıkın'], ['in den Keller', 'bodrum kata inin'], ['in den zweiten Stock', 'ikinci kata çıkın']]);
      return { tokens: ['nehmen', 'Sie', 'den Aufzug', dest[0]], accept: [['nehmen', 'Sie', 'den Aufzug', dest[0]]], text: `Nehmen Sie den Aufzug ${dest[0]}.`, tr: `Asansörle ${dest[1]}.`, why: `<i>nehmen</i> + Akkusativ: der Aufzug → <b>den</b> Aufzug; yön: <i>in den</i> + Akkusativ (wohin?).`, imp: true };
    }
    const dest = rng.pick([['in den ersten Stock', 'birinci kata çıkın'], ['in den Keller', 'bodrum kata inin']]);
    return {
      tokens: ['fahren', 'Sie', 'mit dem Aufzug', dest[0]],
      accept: [['fahren', 'Sie', 'mit dem Aufzug', dest[0]], ['fahren', 'Sie', dest[0], 'mit dem Aufzug']],
      text: `Fahren Sie mit dem Aufzug ${dest[0]}.`, tr: `Asansörle ${dest[1]}.`, why: '<i>mit</i> + Dativ: mit <b>dem</b> Aufzug; <i>in den</i> Keller / ersten Stock (wohin? → Akkusativ).', imp: true,
    };
  }
  if (type === 'stueck') {
    const W = pick((p) => p.p && p.g !== 'pl');
    const nach = `nach ${np(W, 'dat')}`;
    return {
      tokens: [nach, 'gehen', 'Sie', 'noch ein Stück', 'geradeaus'],
      accept: [[nach, 'gehen', 'Sie', 'noch ein Stück', 'geradeaus'], ['gehen', 'Sie', nach, 'noch ein Stück', 'geradeaus']],
      text: `${cap(nach)} gehen Sie noch ein Stück geradeaus.`, tr: `${cap(W.abl)} sonra biraz daha düz gidin.`,
      why: `<i>nach</i> + Dativ: ${nomLabel(W)} → nach <b>${art(W, 'dat')}</b> ${W.sg}. <i>noch ein Stück geradeaus</i> = biraz daha düz.`, imp: true,
    };
  }
  if (type === 'von') {
    const Z = pick((p) => p.o);
    const tn = np(T, 'nom');
    const v = `${vonForm(Z)} ${form(Z, 'dat')}`;
    return {
      tokens: [tn, 'ist', 'gegenüber', v],
      accept: [[tn, 'ist', 'gegenüber', v], ['gegenüber', v, 'ist', tn]],
      text: `${cap(tn)} ist gegenüber ${v}. / Gegenüber ${v} ist ${tn}.`, tr: `${cap(T.tr)}, ${Z.gen} karşısında.`, why: WHY.von(Z), imp: false,
    };
  }
  if (type === 'wenn') {
    const Y = pick((p) => p.p);
    const am = `${anForm(Y)} ${form(Y, 'dat')}`;
    const ta = np(T, 'akk');
    return {
      tokens: ['wenn', 'Sie', am, 'vorbeigehen', 'sehen', 'Sie', ta],
      accept: [
        ['wenn', 'Sie', am, 'vorbeigehen', 'sehen', 'Sie', ta],
        ['Sie', 'sehen', ta, 'wenn', 'Sie', am, 'vorbeigehen'],
        [ta, 'sehen', 'Sie', 'wenn', 'Sie', am, 'vorbeigehen'],
        ['Sie', 'sehen', 'wenn', 'Sie', am, 'vorbeigehen', ta],
      ],
      text: `Wenn Sie ${am} vorbeigehen, sehen Sie ${ta}. / Sie sehen ${ta}, wenn Sie ${am} vorbeigehen.`, tr: null,
      why: `${WHY.an(Y)} Yan cümlede (wenn) fiil sona gider ve birleşik yazılır: <i>vorbeigehen</i>.`, imp: false,
    };
  }
  const X = pick((p) => p.t);
  const Y = pick((p) => p.p, [X]);
  const d = `durch ${np(X, 'akk')}`;
  const am = `${anForm(Y)} ${form(Y, 'dat')}`;
  return {
    tokens: ['gehen', 'Sie', 'zuerst', d, 'und dann', am, 'vorbei'],
    accept: [['gehen', 'Sie', 'zuerst', d, 'und dann', am, 'vorbei'], ['zuerst', 'gehen', 'Sie', d, 'und dann', am, 'vorbei']],
    text: `Gehen Sie zuerst ${d} und dann ${am} vorbei.`, tr: `Önce ${X.abl} geçin, sonra ${Y.gen} yanından geçin.`,
    why: `${WHY.durch(X)} ${WHY.an(Y)}`, imp: true,
  };
}

// ---------------------------------------------------------------------------

export default {
  id: 'wegbeschreibung',
  unit: 'L16',
  title: 'gegenüber von / an … vorbei / durch',
  short: 'Yol tarifi: gegenüber vom/von der + Dativ, am/an der … vorbei + Dativ, durch den/das/die + Akkusativ.',
  explanation: `
<p>Otelde (veya okulda, şehirde) yol tarif ederken üç önemli edat:</p>
<table class="tbl"><tr><th></th><th>Kasus</th><th>maskulin</th><th>neutral</th><th>feminin</th><th>Plural</th></tr>
<tr><td><b>gegenüber von</b><br>(…nın karşısında)</td><td>Dativ</td><td>gegenüber <b>vom</b> Aufzug</td><td>gegenüber <b>vom</b> Schwimmbad</td><td>gegenüber <b>von der</b> Treppe</td><td>gegenüber <b>von den</b> Toiletten</td></tr>
<tr><td><b>an … vorbei</b><br>(…nın yanından geçmek)</td><td>Dativ</td><td><b>am</b> Kiosk vorbei</td><td><b>am</b> Restaurant vorbei</td><td><b>an der</b> Rezeption vorbei</td><td><b>an den</b> Konferenzräume<b>n</b> vorbei</td></tr>
<tr><td><b>durch</b><br>(…nın içinden geçmek)</td><td>Akkusativ</td><td>durch <b>den</b> Flur</td><td>durch <b>das</b> Restaurant</td><td>durch <b>die</b> Glastür</td><td>durch <b>die</b> Räume</td></tr></table>
<ul>
<li><b>von + dem = vom</b>, <b>an + dem = am</b> (maskulin ve neutral Dativ). Feminin: <i>von der, an der</i>; çoğul: <i>von den, an den</i> + isme <b>-n</b>.</li>
<li><b>vorbei</b> cümlenin <b>sonuna</b> gider: <i>Gehen Sie <u>am Frühstücksraum</u> vorbei!</i> Yan cümlede birleşir: <i>Wenn Sie am Parkplatz <u>vorbeigehen</u>, …</i></li>
<li><b>durch</b> sadece içinden geçilebilen yerlerle: <i>durch die Tür / Glastür / Halle / Empfangshalle, durch den Flur / Eingang / Garten / Park, durch das Restaurant</i>. (✗ <i>durch den Aufzug</i>)</li>
<li>Sadece maskulin Akkusativ değişir: <i>der Flur → durch den Flur</i>; <i>die Halle → durch die Halle</i>, <i>das Restaurant → durch das Restaurant</i>.</li>
</ul>
<p><b>Yön ifadeleri:</b> <i>geradeaus</i> (düz), <i>(nach) rechts / links</i> (sağa/sola), <i>die Treppe hoch / runter</i> (merdivenden yukarı/aşağı),
<i>Nehmen Sie die Treppe nach oben / unten</i>, <i>Nehmen Sie den Aufzug</i>, <i>im Erdgeschoss / im ersten Stock / im Keller</i>,
<i>Nach der Bar noch ein Stück geradeaus</i> (bardan sonra biraz daha düz), <i>auf der rechten / linken Seite</i>.</p>
<p class="ex">▲ Entschuldigung, können Sie mir sagen, wo die Sauna ist?<br>
■ Gehen Sie hier durch die Glastür und dann die Treppe runter in den Keller. Unten gehen Sie am Fitnessraum vorbei.
Die Sauna ist dann links, gegenüber vom Schwimmbad.</p>
<p><b>Otel yerleri ve artikelleri:</b> der Aufzug, der Flur, der Eingang, der Garten, der Parkplatz, der Kiosk, der Konferenzraum, der Fitnessraum, der Frühstücksraum ·
das Restaurant, das Schwimmbad, das Café, das Büro · die Rezeption, die Bar, die Sauna, die Treppe, die Glastür, die (Empfangs)halle, die Terrasse · die Toiletten (Pl.)</p>
<p><b>Tipik hatalar:</b> ✗ <i>durch dem Flur</i> → ✓ durch den Flur · ✗ <i>an den Aufzug vorbei</i> → ✓ am Aufzug vorbei ·
✗ <i>gegenüber von das Schwimmbad</i> → ✓ gegenüber vom Schwimmbad · ✗ <i>Gehen Sie vorbei am Kiosk</i> → ✓ Gehen Sie am Kiosk vorbei.</p>`,
  generators: [
    {
      id: 'artikel', label: 'Artikel / vom / am', weight: 3,
      make(rng) {
        const kinds = rng.shuffle(['durch', 'an', 'von', rng.pick(['durch', 'an', 'von'])]);
        const used = new Set();
        const items = kinds.map((k) => {
          const it = pickSentence(rng, k, used);
          used.add(it.L.sg);
          if (it.T) used.add(it.T.sg);
          return it;
        });
        const segments = [];
        items.forEach((it, i) => {
          segments.push(...gapSentence(it, `${String.fromCharCode(97 + i)}) `));
          if (i < items.length - 1) segments.push('\n');
        });
        const merged = [];
        for (const s of segments) {
          if (typeof s === 'string' && typeof merged[merged.length - 1] === 'string') merged[merged.length - 1] += s;
          else merged.push(s);
        }
        return {
          kind: 'gaps', instruction: 'Ergänzen Sie: durch den / das / die – am / an der / an den … vorbei – gegenüber vom / von der / von den.',
          hint: 'durch + Akk. · an … vorbei + Dat. · gegenüber von + Dat. · an dem = am, von dem = vom',
          segments: merged,
          explain: items.map((it, i) => `${String.fromCharCode(97 + i)}) ${core(it).why}`).join('<br>'),
        };
      },
    },
    {
      id: 'mc', label: 'Seçmeli: doğru form', weight: 3,
      make(rng) {
        const r = rng.next();
        if (r < 0.06) {
          const p = rng.pick(PLACES.filter((x) => x.g === 'pl' && form(x, 'dat') !== x.sg));
          const sgN = { Konferenzräume: 'Konferenzraum', Kursräume: 'Kursraum' }[p.sg];
          const opts = rng.shuffle([form(p, 'dat'), p.sg, sgN]);
          return {
            kind: 'mc', instruction: 'Was ist richtig? Kreuzen Sie an.', stem: `Gehen Sie an zwei ___ vorbei.`, choices: opts, answer: opts.indexOf(form(p, 'dat')),
            explain: `<i>an … vorbei</i> + Dativ; <i>zwei</i> → çoğul. Çoğul Dativ'de isim <b>-n</b> alır: ${p.sg} → <b>${form(p, 'dat')}</b>.`,
          };
        }
        if (r < 0.12) {
          const T = rng.pick(PLACES.filter((x) => x.T && x.sets.includes('H') && x.fl.includes('og1')));
          const ord = rng.pick([['ersten', 'erste', 'erster'], ['zweiten', 'zweite', 'zweiter']]);
          const opts = rng.shuffle(ord.slice());
          return {
            kind: 'mc', instruction: 'Was ist richtig? Kreuzen Sie an.', stem: `${cap(np(T, 'nom'))} ist im ___ Stock.`, choices: opts, answer: opts.indexOf(ord[0]),
            explain: `<i>im</i> = in dem (Dativ, wo?); belirli artikel değişti (der → dem) → sıfat <b>-en</b>: im <b>${ord[0]}</b> Stock.`,
          };
        }
        if (r < 0.18) {
          const down = rng.chance(0.5);
          const opts = rng.shuffle(['hoch', 'runter', 'geradeaus']);
          const ans = down ? 'runter' : 'hoch';
          return {
            kind: 'mc', instruction: 'Was ist richtig? Kreuzen Sie an.', stem: `Gehen Sie die Treppe ___ ${down ? 'in den Keller' : 'in den ersten Stock'}.`, choices: opts, answer: opts.indexOf(ans),
            explain: down ? '<i>Keller</i> = bodrum → aşağı: <b>die Treppe runter</b> (= nach unten).' : '<i>erster Stock</i> = birinci kat → yukarı: <b>die Treppe hoch</b> (= nach oben).',
          };
        }
        if (r < 0.23) {
          const W = rng.pick(PLACES.filter((x) => x.p && x.g !== 'pl' && x.sets.includes('H')));
          const opts = rng.shuffle(['Stück', 'Stock', 'Weg']);
          return {
            kind: 'mc', instruction: 'Was ist richtig? Kreuzen Sie an.', stem: `Nach ${np(W, 'dat')} gehen Sie noch ein ___ geradeaus.`, choices: opts, answer: opts.indexOf('Stück'),
            explain: `<i>noch ein Stück geradeaus</i> = biraz daha düz (Stock = kat). <i>nach</i> + Dativ: nach ${np(W, 'dat')}.`,
          };
        }
        const it = pickSentence(rng, rng.pick(['durch', 'an', 'von']));
        const c = core(it);
        const wrong = rng.sample(wrongForms(it), 2);
        const opts = rng.shuffle([c.gapForm, ...wrong]);
        const L = it.L;
        const stem = `${it.before}___ ${form(L, it.kind === 'durch' ? 'akk' : 'dat')}${it.after}`;
        return {
          kind: 'mc', instruction: 'Was ist richtig? Kreuzen Sie an.', stem: stem + (it.tr ? `<br><small>(${it.tr})</small>` : ''), choices: opts, answer: opts.indexOf(c.gapForm),
          explain: c.why,
        };
      },
    },
    {
      id: 'dialog', label: 'Diyalog: kelime kutusu', weight: 3,
      make(rng) {
        const d = makeDialog(rng);
        return {
          kind: 'gaps', instruction: 'An der Rezeption. Ergänzen Sie.', segments: d.segments, box: d.box,
          explain: d.notes.join('<br>'),
        };
      },
    },
    {
      id: 'order', label: 'Cümle kur: yol tarifi', weight: 2,
      make(rng) {
        const o = makeOrder(rng);
        return {
          kind: 'order', instruction: o.imp ? 'Schreiben Sie Sätze im Imperativ (Sie).' : 'Schreiben Sie Sätze.',
          stem: o.tr ? `<small>${o.tr}</small>` : undefined,
          tokens: o.tokens, accept: o.accept, answerText: o.text,
          explain: o.why,
        };
      },
    },
    {
      id: 'satz', label: 'Doğru cümleyi seç', weight: 2,
      make(rng) {
        const kind = rng.pick(['durch', 'an', 'von']);
        const it = pickSentence(rng, kind);
        const c = core(it);
        const right = fullSentence(it, c.gapForm);
        const L = it.L;
        const wrongs = new Set(wrongForms(it).map((f) => fullSentence(it, f)));
        if (kind === 'an' && L.g === 'pl') wrongs.add(`${it.before}${anForm(L)} ${L.sg}${it.after}`); // missing -n
        if (kind === 'durch') wrongs.add(`${it.before}${form(L, 'akk')}${it.after}`); // missing article
        if (kind === 'von') wrongs.add(`${it.before}${art(L, 'akk')} ${form(L, 'akk')}${it.after}`); // gegenüber + Akk
        const pool = [...wrongs].filter((w) => w !== right && !c.answers.some((a) => w === fullSentence(it, a)));
        const opts = rng.shuffle([right, ...rng.sample(pool, 3)]);
        return {
          kind: 'mc', instruction: 'Welcher Satz ist richtig? Kreuzen Sie an.', choices: opts, answer: opts.indexOf(right),
          explain: c.why,
        };
      },
    },
  ],
};
