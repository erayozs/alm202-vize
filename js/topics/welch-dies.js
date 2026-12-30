// L21 — welch- / dies- / der, das, die (Demonstrativpronomen) + was für ein
import { adjEnding, det } from '../lib/de.js';

const END = {
  m: { nom: 'er', akk: 'en', dat: 'em' },
  n: { nom: 'es', akk: 'es', dat: 'em' },
  f: { nom: 'e', akk: 'e', dat: 'er' },
  pl: { nom: 'e', akk: 'e', dat: 'en' },
};
const DEM = {
  m: { nom: 'der', akk: 'den', dat: 'dem' },
  n: { nom: 'das', akk: 'das', dat: 'dem' },
  f: { nom: 'die', akk: 'die', dat: 'der' },
  pl: { nom: 'die', akk: 'die', dat: 'denen' },
};
const welch = (g, c) => 'welch' + END[g][c];
const dies = (g, c) => 'dies' + END[g][c];
const G_TR = { m: 'maskulin', n: 'neutrum', f: 'feminin', pl: 'Plural' };
const C_TR = { nom: 'Nominativ', akk: 'Akkusativ', dat: 'Dativ' };
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const letter = (i) => String.fromCharCode(97 + i);
const uniq = (a) => [...new Set(a)];

// noun -> gender ; plural nouns: dative form
const N = {
  Mantel: 'm', Rock: 'm', Pullover: 'm', Anzug: 'm', Kleid: 'n', Hemd: 'n', 'T-Shirt': 'n', Jacke: 'f', Hose: 'f', Bluse: 'f',
  Schlüssel: 'm', Geldbeutel: 'm', Ausweis: 'm', Regenschirm: 'm', Koffer: 'm', Rucksack: 'm', Laptop: 'm', Ring: 'm',
  Handy: 'n', Fahrrad: 'n', Auto: 'n', Buch: 'n', Geldbörse: 'f', Tasche: 'f', Brille: 'f', Kamera: 'f', Uhr: 'f', Krawatte: 'f',
  Tür: 'f', Fenster: 'n', Schloss: 'n', Lampe: 'f', Glühbirne: 'f', Stuhl: 'm',
  Mann: 'm', Frau: 'f', Kind: 'n', Mädchen: 'n',
  Bus: 'm', Zug: 'm', Straßenbahn: 'f', 'U-Bahn': 'f', Schiff: 'n', Fähre: 'f',
  Haus: 'n', Wohnung: 'f', Straße: 'f', Hotel: 'n', Zimmer: 'n', Zelt: 'n', Pension: 'f', Büro: 'n', Geschäft: 'n', Firma: 'f',
  Supermarkt: 'm', Club: 'm', Café: 'n', Ausstellung: 'f', Kino: 'n', Disco: 'f', Garten: 'm', Baum: 'm', Bushaltestelle: 'f', Kiosk: 'm',
  Film: 'm', Krimi: 'm', Zeitung: 'f', Kurs: 'm', 'EC-Karte': 'f', Kreditkarte: 'f', Bild: 'n',
  Stadt: 'f', Dorf: 'n', Hund: 'm', Hammer: 'm', Stein: 'm', Urlaub: 'm', Reise: 'f', Roller: 'm',
};
const PL = {
  Schuhe: 'Schuhen', Stiefel: 'Stiefeln', Handschuhe: 'Handschuhen', Leute: 'Leuten', Kinder: 'Kindern', Fahrräder: 'Fahrrädern',
  Bücher: 'Büchern', Bilder: 'Bildern', Karten: 'Karten',
};
const isPl = (n) => n in PL;
const gen = (n) => (isPl(n) ? 'pl' : N[n]);
const form = (n, c) => (isPl(n) && c === 'dat' ? PL[n] : n);
const ART = { m: 'der', n: 'das', f: 'die', pl: 'die' };
const withArt = (n) => (n === 'Leute' ? 'die Leute (Plural)' : `${ART[gen(n)]} ${n}${isPl(n) ? ' (Plural)' : ''}`);

const CLOTHES = ['Mantel', 'Rock', 'Pullover', 'Anzug', 'Kleid', 'Hemd', 'T-Shirt', 'Jacke', 'Hose', 'Bluse', 'Schuhe', 'Stiefel', 'Handschuhe'];
const THINGS = ['Schlüssel', 'Geldbeutel', 'Ausweis', 'Regenschirm', 'Koffer', 'Handy', 'Fahrrad', 'Buch', 'Geldbörse', 'Tasche', 'Brille', 'Handschuhe', 'Bücher'];
const PEOPLE = ['Mann', 'Frau', 'Kind', 'Mädchen', 'Leute', 'Kinder'];
const HERE = ['hier', 'da', 'dort'];
const WHO = ['da', 'dort', 'mit der Brille', 'mit den dunklen Haaren'];

