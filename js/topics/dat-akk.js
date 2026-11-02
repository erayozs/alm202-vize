// L15 — Verben mit Dativ und Akkusativ: Stellung der Objekte (Nomen / Pronomen, lange und kurze Formen)
import { verb, np, PRON, cap, pidx } from '../lib/de.js';

// ---------------------------------------------------------------------------
// Verbs (jdm. etw. …). imp = du-imperative.
const GEBEN = ['gebe', 'gibst', 'gibt', 'geben', 'gebt', 'geben'];
const VB = {
  geben: verb({ inf: 'geben', pres: GEBEN, pp: 'gegeben', aux: 'haben', imp: 'gib', note: 'e→i: du gibst, er gibt' }),
  schenken: verb({ inf: 'schenken', pp: 'geschenkt', aux: 'haben', imp: 'schenk' }),
  schicken: verb({ inf: 'schicken', pp: 'geschickt', aux: 'haben', imp: 'schick' }),
  bringen: verb({ inf: 'bringen', pp: 'gebracht', aux: 'haben', imp: 'bring', note: 'Perfekt: gebracht' }),
  empfehlen: verb({ inf: 'empfehlen', pres: ['empfehle', 'empfiehlst', 'empfiehlt', 'empfehlen', 'empfehlt', 'empfehlen'], pp: 'empfohlen', aux: 'haben', imp: 'empfiehl', note: 'e→ie: du empfiehlst, er empfiehlt; Perfekt: empfohlen' }),
  zeigen: verb({ inf: 'zeigen', pp: 'gezeigt', aux: 'haben', imp: 'zeig' }),
  leihen: verb({ inf: 'leihen', pp: 'geliehen', aux: 'haben', imp: 'leih', note: 'Perfekt: geliehen' }),
  kaufen: verb({ inf: 'kaufen', pp: 'gekauft', aux: 'haben', imp: 'kauf' }),
  erklären: verb({ inf: 'erklären', pp: 'erklärt', aux: 'haben', imp: 'erklär', note: 'Perfekt: erklärt (ge- yok)' }),
  erzählen: verb({ inf: 'erzählen', pp: 'erzählt', aux: 'haben', imp: 'erzähl', note: 'Perfekt: erzählt (ge- yok)' }),
  mitbringen: verb({ inf: 'mitbringen', sep: 'mit', pp: 'mitgebracht', aux: 'haben', imp: 'bring', note: 'ayrılan fiil: ich bringe … mit; Perfekt: mitgebracht' }),
  mitgeben: verb({ inf: 'mitgeben', sep: 'mit', pres: GEBEN, pp: 'mitgegeben', aux: 'haben', imp: 'gib', note: 'ayrılan fiil: er gibt … mit; Perfekt: mitgegeben' }),
};
const HABEN = ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'];
const MOD = {
  können: ['kann', 'kannst', 'kann', 'können', 'könnt', 'können'],
  möchten: ['möchte', 'möchtest', 'möchte', 'möchten', 'möchtet', 'möchten'],
  wollen: ['will', 'willst', 'will', 'wollen', 'wollt', 'wollen'],
  müssen: ['muss', 'musst', 'muss', 'müssen', 'müsst', 'müssen'],
};

// ---------------------------------------------------------------------------
// Things (Akkusativ). indef: "ein…"/no article is natural; own: possessive ("mein Fahrrad") is natural; mass: no article when indefinite.
const T = (sg, g, o = {}) => ({ sg, g, ...o });
const TH = {
  Buch: T('Buch', 'n', { indef: 1, own: 1 }), Krimi: T('Krimi', 'm', { indef: 1 }), DVD: T('DVD', 'f', { indef: 1 }),
  Film: T('Film', 'm'), Serie: T('Serie', 'f'), Fotos: T('Fotos', 'pl', { own: 1 }), Urlaubsfotos: T('Urlaubsfotos', 'pl', { own: 1 }),
  Fahrrad: T('Fahrrad', 'n', { indef: 1, own: 1 }), Auto: T('Auto', 'n', { own: 1 }), Schlüssel: T('Schlüssel', 'm'),
  Geschenk: T('Geschenk', 'n', { indef: 1 }), Blumen: T('Blumen', 'pl', { indef: 1 }), Kuchen: T('Kuchen', 'm', { indef: 1 }),
  Fernbedienung: T('Fernbedienung', 'f'), Fernsehzeitung: T('Fernsehzeitung', 'f'), Restaurant: T('Restaurant', 'n', { indef: 1 }),
  Hotel: T('Hotel', 'n', { indef: 1 }), Stadt: T('Stadt', 'f'), Altstadt: T('Altstadt', 'f'), Wohnung: T('Wohnung', 'f', { own: 1 }),
  Garten: T('Garten', 'm', { own: 1 }), Zimmer: T('Zimmer', 'n'), Büro: T('Büro', 'n'), Weg: T('Weg', 'm'),
  Grammatik: T('Grammatik', 'f'), Regel: T('Regel', 'f'), Aufgabe: T('Aufgabe', 'f'), Problem: T('Problem', 'n'), Spiel: T('Spiel', 'n'),
  Geschichte: T('Geschichte', 'f', { indef: 1 }), Märchen: T('Märchen', 'n', { indef: 1 }), Witz: T('Witz', 'm', { indef: 1 }),
  Neuigkeiten: T('Neuigkeiten', 'pl'), Brief: T('Brief', 'm', { indef: 1 }), Postkarte: T('Postkarte', 'f', { indef: 1 }),
  Paket: T('Paket', 'n', { indef: 1 }), EMail: T('E-Mail', 'f', { indef: 1 }), Einladung: T('Einladung', 'f', { indef: 1 }),
  Link: T('Link', 'm', { indef: 1 }), Adresse: T('Adresse', 'f', { own: 1 }), Telefonnummer: T('Telefonnummer', 'f', { own: 1 }),
  Wörterbuch: T('Wörterbuch', 'n', { indef: 1, own: 1 }), Regenschirm: T('Regenschirm', 'm', { indef: 1, own: 1 }),
  Handy: T('Handy', 'n', { own: 1 }), Laptop: T('Laptop', 'm', { own: 1 }), Geld: T('Geld', 'n'),
  Speisekarte: T('Speisekarte', 'f'), Rechnung: T('Rechnung', 'f'), Kaffee: T('Kaffee', 'm', { indef: 1 }), Wasser: T('Wasser', 'n', { indef: 1 }),
  Suppe: T('Suppe', 'f', { indef: 1 }), Wein: T('Wein', 'm', { indef: 1 }), Fisch: T('Fisch', 'm'),
  Fahrkarte: T('Fahrkarte', 'f', { indef: 1 }), Tasche: T('Tasche', 'f', { indef: 1 }), Pullover: T('Pullover', 'm', { indef: 1 }),
  Uhr: T('Uhr', 'f', { indef: 1 }), Parfüm: T('Parfüm', 'n', { indef: 1 }), Ring: T('Ring', 'm', { indef: 1 }), Kette: T('Kette', 'f', { indef: 1 }),
  Brotdose: T('Brotdose', 'f'), Jacke: T('Jacke', 'f', { indef: 1, own: 1 }), Kamera: T('Kamera', 'f', { own: 1 }),
  Koffer: T('Koffer', 'm', { indef: 1, own: 1 }), Eis: T('Eis', 'n', { indef: 1 }), Rezept: T('Rezept', 'n'), Video: T('Video', 'n', { indef: 1 }),
  Fotoalbum: T('Fotoalbum', 'n'), Spielzeug: T('Spielzeug', 'n', { indef: 1 }), Schokolade: T('Schokolade', 'f', { indef: 1, mass: 1 }),
  Salat: T('Salat', 'm', { indef: 1 }),
};

