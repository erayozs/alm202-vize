// L16 — Adjektivdeklination (Nominativ, Akkusativ, Dativ): nach der/dieser, nach ein/kein/Possessiv, ohne Artikel
import { det, adjEnding, nounForm, contract, cap, CASE_TR } from '../lib/de.js';

// ---------------------------------------------------------------------------
// Morphology helpers

const DIES = {
  m: { nom: 'dieser', akk: 'diesen', dat: 'diesem' },
  f: { nom: 'diese', akk: 'diese', dat: 'dieser' },
  n: { nom: 'dieses', akk: 'dieses', dat: 'diesem' },
  pl: { nom: 'diese', akk: 'diese', dat: 'diesen' },
};
const DEF_NOM = { m: 'der', f: 'die', n: 'das', pl: 'die' };
const G_TR = { m: 'maskulin', f: 'feminin', n: 'neutral', pl: 'Plural' };
const POSS = ['mein', 'dein', 'sein', 'ihr', 'unser', 'euer', 'Ihr'];
const ENDS = ['e', 'en', 'er', 'es', 'em'];

const artOf = (type, g, c) => (type === 'none' ? '' : type === 'dies' ? DIES[g][c] : det(type, g, c));
const endOf = (type, g, c) => adjEnding(type === 'dies' ? 'def' : type, g, c);
const fam = (t) => (t === 'def' || t === 'dies' ? 'def' : t === 'none' ? 'none' : 'ein');
const baseWord = (type, g) => (type === 'def' ? DEF_NOM[g] : type === 'dies' ? 'dies-' : type);

// ---------------------------------------------------------------------------
// Nouns. cats = semantic categories used by frames; adj = adjectives that make sense with this noun
// (no stem-changing adjectives like teuer/dunkel/hoch). Flags: mass (ok without article in singular),
// plOnly (always plural here), only/no (allowed determiner families), loc (preposition for "where": in/auf).

const N = (sg, g, pl, cats, adj, x = {}) => ({ sg, g, pl, cats, adj, ...x });
const PERS = ['nett', 'freundlich', 'jung', 'alt', 'sympathisch', 'höflich', 'lustig'];
const WORK = ['nett', 'freundlich', 'neu', 'jung', 'sympathisch', 'höflich'];
const NEIGH = ['nett', 'freundlich', 'neu', 'jung', 'alt', 'sympathisch', 'lustig'];