// q: rest of the question after "welch- NOUN" ("sg|pl" verb forms); t: endings of the answer; dies:false = answer only with der/die/das
const CTX = [
  { c: 'nom', q: 'gefällt|gefallen dir besser?', n: CLOTHES, t: HERE, why: 'Cümlenin <b>öznesi</b> (hangisi hoşuna gidiyor?) → Nominativ' },
  { c: 'nom', q: 'gehört|gehören dir?', n: THINGS, t: HERE, why: '<i>gehören</i>: ait olan şey <b>özne</b>dir (kişi = Dativ: dir) → Nominativ' },
  { c: 'nom', q: 'ist|sind am billigsten?', n: CLOTHES, t: HERE, why: '<i>sein</i> fiilinin <b>öznesi</b> → Nominativ' },
  { c: 'nom', q: 'passt|passen dir am besten?', n: CLOTHES, t: HERE, why: '<i>passen</i>: uyan şey <b>özne</b>dir (kişi = Dativ: dir) → Nominativ' },
  { c: 'nom', q: 'fährt zum Bahnhof?', n: ['Bus', 'Straßenbahn', 'U-Bahn', 'Zug'], t: ['da', 'dort drüben'], why: 'Giden araç cümlenin <b>öznesi</b> → Nominativ' },
  { c: 'nom', q: 'ist kaputt?', n: ['Handy', 'Fahrrad', 'Brille', 'Regenschirm', 'Tür', 'Fenster', 'Schloss', 'Lampe', 'Glühbirne', 'Stuhl'], t: HERE, why: '<i>sein</i> fiilinin <b>öznesi</b> → Nominativ' },
  { c: 'nom', q: 'hat|haben den Einbruch gesehen?', n: PEOPLE, t: WHO, why: 'Gören kişi = <b>özne</b> → Nominativ (Akkusativ olan: den Einbruch)' },
  { c: 'akk', q: 'möchtest du anprobieren?', n: CLOTHES, t: HERE, why: '<i>anprobieren</i> + <b>Akkusativ</b> (neyi?)' },
  { c: 'akk', q: 'nimmst du mit?', n: ['Tasche', 'Koffer', 'Rucksack', 'Regenschirm', 'Buch', 'Jacke', 'Kamera', 'Schuhe', 'Bücher'], t: HERE, why: '<i>mitnehmen</i> + <b>Akkusativ</b> (neyi?)' },
  { c: 'akk', q: 'wollte der Dieb stehlen?', n: ['Laptop', 'Handy', 'Kamera', 'Fahrrad', 'Tasche', 'Geldbeutel', 'Ring', 'Uhr', 'Bilder', 'Fahrräder'], t: HERE, why: '<i>stehlen</i> + <b>Akkusativ</b> (neyi? – özne: der Dieb)' },
  { c: 'akk', q: 'hat die Polizei gefunden?', n: ['Auto', 'Tasche', 'Ring', 'Schlüssel', 'Rucksack', 'Fahrrad', 'Kamera', 'Fahrräder', 'Bilder'], t: HERE, why: '<i>finden</i> + <b>Akkusativ</b> (neyi? – özne: die Polizei)' },
  { c: 'akk', q: 'meinen Sie?', n: [...PEOPLE, 'Auto', 'Haus', 'Tasche', 'Schlüssel'], t: HERE, why: '<i>meinen</i> + <b>Akkusativ</b> (kimi/neyi kastediyorsunuz?)' },
  { c: 'akk', q: 'haben Sie vor dem Haus gesehen?', n: PEOPLE, t: WHO, why: '<i>sehen</i> + <b>Akkusativ</b> (kimi gördünüz?)' },
  { c: 'akk', q: 'kennst du?', n: PEOPLE, t: WHO, why: '<i>kennen</i> + <b>Akkusativ</b> (kimi tanıyorsun?)' },
  { c: 'akk', q: 'soll ich reparieren?', n: ['Fahrrad', 'Lampe', 'Tür', 'Schloss', 'Stuhl', 'Fenster', 'Fahrräder'], t: HERE, why: '<i>reparieren</i> + <b>Akkusativ</b> (neyi?)' },
  { c: 'akk', q: 'möchtest du lesen?', n: ['Buch', 'Zeitung', 'Krimi', 'Bücher'], t: HERE, why: '<i>lesen</i> + <b>Akkusativ</b> (neyi?)' },
  { c: 'akk', q: 'müssen wir sperren lassen?', n: ['EC-Karte', 'Kreditkarte', 'Karten'], t: HERE, why: '<i>sperren</i> + <b>Akkusativ</b> (neyi?)' },
  { c: 'akk', p: 'für', q: 'interessierst du dich?', n: ['Film', 'Kurs', 'Ausstellung', 'Buch', 'Bilder', 'Bild'], t: HERE, why: '<b>für</b> her zaman Akkusativ ister' },
  { c: 'akk', p: 'in', q: 'gehen wir heute Abend?', n: ['Club', 'Café', 'Kino', 'Disco', 'Ausstellung'], t: ['am Bahnhof', 'am Marktplatz', 'in der Schillerstraße'], dies: false, why: '<i>in + gehen</i> → Wohin? (nereye) → Akkusativ' },
  { c: 'akk', p: 'auf', q: 'wartest du?', n: ['Bus', 'Zug', 'Straßenbahn', 'Fähre', 'Schiff'], t: ['um acht Uhr', 'um halb zehn', 'nach Hamburg'], dies: false, not: { Straßenbahn: 'nach Hamburg' }, why: '<i>warten <b>auf</b></i> + Akkusativ' },
  { c: 'dat', p: 'in', q: 'wohnst du?', n: ['Haus', 'Wohnung', 'Straße'], t: ['da', 'dort drüben', 'am Park'], why: '<i>in + wohnen</i> → Wo? (nerede) → Dativ' },
  { c: 'dat', p: 'mit', q: 'fährst du?', n: ['Bus', 'Zug', 'Straßenbahn', 'Fähre', 'Schiff', 'U-Bahn'], t: ['um acht Uhr', 'um halb zehn', 'um 17.20 Uhr'], dies: false, why: '<b>mit</b> her zaman Dativ ister' },
  { c: 'dat', p: 'mit', q: 'hast du gesprochen?', n: PEOPLE, t: WHO, why: '<b>mit</b> her zaman Dativ ister' },
  { c: 'dat', p: 'zu', q: 'passt die Tasche am besten?', n: CLOTHES.filter((x) => x !== 'Handschuhe'), t: HERE, why: '<i>passen <b>zu</b></i> → zu her zaman Dativ ister' },
  { c: 'dat', p: 'von', q: 'sprecht ihr?', n: ['Buch', 'Film', 'Ausstellung', 'Mann', 'Frau', 'Leute', 'Bilder', 'Haus'], t: HERE, why: '<b>von</b> her zaman Dativ ister' },
  { c: 'dat', p: 'in', q: 'war das Geld?', n: ['Tasche', 'Jacke', 'Koffer', 'Rucksack', 'Auto', 'Geldbeutel', 'Mantel'], t: HERE, why: '<i>in + sein</i> → Wo? (nerede) → Dativ' },
  { c: 'dat', p: 'aus', q: 'ist der Täter gekommen?', n: ['Haus', 'Wohnung', 'Geschäft', 'Garten', 'Supermarkt', 'Hotel'], t: ['da', 'dort drüben'], why: '<b>aus</b> her zaman Dativ ister' },
  { c: 'dat', p: 'an', q: 'hat der Mann gestanden?', n: ['Fenster', 'Tür', 'Auto', 'Bushaltestelle', 'Kiosk', 'Baum'], t: HERE, why: '<i>an + stehen</i> → Wo? (nerede) → Dativ' },
  { c: 'dat', q: 'hast du geholfen?', n: PEOPLE, t: WHO, why: '<i>helfen</i> + <b>Dativ</b> (kime?)' },
  { c: 'dat', q: 'gehört der Ausweis?', n: ['Mann', 'Frau', 'Kind', 'Mädchen'], t: WHO, why: '<i>gehören</i> + <b>Dativ</b> (kime ait? – özne: der Ausweis)' },
  { c: 'dat', p: 'in', q: 'habt ihr übernachtet?', n: ['Hotel', 'Zimmer', 'Zelt', 'Pension'], t: ['da', 'dort', 'mit dem Blick aufs Meer'], not: { Zelt: 'mit dem Blick aufs Meer' }, why: '<i>in + übernachten</i> → Wo? (nerede) → Dativ' },
  { c: 'dat', p: 'in', q: 'arbeitest du?', n: ['Büro', 'Geschäft', 'Café', 'Firma', 'Supermarkt', 'Hotel'], t: ['da', 'dort drüben', 'am Marktplatz'], why: '<i>in + arbeiten</i> → Wo? (nerede) → Dativ' },
  { c: 'dat', p: 'neben', q: 'steht dein Auto?', n: ['Haus', 'Bus', 'Baum', 'Hotel', 'Kiosk'], t: ['da', 'dort drüben'], why: '<i>neben + stehen</i> → Wo? (nerede) → Dativ' },
];