// Recipients (Dativ). det: 'poss' (possessive of the subject), 'def', 'any'.
const R = (key, g, grp, o = {}) => ({ key, sg: key, g, grp, det: 'poss', ...o });
const RECIP = [
  R('Vater', 'm', 'adult'), R('Mutter', 'f', 'adult'), R('Eltern', 'pl', 'adult'),
  R('Bruder', 'm', 'sib'), R('Schwester', 'f', 'sib'),
  R('Oma', 'f', 'old'), R('Opa', 'm', 'old'), R('Großeltern', 'pl', 'old'),
  R('Sohn', 'm', 'kid'), R('Tochter', 'f', 'kid'), R('Kinder', 'pl', 'kid', { det: 'any' }), R('Kind', 'n', 'kid', { det: 'def' }),
  R('Frau', 'f', 'partner'), R('Mann', 'm', 'partner'),
  R('Freund', 'm', 'friend'), R('Freundin', 'f', 'friend'), R('Freunde', 'pl', 'friend'),
  R('Kollege', 'm', 'work', { nDekl: 'Kollegen' }), R('Kollegin', 'f', 'work'), R('Kollegen', 'pl', 'work'),
  R('Nachbar', 'm', 'neigh', { nDekl: 'Nachbarn' }), R('Nachbarin', 'f', 'neigh'),
  R('Gast', 'm', 'guest', { det: 'def' }), R('Gäste', 'pl', 'guest', { det: 'def' }),
  R('Touristen', 'pl', 'tourist', { det: 'def' }), R('Touristin', 'f', 'tourist', { det: 'def' }),
  R('Kunde', 'm', 'customer', { det: 'def', nDekl: 'Kunden' }), R('Kundin', 'f', 'customer', { det: 'def' }),
  R('Schüler', 'pl', 'school', { det: 'def' }),
];