const NOUNS = [
  // people
  N('Mann', 'm', 'Männer', ['person', 'guest', 'adult'], PERS, { no: ['poss'] }),
  N('Frau', 'f', 'Frauen', ['person', 'guest', 'adult'], PERS, { no: ['poss'] }),
  N('Kind', 'n', 'Kinder', ['person', 'kid'], ['klein', 'nett', 'lustig', 'süß']),
  N('Gast', 'm', 'Gäste', ['person', 'guest'], ['neu', 'nett', 'freundlich', 'jung', 'sympathisch'], { no: ['poss'] }),
  N(null, 'pl', 'Leute', ['person', 'guest', 'adult'], ['nett', 'jung', 'sympathisch', 'freundlich', 'interessant'], { no: ['poss'] }),
  N('Kellner', 'm', 'Kellner', ['person', 'worker'], WORK),
  N('Kellnerin', 'f', 'Kellnerinnen', ['person', 'worker'], WORK),
  N('Kollege', 'm', 'Kollegen', ['person', 'worker', 'coll'], ['nett', 'neu', 'jung', 'sympathisch', 'freundlich', 'lustig'], { nDekl: 'Kollegen' }),
  N('Kollegin', 'f', 'Kolleginnen', ['person', 'worker', 'coll'], ['nett', 'neu', 'jung', 'sympathisch', 'freundlich', 'lustig']),
  N('Mitarbeiter', 'm', 'Mitarbeiter', ['person', 'worker'], WORK),
  N('Mitarbeiterin', 'f', 'Mitarbeiterinnen', ['person', 'worker'], WORK),
  N('Lehrer', 'm', 'Lehrer', ['person', 'worker', 'coll'], ['nett', 'neu', 'jung', 'sympathisch', 'freundlich', 'streng']),
  N('Lehrerin', 'f', 'Lehrerinnen', ['person', 'worker', 'coll'], ['nett', 'neu', 'jung', 'sympathisch', 'freundlich', 'streng']),
  N('Rezeptionist', 'm', 'Rezeptionisten', ['person', 'worker'], WORK, { nDekl: 'Rezeptionisten' }),
  N('Rezeptionistin', 'f', 'Rezeptionistinnen', ['person', 'worker'], WORK),
  N('Verkäufer', 'm', 'Verkäufer', ['person', 'worker'], WORK),
  N('Verkäuferin', 'f', 'Verkäuferinnen', ['person', 'worker'], WORK),
  N('Nachbar', 'm', 'Nachbarn', ['person', 'neighbor'], NEIGH, { nDekl: 'Nachbarn' }),
  N('Nachbarin', 'f', 'Nachbarinnen', ['person', 'neighbor'], NEIGH),
  N('Freund', 'm', 'Freunde', ['person', 'friend'], ['neu', 'alt', 'gut'], { no: ['def', 'dies'] }),
  N('Freundin', 'f', 'Freundinnen', ['person', 'friend'], ['neu', 'alt', 'gut'], { no: ['def', 'dies'] }),
  N('Bruder', 'm', 'Brüder', ['person', 'family'], ['klein', 'groß'], { only: ['poss'] }),
  N('Schwester', 'f', 'Schwestern', ['person', 'family'], ['klein', 'groß'], { only: ['poss'] }),
  N('Sohn', 'm', 'Söhne', ['person', 'family'], ['klein', 'groß'], { only: ['poss'] }),
  N('Tochter', 'f', 'Töchter', ['person', 'family'], ['klein', 'groß'], { only: ['poss'] }),
  // places to stay, rooms
  N('Hotel', 'n', 'Hotels', ['lodging'], ['klein', 'groß', 'schön', 'neu', 'alt', 'modern', 'ruhig', 'gemütlich', 'günstig', 'bekannt']),
  N('Pension', 'f', 'Pensionen', ['lodging'], ['klein', 'schön', 'ruhig', 'gemütlich', 'günstig', 'alt']),
  N('Hostel', 'n', 'Hostels', ['lodging'], ['klein', 'neu', 'modern', 'günstig']),
  N('Ferienwohnung', 'f', 'Ferienwohnungen', ['lodging', 'home'], ['klein', 'groß', 'schön', 'modern', 'hell', 'gemütlich', 'günstig']),
  N('Wohnung', 'f', 'Wohnungen', ['home'], ['groß', 'klein', 'hell', 'modern', 'schön', 'günstig', 'ruhig', 'neu', 'alt']),
  N('Haus', 'n', 'Häuser', ['home'], ['groß', 'klein', 'schön', 'alt', 'neu', 'modern']),
  N('Zimmer', 'n', 'Zimmer', ['hotelroom'], ['groß', 'klein', 'ruhig', 'hell', 'modern', 'gemütlich', 'sauber', 'günstig', 'schön']),
  N('Einzelzimmer', 'n', 'Einzelzimmer', ['hotelroom'], ['klein', 'ruhig', 'hell', 'günstig', 'sauber', 'modern']),
  N('Doppelzimmer', 'n', 'Doppelzimmer', ['hotelroom'], ['groß', 'ruhig', 'hell', 'günstig', 'sauber', 'modern', 'schön']),
  // hotel / flat features
  N('Balkon', 'm', 'Balkone', ['feature', 'inroom', 'bfast'], ['groß', 'klein', 'schön', 'sonnig'], { loc: 'auf', noPl: true }),
  N('Bad', 'n', 'Bäder', ['feature', 'inroom'], ['modern', 'groß', 'klein', 'sauber', 'neu'], { noPl: true }),
  N('Terrasse', 'f', 'Terrassen', ['feature', 'inroom', 'bfast'], ['groß', 'schön', 'sonnig'], { loc: 'auf', noPl: true }),
  N('Garten', 'm', 'Gärten', ['feature', 'bfast'], ['groß', 'klein', 'schön', 'ruhig'], { noPl: true }),
  N('Schwimmbad', 'n', 'Schwimmbäder', ['feature'], ['groß', 'klein', 'neu', 'modern', 'schön'], { noPl: true }),
  N('Sauna', 'f', 'Saunas', ['feature'], ['klein', 'neu', 'modern', 'groß'], { noPl: true }),
  N('Fitnessraum', 'm', 'Fitnessräume', ['feature'], ['modern', 'neu', 'klein', 'groß'], { noPl: true }),
  N('Parkplatz', 'm', 'Parkplätze', ['feature'], ['groß', 'kostenlos']),
  N('Frühstücksraum', 'm', 'Frühstücksräume', ['feature', 'bfast'], ['groß', 'hell', 'gemütlich', 'schön'], { noPl: true }),
  N('Aussicht', 'f', null, ['feature', 'inroom', 'abstract'], ['schön', 'toll', 'herrlich', 'wunderbar']),
  N('WLAN', 'n', null, ['feature', 'inroom', 'abstract'], ['kostenlos', 'schnell'], { mass: true, no: ['ein'] }),
  // eating out, shops, town
  N('Restaurant', 'n', 'Restaurants', ['eat', 'meet', 'bfast'], ['klein', 'gut', 'italienisch', 'türkisch', 'griechisch', 'gemütlich', 'bekannt', 'neu', 'günstig']),
  N('Café', 'n', 'Cafés', ['eat', 'meet', 'bfast'], ['klein', 'gemütlich', 'neu', 'schön', 'bekannt']),
  N('Bar', 'f', 'Bars', ['eat', 'meet'], ['klein', 'neu', 'gemütlich', 'bekannt', 'schön']),
  N('Kiosk', 'm', 'Kioske', ['shop'], ['klein', 'neu'], { noPl: true }),
  N('Supermarkt', 'm', 'Supermärkte', ['shop'], ['groß', 'klein', 'neu', 'günstig']),
  N('Park', 'm', 'Parks', ['town', 'nearby', 'meet'], ['groß', 'klein', 'schön', 'ruhig']),
  N('Museum', 'n', 'Museen', ['town', 'nearby'], ['bekannt', 'neu', 'alt', 'interessant', 'groß', 'modern']),
  N('Kirche', 'f', 'Kirchen', ['town', 'nearby'], ['alt', 'schön', 'klein', 'groß', 'bekannt']),
  N('Markt', 'm', 'Märkte', ['town', 'nearby'], ['groß', 'klein', 'schön']),
  N('Bahnhof', 'm', 'Bahnhöfe', ['nearby'], ['alt', 'neu', 'groß', 'klein', 'modern']),
  N('Stadt', 'f', 'Städte', ['place'], ['groß', 'klein', 'schön', 'alt', 'bekannt', 'ruhig']),
  N('Dorf', 'n', 'Dörfer', ['place'], ['klein', 'ruhig', 'schön', 'alt']),
  // things
  N('Koffer', 'm', 'Koffer', ['bag'], ['groß', 'klein', 'neu', 'alt', 'schwer', 'leicht', 'rot', 'blau', 'schwarz', 'grün']),
  N('Tasche', 'f', 'Taschen', ['bag'], ['groß', 'klein', 'neu', 'alt', 'schwer', 'leicht', 'rot', 'blau', 'schwarz', 'braun']),
  N('Rucksack', 'm', 'Rucksäcke', ['bag'], ['groß', 'klein', 'neu', 'alt', 'schwer', 'leicht', 'rot', 'blau', 'schwarz', 'grün']),
  N('Jacke', 'f', 'Jacken', ['cloth'], ['warm', 'neu', 'alt', 'schön', 'schwarz', 'blau', 'rot', 'grün', 'günstig']),
  N('Mantel', 'm', 'Mäntel', ['cloth'], ['warm', 'neu', 'alt', 'schwarz', 'lang', 'braun', 'schön', 'grau']),
  N('Pullover', 'm', 'Pullover', ['cloth'], ['warm', 'neu', 'blau', 'rot', 'grün', 'schwarz', 'weiß', 'schön', 'grau']),
  N('Kleid', 'n', 'Kleider', ['cloth'], ['neu', 'schön', 'rot', 'blau', 'schwarz', 'weiß', 'lang', 'kurz', 'günstig']),
  N('Hose', 'f', 'Hosen', ['cloth'], ['neu', 'bequem', 'schwarz', 'blau', 'grau', 'kurz', 'lang', 'braun']),
  N('Hemd', 'n', 'Hemden', ['cloth'], ['neu', 'weiß', 'blau', 'schön', 'schwarz', 'grün']),
  N('Schuh', 'm', 'Schuhe', ['cloth'], ['neu', 'bequem', 'warm', 'schwarz', 'braun', 'weiß'], { plOnly: true }),
  N('Tisch', 'm', 'Tische', ['furn', 'surface'], ['groß', 'klein', 'neu', 'alt', 'rund', 'weiß', 'schwarz', 'praktisch']),
  N('Stuhl', 'm', 'Stühle', ['furn', 'surface'], ['bequem', 'neu', 'alt', 'weiß', 'schwarz', 'klein', 'praktisch']),
  N('Bett', 'n', 'Betten', ['furn', 'surface'], ['bequem', 'groß', 'klein', 'neu', 'alt', 'breit']),
  N('Sofa', 'n', 'Sofas', ['furn', 'surface'], ['bequem', 'groß', 'neu', 'alt', 'rot', 'grau', 'braun']),
  N('Schrank', 'm', 'Schränke', ['furn', 'surface'], ['groß', 'klein', 'alt', 'neu', 'weiß', 'braun', 'praktisch']),
  N('Lampe', 'f', 'Lampen', ['furn'], ['neu', 'klein', 'groß', 'modern', 'schön', 'weiß', 'rot']),
  N('Regal', 'n', 'Regale', ['furn', 'surface'], ['neu', 'groß', 'klein', 'praktisch', 'weiß']),
  N('Handy', 'n', 'Handys', ['tech'], ['neu', 'alt', 'klein', 'gut', 'schwarz', 'praktisch', 'günstig']),
  N('Computer', 'm', 'Computer', ['tech'], ['neu', 'alt', 'schnell', 'gut', 'langsam']),
  N('Laptop', 'm', 'Laptops', ['tech'], ['neu', 'alt', 'schnell', 'klein', 'leicht', 'gut']),
  N('Fernseher', 'm', 'Fernseher', ['tech', 'tvset'], ['groß', 'neu', 'alt', 'klein', 'modern'], { noPl: true }),
  N('Kamera', 'f', 'Kameras', ['tech'], ['neu', 'gut', 'klein', 'alt', 'digital']),
  N('Schlüssel', 'm', 'Schlüssel', ['key'], ['neu', 'alt', 'klein']),
  N('Auto', 'n', 'Autos', ['vehicle', 'rent'], ['neu', 'alt', 'klein', 'groß', 'schnell', 'rot', 'blau', 'schwarz', 'weiß']),
  N('Fahrrad', 'n', 'Fahrräder', ['vehicle', 'rent'], ['neu', 'alt', 'rot', 'blau', 'schwarz', 'leicht']),
  N('Motorrad', 'n', 'Motorräder', ['vehicle', 'rent'], ['neu', 'schnell', 'alt', 'rot', 'schwarz']),
  N('Zug', 'm', 'Züge', ['vehicle', 'pt'], ['schnell', 'langsam', 'voll', 'modern', 'neu']),
  N('Bus', 'm', 'Busse', ['vehicle', 'pt'], ['voll', 'alt', 'neu', 'klein', 'groß', 'langsam']),
  // food & drinks
  N('Kaffee', 'm', null, ['drink'], ['heiß', 'stark', 'kalt', 'frisch'], { mass: true }),
  N('Tee', 'm', null, ['drink'], ['heiß', 'grün', 'schwarz', 'kalt', 'türkisch'], { mass: true }),
  N('Wasser', 'n', null, ['drink'], ['kalt', 'still'], { mass: true }),
  N('Saft', 'm', null, ['drink'], ['frisch', 'kalt'], { mass: true }),
  N('Bier', 'n', null, ['drink'], ['kalt', 'deutsch'], { mass: true }),
  N('Wein', 'm', null, ['drink'], ['italienisch', 'französisch', 'gut', 'trocken'], { mass: true }),
  N('Milch', 'f', null, ['drink'], ['kalt', 'warm', 'frisch'], { mass: true, no: ['ein'] }),
  N('Brot', 'n', null, ['food', 'bfood'], ['frisch', 'deutsch', 'warm'], { mass: true, no: ['ein'] }),
  N('Brötchen', 'n', 'Brötchen', ['food', 'bfood'], ['frisch', 'warm'], { plOnly: true }),
  N('Obst', 'n', null, ['food', 'bfood'], ['frisch'], { mass: true, no: ['ein'] }),
  N('Käse', 'm', null, ['food', 'bfood'], ['französisch', 'frisch', 'gut'], { mass: true, no: ['ein'] }),
  N('Suppe', 'f', null, ['food'], ['heiß', 'warm', 'scharf', 'lecker']),
  N('Salat', 'm', null, ['food'], ['frisch', 'grün', 'gemischt', 'griechisch']),
  N('Kuchen', 'm', null, ['food'], ['lecker', 'süß', 'warm', 'frisch'], { mass: true, no: ['ein'] }),
  N('Pizza', 'f', null, ['food'], ['italienisch', 'groß', 'klein', 'scharf']),
  N('Fisch', 'm', null, ['food'], ['frisch', 'gut'], { mass: true, no: ['ein'] }),
  N('Essen', 'n', null, ['food'], ['warm', 'scharf', 'italienisch', 'türkisch'], { mass: true, no: ['ein'] }),
];
const nn = (sg) => NOUNS.find((x) => x.sg === sg) ?? (() => { throw new Error(`noun ${sg}`); })();