/** One question + answer built from a context. */
function item(rng, ctx = rng.weighted(CTX, (x) => (x.c === 'nom' ? 1.1 : 1))) {
  const noun = rng.pick(ctx.n);
  const g = gen(noun);
  const c = ctx.c;
  const tails = ctx.t.filter((t) => ctx.not?.[noun] !== t);
  const [a, b] = ctx.q.split('|');
  // "gefällt|gefallen dir besser?" -> sg verb + rest / pl verb + rest
  const q = b === undefined ? a : g === 'pl' ? b : `${a} ${b.split(' ').slice(1).join(' ')}`;
  return {
    ctx, noun, g, c, q, p: ctx.p ?? '', tail: rng.pick(tails),
    nf: form(noun, c), w: welch(g, c), d: dies(g, c), dem: DEM[g][c], canDies: ctx.dies !== false,
    why: `${ctx.why}; <b>${withArt(noun)}</b>`,
  };
}
/** n items with pairwise different contexts and (optionally) different answers. */
function items(rng, n, ok = () => true) {
  const out = [];
  let guard = 0;
  while (out.length < n && guard++ < 500) {
    const it = item(rng);
    if (out.some((o) => o.ctx === it.ctx || o.noun === it.noun) || !ok(it, out)) continue;
    out.push(it);
  }
  return out;
}
const P = (it, up = true) => (it.p ? `${up ? cap(it.p) : it.p} ` : '');
const pluralNote = (it) => (it.g === 'pl' && it.c === 'dat' ? ' Dikkat: Dativ çoğulda zamir <b>denen</b> olur (den değil).' : '');