// Scenes: verb + thing + who can sensibly receive it. me: 1 = "Kannst du mir … ?" works, 2 = also "Hast du mir … ?".
// ctx: special subjects (waiter, receptionist, guide).
const FAM = 'adult sib old partner friend';
const SC = [
  ['geben', 'Schlüssel', 'sib partner neigh adult', { me: 2 }], ['geben', 'Schlüssel', 'guest', { ctx: 'hotel', me: 1 }],
  ['geben', 'Fernbedienung', 'sib partner adult old', { me: 1 }], ['geben', 'Adresse', 'friend work sib', { me: 2 }],
  ['geben', 'Telefonnummer', 'friend work', { me: 2 }], ['geben', 'Geld', 'kid'], ['geben', 'Wörterbuch', 'sib friend', { me: 1 }],
  ['geben', 'Speisekarte', 'guest', { ctx: 'rest', me: 1 }], ['geben', 'Rezept', 'friend sib adult old', { me: 2 }],
  ['schenken', 'Uhr', FAM], ['schenken', 'Parfüm', FAM], ['schenken', 'Pullover', `${FAM} kid`], ['schenken', 'Blumen', 'adult old partner friend work'],
  ['schenken', 'Buch', `${FAM} kid`], ['schenken', 'DVD', 'adult sib partner friend'], ['schenken', 'Krimi', FAM], ['schenken', 'Tasche', FAM],
  ['schenken', 'Fahrrad', 'kid'], ['schenken', 'Spielzeug', 'kid'], ['schenken', 'Ring', 'Frau Freundin'],
  ['schenken', 'Kette', 'Frau Freundin Mutter Oma Schwester Tochter'],
  ['schicken', 'Fotos', 'adult sib old friend work', { me: 2 }], ['schicken', 'Urlaubsfotos', 'adult sib old friend', { me: 2 }],
  ['schicken', 'Postkarte', 'adult sib old friend'], ['schicken', 'Brief', 'adult old friend'], ['schicken', 'Paket', 'adult sib old kid'],
  ['schicken', 'EMail', 'work friend', { me: 2 }], ['schicken', 'Einladung', 'adult sib old friend work', { me: 2 }],
  ['schicken', 'Link', 'friend work sib', { me: 2 }], ['schicken', 'Adresse', 'friend sib work', { me: 2 }],
  ['schicken', 'Rechnung', 'customer'], ['schicken', 'Video', 'friend sib adult old', { me: 2 }],
  ['bringen', 'Speisekarte', 'guest', { ctx: 'rest', me: 1 }], ['bringen', 'Rechnung', 'guest', { ctx: 'rest', me: 1 }],
  ['bringen', 'Kaffee', 'guest', { ctx: 'rest', me: 1 }], ['bringen', 'Suppe', 'guest', { ctx: 'rest', me: 1 }],
  ['bringen', 'Wasser', 'guest', { ctx: 'rest', me: 1 }], ['bringen', 'Blumen', 'adult old partner'],
  ['bringen', 'Fernsehzeitung', 'adult old partner sib', { me: 1 }], ['bringen', 'Fernbedienung', 'adult old partner sib', { me: 1 }],
  ['bringen', 'Paket', 'neigh'], ['bringen', 'Kuchen', 'neigh old adult'],
  ['empfehlen', 'Film', 'adult sib partner friend work', { me: 2 }], ['empfehlen', 'Serie', 'sib partner friend work', { me: 2 }],
  ['empfehlen', 'Krimi', `${FAM} work`, { me: 2 }], ['empfehlen', 'Buch', `${FAM} work`, { me: 2 }],
  ['empfehlen', 'Restaurant', 'friend work tourist'], ['empfehlen', 'Hotel', 'friend work tourist'],
  ['empfehlen', 'Suppe', 'guest', { ctx: 'rest' }], ['empfehlen', 'Wein', 'guest', { ctx: 'rest' }], ['empfehlen', 'Fisch', 'guest', { ctx: 'rest' }],
  ['zeigen', 'Fotos', `${FAM} work`, { me: 1 }], ['zeigen', 'Urlaubsfotos', 'adult sib old friend work', { me: 1 }],
  ['zeigen', 'Wohnung', 'adult old friend', { me: 1 }], ['zeigen', 'Garten', 'adult old friend', { me: 1 }],
  ['zeigen', 'Stadt', 'friend tourist adult old'], ['zeigen', 'Altstadt', 'tourist', { ctx: 'tour' }],
  ['zeigen', 'Zimmer', 'guest', { ctx: 'hotel', me: 1 }], ['zeigen', 'Weg', 'tourist guest', { me: 1 }], ['zeigen', 'Büro', 'Kollegin Kollege'],
  ['zeigen', 'Fotoalbum', 'friend adult old', { me: 1 }], ['zeigen', 'Ring', 'friend sib adult', { me: 1 }], ['zeigen', 'Video', 'friend sib adult', { me: 1 }],
  ['leihen', 'Fahrrad', 'sib friend neigh', { me: 1 }], ['leihen', 'Auto', 'sib friend adult neigh', { me: 1 }],
  ['leihen', 'Buch', 'sib friend work', { me: 1 }], ['leihen', 'Regenschirm', 'sib friend work neigh', { me: 1 }],
  ['leihen', 'Wörterbuch', 'sib friend', { me: 1 }], ['leihen', 'Handy', 'sib friend', { me: 1 }], ['leihen', 'Laptop', 'sib friend work', { me: 1 }],
  ['leihen', 'Geld', 'sib friend', { me: 1 }], ['leihen', 'DVD', 'sib friend', { me: 1 }], ['leihen', 'Kamera', 'sib friend adult', { me: 1 }],
  ['leihen', 'Koffer', 'sib friend adult neigh', { me: 1 }],
  ['kaufen', 'Eis', 'kid'], ['kaufen', 'Pullover', 'kid partner adult'], ['kaufen', 'Jacke', 'kid partner'], ['kaufen', 'Fahrrad', 'kid'],
  ['kaufen', 'Buch', 'kid sib adult old'], ['kaufen', 'Blumen', 'adult old partner'], ['kaufen', 'Fahrkarte', 'kid adult old sib friend', { me: 1 }],
  ['kaufen', 'Schokolade', 'kid'], ['kaufen', 'Kaffee', 'work friend'],
  ['erklären', 'Weg', 'tourist guest', { me: 1 }], ['erklären', 'Grammatik', 'sib friend kid school', { me: 1 }],
  ['erklären', 'Regel', 'kid friend school', { me: 1 }], ['erklären', 'Aufgabe', 'kid sib friend school work', { me: 1 }],
  ['erklären', 'Problem', 'work partner', { me: 1 }], ['erklären', 'Spiel', 'kid friend', { me: 1 }],
  ['erklären', 'Fernbedienung', 'old'], ['erklären', 'Handy', 'old'],
  ['erzählen', 'Geschichte', 'kid', { me: 1 }], ['erzählen', 'Märchen', 'kid', { me: 1 }], ['erzählen', 'Witz', 'friend work sib adult', { me: 2 }],
  ['erzählen', 'Neuigkeiten', 'adult old friend partner work', { me: 2 }],
  ['mitbringen', 'Kuchen', 'work friend adult old', { me: 2 }], ['mitbringen', 'Blumen', 'adult old partner friend'],
  ['mitbringen', 'Wein', 'friend adult', { me: 1 }], ['mitbringen', 'Geschenk', 'kid adult friend'], ['mitbringen', 'Buch', 'friend sib', { me: 2 }],
  ['mitbringen', 'Fotos', 'adult old friend', { me: 2 }], ['mitbringen', 'DVD', 'friend sib', { me: 2 }], ['mitbringen', 'Salat', 'friend', { me: 1 }],
  ['mitbringen', 'Schokolade', 'kid'],
  ['mitgeben', 'Brotdose', 'kid'], ['mitgeben', 'Jacke', 'kid'], ['mitgeben', 'Regenschirm', 'kid partner sib', { me: 1 }],
  ['mitgeben', 'Schlüssel', 'kid partner sib', { me: 1 }], ['mitgeben', 'Geld', 'kid'], ['mitgeben', 'Brief', 'partner sib'],
  ['mitgeben', 'Geschenk', 'friend sib'],
].map(([v, t, grp, o = {}]) => ({ v, t, grp: grp.split(' '), ...o }));

const SUBJ = [
  { de: 'ich', p: '1sg', poss: 'mein' }, { de: 'du', p: '2sg', poss: 'dein' },
  { de: 'er', p: '3sg', poss: 'sein' }, { de: 'sie', p: '3sg', poss: 'ihr' },
  { de: 'wir', p: '1pl', poss: 'unser', pl: 1 }, { de: 'ihr', p: '2pl', poss: 'euer', pl: 1 },
  { de: 'Paul', p: '3sg', poss: 'sein' }, { de: 'Lena', p: '3sg', poss: 'ihr' }, { de: 'Herr Wagner', p: '3sg', poss: 'sein' },
  { de: 'meine Schwester', p: '3sg', poss: 'ihr', not: ['Schwester'] },
  { de: 'mein Bruder', p: '3sg', poss: 'sein', not: ['Bruder'] },
  { de: 'meine Eltern', p: '3pl', poss: 'ihr', pl: 1, not: ['Eltern', 'Vater', 'Mutter', 'Oma', 'Opa', 'Großeltern'] },
];
const CTXS = {
  rest: [{ de: 'der Kellner', p: '3sg' }, { de: 'die Kellnerin', p: '3sg' }, { de: 'ich', p: '1sg' }, { de: 'wir', p: '1pl' }],
  hotel: [{ de: 'der Rezeptionist', p: '3sg' }, { de: 'die Hotelangestellte', p: '3sg' }, { de: 'ich', p: '1sg' }],
  tour: [{ de: 'die Reiseleiterin', p: '3sg' }, { de: 'der Stadtführer', p: '3sg' }, { de: 'ich', p: '1sg' }, { de: 'wir', p: '1pl' }],
};
// A possessive thing ("mein Fahrrad") only makes sense when it is lent, shown, given … – not bought or given as a present.
const OWNV = ['leihen', 'zeigen', 'geben', 'mitgeben', 'schicken', 'erklären', 'mitbringen'];
const PRREC = [{ de: 'mir', p: '1sg' }, { de: 'dir', p: '2sg' }, { de: 'uns', p: '1pl' }, { de: 'euch', p: '2pl' }];