// ---------------------------------------------------------------------------
// Sentence frames: the case is fixed by the verb/preposition. '{}' = noun phrase.
// types: allowed determiner families ('def','dies','ein','kein','poss','none').

const W = {
  dasist: '<i>Das ist / Das sind …</i> → Nominativ',
  subj: 'Cümlenin öznesi (Subjekt) → Nominativ',
  woist: '<i>Wo ist …?</i> – özne → Nominativ',
  suchen: '<i>suchen</i> → Akkusativ (wen/was?)',
  kaufen: '<i>kaufen</i> → Akkusativ',
  finden: '<i>finden</i> → Akkusativ',
  kennen: '<i>kennen</i> → Akkusativ',
  esgibt: '<i>es gibt</i> + Akkusativ',
  haben: '<i>haben</i> → Akkusativ',
  buchen: '<i>buchen</i> → Akkusativ',
  mieten: '<i>mieten</i> → Akkusativ',
  nehmen: '<i>nehmen</i> → Akkusativ',
  essen: '<i>trinken / essen</i> → Akkusativ',
  mit: '<i>mit</i> + Dativ',
  helfen: '<i>helfen</i> + Dativ',
  geben: '<i>geben</i>: kime? → Dativ',
  wo: 'Wo? → <i>{p}</i> + Dativ',
};
const FR = (c, sg, pl, cats, types, why, x = {}) => ({ c, sg, pl, cats, types, why, ...x });
const THINGS = ['bag', 'cloth', 'furn', 'tech', 'rent', 'key'];
const PERS_POSS = ['family', 'kid', 'neighbor', 'friend', 'coll'];

const FRAMES = [
  // Nominativ
  FR('nom', 'Das ist {}.', 'Das sind {}.', ['person', 'lodging', 'home', 'hotelroom', 'eat', 'shop', 'town', 'nearby', 'feature', ...THINGS], ['def', 'ein', 'poss', 'none'], W.dasist,
    { notCats: ['abstract'], possCats: ['person', 'lodging', 'home', 'hotelroom', 'feature', ...THINGS] }),
  FR('nom', 'Das ist leider {}.', 'Das sind leider {}.', ['hotelroom', 'home', 'lodging', 'bag', 'cloth', 'furn', 'tech'], ['kein'], W.dasist),
  FR('nom', 'Wo ist {}?', 'Wo sind {}?', ['bag', 'cloth', 'tech', 'key', 'eat', 'shop', 'town', 'nearby', 'feature'], ['def', 'poss'], W.woist,
    { notCats: ['abstract'], possCats: ['bag', 'cloth', 'tech', 'key'] }),
  FR('nom', '{} gefällt mir sehr gut.', '{} gefallen mir sehr gut.', ['cloth', 'furn', 'bag', 'tech', 'hotelroom', 'home', 'lodging', 'rent'], ['def', 'dies', 'poss'], W.subj, { exclAdj: ['schwer'] }),
  FR('nom', '{} schmeckt wirklich gut.', '{} schmecken wirklich gut.', ['drink', 'food'], ['def', 'dies', 'none'], W.subj, { exclAdj: ['lecker', 'gut'], notNouns: ['Wasser'] }),
  FR('nom', '{} arbeitet seit Mai hier.', '{} arbeiten seit Mai hier.', ['worker'], ['def', 'dies', 'poss'], W.subj, { poss: ['mein', 'unser'], possCats: ['coll'] }),
  FR('nom', '{} ist leider kaputt.', '{} sind leider kaputt.', ['tech', 'furn', 'bag', 'vehicle'], ['def', 'dies', 'poss'], W.subj, { possCats: ['tech', 'furn', 'bag', 'rent'], exclAdj: ['voll'] }),
  FR('nom', '{} liegt direkt am Meer.', '{} liegen direkt am Meer.', ['lodging', 'home'], ['def', 'dies', 'poss'], W.subj),
  FR('nom', 'Hier wohnt {}.', 'Hier wohnen {}.', ['neighbor', 'friend', 'family', 'kid', 'adult'], ['ein', 'poss', 'none'], W.subj),
  FR('nom', 'Im Zimmer steht {}.', 'Im Zimmer stehen {}.', ['furn', 'tvset'], ['ein', 'none'], W.subj),
  // Akkusativ
  FR('akk', 'Ich suche {}.', 'Ich suche {}.', ['bag', 'cloth', 'tech', 'key'], ['def', 'poss'], W.suchen),
  FR('akk', 'Wir suchen {} in der Nähe.', 'Wir suchen {} in der Nähe.', ['lodging', 'eat', 'shop', 'home'], ['ein', 'none'], W.suchen),
  FR('akk', 'Ich möchte {} kaufen.', 'Ich möchte {} kaufen.', ['cloth', 'furn', 'bag', 'tech', 'rent'], ['def', 'dies', 'ein', 'none'], W.kaufen),
  FR('akk', 'Wie findest du {}?', 'Wie findest du {}?', ['cloth', 'furn', 'bag', 'tech', 'hotelroom', 'home', 'lodging', 'rent', 'worker', 'neighbor', 'feature'], ['def', 'dies', 'poss'], W.finden,
    { notCats: ['abstract'], possCats: [...THINGS, 'home', 'coll', 'neighbor'], poss: ['mein', 'unser', 'sein', 'ihr'] }),
  FR('akk', 'Kennst du {}?', 'Kennst du {}?', ['worker', 'neighbor', 'eat', 'town'], ['def', 'dies', 'poss'], W.kennen, { possCats: ['coll', 'neighbor'], poss: ['mein', 'unser', 'sein', 'ihr'] }),
  FR('akk', 'Gibt es hier {}?', 'Gibt es hier {}?', ['eat', 'shop', 'town'], ['ein', 'none'], W.esgibt),
  FR('akk', 'Hier gibt es leider {}.', 'Hier gibt es leider {}.', ['eat', 'shop', 'town'], ['kein'], W.esgibt),
  FR('akk', 'Haben Sie noch {} frei?', 'Haben Sie noch {} frei?', ['hotelroom'], ['ein', 'none'], W.haben),
  FR('akk', 'Das Hotel hat {}.', 'Das Hotel hat {}.', ['feature'], ['ein', 'none'], W.haben, { notNouns: ['Bad', 'Balkon'] }),
  FR('akk', 'Das Hotel hat leider {}.', 'Das Hotel hat leider {}.', ['feature'], ['kein'], W.haben, { notNouns: ['Bad', 'Balkon'] }),
  FR('akk', 'Wir haben {} gebucht.', null, ['hotelroom', 'lodging'], ['ein', 'def'], W.buchen),
  FR('akk', 'Ich nehme {}.', 'Ich nehme {}.', ['drink', 'food', 'cloth'], ['def', 'dies', 'ein'], W.nehmen, { notNouns: ['Essen'], typeCats: { ein: ['drink', 'food'] } }),
  FR('akk', 'Ich trinke gern {}.', null, ['drink'], ['none'], W.essen),
  FR('akk', 'Zum Frühstück esse ich gern {}.', 'Zum Frühstück esse ich gern {}.', ['bfood'], ['none'], W.essen),
  FR('akk', 'Wir haben {} gemietet.', null, ['rent', 'home'], ['ein', 'def'], W.mieten),
  FR('akk', 'Hast du {}?', null, ['bag', 'tech'], ['ein'], W.haben, { exclAdj: ['langsam'] }),
  // Dativ
  FR('dat', 'Ich spreche mit {}.', 'Ich spreche mit {}.', ['person'], ['def', 'dies', 'ein', 'poss', 'none'], W.mit, { possCats: PERS_POSS }),
  FR('dat', 'Ich helfe {}.', 'Ich helfe {}.', ['person'], ['def', 'dies', 'poss'], W.helfen, { possCats: PERS_POSS }),
  FR('dat', 'Der Rezeptionist gibt {} den Schlüssel.', 'Der Rezeptionist gibt {} die Schlüssel.', ['guest'], ['def', 'dies'], W.geben),
  FR('dat', 'Wir wohnen {}.', null, ['lodging', 'home', 'place'], ['def', 'dies', 'ein', 'poss'], W.wo, { prep: 'in', possCats: ['home', 'place'], poss: ['unser'] }),
  FR('dat', 'Wir frühstücken {}.', null, ['bfast'], ['def', 'ein'], W.wo, { prep: 'LOC' }),
  FR('dat', 'Wir fahren mit {} in die Stadt.', null, ['vehicle'], ['def', 'poss', 'ein'], W.mit, { possCats: ['rent'], poss: ['mein', 'unser'], typeCats: { ein: ['rent'] } }),
  FR('dat', 'Ich bin mit {} sehr zufrieden.', 'Ich bin mit {} sehr zufrieden.', ['tech', 'furn', 'cloth', 'bag', 'hotelroom', 'lodging', 'rent', 'home'], ['def', 'dies', 'poss'], W.mit,
    { possCats: [...THINGS, 'home'], poss: ['mein', 'unser'] }),
  FR('dat', 'Der Schlüssel liegt {}.', null, ['surface'], ['def', 'poss'], W.wo, { prep: 'auf' }),
  FR('dat', 'Die Tasche steht {}.', null, ['furn'], ['def', 'poss'], W.wo, { prep: 'neben' }),
  FR('dat', 'Doppelzimmer mit {}, nur 89 Euro pro Nacht!', null, ['inroom'], ['none'], '<i>mit</i> + Dativ (ilan dili, artikelsiz)', { noneSg: true }),
  FR('dat', 'Wir haben noch ein Doppelzimmer mit {} frei.', null, ['inroom'], ['ein'], W.mit),
  FR('dat', 'Das Hotel liegt {}.', null, ['nearby'], ['def', 'ein'], W.wo, { prep: 'neben' }),
  FR('dat', 'Ich treffe meine Freunde {}.', null, ['meet'], ['def', 'ein'], W.wo, { prep: 'in' }),
  FR('dat', '{} ist kein Platz mehr.', null, ['bag'], ['def', 'poss'], W.wo, { prep: 'in' }),
];