// was für ein: [noun, adjective stems]
const WF = [
  { c: 'akk', q: 'suchst du?', n: [['Mantel', ['warm', 'schwarz', 'lang']], ['Kleid', ['rot', 'kurz', 'elegant']], ['Jacke', ['warm', 'leicht', 'blau']], ['Rucksack', ['groß', 'leicht']], ['Tasche', ['klein', 'braun']], ['Hemd', ['weiß', 'einfach']], ['Schuhe', ['bequem', 'schwarz']], ['Handschuhe', ['warm', 'dick']]], why: '<i>suchen</i> + <b>Akkusativ</b>' },
  { c: 'akk', q: 'hast du gekauft?', n: [['Pullover', ['dick', 'grün']], ['Fahrrad', ['gebraucht', 'neu']], ['Lampe', ['klein', 'modern']], ['Laptop', ['gebraucht', 'billig']], ['Stuhl', ['bequem', 'modern']], ['Schuhe', ['braun', 'bequem']], ['Buch', ['spannend', 'interessant']]], why: '<i>kaufen</i> + <b>Akkusativ</b>' },
  { c: 'akk', q: 'hat der Dieb gestohlen?', n: [['Fahrrad', ['neu', 'blau']], ['Handy', ['alt', 'neu']], ['Kamera', ['alt', 'neu']], ['Laptop', ['alt', 'neu']], ['Uhr', ['golden', 'alt']], ['Ring', ['golden', 'alt']], ['Bilder', ['alt', 'wertvoll']]], why: '<i>stehlen</i> + <b>Akkusativ</b> (özne: der Dieb)' },
  { c: 'akk', q: 'hatte der Täter dabei?', n: [['Rucksack', ['schwarz', 'groß']], ['Tasche', ['braun', 'groß']], ['Hammer', ['schwer', 'groß']], ['Koffer', ['alt', 'schwarz']], ['Hund', ['groß', 'braun']]], why: '<i>dabeihaben</i> + <b>Akkusativ</b> (özne: der Täter)' },
  { c: 'nom', q: 'steht vor dem Haus?', n: [['Auto', ['rot', 'alt']], ['Bus', ['gelb', 'alt']], ['Fahrrad', ['alt', 'blau']], ['Baum', ['groß', 'alt']]], why: 'Cümlenin <b>öznesi</b> → Nominativ' },
  { c: 'nom', q: 'passt|passen zu dem Anzug?', n: [['Hemd', ['weiß', 'blau']], ['Krawatte', ['blau', 'schmal']], ['Mantel', ['schwarz', 'lang']], ['Schuhe', ['schwarz', 'braun']]], why: 'Uyan şey <b>özne</b>dir → Nominativ' },
  { c: 'nom', q: 'gefällt|gefallen dir?', n: [['Rock', ['kurz', 'lang']], ['Kleid', ['einfach', 'bunt']], ['Uhr', ['klein', 'modern']], ['Brille', ['schmal', 'rot']], ['Bilder', ['modern', 'bunt']], ['Stiefel', ['schwarz', 'braun']]], why: '<i>gefallen</i>: hoşa giden şey <b>özne</b>dir → Nominativ' },
  { c: 'dat', p: 'in', q: 'wohnst du?', n: [['Haus', ['alt', 'klein']], ['Wohnung', ['hell', 'klein']], ['Stadt', ['groß', 'ruhig']], ['Dorf', ['klein', 'ruhig']]], why: '<i>in + wohnen</i> → Wo? → Dativ' },
  { c: 'dat', p: 'mit', q: 'fährst du zur Arbeit?', n: [['Fahrrad', ['alt', 'neu']], ['Auto', ['klein', 'alt']], ['Roller', ['rot', 'klein']]], why: '<b>mit</b> + Dativ (für burada hâli belirlemez)' },
  { c: 'dat', p: 'von', q: 'träumst du?', n: [['Haus', ['groß', 'modern']], ['Auto', ['schnell', 'rot']], ['Urlaub', ['lang', 'ruhig']], ['Reise', ['lang', 'spannend']]], why: '<i>träumen <b>von</b></i> + Dativ' },
  { c: 'dat', p: 'mit', q: 'hat der Mann das Fenster eingeschlagen?', n: [['Hammer', ['groß', 'schwer']], ['Stein', ['groß', 'schwer']]], why: '<b>mit</b> + Dativ' },
  { c: 'dat', p: 'in', q: 'war das Geld?', n: [['Tasche', ['braun', 'klein']], ['Rucksack', ['blau', 'alt']], ['Geldbeutel', ['schwarz', 'klein']], ['Koffer', ['alt', 'braun']]], why: '<i>in + sein</i> → Wo? → Dativ' },
  { c: 'dat', p: 'mit', q: 'arbeitest du zusammen?', n: [['Leute', ['nett', 'jung']]], why: '<b>mit</b> + Dativ' },
  { c: 'dat', p: 'in', q: 'arbeitest du?', n: [['Büro', ['klein', 'modern']], ['Firma', ['groß', 'klein']], ['Hotel', ['groß', 'modern']], ['Café', ['klein', 'gemütlich']], ['Supermarkt', ['groß', 'klein']]], why: '<i>in + arbeiten</i> → Wo? → Dativ' },
];
function wfItem(rng, noPl = false) {
  const ctx = rng.pick(noPl ? WF.filter((x) => x.n.some(([n]) => !isPl(n))) : WF);
  const [noun, adjs] = rng.pick(noPl ? ctx.n.filter(([n]) => !isPl(n)) : ctx.n);
  const g = gen(noun), c = ctx.c;
  const [a, b] = ctx.q.split('|');
  const q = b === undefined ? a : g === 'pl' ? b : `${a} ${b.split(' ').slice(1).join(' ')}`;
  const ein = g === 'pl' ? '' : det('ein', g, c);
  const adj = rng.pick(adjs) + adjEnding(g === 'pl' ? 'none' : 'ein', g, c);
  return { ctx, noun, g, c, q, p: ctx.p ?? '', nf: form(noun, c), ein, adj, wf: `was für${ein ? ' ' + ein : ''}`,
    reply: cap(`${ctx.p ? ctx.p + ' ' : ''}${ein ? ein + ' ' : ''}${adj}.`),
    why: `${ctx.why}; <b>${withArt(noun)}</b>` };
}

const gap = (answers, width = 9) => ({ gap: true, answers: [].concat(answers), width });
const PRON = { m: 'er', n: 'es', f: 'sie', pl: 'sie' };