const G_TR = { m: 'maskulin', f: 'feminin', n: 'neutral', pl: 'Plural' };
const DAT_OF = { m: 'ihm', n: 'ihm', f: 'ihr', pl: 'ihnen' };
const TIMES = ['morgen', 'heute Abend', 'am Wochenende', 'am Sonntag', 'nach dem Essen', 'später'];

// ---------------------------------------------------------------------------
// Builders
const recipsFor = (sc, subj = {}) => RECIP.filter((r) => (sc.grp.includes(r.grp) || sc.grp.includes(r.key))
  && !(subj.not ?? []).includes(r.key) && !(subj.pl && r.grp === 'partner'));

function recNP(rng, r, poss) {
  let type = r.det;
  if (type === 'any') type = rng.chance(0.5) ? 'def' : 'poss';
  if (type === 'poss' && !poss) type = 'def';
  const d = type === 'poss' ? poss : 'def';
  return { np: np(r, d, 'dat'), nom: np(r, d, 'nom'), akkForm: np(r, d, 'akk'), d };
}
function thNP(th, mode, poss, c) {
  if (mode === 'indef') return np(th, th.g === 'pl' || th.mass ? 'none' : 'ein', c);
  if (mode === 'own') return np(th, poss, c);
  return np(th, 'def', c);
}
function vform(v, p, tense, modal) {
  const i = pidx(p);
  if (tense === 'perf') return { fin: HABEN[i], end: v.pp, tense };
  if (tense === 'mod') return { fin: MOD[modal][i], end: v.inf, tense, modal };
  return { fin: v.pres[i], end: v.sep ?? '', tense };
}

/**
 * Statement item. o.cfg decides what must be available: NN/AN need a noun recipient, AN/PP need a definite thing.
 * o.th: 'indef' | 'def' | 'any'; o.pronRec: probability of mir/dir/uns/euch as recipient (DN/PP only).
 */
function mk(rng, o = {}) {
  const pool = SC.filter((s) => (!o.filter || o.filter(s)) && (o.th !== 'indef' || TH[s.t].indef));
  for (let n = 0; n < 300; n++) {
    const sc = rng.pick(pool);
    const subj = rng.pick(sc.ctx ? CTXS[sc.ctx] : SUBJ);
    const v = VB[sc.v], th = TH[sc.t];
    let dat;
    const canPron = ['DN', 'PP'].includes(o.cfg) && sc.me && !sc.ctx;
    if (canPron && rng.chance(o.pronRec ?? 0.3)) {
      const r = rng.pick(PRREC.filter((x) => x.p[0] !== subj.p[0]));
      dat = { np: null, pron: r.de, rec: null, person: r };
    } else {
      const rs = recipsFor(sc, subj);
      if (!rs.length) continue;
      const r = rng.pick(rs);
      dat = { ...recNP(rng, r, subj.poss), pron: PRON.dat[r.g], rec: r };
    }
    let mode;
    if (o.th === 'indef') mode = 'indef';
    else {
      const m = ['def', 'def'];
      if (th.own && subj.poss && OWNV.includes(sc.v)) m.push('own');
      if (o.th === 'any' && th.indef) m.push('indef', 'indef');
      mode = rng.pick(m);
    }
    const akk = { np: thNP(th, mode, subj.poss, 'akk'), nom: thNP(th, mode, subj.poss, 'nom'), datForm: thNP(th, mode, subj.poss, 'dat'), pron: mode === 'indef' ? null : PRON.akk[th.g], mode };
    const tense = o.tense ?? rng.pick(['pres', 'pres', 'perf', 'mod']);
    const vf = vform(v, subj.p, tense, rng.pick(Object.keys(MOD)));
    return { sc, v, th, subj, dat, akk, vf };
  }
  throw new Error('mk: no item');
}
const OBJ = {
  NN: (it) => [it.dat.np, it.akk.np],
  AN: (it) => [it.akk.pron, it.dat.np],
  DN: (it) => [it.dat.pron, it.akk.np],
  PP: (it) => [it.akk.pron, it.dat.pron],
};
const stoks = (it, objs, adv) => [it.subj.de, it.vf.fin, ...objs, adv, it.vf.end].filter(Boolean);
const S = (toks, p = '.') => cap(toks.filter(Boolean).join(' ')) + p;

const RULE = {
  NN: 'İki isim → önce <b>Dativ</b> (kime?), sonra <b>Akkusativ</b> (ne?).',
  AN: 'Zamir + isim → <b>zamir önce</b> gelir (kısa olan önce).',
  DN: 'Zamir + isim → <b>zamir önce</b> gelir (kısa olan önce).',
  PP: 'İki zamir → önce <b>Akkusativ</b>, sonra <b>Dativ</b>.',
};
const datWhy = (it) => (it.dat.rec
  ? `<i>${it.dat.np}</i> = Dativ (${G_TR[it.dat.rec.g]}${it.dat.rec.g === 'pl' ? ', isim sonunda -n' : ''})`
  : `<i>${it.dat.pron}</i> = Dativ zamiri`);

// ---------------------------------------------------------------------------
// Question/answer pairs: "Hast du deiner Frau den Krimi geschenkt? – Nein, ich habe ihn ihr noch nicht geschenkt."
const ADDR = {
  du: { p: '2sg', hab: 'hast', kann: 'kannst', poss: 'dein', ans: { p: '1sg', de: 'ich' } },
  ihr: { p: '2pl', hab: 'habt', kann: 'könnt', poss: 'euer', ans: { p: '1pl', de: 'wir' } },
  Sie: { p: '3pl', hab: 'haben', kann: 'können', poss: 'Ihr', ans: { p: '1sg', de: 'ich' } },
};
const MEREC = { mir: { du: 'dir', ihr: 'dir', Sie: 'Ihnen' }, uns: { du: 'euch', ihr: 'euch', Sie: 'Ihnen' } };