// ---------------------------------------------------------------------------
// Building noun phrases

function typeOk(noun, t) {
  if (noun.only && !noun.only.includes(t)) return false;
  if (noun.no && noun.no.includes(t)) return false;
  return true;
}

/** Build the parts of a noun phrase. prep is merged with the article where German contracts (in dem → im). */
function build(noun, type, c, adj, pl, prep = null) {
  const g = pl ? 'pl' : noun.g;
  const art = artOf(type, g, c);
  const end = endOf(type, g, c);
  const nf = nounForm(noun, c, pl);
  let pre = art;
  let contracted = false;
  if (prep) {
    if (art) {
      pre = contract(prep, art);
      contracted = pre !== `${prep} ${art}`;
    } else pre = prep;
  }
  const phrase = `${art ? art + ' ' : ''}${adj}${end} ${nf}`;
  const full = `${pre ? pre + ' ' : ''}${adj}${end} ${nf}`;
  return { noun, type, g, c, pl, art, end, adj, nf, prep, pre, contracted, phrase, full };
}

function pickItem(rng, opt = {}) {
  const frames = FRAMES.filter((f) => (!opt.c || f.c === opt.c));
  for (let tries = 0; tries < 1000; tries++) {
    const fr = rng.pick(frames);
    const types = fr.types.filter((t) => !(opt.noNone && t === 'none'));
    if (!types.length) continue;
    const tf = rng.pick(types);
    const cands = NOUNS.filter((n) => n.cats.some((x) => fr.cats.includes(x))
      && !(fr.notCats && n.cats.some((x) => fr.notCats.includes(x)))
      && !(fr.notNouns && fr.notNouns.includes(n.sg))
      && typeOk(n, tf)
      && !(tf === 'poss' && fr.possCats && !n.cats.some((x) => fr.possCats.includes(x)))
      && !(fr.typeCats?.[tf] && !n.cats.some((x) => fr.typeCats[tf].includes(x))));
    if (!cands.length) continue;
    const noun = rng.pick(cands);
    let pl;
    if (noun.g === 'pl' || noun.plOnly) pl = true;
    else if (tf === 'ein') pl = false;
    else if (tf === 'none') pl = !(noun.mass || fr.noneSg);
    else pl = !!noun.pl && !noun.noPl && rng.chance(0.28);
    if (pl && (!fr.pl || !noun.pl || noun.noPl || tf === 'ein')) continue;
    if (!pl && tf === 'none' && !noun.mass && !fr.noneSg) continue;
    if (pl && tf === 'poss' && noun.cats.some((x) => ['lodging', 'home', 'hotelroom'].includes(x))) continue;
    const adjs = noun.adj.filter((a) => !(fr.exclAdj ?? []).includes(a));
    if (!adjs.length) continue;
    const type = tf === 'poss' ? rng.pick(fr.poss ?? POSS) : tf;
    const prep = fr.prep === 'LOC' ? (noun.loc ?? 'in') : fr.prep;
    const b = build(noun, type, fr.c, rng.pick(adjs), pl, prep);
    if (opt.noContract && b.contracted) continue;
    if (opt.avoid && opt.avoid(b, fr)) continue;
    const tpl = pl ? fr.pl : fr.sg;
    const [before, after] = tpl.split('{}');
    return { ...b, fr, before, after, atStart: before === '' };
  }
  throw new Error('adjektiv: no item found');
}

// ---------------------------------------------------------------------------
// Explanations (teacher's rules of thumb)

function rule(it) {
  const { type, g, c, art, end } = it;
  const f = fam(type);
  if (f === 'def') {
    const d = type === 'dies' ? ' (<i>dieser</i>, belirli artikel gibi çekilir)' : '';
    if (g === 'pl') return `Belirli artikel + çoğul → her zaman <b>-en</b>${d}.`;
    const nomArt = artOf(type, g, 'nom');
    if (art === nomArt) return `Belirli artikel değişmedi (${art}) → <b>-e</b>${d}.`;
    return `Belirli artikel değişti (${nomArt} → ${art}) → <b>-en</b>${d}.`;
  }
  if (f === 'none') return `Artikel yok → sıfat belirli artikelin son sesini alır: ${det('def', g, c)} → <b>-${end}</b>.`;
  if (g === 'pl') return `Çoğulda (${art}) fix <b>-en</b>.`;
  const nomArt = artOf(type, g, 'nom');
  if (art !== nomArt) return `Artikel değişti (${nomArt} → ${art}) → fix <b>-en</b>.`;
  if (g === 'f') return `Artikel değişmedi (${art}) → sıfat belirli artikelin son sesini alır: die → <b>-e</b>.`;
  return `<i>${art}</i> sonunda gösterge yok → sıfat belirli artikelin son sesini alır: ${DEF_NOM[g]} → <b>-${end}</b>.`;
}

function shortRule(it, withCase = true) {
  const { type, g, c, art, end } = it;
  const f = fam(type);
  let r;
  if (f === 'none') r = `artikelsiz: ${det('def', g, c)} → -${end}`;
  else if (g === 'pl') r = 'çoğul → -en';
  else {
    const nomArt = artOf(type, g, 'nom');
    if (art !== nomArt) r = `${nomArt} → ${art} değişti → -en`;
    else if (f === 'def') r = `${art} değişmedi → -e`;
    else r = g === 'f' ? `${art} değişmedi → die → -e` : `${art}: gösterge yok → ${DEF_NOM[g]} → -${end}`;
  }
  return withCase ? `${CASE_TR[c]}, ${r}` : r;
}

const nounLabel = (it) => (it.pl ? `die ${it.noun.pl}` : `${DEF_NOM[it.noun.g]} ${it.noun.sg}`);
const bold = (it) => `${it.pre ? it.pre + ' ' : ''}${it.adj}<b>${it.end}</b> ${it.nf}`;

function extraNotes(it) {
  let s = '';
  if (it.pl && it.c === 'dat' && it.nf !== it.noun.pl) s += ` Çoğul Dativ'de isim de <b>-n</b> alır (${it.noun.pl} → ${it.nf}).`;
  if (!it.pl && it.noun.nDekl && it.c !== 'nom') s += ` (${it.noun.sg} → ${it.nf}: n-Deklination)`;
  if (it.num) s += ' Sayılar artikel değildir → artikelsiz kuralı.';
  if (it.contracted) s += ` (${it.prep} + ${it.art} = ${it.pre})`;
  return s;
}