// Coherent dialogues; every gap carries its cue (welch-/dies-/der), so the answer is unambiguous.
const D = '(der/die/das)';
const SCENES = [
  (rng) => { // Im Kaufhaus
    const n = rng.pick(CLOTHES), g = gen(n), pl = g === 'pl';
    const m = rng.pick(['Schuhe', 'Stiefel', 'Handschuhe'].filter((x) => x !== n));
    const m2 = n === 'Handschuhe' || n === 'Schuhe' || n === 'Stiefel' ? 'Mantel' : m;
    const price = rng.pick([39, 49, 59, 79]);
    return {
      seg: [`Im Kaufhaus\n■ Schau mal, `, gap(dies(g, 'nom')), ` (dies-) ${n} ${pl ? 'gefallen' : 'gefällt'} mir gut!\n▲ `, gap(cap(welch(g, 'akk'))), ` (welch-) meinst du? `, gap(cap(DEM[g].akk)), ` ${D} für ${price} Euro?\n■ Nein, `, gap(DEM[g].akk), ` ${D} ganz links.\n▲ Ach so. Ja, `, gap(DEM[g].nom), ` ${D} ${pl ? 'sind' : 'ist'} wirklich schön. Und ${PRON[g]} ${pl ? 'passen' : 'passt'} gut zu `, gap(dies(gen(m2), 'dat')), ` (dies-) ${form(m2, 'dat')} hier.`],
      why: [`${withArt(n)}, özne → Nominativ: <b>${dies(g, 'nom')}</b>`, `<i>meinen</i> + Akkusativ: <b>${welch(g, 'akk')}</b>`, `kısa soru, hâlâ <i>meinst du</i> → Akkusativ: <b>${DEM[g].akk}</b>`, `<i>ich meine …</i> → Akkusativ: <b>${DEM[g].akk}</b>`, `özne → Nominativ: <b>${DEM[g].nom}</b>`, `<i>zu</i> + Dativ, ${withArt(m2)}: <b>${dies(gen(m2), 'dat')}</b>`],
    };
  },
  (rng) => { // Bei der Polizei
    const n = rng.pick(['Mann', 'Frau']), g = gen(n);
    const [x, y] = rng.sample([1, 2, 3, 4, 5, 6], 2);
    const hair = rng.pick(['mit den dunklen Haaren', 'mit der Brille', 'mit dem schmalen Gesicht', 'mit den langen Haaren']);
    return {
      seg: [`Bei der Polizei\n■ Sehen Sie sich bitte die Fotos an. `, gap(cap(welch(g, 'akk'))), ` (welch-) ${n} haben Sie gesehen?\n▲ `, gap(cap(dies(g, 'akk'))), ` (dies-) hier, glaube ich.\n■ `, gap(cap(DEM[g].akk)), ` ${D} auf Foto ${x}?\n▲ Nein, `, gap(DEM[g].akk), ` ${D} auf Foto ${y}, ${hair}. Mit `, gap(DEM[g].dat), ` ${D} habe ich sogar gesprochen!\n■ Sind Sie sicher?\n▲ Ja, `, gap(DEM[g].nom), ` ${D} war es!`],
      why: [`<i>sehen</i> + Akkusativ, ${withArt(n)}: <b>${welch(g, 'akk')}</b>`, `aynı fiil (sehen) → Akkusativ: <b>${dies(g, 'akk')}</b>`, `yine Akkusativ: <b>${DEM[g].akk}</b>`, `yine Akkusativ: <b>${DEM[g].akk}</b>`, `<i>mit</i> + Dativ: <b>${DEM[g].dat}</b>`, `özne → Nominativ: <b>${DEM[g].nom}</b>`],
    };
  },
  (rng) => { // Am Bahnhof
    const n = rng.pick(['Zug', 'Bus', 'Straßenbahn', 'U-Bahn']), g = gen(n);
    const city = rng.pick(['zum Flughafen', 'zum Stadion', 'ins Zentrum', 'zum Zoo']);
    const h = [rng.pick(['um 8.15 Uhr', 'um 9.40 Uhr', 'um 10.05 Uhr']), rng.pick(['um 16.30 Uhr', 'um 17.20 Uhr', 'um 18.10 Uhr'])];
    return {
      seg: [`An der Information\n■ Entschuldigung, `, gap(welch(g, 'nom')), ` (welch-) ${n} fährt ${city}?\n▲ `, gap(cap(DEM[g].nom)), ` ${D} ${h[0]}.\n■ Und mit `, gap(welch(g, 'dat')), ` (welch-) ${n} komme ich danach wieder zurück?\n▲ Mit `, gap(DEM[g].dat), ` ${D} ${h[1]}. Aber `, gap(DEM[g].akk), ` ${D} nehmen immer sehr viele Leute.\n■ Kann ich mit `, gap(dies('f', 'dat')), ` (dies-) Fahrkarte hier fahren?\n▲ Ja, natürlich.`],
      why: [`${withArt(n)}, özne → Nominativ: <b>${welch(g, 'nom')}</b>`, `özne → Nominativ: <b>${DEM[g].nom}</b>`, `<i>mit</i> + Dativ: <b>${welch(g, 'dat')}</b>`, `<i>mit</i> + Dativ: <b>${DEM[g].dat}</b>`, `<i>nehmen</i> + Akkusativ (özne: viele Leute): <b>${DEM[g].akk}</b>`, `<i>mit</i> + Dativ, die Fahrkarte: <b>dieser</b>`],
    };
  },
  (rng) => { // Im Fundbüro
    const n = rng.pick(['Rucksack', 'Koffer', 'Geldbeutel', 'Tasche', 'Geldbörse']), g = gen(n);
    const inside = rng.pick(['mein Ausweis', 'mein Führerschein', 'meine EC-Karte', 'meine Kundenkarte']);
    const day = rng.pick(['am Montag', 'am Dienstag', 'am Mittwoch', 'gestern Abend']);
    return {
      seg: [`Im Fundbüro\n■ Guten Tag, ich habe ${day} ${det('mein', g, 'akk')} ${n} verloren.\n▲ Wir haben hier viele Sachen. `, gap(cap(welch(g, 'nom'))), ` (welch-) ${n} gehört Ihnen? `, gap(cap(dies(g, 'nom'))), ` (dies-) hier?\n■ Nein, aber `, gap(DEM[g].akk), ` ${D} dort oben kenne ich!\n▲ In `, gap(DEM[g].dat), ` ${D} war kein Geld.\n■ Das macht nichts. Ist ${inside} noch da?\n▲ Ja. Dann nehmen Sie `, gap(dies(g, 'akk')), ` (dies-) ${n} bitte mit und unterschreiben Sie hier.`],
      why: [`${withArt(n)}, <i>gehören</i> fiilinin öznesi → Nominativ: <b>${welch(g, 'nom')}</b>`, `yine özne → Nominativ: <b>${dies(g, 'nom')}</b>`, `<i>kennen</i> + Akkusativ: <b>${DEM[g].akk}</b>`, `<i>in + sein</i> → Wo? → Dativ: <b>${DEM[g].dat}</b>`, `<i>mitnehmen</i> + Akkusativ: <b>${dies(g, 'akk')}</b>`],
    };
  },
  (rng) => { // Neue Nachbarn
    const n = rng.pick(['Haus', 'Wohnung']), g = gen(n);
    const who = rng.pick(['Leute', 'Kinder']), floor = rng.pick(['ersten', 'zweiten', 'dritten']);
    const act = rng.pick(['gegrillt', 'gespielt', 'Kaffee getrunken']);
    return {
      seg: [`Neue Nachbarn\n■ In `, gap(welch(g, 'dat')), ` (welch-) ${n} ist die Polizei gerade?\n▲ In `, gap(DEM[g].dat), ` ${D} ${n === 'Haus' ? 'neben dem Supermarkt' : `im ${floor} Stock`}. Dort hat jemand eingebrochen.\n■ Kennst du die ${who} dort?\n▲ `, gap(cap(welch('pl', 'akk'))), ` (welch-) meinst du? Hier wohnen viele ${who}.\n■ `, gap(cap(DEM.pl.akk)), ` ${D} aus Italien.\n▲ Ach ja, mit `, gap('denen'), ` ${D} habe ich am Wochenende ${act}. `, gap(cap(DEM.pl.nom)), ` ${D} sind sehr nett.`],
      why: [`<i>in + sein</i> → Wo? → Dativ, ${withArt(n)}: <b>${welch(g, 'dat')}</b>`, `yine Wo? → Dativ: <b>${DEM[g].dat}</b>`, `<i>meinen</i> + Akkusativ, Plural: <b>welche</b>`, `yine Akkusativ, Plural: <b>die</b>`, `<i>mit</i> + Dativ, Plural zamir: <b>denen</b> (den değil!)`, `özne, Plural → Nominativ: <b>die</b>`],
    };
  },
];