function qa(rng, o = {}) {
  const pool = o.pool ?? SC;
  for (let n = 0; n < 300; n++) {
    const sc = rng.pick(pool);
    if (o.exclude?.includes(sc)) continue;
    const v = VB[sc.v], th = TH[sc.t];
    const useMe = o.me ?? (!!sc.me && rng.chance(sc.ctx ? 0.75 : 0.4));
    if (useMe && !sc.me) continue;
    let addr = o.addr;
    if (!addr) addr = sc.ctx ? (useMe ? 'Sie' : 'du') : rng.weighted([{ k: 'du', weight: 6 }, { k: 'ihr', weight: 2 }, { k: 'Sie', weight: 1 }]).k;
    const A = ADDR[addr];
    let qD, aD, rec = null;
    if (useMe) { const m = rng.pick(['mir', 'uns']); qD = m; aD = MEREC[m][addr]; } else {
      const rs = recipsFor(sc);
      if (!rs.length) continue;
      rec = rng.pick(rs.filter((r) => !o.notRec?.includes(r.key)));
      if (!rec) continue;
      const d = rec.det === 'def' ? 'def' : rec.det === 'any' ? rng.pick(['def', A.poss]) : A.poss;
      qD = np(rec, d, 'dat'); aD = PRON.dat[rec.g];
    }
    const own = th.own && !sc.ctx && OWNV.includes(sc.v) && rng.chance(0.4);
    const qA = np(th, own ? A.poss : 'def', 'akk');
    const aA = PRON.akk[th.g];
    const forms = sc.v === 'schenken' ? ['pres', 'wann'] : ['req', 'pres', 'wann'];
    if (!useMe || sc.me === 2) forms.push('perf', 'perf', 'perf');
    const f = rng.pick((o.forms ?? forms).filter((x) => forms.includes(x)));
    const sep = v.sep ? ` ${v.sep}` : '';
    const S1 = A.ans.de, i1 = pidx(A.ans.p);
    const pres1 = v.pres[i1], presA = v.pres[pidx(A.p)];
    let q, ans;
    if (f === 'perf') {
      q = `${cap(A.hab)} ${addr} ${qD} ${qA} ${v.pp}?`;
      ans = rng.pick([
        [`Ja, ${S1} ${HABEN[i1]}`, `schon ${v.pp}.`], [`Ja, ${S1} ${HABEN[i1]}`, `gestern ${v.pp}.`],
        [`Nein, ${S1} ${HABEN[i1]}`, `noch nicht ${v.pp}.`], [`Nein, aber ${S1} ${pres1}`, `morgen${sep}.`],
      ]);
    } else if (f === 'req') {
      q = `${cap(A.kann)} ${addr} ${qD} bitte ${qA} ${v.inf}?`;
      ans = addr === 'Sie'
        ? rng.pick([[`Natürlich, ${S1} ${pres1}`, `sofort${sep}.`], [`Ja, gern. ${cap(S1)} ${pres1}`, `gleich${sep}.`]])
        : rng.pick([[`Klar, ${S1} ${pres1}`, `gleich${sep}.`], [`Ja, ${S1} ${MOD.können[i1]}`, `morgen ${v.inf}.`]]);
    } else if (f === 'pres') {
      q = `${cap(presA)} ${addr} ${qD} ${qA}${sep}?`;
      const adv = sc.ctx ? rng.pick(['sofort', 'gleich']) : ['leihen', 'geben'].includes(sc.v) ? 'gern' : rng.pick(TIMES);
      ans = sc.v === 'leihen' && rng.chance(0.25) ? [`Nein, ${S1} ${pres1}`, `nicht${sep}.`] : [`Ja, ${S1} ${pres1}`, `${adv}${sep}.`];
    } else {
      q = `Wann ${presA} ${addr} ${qD} ${qA}${sep}?`;
      ans = [`${cap(S1)} ${pres1}`, `${sc.ctx ? rng.pick(['sofort', 'gleich']) : rng.pick(TIMES)}${sep}.`];
    }
    return { sc, v, th, rec, q, pre: `${ans[0]} `, post: ` ${ans[1]}`, a: aA, d: aD, qA, qD, useMe, addr };
  }
  throw new Error('qa: no item');
}
const qaWhy = (x) => `<i>${x.qA}</i> → <b>${x.a}</b> (Akk., ${G_TR[x.th.g]}), <i>${x.qD}</i> → <b>${x.d}</b> (Dativ${x.useMe ? '; soran kişi açısından cevap verilir' : ''}). İki zamir: önce Akkusativ, sonra Dativ → <i>${x.a} ${x.d}</i>.`;

// ---------------------------------------------------------------------------
// "Da kann ich sie euch doch zeigen!" (targets the student's error *ihnen euch*)
const SEEN = [
  { th: 'deine Urlaubsfotos', g: 'pl', vp: 'noch nicht gesehen', v: 'zeigen', own: 1 },
  { th: 'dein neues Fahrrad', g: 'n', vp: 'noch nicht gesehen', v: 'zeigen', own: 1 },
  { th: 'deine neue Wohnung', g: 'f', vp: 'noch nicht gesehen', v: 'zeigen', own: 1 },
  { th: 'deinen neuen Ring', g: 'm', vp: 'noch nicht gesehen', v: 'zeigen', own: 1 },
  { th: 'deinen Garten', g: 'm', vp: 'noch nicht gesehen', v: 'zeigen', own: 1 },
  { th: 'das Video von der Party', g: 'n', vp: 'noch nicht gesehen', v: 'schicken' },
  { th: 'die Fotos von der Hochzeit', g: 'pl', vp: 'noch nicht gesehen', v: 'schicken' },
  { th: 'den neuen Krimi', g: 'm', vp: 'noch nicht gelesen', v: 'leihen' },
  { th: 'das Buch über Berlin', g: 'n', vp: 'noch nicht gelesen', v: 'leihen' },
  { th: 'deine neue Adresse', g: 'f', vp: 'noch nicht', v: 'schicken', own: 1 },
  { th: 'deine Telefonnummer', g: 'f', vp: 'noch nicht', v: 'geben', own: 1 },
  { th: 'den Link zur Mediathek', g: 'm', vp: 'noch nicht', v: 'schicken' },
  { th: 'das Rezept für den Kuchen', g: 'n', vp: 'noch nicht', v: 'geben' },
  { th: 'die Einladung zur Party', g: 'f', vp: 'noch nicht', v: 'geben' },
];
const WHO = [
  { de: 'ich', hab: 'habe', d: 'dir', first: 1 }, { de: 'wir', hab: 'haben', d: 'euch', first: 1 }, { de: 'wir', hab: 'haben', d: 'euch', first: 1 },
  { de: 'meine Eltern', hab: 'haben', d: 'ihnen' }, { de: 'die Kinder', hab: 'haben', d: 'ihnen' }, { de: 'mein Bruder', hab: 'hat', d: 'ihm' },
  { de: 'meine Schwester', hab: 'hat', d: 'ihr' }, { de: 'Paul', hab: 'hat', d: 'ihm' }, { de: 'Lena', hab: 'hat', d: 'ihr' }, { de: 'meine Oma', hab: 'hat', d: 'ihr' },
];
const AKK_OF_DAT = { mir: 'mich', dir: 'dich', ihm: 'ihn', ihr: 'sie', ihnen: 'sie' };
const OTHER_DAT = { dir: 'mir', euch: 'uns', ihm: 'ihr', ihr: 'ihm', ihnen: 'ihm' };
const OTHER_AKK = { ihn: 'es', es: 'ihn', sie: 'es' };