function explainItem(it) {
  const why = (it.fr?.why ?? it.why ?? '').replace('{p}', it.prep ?? '');
  return `${why}; <i>${nounLabel(it)}</i> (${G_TR[it.g]}) → <i>${bold(it)}</i>. ${rule(it)}${extraNotes(it)}`;
}

const capIf = (s, yes) => (yes ? cap(s) : s);

// "Ich suche ein ruhig" [es] " Zimmer."
function endingSegments(it, label = '') {
  const head = capIf(`${it.before}${it.pre ? it.pre + ' ' : ''}${it.adj}`, it.atStart);
  return [`${label}${head}`, { gap: true, answers: [it.end, '-' + it.end] }, ` ${it.nf}${it.after}`];
}

function endingDistractors(it, rng) {
  const pref = [];
  const add = (e) => { if (e && e !== it.end && !pref.includes(e)) pref.push(e); };
  const f = fam(it.type);
  if (f !== 'def') add(adjEnding('def', it.g, it.c));
  if (f !== 'none') add(adjEnding('none', it.g, it.c));
  if (f !== 'ein' && it.g !== 'pl') add(adjEnding('ein', it.g, it.c));
  add(endOf(it.type, it.g, 'nom'));
  add(endOf(it.type, it.g, it.c === 'dat' ? 'akk' : 'dat'));
  const rest = rng.shuffle(ENDS.filter((e) => e !== it.end && !pref.includes(e)));
  return [...rng.shuffle(pref), ...rest].slice(0, 3);
}

// ---------------------------------------------------------------------------
// Bulk texts (5–6 endings each)

const CITIES = ['Wien', 'Salzburg', 'Hamburg', 'München', 'Berlin', 'Graz', 'Zürich', 'Dresden', 'Köln', 'Bremen', 'Leipzig', 'Innsbruck'];
const PRON_NOM = { m: 'Er', f: 'Sie', n: 'Es' };
const T = {
  Spiegel: N('Spiegel', 'm', 'Spiegel', [], ['groß', 'rund']),
  Zustand: N('Zustand', 'm', 'Zustände', [], ['gut']),
  Aufenthalt: N('Aufenthalt', 'm', 'Aufenthalte', [], ['angenehm', 'schön']),
  Ausflug: N('Ausflug', 'm', 'Ausflüge', [], ['lang', 'toll', 'schön']),
  Stadtführung: N('Stadtführung', 'f', 'Stadtführungen', [], ['interessant', 'lang', 'toll']),
  Radtour: N('Radtour', 'f', 'Radtouren', [], ['lang', 'schön', 'toll']),
  Schiff: N('Schiff', 'n', 'Schiffe', [], ['groß', 'klein', 'alt']),
  Gruß: N('Gruß', 'm', 'Grüße', [], ['viel', 'herzlich', 'lieb']),
  Löwe: N('Löwe', 'm', 'Löwen', [], ['golden'], { nDekl: 'Löwen' }),
  Bär: N('Bär', 'm', 'Bären', [], ['schwarz', 'braun'], { nDekl: 'Bären' }),
  Baum: N('Baum', 'm', 'Bäume', [], ['grün', 'alt']),
  Post: N('Post', 'f', null, [], ['alt']),
  Sonne: N('Sonne', 'f', null, [], ['golden']),
  Küche: N('Küche', 'f', 'Küchen', [], ['modern', 'groß', 'neu', 'hell']),
  Kühlschrank: N('Kühlschrank', 'm', 'Kühlschränke', [], ['klein', 'groß']),
  Teppich: N('Teppich', 'm', 'Teppiche', [], ['rot', 'groß', 'schön']),
  Spezialität: N('Spezialität', 'f', 'Spezialitäten', [], ['regional', 'österreichisch', 'italienisch']),
};

/** A slot in a bulk text. */
function S(noun, type, c, adj, o = {}) {
  const b = build(noun, type, c, adj, !!o.pl, o.prep ?? null);
  return { slot: true, ...b, capFirst: !!o.cap, num: !!o.num, why: o.why ?? '' };
}
const pickAdj = (rng, noun, allowed) => {
  const a = allowed ? noun.adj.filter((x) => allowed.includes(x)) : noun.adj;
  return rng.pick(a.length ? a : noun.adj);
};

/** Pick n distinct adjectives, each from its own allowed list (falls back to any adjective of the noun). */
function distinctAdjs(rng, specs) {
  const used = new Set();
  return specs.map(([noun, allowed]) => {
    let pool = (allowed ? noun.adj.filter((a) => allowed.includes(a)) : noun.adj).filter((a) => !used.has(a));
    if (!pool.length) pool = noun.adj.filter((a) => !used.has(a));
    if (!pool.length) pool = noun.adj;
    const a = rng.pick(pool);
    used.add(a);
    return a;
  });
}

const WHY_T = {
  inDat: 'Wo? <i>in</i> + Dativ',
  mitDat: '<i>mit</i> + Dativ',
  haben: '<i>haben</i> → Akkusativ',
  esgab: '<i>es gibt / es gab</i> + Akkusativ',
  subj: 'özne → Nominativ',
  vermieten: '<i>vermieten</i> → Akkusativ',
  verkaufen: '<i>verkaufen</i> → Akkusativ',
  machen: '<i>machen</i> → Akkusativ',
  suchen: '<i>suchen</i> → Akkusativ',
  finden: '<i>finden</i> → Akkusativ',
  wuenschen: '<i>wünschen</i>: ne? → Akkusativ',
  brauchen: '<i>brauchen</i> → Akkusativ',
  hierist: '<i>Hier ist …</i> → Nominativ',
};

function tReview(rng) {
  const h = nn(rng.pick(['Hotel', 'Pension', 'Hostel']));
  const room = nn(rng.pick(['Doppelzimmer', 'Zimmer', 'Einzelzimmer']));
  const feat = nn(rng.pick(['Balkon', 'Bad', 'Aussicht', 'Terrasse']));
  const drink = nn(rng.pick(['Kaffee', 'Obst', 'Saft']));
  const staff = nn(rng.pick(['Mann', 'Frau', 'Mitarbeiter', 'Mitarbeiterin']));
  const prob = nn(rng.pick(['Parkplatz', 'Fitnessraum', 'Schwimmbad', 'Sauna']));
  const [hA, rA, fA] = distinctAdjs(rng, [[h, ['klein', 'gemütlich', 'ruhig', 'modern', 'schön']], [room, ['groß', 'hell', 'ruhig', 'sauber', 'modern']], [feat, null]]);
  const bA = drink.sg === 'Kaffee' ? rng.pick(['frisch', 'warm']) : 'warm';
  return {
    title: 'Hotelbewertung ★★★★☆',
    parts: [
      'Wir waren eine Woche in ', S(h, 'ein', 'dat', hA, { why: WHY_T.inDat }), ` in ${rng.pick(CITIES)}. `,
      'Wir hatten ', S(room, 'ein', 'akk', rA, { why: WHY_T.haben }),
      ' mit ', S(feat, 'ein', 'dat', fA, { why: WHY_T.mitDat }), '. ',
      'Das Frühstück war super: Es gab ', S(nn('Brötchen'), 'none', 'akk', bA, { pl: true, why: WHY_T.esgab }),
      ' und ', S(drink, 'none', 'akk', pickAdj(rng, drink, ['heiß', 'stark', 'frisch'].filter((a) => a !== bA)), { why: WHY_T.esgab }), '. ',
      S(staff, 'def', 'nom', staff.sg.startsWith('Mitarbeiter') ? rng.pick(['jung', 'neu']) : 'jung', { cap: true, why: WHY_T.subj }), ' an der Rezeption war sehr freundlich. ',
      'Nur ', S(prob, 'def', 'nom', 'klein', { why: WHY_T.subj }), ` war ein Problem: ${PRON_NOM[prob.g]} war immer voll. `,
      'Wir kommen gern wieder!',
    ],
  };
}