export default {
  id: 'welch-dies',
  unit: 'L21',
  title: 'welch- / dies- / der, das, die + was für ein',
  short: 'Welcher? – Dieser. / Der da. (Nom./Akk./Dat., edatla da) ve was für ein …?',
  explanation: `
<p><b>welch-</b> = <b>hangi(si)</b>: bilinen bir grubun içinden birini sorar. Cevapta <b>dies-</b> (bu/şu) ya da vurgulu <b>der / das / die</b> (+ <i>da, hier, dort</i>) kullanılır.</p>
<table class="tbl"><tr><th></th><th>Nominativ</th><th>Akkusativ</th><th>Dativ</th></tr>
<tr><td>der</td><td>welch<b>er</b>? – dies<b>er</b> / <b>der</b> da</td><td>welch<b>en</b>? – dies<b>en</b> / <b>den</b> da</td><td>welch<b>em</b>? – dies<b>em</b> / <b>dem</b> da</td></tr>
<tr><td>das</td><td>welch<b>es</b>? – dies<b>es</b> / <b>das</b> da</td><td>welch<b>es</b>? – dies<b>es</b> / <b>das</b> da</td><td>welch<b>em</b>? – dies<b>em</b> / <b>dem</b> da</td></tr>
<tr><td>die</td><td>welch<b>e</b>? – dies<b>e</b> / <b>die</b> da</td><td>welch<b>e</b>? – dies<b>e</b> / <b>die</b> da</td><td>welch<b>er</b>? – dies<b>er</b> / <b>der</b> da</td></tr>
<tr><td>Plural</td><td>welch<b>e</b>? – dies<b>e</b> / <b>die</b> da</td><td>welch<b>e</b>? – dies<b>e</b> / <b>die</b> da</td><td>welch<b>en</b>? – dies<b>en</b> / <b>denen</b> da</td></tr></table>
<p><b>Kolay yol:</b> Ekler artikelin son harfleridir: d<b>er</b> → welch<b>er</b>, d<b>en</b> → welch<b>en</b>, d<b>em</b> → welch<b>em</b>, da<b>s</b> → welche<b>s</b>. Sorunun hâli neyse cevabın hâli de odur; soruda edat varsa <b>cevapta tekrarlanır</b>.</p>
<ul>
<li><i>Welches Haus gehört dir? – Dieses. / Das da.</i> (Nominativ)</li>
<li><i>Welchen Mann meinen Sie? – Diesen. / Den hier.</i> (Akkusativ)</li>
<li><i>In welchem Haus wohnst du? – In diesem. / In dem da.</i> (Wo? → Dativ)</li>
<li><i>In welches Haus gehst du? – In dieses. / In das da.</i> (Wohin? → Akkusativ)</li>
<li><i>Zu welcher Tasche passt mein Mantel? – Zu dieser. / Zu der da.</i> (zu + Dativ)</li>
<li><i>Mit welchen Leuten sprichst du? – Mit diesen. / Mit denen da.</i> (Dativ Plural)</li>
</ul>
<p><b>was für ein</b> = <b>nasıl bir / ne tür</b>: özellik sorar, cevap belirsizdir (<i>ein …</i>).</p>
<table class="tbl"><tr><th></th><th>der</th><th>das</th><th>die</th><th>Plural</th></tr>
<tr><td>Nominativ</td><td>was für ein</td><td>was für ein</td><td>was für ein<b>e</b></td><td>was für</td></tr>
<tr><td>Akkusativ</td><td>was für ein<b>en</b></td><td>was für ein</td><td>was für ein<b>e</b></td><td>was für</td></tr>
<tr><td>Dativ</td><td>was für ein<b>em</b></td><td>was für ein<b>em</b></td><td>was für ein<b>er</b></td><td>was für</td></tr></table>
<ul>
<li><i>Was für einen Mantel suchst du? – Einen warmen.</i> ↔ <i>Welchen Mantel nimmst du? – Den schwarzen da.</i></li>
<li><i>In was für einer Wohnung wohnst du? – In einer kleinen.</i></li>
</ul>
<p><b>Tipik hatalar:</b></p>
<ul>
<li>Dativ çoğulda zamir <b>denen</b>: <i>mit <s>den</s> <b>denen</b> da</i>. (İsimle birlikte: <i>mit <b>den</b> Leuten</i>.)</li>
<li><i>was für ein</i> içindeki <b>für</b> hâli belirlemez; hâli fiil ya da öndeki edat belirler: <i><b>Mit</b> was für ein<b>em</b> Auto …?</i></li>
<li>Çoğulda <i>ein</i> yoktur: <i>Was für Schuhe …?</i></li>
<li><i>gefallen / gehören / passen</i>: sorulan şey <b>öznedir</b> → <i>Welch<b>er</b> Mantel gefällt dir?</i> (welchen değil).</li>
</ul>`,
  generators: [
    {
      id: 'form', label: 'Doğru biçim: welch- / der-die-das', weight: 4,
      make(rng) {
        const it = item(rng);
        const mode = rng.pick(it.canDies ? ['w', 'dem', 'dies'] : ['w', 'dem']);
        if (mode === 'w') {
          const others = rng.sample(['welcher', 'welches', 'welche', 'welchen', 'welchem'].filter((x) => x !== it.w), 3);
          const up = !it.p;
          const choices = rng.shuffle([it.w, ...others]).map((x) => (up ? cap(x) : x));
          return {
            kind: 'mc', instruction: 'Was ist richtig? Kreuzen Sie an.',
            stem: `${P(it)}___ ${it.nf} ${it.q}`, choices, answer: choices.indexOf(up ? cap(it.w) : it.w),
            explain: `${it.why} (${G_TR[it.g]}, ${C_TR[it.c]}) → <b>${it.w}</b>.`,
          };
        }
        const all = mode === 'dem' ? ['der', 'die', 'das', 'den', 'dem', 'denen'] : ['dieser', 'diese', 'dieses', 'diesen', 'diesem'];
        const right = mode === 'dem' ? it.dem : it.d;
        let pool = all.filter((x) => x !== right);
        if (right === 'denen') pool = ['den', ...rng.sample(['der', 'die', 'dem'], 2)];
        else pool = rng.sample(pool, 3);
        const up = !it.p;
        const choices = rng.shuffle([right, ...pool]).map((x) => (up ? cap(x) : x));
        const tail = mode === 'dies' && !HERE.includes(it.tail) ? 'hier' : it.tail;
        return {
          kind: 'mc', instruction: 'Welche Antwort passt? Ergänzen Sie.',
          stem: `■ ${cap(`${it.p ? it.p + ' ' : ''}${it.w}`)} ${it.nf} ${it.q}<br>▲ ${P(it)}___ ${tail}.`,
          choices, answer: choices.indexOf(up ? cap(right) : right),
          explain: `Cevap sorunun hâlini korur: ${it.why} (${G_TR[it.g]}, ${C_TR[it.c]}) → <b>${it.p ? it.p + ' ' : ''}${right}</b>.${mode === 'dem' ? pluralNote(it) : ''}`,
        };
      },
    },
    {
      id: 'box', label: 'Soru – cevap (kutudan)', weight: 4,
      make(rng) {
        const its = items(rng, 3);
        const segments = [];
        its.forEach((it, i) => {
          segments.push(`${letter(i)}) ■ ${P(it)}`, gap(it.w), ` ${it.nf} ${it.q}\n▲ ${P(it)}`, gap(it.dem), ` ${it.tail}.${i < 2 ? '\n' : ''}`);
        });
        const need = uniq(its.flatMap((it) => [it.w, it.dem]));
        const extra = rng.sample(['welcher', 'welchem', 'welchen', 'welche', 'der', 'den', 'dem', 'denen', 'die'].filter((x) => !need.includes(x)), 2);
        return {
          kind: 'gaps', instruction: 'Fragen mit welch-, Antworten mit der, die, das … Ergänzen Sie.',
          hint: 'Bir kelime birden fazla kullanılabilir; kutuda fazladan kelime var.',
          box: rng.shuffle([...need, ...extra]), segments,
          explain: its.map((it, i) => `${letter(i)}) ${it.why} (${C_TR[it.c]}) → <b>${it.w}</b> – <b>${it.dem}</b>.${pluralNote(it)}`).join('<br>'),
        };
      },
    },
    {
      id: 'text', label: 'Diyalog: toplu boşluk doldurma', weight: 5,
      make(rng) {
        const s = rng.pick(SCENES)(rng);
        return { kind: 'gaps', instruction: 'Ergänzen Sie das Gespräch.', segments: s.seg, hint: 'Parantezdeki kelimeyi doğru biçimde yazın.', explain: s.why.map((w, i) => `${i + 1}) ${w}`).join('<br>') };
      },
    },
    {
      id: 'match', label: 'Soru ve cevabı eşleştir', weight: 3,
      make(rng) {
        const its = items(rng, 4, (it, out) => !out.some((o) => o.p === it.p && (o.dem === it.dem || o.d === it.d)));
        const reply = its.map((it) => (it.canDies && rng.chance(0.4) ? `${cap(`${P(it, false)}${it.d}`)}.` : `${cap(`${P(it, false)}${it.dem}`)} ${it.tail}.`));
        let order;
        do { order = rng.shuffle([0, 1, 2, 3]); } while (order.every((x, i) => x === i));
        return {
          kind: 'match', instruction: 'Was passt? Ordnen Sie zu.',
          left: its.map((it) => `${cap(`${P(it, false)}${it.w}`)} ${it.nf} ${it.q}`),
          right: order.map((i) => reply[i]), pairs: its.map((_, i) => order.indexOf(i)),
          explain: `Edat ve hâl aynı kalır: ${its.map((it) => `${P(it, false)}${it.w} ${it.nf} → <b>${P(it, false)}${it.d} / ${it.dem}</b> (${C_TR[it.c]})`).join('; ')}.`,
        };
      },
    },
    {
      id: 'wasfuer', label: 'Was für ein …?', weight: 3,
      make(rng) {
        if (rng.chance(0.45)) {
          const it = wfItem(rng);
          const up = !it.p;
          const pool = ['was für ein', 'was für eine', 'was für einen', 'was für einem', 'was für einer', 'was für'].filter((x) => x !== it.wf);
          const others = rng.sample(pool, 3);
          const choices = rng.shuffle([it.wf, ...others]).map((x) => (up ? cap(x) : x));
          return {
            kind: 'mc', instruction: 'Was ist richtig? Kreuzen Sie an.', stem: `${P(it)}___ ${it.nf} ${it.q}`,
            choices, answer: choices.indexOf(up ? cap(it.wf) : it.wf),
            explain: `${it.why} (${G_TR[it.g]}, ${C_TR[it.c]}) → <b>${it.wf}</b>.${it.g === 'pl' ? ' Çoğulda <i>ein</i> kullanılmaz.' : ' <i>für</i> burada hâli belirlemez.'}`,
          };
        }
        const its = [];
        while (its.length < 3) { const it = wfItem(rng, true); if (!its.some((o) => o.ctx === it.ctx || o.noun === it.noun)) its.push(it); }
        const segments = [];
        its.forEach((it, i) => {
          segments.push(`${letter(i)}) ■ ${it.p ? `${cap(it.p)} was` : 'Was'} für `, gap(it.ein, 7), ` ${it.nf} ${it.q}\n▲ ${P(it)}`, gap(it.p ? it.ein : cap(it.ein), 7), ` ${it.adj}.${i < 2 ? '\n' : ''}`);
        });
        return {
          kind: 'gaps', instruction: 'Ergänzen Sie ein, eine, einen, einem oder einer.', segments,
          explain: its.map((it, i) => `${letter(i)}) ${it.why} (${C_TR[it.c]}) → <b>${it.ein}</b>; cevap da aynı hâlde.`).join('<br>'),
        };
      },
    },
    {
      id: 'entscheid', label: 'welch- mi, was für ein mi?', weight: 3,
      make(rng) {
        const wf = rng.chance(0.5);
        let it, right, reply, other, g, c;
        if (wf) {
          it = wfItem(rng); ({ g, c } = it); right = it.wf; reply = it.reply; other = welch(g, c);
        } else {
          it = item(rng); ({ g, c } = it); right = it.w;
          other = g === 'pl' ? 'was für' : `was für ${det('ein', g, c)}`;
          reply = `${cap(`${P(it, false)}${it.dem}`)} ${it.tail}.`;
        }
        const bad1 = rng.pick(['welcher', 'welches', 'welche', 'welchen', 'welchem'].filter((x) => x !== welch(g, c)));
        const bad2 = rng.pick(['was für ein', 'was für eine', 'was für einen', 'was für einem'].filter((x) => x !== right && x !== other));
        const up = !it.p;
        const choices = rng.shuffle([right, other, bad1, bad2]).map((x) => (up ? cap(x) : x));
        return {
          kind: 'mc', instruction: 'Lesen Sie die Antwort. Welche Frage passt?',
          stem: `■ ${P(it)}___ ${it.nf} ${it.q}<br>▲ ${reply}`, choices, answer: choices.indexOf(up ? cap(right) : right),
          explain: `${wf ? `Cevap belirsiz ve özellik söylüyor (<i>${reply}</i>) → <b>was für</b>` : `Cevap belli birini gösteriyor (<i>${reply}</i>) → <b>welch-</b>`}. ${it.why} (${C_TR[c]}) → <b>${right}</b>.`,
        };
      },
    },
  ],
};