function pairItem(rng) {
  const s = rng.pick(SEEN), who = rng.pick(WHO), v = VB[s.v];
  const a = PRON.akk[s.g], d = who.d;
  const stmt = `${cap(who.de)} ${who.hab} ${s.th} ${s.vp}.`;
  let resp;
  if (!s.own && !who.first && rng.chance(0.5)) resp = `Dann ${v.imp} ___ doch!`;
  else resp = rng.pick([`Da kann ich ___ doch ${v.inf}!`, `Kein Problem, ich ${v.pres[0]} ___ heute Abend${v.sep ? ` ${v.sep}` : ''}.`]);
  const right = `${a} ${d}`;
  const cands = [`${d} ${a}`, `${DAT_OF[s.g]} ${d}`, `${a} ${AKK_OF_DAT[d] ?? OTHER_DAT[d]}`, `${a} ${OTHER_DAT[d]}`, `${OTHER_AKK[a]} ${d}`];
  const wrong = [];
  for (const c of cands) {
    const [x, y] = c.split(' ');
    if (c === right || x === y || wrong.includes(c)) continue;
    wrong.push(c);
  }
  const choices = rng.shuffle([right, ...wrong.slice(0, 3)]);
  const recWhy = who.first ? `<i>${who.de}</i> → cevapta <b>${d}</b> (bakış açısı değişir)` : `<i>${who.de}</i> → <b>${d}</b> (Dativ)`;
  const trap = wrong.slice(0, 3).find((c) => c.startsWith(DAT_OF[s.g] + ' '));
  return {
    kind: 'mc', instruction: 'Was ist richtig? Kreuzen Sie an.', stem: `${stmt}<br>– ${resp}`, choices, answer: choices.indexOf(right),
    explain: `<i>${s.th}</i> → <b>${a}</b> (Akkusativ), ${recWhy}. İki zamir: önce Akkusativ, sonra Dativ → <b>${right}</b>.${trap ? ` <i>${DAT_OF[s.g]}</i> Dativ'dir; burada nesne Akkusativ olmalı.` : ''}`,
  };
}

// Whole sentences: one correct, three ungrammatical (never just "other meaning").
function sentenceItem(rng) {
  const cfg = rng.pick(['NN', 'NN', 'AN', 'DN', 'DN', 'PP']);
  const it = mk(rng, { cfg, th: cfg === 'NN' ? 'indef' : cfg === 'DN' ? 'any' : 'def', pronRec: 0.3 });
  const D = it.dat, A = it.akk;
  const right = S(stoks(it, OBJ[cfg](it)));
  const W = [];
  const F = [];
  const add = (objs, why, fallback = false) => (fallback ? F : W).push({ s: S(stoks(it, objs)), why });
  if (cfg === 'NN') {
    add([D.akkForm, A.np], `<i>${D.akkForm}</i>: kişi Dativ olmalı → <i>${D.np}</i>`);
    if (D.rec.g === 'pl' && D.np !== D.akkForm && /[^n]$/.test(D.rec.sg)) add([D.np.replace(/n$/, ''), A.np], 'çoğul Dativ\'de isim de -n alır');
    if (D.rec.g !== 'f') add([A.np, D.np], 'iki isimde önce Dativ gelir');
    if (it.th.g === 'm') add([D.np, A.nom], `<i>${A.nom}</i> Nominativ'dir; Akkusativ → <i>${A.np}</i>`);
    add([D.np, A.datForm], 'şey Akkusativ olmalı');
    if (D.rec.g === 'f') add([np({ ...D.rec, g: 'm' }, D.d, 'dat'), A.np], 'feminin Dativ: der/meiner (-er)', true);
  } else if (cfg === 'AN') {
    add([D.np, A.pron], 'zamir isimden önce gelir');
    add([DAT_OF[it.th.g], D.np], `<i>${DAT_OF[it.th.g]}</i> Dativ zamiridir; şey için Akkusativ <i>${A.pron}</i>`);
    add([A.pron, D.akkForm], `kişi Dativ olmalı → <i>${D.np}</i>`);
  } else if (cfg === 'DN') {
    add([A.np, D.pron], 'zamir isimden önce gelir');
    const ak = D.rec ? PRON.akk[D.rec.g] : AKK_OF_DAT[D.pron];
    if (ak && ak !== D.pron) add([ak, A.np], `<i>${ak}</i> Akkusativ'dir; kişi Dativ olmalı → <i>${D.pron}</i>`);
    add([D.pron, A.datForm], 'şey Akkusativ olmalı');
    if (it.th.g === 'm' && A.mode !== 'own') add([D.pron, A.nom], `<i>${A.nom}</i> Nominativ'dir`);
  } else {
    add([D.pron, A.pron], 'iki zamirde önce Akkusativ gelir');
    const ak = D.rec ? PRON.akk[D.rec.g] : AKK_OF_DAT[D.pron];
    if (ak && ak !== D.pron) add([A.pron, ak], `kişi Dativ olmalı → <i>${D.pron}</i>`, ak === A.pron);
    add([DAT_OF[it.th.g], D.pron], `şey Akkusativ olmalı → <i>${A.pron}</i>`, DAT_OF[it.th.g] === D.pron);
  }
  const wrong = [];
  for (const w of [...rng.shuffle(W), ...F]) if (w.s !== right && !wrong.some((x) => x.s === w.s)) wrong.push(w);
  const opts = rng.shuffle([right, ...wrong.slice(0, 3).map((w) => w.s)]);
  return {
    kind: 'mc', instruction: 'Welcher Satz ist richtig?', choices: opts, answer: opts.indexOf(right),
    explain: `${RULE[cfg]} ${datWhy(it)}. Doğru: <i>${right}</i>`,
  };
}