function tFlat(rng) {
  const home = nn(rng.pick(['Wohnung', 'Ferienwohnung', 'Haus']));
  const extra = nn(rng.pick(['Bad', 'Balkon', 'Garten']));
  const out = nn(rng.pick(['Terrasse', 'Garten'].filter((x) => x !== extra.sg)));
  const [hA, rA, kA, eA, oA] = distinctAdjs(rng, [
    [home, ['schön', 'hell', 'gemütlich', 'modern', 'klein', 'groß']], [nn('Zimmer'), ['hell', 'groß', 'ruhig', 'gemütlich']],
    [T.Küche, null], [extra, null], [out, null]]);
  const park = rng.chance(0.5)
    ? S(nn('Parkplatz'), 'ein', 'akk', 'kostenlos', { why: WHY_T.esgab })
    : S(nn('Parkplatz'), 'none', 'akk', 'kostenlos', { pl: true, why: WHY_T.esgab });
  return {
    title: `Urlaub in ${rng.pick(CITIES)}!`,
    parts: [
      'Wir vermieten ', S(home, 'ein', 'akk', hA, { why: WHY_T.vermieten }), ' direkt am See. ',
      `Es gibt ${rng.pick(['zwei', 'drei'])} `, S(nn('Zimmer'), 'none', 'akk', rA, { pl: true, num: true, why: WHY_T.esgab }),
      ', ', S(T.Küche, 'ein', 'akk', kA, { why: WHY_T.esgab }), ' und ', S(extra, 'ein', 'akk', eA, { why: WHY_T.esgab }), '. ',
      'Im Sommer können Sie ', S(out, 'def', 'dat', oA, { prep: out.loc ?? 'in', why: `Wo? <i>${out.loc ?? 'in'}</i> + Dativ` }), ' frühstücken. ',
      'Für Ihr Auto gibt es ', park, '. ',
      `Preis: ${rng.pick([65, 70, 75, 80, 90])} Euro pro Nacht.`,
    ],
  };
}

const SALE = [
  ['Sofa', ['bequem', 'groß', 'rot', 'grau'], [60, 90, 120]], ['Schrank', ['groß', 'weiß', 'braun'], [40, 50, 80]],
  ['Tisch', ['rund', 'groß', 'klein', 'weiß'], [20, 30, 45]], ['Lampe', ['modern', 'klein', 'schön'], [10, 15, 20]],
  ['Bett', ['breit', 'bequem', 'groß'], [50, 80, 100]], ['Fernseher', ['groß', 'modern'], [80, 120, 150]],
  ['Regal', ['praktisch', 'weiß', 'groß'], [15, 20, 25]], ['Kühlschrank', ['klein', 'groß'], [40, 60, 90]],
  ['Teppich', ['rot', 'groß', 'schön'], [20, 30, 40]], ['Stuhl', ['bequem', 'weiß', 'schwarz'], [5, 10, 15]],
];

function tSale(rng) {
  const target = rng.pick([[nn('Wohnung'), ['klein', 'groß', 'neu']], [nn('Haus'), ['klein', 'groß', 'neu']], [nn('Stadt'), ['klein', 'groß']]]);
  const lines = [];
  rng.sample(SALE, 4).forEach(([sg, adjs, prices]) => {
    const x = T[sg] ?? nn(sg);
    const price = rng.pick(prices);
    if (sg === 'Stuhl') lines.push('– vier ', S(x, 'none', 'akk', rng.pick(adjs), { pl: true, num: true, why: WHY_T.verkaufen }), ` (je ${price} Euro)\n`);
    else lines.push('– ', S(x, 'ein', 'akk', rng.pick(adjs), { why: WHY_T.verkaufen }), ` (${price} Euro)\n`);
  });
  return {
    title: 'Kleinanzeige',
    parts: [
      'Wir ziehen ', S(target[0], 'ein', 'akk', rng.pick(target[1]), { prep: 'in', why: 'Wohin? <i>in</i> + Akkusativ' }), ' und verkaufen:\n',
      ...lines,
      `Alles ist in ${rng.chance(0.5) ? 'sehr ' : ''}`, S(T.Zustand, 'none', 'dat', 'gut', { why: '<i>in</i> + Dativ (Wo? / nasıl bir durumda?)' }), '. Abholung am Samstag.',
    ],
  };
}

function tPostcard(rng) {
  const to = rng.pick([['Anna', 'f'], ['Paul', 'm'], ['Oma', 'f'], ['Tim', 'm'], ['Lisa', 'f'], ['Mama und Papa', 'pl']]);
  const toNoun = to[1] === 'pl' ? N(null, 'pl', to[0], [], []) : N(to[0], to[1], null, [], []);
  const from = rng.pick([['Sara', 'f'], ['Jonas', 'm'], ['Mia', 'f'], ['Ben', 'm']]);
  const closing = to[1] === 'pl' ? (from[1] === 'f' ? 'Eure' : 'Euer') : (from[1] === 'f' ? 'Deine' : 'Dein');
  const [city, city2] = rng.sample(CITIES, 2);
  const lodge = nn(rng.pick(['Hotel', 'Pension', 'Ferienwohnung']));
  const trip = rng.pick([T.Ausflug, T.Stadtführung, T.Radtour]);
  const veh = rng.pick([nn('Zug'), nn('Bus'), T.Schiff]);
  const vAdj = veh.sg === 'Zug' ? 'schnell' : veh.sg === 'Bus' ? 'klein' : pickAdj(rng, veh);
  const [lA, tA] = distinctAdjs(rng, [[lodge, ['klein', 'gemütlich', 'schön', 'modern']], [trip, null]]);
  return {
    title: 'Postkarte',
    parts: [
      S(toNoun, 'none', 'nom', 'lieb', { pl: to[1] === 'pl', cap: true, why: 'Hitap (Anrede) → Nominativ' }), ',\n',
      `wir sind seit drei Tagen in ${city}. Wir wohnen in `, S(lodge, 'ein', 'dat', lA, { why: WHY_T.inDat }), ' direkt am Strand. ',
      'Gestern haben wir ', S(trip, 'ein', 'akk', tA, { why: WHY_T.machen }), ' gemacht. ',
      'Heute Abend essen wir in ', S(nn('Restaurant'), 'ein', 'dat', rng.pick(['italienisch', 'griechisch', 'klein', 'gemütlich', 'türkisch'].filter((a) => a !== lA)), { why: WHY_T.inDat }), '. ',
      'Morgen fahren wir mit ', S(veh, rng.pick(['def', 'ein']), 'dat', vAdj, { why: WHY_T.mitDat }), ` nach ${city2}.\n`,
      S(T.Gruß, 'none', 'akk', pickAdj(rng, T.Gruß), { pl: true, cap: true, why: 'Akkusativ (ich sende dir … Grüße)' }), `\n${closing} ${from[0]}`,
    ],
  };
}

function tShop(rng) {
  const x = nn(rng.pick(['Jacke', 'Mantel', 'Pullover', 'Kleid', 'Hemd', 'Hose']));
  const colors = rng.shuffle(x.adj.filter((a) => ['rot', 'blau', 'schwarz', 'weiß', 'grün', 'braun', 'grau'].includes(a)));
  const [c1, c2] = colors;
  const base = rng.pick(x.adj.filter((a) => ['warm', 'schön', 'neu', 'bequem', 'lang'].includes(a)));
  const pr = { m: 'den', f: 'die', n: 'das' }[x.g];
  return {
    title: 'Im Kleidergeschäft',
    parts: [
      '■ Guten Tag, kann ich Ihnen helfen?\n▲ Ja, ich suche ', S(x, 'ein', 'akk', base, { why: WHY_T.suchen }), '.\n',
      '■ Wie finden Sie ', S(x, 'dies', 'akk', c1, { why: WHY_T.finden }), '?\n',
      '▲ Schön! Haben Sie ', S(x, 'def', 'akk', c1, { why: WHY_T.haben }), ' auch in Größe 38?\n',
      '■ Nein, leider nicht. Aber hier ist ', S(x, 'ein', 'nom', c2, { why: WHY_T.hierist }), ' in Größe 38.\n',
      `▲ Super, ${pr} nehme ich. Und ich brauche noch `, S(nn('Schuh'), 'none', 'akk', rng.pick(['bequem', 'warm', 'schwarz', 'braun'].filter((a) => a !== c1 && a !== c2 && a !== base)), { pl: true, why: WHY_T.brauchen }), '.\n',
      '■ Die Schuhe sind dort, neben ', S(T.Spiegel, 'def', 'dat', pickAdj(rng, T.Spiegel), { why: '<i>neben</i> + Dativ (wo?)' }), '.',
    ],
  };
}

function tBrochure(rng) {
  const name = rng.pick([[nn('Aussicht'), 'schön'], [T.Löwe, 'golden'], [T.Post, 'alt'], [T.Baum, 'grün'], [T.Bär, 'schwarz'], [T.Sonne, 'golden']]);
  const place = rng.pick([[nn('Dorf'), ['klein', 'ruhig', 'schön']], [nn('Stadt'), ['klein', 'ruhig', 'schön']]]);
  const inroom = rng.pick([[nn('Balkon'), ['groß', 'sonnig']], [nn('Bad'), ['modern']], [nn('Aussicht'), ['schön', 'herrlich']], [nn('WLAN'), ['kostenlos']]]);
  const food = rng.pick([[nn('Fisch'), 'frisch', false], [T.Spezialität, rng.pick(T.Spezialität.adj), true], [nn('Pizza'), 'italienisch', false], [nn('Salat'), 'frisch', false]]);
  const well = nn(rng.pick(['Sauna', 'Schwimmbad', 'Fitnessraum']));
  const pA = rng.pick(place[1].filter((a) => a !== name[1]));
  const zA = rng.pick(['modern', 'hell', 'ruhig', 'gemütlich'].filter((a) => a !== pA));
  const iA = rng.pick(inroom[1].filter((a) => a !== zA && a !== name[1]).concat(inroom[1]).slice(0, 2));
  const rA = rng.pick(['gemütlich', 'klein', 'neu'].filter((a) => a !== pA && a !== zA));
  const wA = rng.pick(well.adj.filter((a) => ['klein', 'neu', 'modern', 'groß'].includes(a) && a !== rA && a !== zA));
  return {
    title: 'Hotelprospekt',
    parts: [
      'Herzlich willkommen im Hotel „', S(name[0], 'def', 'dat', name[1], { prep: 'zu', cap: true, why: '<i>zu</i> + Dativ (zu dem = zum, zu der = zur)' }), '“!\n',
      'Unser Hotel liegt in ', S(place[0], 'ein', 'dat', pA, { why: WHY_T.inDat }), ' direkt am See. ',
      `Wir haben ${rng.int(12, 40)} `, S(nn('Zimmer'), 'none', 'akk', zA, { pl: true, num: true, why: WHY_T.haben }),
      ', alle mit ', S(inroom[0], 'none', 'dat', iA, { why: WHY_T.mitDat }), '. ',
      S(nn('Restaurant'), 'unser', 'dat', rA, { prep: 'in', cap: true, why: WHY_T.inDat }), ' gibt es jeden Abend ',
      S(food[0], 'none', 'akk', food[1], { pl: food[2], why: WHY_T.esgab }), '. ',
      'Im Keller finden Sie ', S(well, 'ein', 'akk', wA, { why: WHY_T.finden }), '. ',
      'Wir wünschen Ihnen ', S(T.Aufenthalt, 'ein', 'akk', pickAdj(rng, T.Aufenthalt), { why: WHY_T.wuenschen }), '!',
    ],
  };
}

const TEXTS = [tReview, tFlat, tSale, tPostcard, tShop, tBrochure];

// ---------------------------------------------------------------------------
// "Find the correct phrase": all wrong variants that are not accidentally correct.

function phraseVariants(it) {
  const f = fam(it.type);
  const arts = new Set();
  if (f !== 'none') {
    for (const g of ['m', 'f', 'n', 'pl']) for (const c of ['nom', 'akk', 'dat']) { const a = artOf(it.type, g, c); if (a) arts.add(a); }
  } else arts.add('');
  const nouns = new Set([it.nf, nounForm(it.noun, 'nom', it.pl)]);
  const correctSet = new Set([it.phrase]);
  // the same phrase may be correct in the other number (den neuen Koffer / die neuen Koffer)
  if (it.noun.sg && it.noun.pl && !it.noun.plOnly) {
    const other = build(it.noun, it.type, it.c, it.adj, !it.pl);
    if (other.art !== null) correctSet.add(other.phrase);
  }
  const out = [];
  for (const a of arts) for (const e of ENDS) for (const n of nouns) {
    const p = `${a ? a + ' ' : ''}${it.adj}${e} ${n}`;
    if (correctSet.has(p) || out.some((o) => o.p === p)) continue;
    const diff = (a !== it.art) + (e !== it.end) + (n !== it.nf);
    out.push({ p, diff });
  }
  return out;
}

// ---------------------------------------------------------------------------