// ---------------------------------------------------------------------------
// Dialogue themes for the bulk gap text
const byKeys = (...keys) => SC.filter((s) => keys.some((k) => {
  const [v, t, ctx] = k.split(':');
  return s.v === v && (t === '*' || s.t === t) && (ctx ? s.ctx === ctx : !s.ctx);
}));
const THEMES = [
  { pool: byKeys('geben:Schlüssel', 'leihen:Koffer', 'leihen:Kamera', 'zeigen:Urlaubsfotos', 'schicken:Postkarte', 'schicken:Urlaubsfotos', 'mitbringen:Geschenk', 'schicken:Adresse') },
  { pool: byKeys('schenken:*', 'schicken:Einladung', 'mitbringen:Kuchen', 'mitbringen:Blumen', 'mitbringen:Wein', 'kaufen:Blumen') },
  { pool: byKeys('mitgeben:*', 'erzählen:Geschichte', 'erzählen:Märchen', 'erklären:Aufgabe', 'erklären:Regel', 'erklären:Spiel', 'kaufen:Eis', 'kaufen:Schokolade', 'kaufen:Fahrkarte') },
  { pool: byKeys('schicken:EMail', 'schicken:Link', 'erklären:Problem', 'geben:Telefonnummer', 'geben:Adresse', 'mitbringen:Kuchen', 'zeigen:Büro', 'erzählen:Neuigkeiten', 'zeigen:Fotos') },
  { pool: byKeys('empfehlen:Film', 'empfehlen:Serie', 'empfehlen:Krimi', 'empfehlen:Buch', 'leihen:DVD', 'leihen:Buch', 'zeigen:Video', 'schicken:Link', 'geben:Fernbedienung', 'bringen:Fernsehzeitung') },
  { pool: byKeys('bringen:*:rest', 'geben:Speisekarte:rest'), labels: ['Gast', 'Kellner'], addr: 'Sie', me: true, forms: ['req', 'pres'], order: ['Speisekarte', 'Wasser', 'Suppe', 'Kaffee', 'Rechnung'] },
];
const NAMES = ['Mia', 'Ben', 'Lea', 'Jonas', 'Sara', 'Tim', 'Nina', 'Max'];
const ALLPRON = ['ihn', 'ihm', 'sie', 'ihr', 'ihnen', 'es', 'dir', 'dich', 'euch', 'uns', 'mir', 'mich'];

const gap = (a, extra = []) => ({ gap: true, answers: [a, ...extra] });
const L = (i) => String.fromCharCode(97 + i);