export default {
  id: 'adjektiv',
  unit: 'L16',
  title: 'Adjektivdeklination',
  short: 'Sıfat ismin önündeyse ek alır: der neue Koffer, einen neuen Koffer, mit frischem Brot — artikele ve Kasus\'a bak.',
  explanation: `
<p>Sıfat ismin <b>önünde</b> durursa ek alır (<i>Das Zimmer ist ruhig.</i> → ek yok; <i>das ruhig<b>e</b> Zimmer</i> → ek var).
Eki belirleyen üç şey: <b>artikel türü</b>, <b>cinsiyet</b> ve <b>Kasus</b>.</p>
<p><b>A) Belirli artikel (der, das, die, dieser):</b> <i>Artikel Nominativ'e göre değişmezse -e, değişirse -en. Çoğullarda fix -en.</i></p>
<table class="tbl"><tr><th></th><th>maskulin</th><th>neutral</th><th>feminin</th><th>Plural</th></tr>
<tr><td>Nom.</td><td>der neu<b>e</b> Koffer</td><td>das ruhig<b>e</b> Zimmer</td><td>die nett<b>e</b> Kellnerin</td><td>die bequem<b>en</b> Schuhe</td></tr>
<tr><td>Akk.</td><td>den neu<b>en</b> Koffer</td><td>das ruhig<b>e</b> Zimmer</td><td>die nett<b>e</b> Kellnerin</td><td>die bequem<b>en</b> Schuhe</td></tr>
<tr><td>Dat.</td><td>dem neu<b>en</b> Koffer</td><td>dem ruhig<b>en</b> Zimmer</td><td>der nett<b>en</b> Kellnerin</td><td>den bequem<b>en</b> Schuhe<b>n</b></td></tr></table>
<p><b>B) Belirsiz artikel (ein, kein, mein, dein, unser, Ihr …):</b> <i>Artikelin sonunda gösterge yoksa (ein, mein) sıfat belirli artikelin son sesini alır (der → -er, das → -es); artikel değiştiyse (einen, einem, einer) fix -en. Çoğulda fix -en.</i></p>
<table class="tbl"><tr><th></th><th>maskulin</th><th>neutral</th><th>feminin</th><th>Plural</th></tr>
<tr><td>Nom.</td><td>ein neu<b>er</b> Koffer</td><td>ein ruhig<b>es</b> Zimmer</td><td>eine nett<b>e</b> Kellnerin</td><td>keine bequem<b>en</b> Schuhe</td></tr>
<tr><td>Akk.</td><td>einen neu<b>en</b> Koffer</td><td>ein ruhig<b>es</b> Zimmer</td><td>eine nett<b>e</b> Kellnerin</td><td>keine bequem<b>en</b> Schuhe</td></tr>
<tr><td>Dat.</td><td>einem neu<b>en</b> Koffer</td><td>einem ruhig<b>en</b> Zimmer</td><td>einer nett<b>en</b> Kellnerin</td><td>keinen bequem<b>en</b> Schuhe<b>n</b></td></tr></table>
<p><b>C) Artikelsiz</b> (çoğul, sayılar, Kaffee/Wasser/Obst gibi sayılamayan isimler, ilan dili): <i>Hep artikelin son sesleri.</i></p>
<table class="tbl"><tr><th></th><th>maskulin</th><th>neutral</th><th>feminin</th><th>Plural</th></tr>
<tr><td>Nom.</td><td>heiß<b>er</b> Kaffee (der)</td><td>frisch<b>es</b> Obst (das)</td><td>kalt<b>e</b> Milch (die)</td><td>nett<b>e</b> Leute (die)</td></tr>
<tr><td>Akk.</td><td>heiß<b>en</b> Kaffee (den)</td><td>frisch<b>es</b> Obst (das)</td><td>kalt<b>e</b> Milch (die)</td><td>nett<b>e</b> Leute (die)</td></tr>
<tr><td>Dat.</td><td>mit heiß<b>em</b> Kaffee (dem)</td><td>mit frisch<b>em</b> Obst (dem)</td><td>mit kalt<b>er</b> Milch (der)</td><td>mit nett<b>en</b> Leute<b>n</b> (den)</td></tr></table>
<ul>
<li><i>Ich bin der neu<b>e</b> Deutschlehrer. – Ich sehe den neu<b>en</b> Deutschlehrer. – Ich spreche mit dem neu<b>en</b> Deutschlehrer.</i></li>
<li><i>Wir haben ein ruhig<b>es</b> Doppelzimmer mit einem groß<b>en</b> Balkon gebucht.</i></li>
<li><i>Hier ist Ihr Schlüssel. Ich wünsche Ihnen einen angenehm<b>en</b> Aufenthalt!</i></li>
<li><i>Wie finden Sie diesen schwarz<b>en</b> Mantel?</i> (dieser = der gibi)</li>
<li><i>Zum Frühstück gibt es frisch<b>e</b> Brötchen und heiß<b>en</b> Kaffee.</i></li>
<li><i>Doppelzimmer mit groß<b>em</b> Balkon – Alles ist in gut<b>em</b> Zustand.</i></li>
<li><i>Die Wohnung hat drei hell<b>e</b> Zimmer.</i> (sayı artikel değildir → artikelsiz)</li>
</ul>
<p><b>Dikkat / tipik hatalar:</b></p>
<ul>
<li>Önce Kasus'u bul: <i>mit, helfen, Wo? in/auf/neben</i> → Dativ; <i>suchen, kaufen, haben, es gibt, nehmen</i> → Akkusativ; özne / <i>Das ist</i> → Nominativ.</li>
<li>✗ <i>ein neue Koffer</i> → ✓ <i>ein neu<b>er</b> Koffer</i> · ✗ <i>mit dem neue Koffer</i> → ✓ <i>mit dem neu<b>en</b> Koffer</i></li>
<li>Çoğul Dativ'de isim de <b>-n</b> alır: <i>mit den netten Gäste<b>n</b>, Kinder<b>n</b></i> (‑n/‑s ile bitenler hariç: <i>Hotels</i>).</li>
<li><i>in dem → im, an dem → am, zu dem → zum, zu der → zur</i>: <i>im klein<b>en</b> Hotel, zur schön<b>en</b> Aussicht</i>.</li>
<li>Sıfattan türeyen isimler de böyle çekilir: <i>der Angestellt<b>e</b>, ein Angestellt<b>er</b>, mit dem Angestellt<b>en</b></i>.</li>
</ul>`,
  generators: [
    {
      id: 'endung', label: 'Sıfat ekini yaz', weight: 3,
      make(rng) {
        const items = [];
        const usedFrames = new Set();
        const cases = rng.shuffle(['nom', 'akk', 'dat', rng.pick(['nom', 'akk', 'dat'])]);
        for (const c of cases) {
          const it = pickItem(rng, { c, avoid: (b, fr) => usedFrames.has(fr) });
          usedFrames.add(it.fr);
          items.push(it);
        }
        const segments = [];
        items.forEach((it, k) => {
          segments.push(...endingSegments(it, `${String.fromCharCode(97 + k)}) `));
          if (k < items.length - 1) segments.push('\n');
        });
        return {
          kind: 'gaps', instruction: 'Ergänzen Sie die Endungen.', segments,
          hint: 'der/das/die: değişmezse -e, değişirse -en · ein/mein: gösterge yoksa -er/-es/-e · artikelsiz: artikelin son sesi',
          explain: items.map((it, k) => `${String.fromCharCode(97 + k)}) <i>${bold(it)}</i> – ${it.fr.why.replace('{p}', it.prep ?? '')}; ${shortRule(it, false)}.${extraNotes(it)}`).join('<br>'),
        };
      },
    },
    {
      id: 'mc', label: 'Doğru eki seç', weight: 3,
      make(rng) {
        const it = pickItem(rng);
        const wrong = endingDistractors(it, rng);
        const full = rng.chance(0.45);
        const opts = rng.shuffle([it.end, ...wrong]);
        const head = capIf(`${it.before}${it.pre ? it.pre + ' ' : ''}`, it.atStart);
        let stem;
        let choices;
        if (full) {
          stem = `${head}___ ${it.nf}${it.after} <small>(${it.adj})</small>`;
          choices = opts.map((e) => capIf(it.adj + e, head === ''));
        } else {
          stem = `${capIf(`${it.before}${it.pre ? it.pre + ' ' : ''}${it.adj}`, it.atStart)}___ ${it.nf}${it.after}`;
          choices = opts.map((e) => '-' + e);
        }
        return {
          kind: 'mc', instruction: 'Was ist richtig? Kreuzen Sie an.', stem, choices, answer: opts.indexOf(it.end),
          explain: explainItem(it),
        };
      },
    },
    {
      id: 'text', label: 'Metin: ekleri tamamla', weight: 3,
      make(rng) {
        const t = rng.pick(TEXTS)(rng);
        const slots = t.parts.filter((p) => p.slot);
        const k = Math.min(slots.length, rng.int(5, 6));
        const gapSet = new Set(rng.sample(slots, k));
        const segments = [`${t.title}\n`];
        const why = [];
        let n = 0;
        for (const p of t.parts) {
          if (typeof p === 'string') { segments.push(p); continue; }
          const text = `${p.pre ? p.pre + ' ' : ''}${p.adj}`;
          if (gapSet.has(p)) {
            n++;
            segments.push(capIf(text, p.capFirst), { gap: true, answers: [p.end, '-' + p.end] }, ` ${p.nf}`);
            why.push(`${n}) <i>${capIf(bold(p), p.capFirst)}</i> – ${p.why ? p.why + '; ' : ''}${shortRule(p, !p.why)}${p.num ? ' (sayı artikel değildir)' : ''}${p.pl && p.c === 'dat' && p.nf !== p.noun.pl ? ' (+ isme -n)' : ''}`);
          } else segments.push(capIf(`${text}${p.end} ${p.nf}`, p.capFirst));
        }
        // merge adjacent strings
        const merged = [];
        for (const s of segments) {
          if (typeof s === 'string' && typeof merged[merged.length - 1] === 'string') merged[merged.length - 1] += s;
          else merged.push(s);
        }
        return {
          kind: 'gaps', instruction: 'Ergänzen Sie die Endungen.', segments: merged,
          explain: why.join('<br>'),
        };
      },
    },
    {
      id: 'artend', label: 'Artikel + ek', weight: 2,
      make(rng) {
        const items = [];
        const used = new Set();
        const cases = rng.shuffle(['nom', 'akk', 'dat']);
        for (const c of cases) {
          const it = pickItem(rng, { c, noNone: true, noContract: true, avoid: (b, fr) => used.has(fr) });
          used.add(it.fr);
          items.push(it);
        }
        const segments = [];
        items.forEach((it, k) => {
          const label = `${String.fromCharCode(97 + k)}) `;
          const lead = `${it.before}${it.prep ? it.prep + ' ' : ''}`;
          segments.push(`${label}${capIf(lead, it.atStart)}`);
          segments.push({ gap: true, answers: [it.art] });
          segments.push(` (${baseWord(it.type, it.g)}) ${it.adj}`);
          segments.push({ gap: true, answers: [it.end, '-' + it.end] });
          segments.push(` ${it.nf}${it.after}${k < items.length - 1 ? '\n' : ''}`);
        });
        return {
          kind: 'gaps', instruction: 'Ergänzen Sie die Artikel und die Endungen.', segments,
          explain: items.map((it, k) => `${String.fromCharCode(97 + k)}) <i>${it.prep ? it.prep + ' ' : ''}<b>${it.art}</b> ${it.adj}<b>${it.end}</b> ${it.nf}</i> – ${it.fr.why.replace('{p}', it.prep ?? '')}, ${G_TR[it.g]}; ${shortRule(it, false)}.${extraNotes(it)}`).join('<br>'),
        };
      },
    },
    {
      id: 'correct', label: 'Doğru ifadeyi bul', weight: 2,
      make(rng) {
        const it = pickItem(rng, { noContract: true });
        const vars = phraseVariants(it);
        const one = rng.shuffle(vars.filter((v) => v.diff === 1));
        const two = rng.shuffle(vars.filter((v) => v.diff === 2));
        const picked = [...one.slice(0, 2), ...two.slice(0, 1)];
        for (const v of [...one, ...two, ...rng.shuffle(vars)]) { if (picked.length >= 3) break; if (!picked.includes(v)) picked.push(v); }
        const capChoice = it.atStart && !it.prep;
        const opts = rng.shuffle([it.phrase, ...picked.slice(0, 3).map((v) => v.p)]).map((p) => capIf(p, capChoice));
        const stem = `${capIf(`${it.before}${it.prep ? it.prep + ' ' : ''}`, it.atStart)}___${it.after}`;
        return {
          kind: 'mc', instruction: 'Welcher Ausdruck ist richtig? Kreuzen Sie an.', stem, choices: opts,
          answer: opts.indexOf(capIf(it.phrase, capChoice)),
          explain: explainItem(it),
        };
      },
    },
  ],
};