export default {
  id: 'dat-akk',
  unit: 'L15',
  title: 'Dativ + Akkusativ: kelime sırası',
  short: 'Kişi = Dativ (kime?), şey = Akkusativ (ne?). İki isim: Dat → Akk. İki zamir: Akk → Dat. Zamir + isim: zamir önce.',
  explanation: `
<p>Bazı fiiller iki nesne alır: <b>Dativ = kişi</b> (Wem? kime?) ve <b>Akkusativ = şey</b> (Was? neyi?).<br>
<i>geben (du gibst, er gibt), schenken, schicken, bringen (gebracht), empfehlen (du empfiehlst, er empfiehlt; empfohlen), zeigen, leihen (geliehen), kaufen, erklären, erzählen, mitbringen (er bringt … mit), mitgeben (er gibt … mit)</i></p>
<table class="tbl"><tr><th>Nesneler</th><th>Sıra</th><th>Örnek</th></tr>
<tr><td>isim + isim (uzun + uzun)</td><td><b>Dativ → Akkusativ</b></td><td>Ich leihe <u>meinem Bruder</u> <u>das Fahrrad</u>.</td></tr>
<tr><td>Akk. zamir + Dat. isim</td><td><b>zamir önce</b></td><td>Ich leihe <u>es</u> meinem Bruder.</td></tr>
<tr><td>Dat. zamir + Akk. isim</td><td><b>zamir önce</b></td><td>Ich leihe <u>ihm</u> das Fahrrad.</td></tr>
<tr><td>zamir + zamir (kısa + kısa)</td><td><b>Akkusativ → Dativ</b></td><td>Ich leihe <u>es ihm</u>.</td></tr></table>
<p>Kısa kural: <b>kısa olan önce</b>; ikisi de uzunsa Dativ önce, ikisi de kısaysa Akkusativ önce.</p>
<table class="tbl"><tr><th></th><th>ich</th><th>du</th><th>er</th><th>sie</th><th>es</th><th>wir</th><th>ihr</th><th>sie (Pl.)</th><th>Sie</th></tr>
<tr><td>Akk.</td><td>mich</td><td>dich</td><td>ihn</td><td>sie</td><td>es</td><td>uns</td><td>euch</td><td>sie</td><td>Sie</td></tr>
<tr><td>Dat.</td><td>mir</td><td>dir</td><td>ihm</td><td>ihr</td><td>ihm</td><td>uns</td><td>euch</td><td>ihnen</td><td>Ihnen</td></tr></table>
<p><b>Dativ artikelleri:</b> dem/meinem (m, n), der/meiner (f), den/meinen + isim <b>-n</b> (Pl.): <i>den Kindern, meinen Freunden</i>.</p>
<ul>
<li><i>Der Kellner empfiehlt den Gästen den Fisch.</i> → <i>Er empfiehlt ihn den Gästen.</i> → <i>Er empfiehlt ihnen den Fisch.</i> → <i>Er empfiehlt ihn ihnen.</i></li>
<li><i>Hast du deiner Oma die Postkarte geschickt? – Ja, ich habe sie ihr gestern geschickt.</i></li>
<li><i>Kannst du mir den Schlüssel geben? – Klar, ich gebe ihn dir gleich.</i> (mir → dir: bakış açısı değişir)</li>
<li><i>Bringst du uns den Kuchen mit? – Ja, ich bringe ihn euch mit.</i></li>
</ul>
<p><b>Tipik hatalar:</b> <s>Da kann ich ihnen euch doch zeigen.</s> → <b>Da kann ich sie euch doch zeigen.</b> (die Fotos = Akk. → <i>sie</i>; <i>ihnen</i> Dativ'dir) ·
<s>Ich leihe ihr es.</s> → <b>Ich leihe es ihr.</b> · <s>Ich schenke den Kinder …</s> → <b>den Kindern</b>.</p>`,
  generators: [
    {
      id: 'pron2', label: 'İki zamir (Akk + Dat)', weight: 3,
      make(rng) {
        const x = qa(rng);
        return {
          kind: 'gaps', instruction: 'Ergänzen Sie die Pronomen.',
          segments: [`${x.q}\n– ${x.pre}`, gap(x.a), ' ', gap(x.d), x.post],
          hint: 'Önce Akkusativ, sonra Dativ zamiri.', explain: qaWhy(x),
        };
      },
    },
    {
      id: 'pron1', label: 'Tek ismi zamirle değiştir', weight: 3,
      make(rng) {
        const segs = [], why = [];
        const used = [];
        rng.shuffle(['A', 'D']).forEach((k, i) => {
          const it = mk(rng, { cfg: 'NN', th: 'def', filter: (s) => !used.includes(s.v) });
          used.push(it.sc.v);
          const full = S(stoks(it, OBJ.NN(it)));
          const target = k === 'A' ? it.akk.np : it.dat.np;
          const gaps = k === 'A' ? [it.akk.pron, it.dat.np] : [it.dat.pron, it.akk.np];
          const head = cap([it.subj.de, it.vf.fin].join(' '));
          segs.push(`${L(i)}) ${full} (${target} → Pronomen)\n→ ${head} `, gap(gaps[0]), ' ', gap(gaps[1]), `${it.vf.end ? ` ${it.vf.end}` : ''}.${i === 0 ? '\n' : ''}`);
          why.push(k === 'A'
            ? `${L(i)}) <i>${target}</i> → <b>${it.akk.pron}</b> (Akk., ${G_TR[it.th.g]}); zamir isimden önce: <i>${it.akk.pron} ${it.dat.np}</i>.`
            : `${L(i)}) <i>${target}</i> → <b>${it.dat.pron}</b> (Dativ, ${G_TR[it.dat.rec.g]}); zamir isimden önce: <i>${it.dat.pron} ${it.akk.np}</i>.`);
        });
        return { kind: 'gaps', instruction: 'Ersetzen Sie das Nomen durch ein Pronomen. Ergänzen Sie.', segments: segs, explain: why.join('<br>') };
      },
    },
    {
      id: 'order', label: 'Cümle kur', weight: 3,
      make(rng) {
        const cfg = rng.pick(['NN', 'NN', 'AN', 'DN', 'PP', 'PP']);
        const it = mk(rng, { cfg, th: cfg === 'NN' ? 'indef' : cfg === 'DN' ? 'any' : 'def', tense: rng.pick(['pres', 'perf', 'perf', 'mod']), pronRec: 0.35 });
        let adv = null;
        if (cfg === 'PP' && rng.chance(0.7)) {
          adv = it.vf.tense === 'perf' ? rng.pick(['schon', 'gestern', 'noch nicht']) : it.vf.tense === 'mod' ? rng.pick(['morgen', 'heute']) : rng.pick(['morgen', 'heute Abend', 'gern', 'sofort']);
        }
        const objs = OBJ[cfg](it);
        const chunk = `${it.subj.de} ${it.vf.fin}`;
        const seq = [chunk, ...objs, adv, it.vf.end].filter(Boolean);
        let stem;
        if (cfg === 'NN') stem = undefined;
        else if (cfg === 'AN') stem = `(${it.akk.np} → ${it.akk.pron})`;
        else if (cfg === 'DN') stem = it.dat.rec ? `(${it.dat.np} → ${it.dat.pron})` : `(${it.v.inf}: Wem? ${it.dat.pron} – Was? ${it.akk.np})`;
        else stem = `(${it.akk.np} → ${it.akk.pron}, ${it.dat.rec ? `${it.dat.np} → ${it.dat.pron}` : `Dativ: ${it.dat.pron}`})`;
        return {
          kind: 'order', instruction: 'Schreiben Sie Sätze.', stem, tokens: rng.shuffle(seq), accept: [seq], answerText: S(seq),
          explain: `${RULE[cfg]}${cfg === 'PP' && adv ? ' Zamirler zaman/olumsuzluk kelimesinden de önce gelir.' : ''}${it.vf.end && it.vf.tense !== 'pres' ? ` <i>${it.vf.end}</i> en sonda.` : ''}`,
        };
      },
    },
    {
      id: 'forms', label: 'Doğru biçim (Dat/Akk)', weight: 2,
      make(rng) {
        const segs = [], why = [];
        const used = [];
        for (let i = 0; i < 3; i++) {
          const tense = i < 2 ? 'pres' : rng.pick(['perf', 'mod']);
          const it = mk(rng, { cfg: 'NN', th: 'any', tense, filter: (s) => !used.includes(s.v) && (i > 0 || ['geben', 'empfehlen', 'mitgeben', 'mitbringen'].includes(s.v)) });
          used.push(it.sc.v);
          const D = it.dat, A = it.akk;
          segs.push(`${L(i)}) ${cap(it.subj.de)} `);
          if (tense === 'pres') segs.push(gap(it.vf.fin), ` (${it.v.inf}) `); else segs.push(`${it.vf.fin} `);
          segs.push(gap(D.np), ` (${D.nom}) `, gap(A.np), ` (${A.nom})${it.vf.end ? ` ${it.vf.end}` : ''}.${i < 2 ? '\n' : ''}`);
          const vWhy = tense === 'pres' ? `<b>${it.vf.fin}</b>${it.v.note ? ` (${it.v.note})` : ''} · ` : '';
          const aWhy = A.np === A.nom ? `<b>${A.np}</b> (Akk., ${G_TR[it.th.g]}: değişmez)` : `<b>${A.np}</b> (Akk., ${G_TR[it.th.g]})`;
          why.push(`${L(i)}) ${vWhy}<b>${D.np}</b> (Dativ, ${G_TR[D.rec.g]}${D.rec.g === 'pl' ? ' + isim -n' : ''}) · ${aWhy}`);
        }
        return {
          kind: 'gaps', instruction: 'Ergänzen Sie die Sätze. Achten Sie auf Dativ und Akkusativ.', segments: segs,
          hint: 'Wem? → Dativ (dem/der/den …-n) · Was? → Akkusativ (den/die/das)', explain: why.join('<br>'),
        };
      },
    },
    {
      id: 'correct', label: 'Doğru cümleyi seç', weight: 3,
      make(rng) { return rng.chance(0.45) ? pairItem(rng) : sentenceItem(rng); },
    },
    {
      id: 'dialog', label: 'Diyalog (kutudan zamir)', weight: 2,
      make(rng) {
        const th = rng.pick(THEMES);
        const [nA, nB] = th.labels ?? rng.sample(NAMES, 2);
        const segs = [], why = [], ans = [];
        const used = [], recs = [];
        const seq = th.order ? rng.sample(th.order, 3).sort((a, b) => th.order.indexOf(a) - th.order.indexOf(b)) : null;
        for (let i = 0; i < 3; i++) {
          const pool = th.pool.filter((s) => (seq ? s.t === seq[i] : !used.some((u) => u.t === s.t)));
          const x = qa(rng, { pool, addr: th.addr ?? 'du', me: th.me, forms: th.forms, notRec: recs });
          used.push(x.sc);
          if (x.rec) recs.push(x.rec.key);
          segs.push(`${nA}: ${i > 0 && rng.chance(0.4) ? 'Und noch etwas: ' : ''}${x.q}\n${nB}: ${x.pre}`, gap(x.a), ' ', gap(x.d), `${x.post}${i < 2 ? '\n' : ''}`);
          ans.push(x.a, x.d);
          why.push(`${i + 1}. <i>${x.qA}</i> → <b>${x.a}</b>, <i>${x.qD}</i> → <b>${x.d}</b>`);
        }
        const extra = rng.sample(ALLPRON.filter((p) => !ans.map((a) => a.toLowerCase()).includes(p)), 2);
        return {
          kind: 'gaps', instruction: 'Ergänzen Sie die Pronomen.', box: rng.shuffle([...ans, ...extra]), segments: segs,
          explain: `${why.join('<br>')}<br>İki zamir: önce Akkusativ, sonra Dativ.`,
        };
      },
    },
  ],
};
