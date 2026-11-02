// L14 — Passiv Präsens: werden + Partizip II
import { np, nounForm, contract, regPres, sentence, cap } from '../lib/de.js';

// ---------------------------------------------------------------------------
// Verbs. pp = Partizip II; t = 'reg' | 'irr' | 'mix'; sep = separable prefix; insep = inseparable prefix;
// ier = -ieren verb; p3 = Aktiv present [3sg, 3pl] without the separable prefix; bad = typical wrong participles.
const VB = {};
function vb(inf, pp, t, o = {}) {
  const base = o.sep ? inf.slice(o.sep.length) : inf;
  const pres = regPres(base);
  VB[inf] = { inf, pp, t, bad: [], ...o, p3: o.p3 ?? [pres[2], pres[5]] };
}
vb('schreiben', 'geschrieben', 'irr', { bad: ['geschreibt', 'geschrieb'] });
vb('unterschreiben', 'unterschrieben', 'irr', { insep: 'unter', bad: ['geunterschrieben', 'untergeschrieben'] });
vb('wiegen', 'gewogen', 'irr', { bad: ['gewiegen', 'gewogt'] });
vb('bringen', 'gebracht', 'mix', { bad: ['gebringt', 'gabracht'] });
vb('öffnen', 'geöffnet', 'reg', { bad: ['geöffnen', 'geöffent'] });
vb('lesen', 'gelesen', 'irr', { p3: ['liest', 'lesen'], bad: ['gelest', 'gelasen'] });
vb('packen', 'gepackt', 'reg', { bad: ['gepacken', 'gepakt'] });
vb('einpacken', 'eingepackt', 'reg', { sep: 'ein', bad: ['geeinpackt', 'einpackt'] });
vb('auspacken', 'ausgepackt', 'reg', { sep: 'aus', bad: ['geauspackt', 'auspackt'] });
vb('ausfüllen', 'ausgefüllt', 'reg', { sep: 'aus', bad: ['geausfüllt', 'ausfüllt'] });
vb('ankreuzen', 'angekreuzt', 'reg', { sep: 'an', bad: ['geankreuzt', 'ankreuzt'] });
vb('aufkleben', 'aufgeklebt', 'reg', { sep: 'auf', bad: ['geaufklebt', 'aufklebt'] });
vb('zukleben', 'zugeklebt', 'reg', { sep: 'zu', bad: ['gezuklebt', 'zuklebt'] });
vb('kleben', 'geklebt', 'reg', { bad: ['gekleben', 'geklebet'] });
vb('sammeln', 'gesammelt', 'reg', { bad: ['gesammeln', 'gesamelt'] });
vb('verteilen', 'verteilt', 'reg', { insep: 'ver', bad: ['geverteilt', 'vergeteilt'] });
vb('schicken', 'geschickt', 'reg', { bad: ['geschicken', 'geschickten'] });
vb('verschicken', 'verschickt', 'reg', { insep: 'ver', bad: ['geverschickt', 'vergeschickt'] });
vb('abschicken', 'abgeschickt', 'reg', { sep: 'ab', bad: ['geabschickt', 'abschickt'] });
vb('verschließen', 'verschlossen', 'irr', { insep: 'ver', bad: ['geverschlossen', 'verschließt'] });
vb('bekleben', 'beklebt', 'reg', { insep: 'be', bad: ['gebeklebt', 'begeklebt'] });
vb('transportieren', 'transportiert', 'reg', { ier: true, bad: ['getransportiert'] });
vb('korrigieren', 'korrigiert', 'reg', { ier: true, bad: ['gekorrigiert'] });
vb('sortieren', 'sortiert', 'reg', { ier: true, bad: ['gesortiert'] });
vb('reparieren', 'repariert', 'reg', { ier: true, bad: ['gerepariert'] });
vb('kontrollieren', 'kontrolliert', 'reg', { ier: true, bad: ['gekontrolliert'] });
vb('informieren', 'informiert', 'reg', { ier: true, bad: ['geinformiert'] });
vb('dekorieren', 'dekoriert', 'reg', { ier: true, bad: ['gedekoriert'] });
vb('trinken', 'getrunken', 'irr', { bad: ['getrinkt', 'getrankt'] });
vb('essen', 'gegessen', 'irr', { p3: ['isst', 'essen'], bad: ['geessen', 'gegesst'] });
vb('backen', 'gebacken', 'irr', { bad: ['gebackt', 'gebäckt'] });
vb('kaufen', 'gekauft', 'reg', { bad: ['gekaufen', 'gekäuft'] });
vb('verkaufen', 'verkauft', 'reg', { insep: 'ver', bad: ['geverkauft', 'vergekauft'] });
vb('bezahlen', 'bezahlt', 'reg', { insep: 'be', bad: ['gebezahlt', 'begezahlt'] });
vb('vereinbaren', 'vereinbart', 'reg', { insep: 'ver', bad: ['gevereinbart'] });
vb('übersetzen', 'übersetzt', 'reg', { insep: 'über', bad: ['geübersetzt'] });
vb('missverstehen', 'missverstanden', 'irr', { insep: 'miss', bad: ['gemissverstanden', 'missverstehtet'] });
vb('ergänzen', 'ergänzt', 'reg', { insep: 'er', bad: ['geergänzt'] });
vb('kochen', 'gekocht', 'reg', { bad: ['gekochen'] });
vb('putzen', 'geputzt', 'reg', { bad: ['geputzen'] });
vb('aufräumen', 'aufgeräumt', 'reg', { sep: 'auf', bad: ['geaufräumt', 'aufräumt'] });
vb('beantworten', 'beantwortet', 'reg', { insep: 'be', bad: ['gebeantwortet'] });
vb('anrufen', 'angerufen', 'irr', { sep: 'an', bad: ['angeruft', 'geanrufen'] });
vb('abholen', 'abgeholt', 'reg', { sep: 'ab', bad: ['geabholt', 'abgeholen'] });
vb('legen', 'gelegt', 'reg', { bad: ['gelegen', 'geleget'] });
vb('werfen', 'geworfen', 'irr', { p3: ['wirft', 'werfen'], bad: ['gewerft', 'gewarfen'] });
vb('stecken', 'gesteckt', 'reg', { bad: ['gestecken', 'gestocken'] });
vb('schmücken', 'geschmückt', 'reg', { bad: ['geschmücken', 'geschmuckt'] });
vb('singen', 'gesungen', 'irr', { bad: ['gesingt', 'gesangen'] });
vb('anzünden', 'angezündet', 'reg', { sep: 'an', bad: ['geanzündet', 'angezündt'] });
vb('zerreißen', 'zerrissen', 'irr', { insep: 'zer', bad: ['gezerrissen', 'zerreißt'] });
vb('entdecken', 'entdeckt', 'reg', { insep: 'ent', bad: ['geentdeckt', 'entgedeckt'] });
vb('empfangen', 'empfangen', 'irr', { insep: 'emp', p3: ['empfängt', 'empfangen'], bad: ['geempfangen', 'empfangt'] });
vb('benutzen', 'benutzt', 'reg', { insep: 'be', bad: ['gebenutzt'] });
vb('gebrauchen', 'gebraucht', 'reg', { insep: 'ge', bad: ['gegebraucht'] });
vb('mischen', 'gemischt', 'reg', { bad: ['gemischen'] });
vb('formen', 'geformt', 'reg', { bad: ['geformen'] });
vb('dazugeben', 'dazugegeben', 'irr', { sep: 'dazu', p3: ['gibt', 'geben'], bad: ['gedazugeben', 'dazugegebt'] });
vb('stellen', 'gestellt', 'reg', { bad: ['gestellen', 'gestallt'] });
vb('feiern', 'gefeiert', 'reg', { bad: ['gefeieren'] });

const TYPE_TR = { reg: 'düzenli: ge-…-t', irr: 'düzensiz: ge-…-en', mix: 'karışık: ge-…-t + kök değişir' };

/** Short Turkish note on how the participle is formed, e.g. "ankreuzen → an<b>ge</b>kreuzt (ayrılabilen: önek + ge + kök)". */
function ppWhy(v) {
  if (v.sep) return `<i>${v.inf}</i> → ${v.sep}<b>ge</b>${v.pp.slice(v.sep.length + 2)} (ayrılabilen fiil: önek + ge + kök)`;
  if (v.insep) return `<i>${v.inf}</i> → <b>${v.pp}</b> (ayrılmaz önek <i>${v.insep}-</i> → ge- yok)`;
  if (v.ier) return `<i>${v.inf}</i> → <b>${v.pp}</b> (-ieren fiili → ge- yok)`;
  return `<i>${v.inf}</i> → <b>${v.pp}</b> (${TYPE_TR[v.t]})`;
}

// ---------------------------------------------------------------------------
// Nouns (sg/pl/gender) and agents for "von + Dativ".
const N = {
  Brief: { sg: 'Brief', pl: 'Briefe', g: 'm' },
  Paket: { sg: 'Paket', pl: 'Pakete', g: 'n' },
  Päckchen: { sg: 'Päckchen', pl: 'Päckchen', g: 'n' },
  Formular: { sg: 'Formular', pl: 'Formulare', g: 'n' },
  Briefmarke: { sg: 'Briefmarke', pl: 'Briefmarken', g: 'f' },
  Rechnung: { sg: 'Rechnung', pl: 'Rechnungen', g: 'f' },
  Etikett: { sg: 'Etikett', pl: 'Etiketten', g: 'n' },
  Briefumschlag: { sg: 'Briefumschlag', pl: 'Briefumschläge', g: 'm' },
  Adresse: { sg: 'Adresse', pl: 'Adressen', g: 'f' },
  Rückschein: { sg: 'Rückschein', pl: 'Rückscheine', g: 'm' },
  Absender: { sg: 'Absender', pl: 'Absender', g: 'm' },
  Postleitzahl: { sg: 'Postleitzahl', pl: 'Postleitzahlen', g: 'f' },
  Zahl: { sg: 'Zahl', pl: 'Zahlen', g: 'f' },
  Post: { sg: 'Post', g: 'f' },
  Geschenk: { sg: 'Geschenk', pl: 'Geschenke', g: 'n' },
  Karton: { sg: 'Karton', pl: 'Kartons', g: 'm' },
  Schuhkarton: { sg: 'Schuhkarton', pl: 'Schuhkartons', g: 'm' },
  Weihnachtsbaum: { sg: 'Weihnachtsbaum', pl: 'Weihnachtsbäume', g: 'm' },
  Plätzchen: { sg: 'Plätzchen', pl: 'Plätzchen', g: 'n' },
  Kerze: { sg: 'Kerze', pl: 'Kerzen', g: 'f' },
  Weihnachtslied: { sg: 'Weihnachtslied', pl: 'Weihnachtslieder', g: 'n' },
  Weihnachten: { sg: 'Weihnachten', g: 'n' },
  Bier: { sg: 'Bier', g: 'n' },
  Wein: { sg: 'Wein', g: 'm' },
  Tee: { sg: 'Tee', g: 'm' },
  Kaffee: { sg: 'Kaffee', g: 'm' },
  Apfelwein: { sg: 'Apfelwein', g: 'm' },
  Glühwein: { sg: 'Glühwein', g: 'm' },
  Mineralwasser: { sg: 'Mineralwasser', g: 'n' },
  Bratwurst: { sg: 'Bratwurst', pl: 'Bratwürste', g: 'f' },
  Weißwurst: { sg: 'Weißwurst', pl: 'Weißwürste', g: 'f' },
  Brötchen: { sg: 'Brötchen', pl: 'Brötchen', g: 'n' },
  Döner: { sg: 'Döner', pl: 'Döner', g: 'm' },
  Termin: { sg: 'Termin', pl: 'Termine', g: 'm' },
  Text: { sg: 'Text', pl: 'Texte', g: 'm' },
  Computer: { sg: 'Computer', pl: 'Computer', g: 'm' },
  Büro: { sg: 'Büro', pl: 'Büros', g: 'n' },
  Test: { sg: 'Test', pl: 'Tests', g: 'm' },
  Hausaufgabe: { sg: 'Hausaufgabe', pl: 'Hausaufgaben', g: 'f' },
  Anwesenheit: { sg: 'Anwesenheit', g: 'f' },
  Fehler: { sg: 'Fehler', pl: 'Fehler', g: 'm' },
  Gast: { sg: 'Gast', pl: 'Gäste', g: 'm' },
  Kunde: { sg: 'Kunde', pl: 'Kunden', g: 'm', nDekl: 'Kunden' },
  'E-Mail': { sg: 'E-Mail', pl: 'E-Mails', g: 'f' },
  Gebrauchsanweisung: { sg: 'Gebrauchsanweisung', pl: 'Gebrauchsanweisungen', g: 'f' },
  Dose: { sg: 'Dose', pl: 'Dosen', g: 'f' },
  Gerät: { sg: 'Gerät', pl: 'Geräte', g: 'n' },
  Creme: { sg: 'Creme', pl: 'Cremes', g: 'f' },
  Mehl: { sg: 'Mehl', g: 'n' },
  Teig: { sg: 'Teig', g: 'm' },
};

const AG = {
  lehrerin: { sg: 'Lehrerin', g: 'f' },
  lehrer: { sg: 'Lehrer', g: 'm' },
  chef: { sg: 'Chef', g: 'm' },
  chefin: { sg: 'Chefin', g: 'f' },
  sekretaerin: { sg: 'Sekretärin', g: 'f' },
  postbote: { sg: 'Postbote', g: 'm', nDekl: 'Postboten' },
  postbotin: { sg: 'Postbotin', g: 'f' },
  empfaenger: { sg: 'Empfänger', g: 'm' },
  kunde: { sg: 'Kunde', g: 'm', nDekl: 'Kunden' },
  kundin: { sg: 'Kundin', g: 'f' },
  techniker: { sg: 'Techniker', g: 'm' },
  uebersetzerin: { sg: 'Übersetzerin', g: 'f' },
  nachbar: { sg: 'Nachbar', g: 'm', nDekl: 'Nachbarn', det: 'mein' },
  oma: { sg: 'Oma', g: 'f', det: 'mein' },
  vater: { sg: 'Vater', g: 'm', det: 'mein' },
  kinder: { sg: 'Kind', pl: 'Kinder', g: 'pl' },
  eltern: { sg: 'Eltern', pl: 'Eltern', g: 'pl' },
  schueler: { sg: 'Schüler', pl: 'Schüler', g: 'pl' },
  helfer: { sg: 'Helfer', pl: 'Helfer', g: 'pl' },
  organisatoren: { sg: 'Organisator', pl: 'Organisatoren', g: 'pl' },
  mitarbeiter: { sg: 'Mitarbeiter', pl: 'Mitarbeiter', g: 'pl' },
};
const agNP = (a, c) => np(a, a.det ?? 'def', c, null, a.g === 'pl');
const vonDat = (a) => contract('von', agNP(a, 'dat'));
/** Typical wrong agent phrases: von + Nom/Akk, plural without -n, n-Deklination forgotten. */
function vonWrong(a) {
  const out = [contract('von', agNP(a, a.g === 'm' ? 'akk' : 'nom'))];
  if (a.g === 'pl' && !/n$/.test(a.pl)) out.push(`von den ${a.pl}`);
  if (a.nDekl) out.push(contract('von', `${a.det === 'mein' ? 'meinem' : 'dem'} ${a.sg}`));
  return out.filter((x) => x !== vonDat(a));
}

// Subject spec: [nounKey, det, num] with det 'def' | 'ein' | 'none' | 'viel' | 'viele' | 'num:sechs'; or ['raw', text, num].
function NP(spec, c) {
  const [n, det, num] = spec;
  if (n === 'raw') return det;
  const noun = N[n];
  const pl = num === 'pl';
  if (det === 'def' || det === 'ein') return np(noun, det, c, null, pl);
  if (det === 'none') return nounForm(noun, c, pl);
  if (det === 'viel') return `viel ${noun.sg}`;
  if (det === 'viele') return `${c === 'dat' ? 'vielen' : 'viele'} ${nounForm(noun, c, true)}`;
  if (det.startsWith('num:')) return `${det.slice(4)} ${nounForm(noun, c, true)}`;
  throw new Error(`bad det ${det}`);
}
const isIndef = (spec) => spec[0] === 'raw' || spec[1] !== 'def';
const akkChanges = (spec) => spec[0] !== 'raw' && N[spec[0]].g === 'm' && spec[2] === 'sg' && (spec[1] === 'def' || spec[1] === 'ein');

// ---------------------------------------------------------------------------
// Scenarios: subject options, verb, Vorfeld-able adverbials, complement before the participle (rest),
// middle adverb (mod), agents for Aktiv → Passiv, man: a "man"-sentence is natural.
const sg = (n, det = 'def') => [n, det, 'sg'];
const pl = (n, det = 'def') => [n, det, 'pl'];
const SC = [
  // Post
  { s: [sg('Brief'), pl('Brief')], v: 'schreiben', adv: ['zuerst', 'heute'], rest: 'am Computer', ag: ['sekretaerin', 'chefin'], man: true },
  { s: [sg('Brief'), pl('Brief')], v: 'unterschreiben', adv: ['dann', 'im Büro'], ag: ['chef', 'chefin'], man: true },
  { s: [sg('Brief'), pl('Brief')], v: 'stecken', adv: ['danach'], rest: { sg: 'in einen Briefumschlag', pl: 'in Briefumschläge' }, man: true },
  { s: [sg('Briefmarke'), pl('Briefmarke')], v: 'kleben', adv: ['dann'], rest: 'auf den Briefumschlag', man: true },
  { s: [sg('Brief'), pl('Brief')], v: 'bringen', adv: ['am Nachmittag', 'nach der Arbeit', 'jeden Tag'], rest: 'zur Post', ag: ['sekretaerin', 'lehrer'], man: true },
  { s: [sg('Brief'), pl('Brief')], v: 'werfen', adv: ['am Morgen', 'auf dem Weg zur Arbeit'], rest: 'in den Briefkasten', man: true },
  { s: [sg('Brief'), pl('Brief')], v: 'öffnen', adv: ['sofort', 'zu Hause'], ag: ['empfaenger'], man: true },
  { s: [sg('Brief'), pl('Brief')], v: 'lesen', adv: ['am Abend', 'zu Hause'], ag: ['empfaenger'], man: true },
  { s: [sg('Paket'), pl('Paket'), sg('Päckchen'), pl('Päckchen')], v: 'wiegen', adv: ['am Schalter', 'zuerst'], man: true },
  { s: [sg('Paket'), pl('Paket'), sg('Päckchen')], v: 'abholen', adv: ['am Montag', 'morgen', 'heute'], ag: ['nachbar'], man: true },
  { s: [pl('Paket'), pl('Päckchen')], v: 'transportieren', adv: ['in der Nacht', 'jeden Tag'], rest: 'mit einem Lkw', man: true },
  { s: [pl('Paket', 'viele'), pl('Päckchen', 'viele')], v: 'verschicken', adv: ['vor Weihnachten', 'im Dezember'], man: true },
  { s: [pl('Paket'), sg('Brief')], v: 'bringen', adv: ['jeden Morgen', 'am Vormittag'], ag: ['postbote', 'postbotin'], agOnly: true },
  { s: [sg('Formular'), pl('Formular')], v: 'ausfüllen', adv: ['am Schalter', 'zuerst'], ag: ['kunde', 'kundin'], man: true },
  { s: [sg('Formular'), pl('Formular')], v: 'unterschreiben', adv: ['am Ende', 'dann'], ag: ['kunde', 'kundin'], man: true },
  { s: [sg('Rückschein')], v: 'unterschreiben', adv: ['an der Tür'], ag: ['empfaenger'] },
  { s: [sg('Etikett'), pl('Etikett')], v: 'aufkleben', adv: ['dann', 'danach'], man: true },
  { s: [sg('Adresse')], v: 'schreiben', adv: ['dann'], rest: 'auf das Etikett', man: true },
  { s: [sg('Briefumschlag'), pl('Briefumschlag')], v: 'zukleben', adv: ['dann', 'zum Schluss'], man: true },
  { s: [sg('Postleitzahl')], v: 'ergänzen', adv: ['am Ende'], man: true },
  { s: [pl('Zahl', 'num:sechs')], v: 'ankreuzen', adv: ['auf dem Lottoschein'], man: true },
  { s: [sg('Post')], v: 'sortieren', adv: ['jeden Morgen', 'um acht Uhr'], ag: ['mitarbeiter'], man: true },
  { s: [pl('Briefmarke', 'none')], v: 'verkaufen', adv: ['am Schalter', 'hier'], man: true },
  { s: [sg('Absender')], v: 'informieren', adv: ['mit dem Rückschein'], man: true },
  // Weihnachten / Weihnachten im Schuhkarton
  { s: [pl('Geschenk'), pl('Geschenk', 'viele')], v: 'kaufen', adv: ['im Dezember', 'online'], ag: ['eltern'], man: true },
  { s: [pl('Geschenk')], v: 'einpacken', adv: ['am Abend', 'heimlich'], ag: ['eltern'], man: true },
  { s: [pl('Geschenk')], v: 'legen', adv: ['dann', 'danach'], rest: 'in den Karton', man: true },
  { s: [pl('Geschenk')], v: 'auspacken', adv: ['an Heiligabend'], ag: ['kinder'], man: true },
  { s: [pl('Päckchen'), pl('Geschenk')], v: 'verteilen', adv: ['im Dezember'], rest: 'an arme Kinder', ag: ['helfer', 'organisatoren'], man: true },
  { s: [pl('Päckchen'), pl('Päckchen', 'viele')], v: 'sammeln', adv: ['in der Schule', 'im November'], ag: ['schueler'], man: true },
  { s: [pl('Päckchen', 'viele')], v: 'packen', adv: ['im November', 'vor Weihnachten'], man: true },
  { s: [pl('Päckchen')], v: 'schicken', adv: ['im Dezember', 'jedes Jahr'], rest: 'nach Osteuropa', ag: ['organisatoren'], man: true },
  { s: [sg('Schuhkarton')], v: 'bekleben', adv: ['zuerst'], rest: 'mit Geschenkpapier', man: true },
  { s: [sg('Karton'), sg('Schuhkarton')], v: 'verschließen', adv: ['zum Schluss'], rest: 'mit einem Gummiband', man: true },
  { s: [sg('Weihnachtsbaum'), sg('Weihnachtsbaum', 'ein')], v: 'kaufen', adv: ['auf dem Markt', 'Mitte Dezember'], ag: ['vater'], man: true },
  { s: [sg('Weihnachtsbaum')], v: 'schmücken', adv: ['an Heiligabend', 'am Nachmittag'], ag: ['kinder'], man: true },
  { s: [pl('Plätzchen'), pl('Plätzchen', 'none')], v: 'backen', adv: ['im Advent', 'in der Küche'], ag: ['oma'], man: true },
  { s: [pl('Weihnachtslied', 'none')], v: 'singen', adv: ['an Heiligabend', 'am Abend'], man: true },
  { s: [pl('Kerze')], v: 'anzünden', adv: ['am Abend', 'an Heiligabend'], man: true },
  { s: [sg('Weihnachten', 'none')], v: 'feiern', adv: ['in Deutschland', 'bei uns'], rest: 'mit der Familie', man: true },
  // Trinkgewohnheiten / Essen
  { s: [sg('Bier', 'viel')], v: 'trinken', adv: ['in Bayern', 'in München', 'auf dem Oktoberfest'], man: true, drink: true },
  { s: [sg('Wein', 'viel')], v: 'trinken', adv: ['in Italien', 'an der Mosel', 'in Franken'], man: true, drink: true },
  { s: [sg('Tee', 'viel')], v: 'trinken', adv: ['in Ostfriesland', 'in der Türkei', 'in England'], man: true, drink: true },
  { s: [sg('Kaffee', 'viel')], v: 'trinken', adv: ['in Österreich', 'in Finnland', 'im Büro'], man: true, drink: true },
  { s: [sg('Apfelwein', 'none')], v: 'trinken', adv: ['in Hessen', 'in Frankfurt'], man: true, drink: true },
  { s: [sg('Glühwein', 'none')], v: 'trinken', adv: ['auf dem Weihnachtsmarkt'], man: true, drink: true },
  { s: [sg('Mineralwasser', 'viel')], v: 'trinken', adv: ['in Deutschland'], man: true, drink: true },
  { s: [pl('Bratwurst', 'none')], v: 'essen', adv: ['auf dem Weihnachtsmarkt', 'in Thüringen'], man: true, drink: true },
  { s: [pl('Weißwurst', 'none')], v: 'essen', adv: ['in Bayern'], man: true, drink: true },
  { s: [pl('Brötchen', 'none')], v: 'essen', adv: ['zum Frühstück', 'am Sonntag'], man: true, drink: true },
  { s: [pl('Döner', 'viele')], v: 'essen', adv: ['in Berlin'], man: true, drink: true },
  // Büro / Schule
  { s: [sg('Termin', 'ein'), sg('Termin')], v: 'vereinbaren', adv: ['am Telefon', 'heute'], ag: ['sekretaerin'], man: true },
  { s: [pl('Rechnung'), sg('Rechnung')], v: 'bezahlen', adv: ['online', 'am Monatsende'], ag: ['chefin'], man: true },
  { s: [pl('Text'), sg('Text')], v: 'übersetzen', adv: ['im Büro', 'heute'], rest: 'ins Englische', ag: ['uebersetzerin'], man: true },
  { s: [sg('Computer'), pl('Computer')], v: 'reparieren', adv: ['heute', 'im Büro'], ag: ['techniker'], man: true },
  { s: [sg('Büro')], v: 'putzen', adv: ['am Freitag', 'jeden Abend'], man: true },
  { s: [sg('Büro')], v: 'aufräumen', adv: ['am Freitag', 'am Montag'], man: true },
  { s: [sg('Kaffee', 'none')], v: 'kochen', adv: ['am Morgen', 'um neun Uhr'], man: true },
  { s: [pl('E-Mail'), pl('E-Mail', 'viele')], v: 'beantworten', adv: ['am Vormittag', 'jeden Tag'], ag: ['chefin'], man: true },
  { s: [pl('Kunde')], v: 'anrufen', adv: ['am Nachmittag'], ag: ['sekretaerin'], man: true },
  { s: [pl('Test'), sg('Test')], v: 'korrigieren', adv: ['am Wochenende', 'zu Hause'], ag: ['lehrerin', 'lehrer'], man: true },
  { s: [pl('Hausaufgabe')], v: 'kontrollieren', adv: ['im Unterricht', 'jeden Tag'], ag: ['lehrer', 'lehrerin'], man: true },
  { s: [sg('Anwesenheit')], v: 'kontrollieren', adv: ['jeden Morgen', 'zu Beginn'], ag: ['lehrerin'], man: true },
  { s: [pl('Fehler')], v: 'entdecken', mod: 'schnell', ag: ['lehrerin'], man: true },
  { s: [pl('Gast')], v: 'empfangen', adv: ['am Eingang'], ag: ['chef'], man: true },
  { s: [pl('Gebrauchsanweisung', 'none')], v: 'missverstehen', mod: 'oft', man: true },
  { s: [pl('Gebrauchsanweisung', 'none')], v: 'lesen', mod: 'oft nicht', man: true },
  { s: [sg('Dose')], v: 'öffnen', rest: 'mit einem Dosenöffner', man: true },
  { s: [['raw', 'alte Briefe', 'pl']], v: 'zerreißen', adv: ['im Büro'], man: true },
  { s: [sg('Gerät')], v: 'benutzen', adv: ['jeden Tag'], man: true },
  { s: [sg('Creme')], v: 'gebrauchen', adv: ['jeden Tag'] },
];

// ---------------------------------------------------------------------------
// Sentence building
const AUX = { sg: 'wird', pl: 'werden' };
const OTHER = { sg: 'werden', pl: 'wird' };
const PRAT = { sg: 'wurde', pl: 'wurden' };

function build(rng, sc, o = {}) {
  const spec = o.spec ?? rng.pick(sc.s);
  const num = spec[2];
  const rest = sc.rest && typeof sc.rest === 'object' ? sc.rest[num] : sc.rest ?? null;
  const bare = !sc.rest && !sc.mod && !((o.agent || sc.agOnly) && sc.ag);
  const advs = o.advFilter && sc.adv ? sc.adv.filter(o.advFilter) : sc.adv;
  const adv = advs?.length && !o.noAdv && (o.forceAdv || sc.drink || bare || rng.chance(0.6)) ? rng.pick(advs) : null;
  const ag = (o.agent || sc.agOnly) && sc.ag ? AG[rng.pick(sc.ag)] : null;
  return { sc, spec, num, v: VB[sc.v], subj: NP(spec, 'nom'), subjAkk: NP(spec, 'akk'), indef: isIndef(spec), adv, ag, rest, mod: sc.mod ?? null, aux: AUX[num] };
}

/** Passive tokens. vf: 'subj' | 'adv'. o.aux / o.pp / o.subj / o.agent override forms (for distractors). */
function ptoks(b, vf = 'subj', o = {}) {
  const aux = o.aux ?? b.aux, pp = o.pp ?? b.v.pp, subj = o.subj ?? b.subj;
  const agent = o.agent ?? (b.ag ? vonDat(b.ag) : null);
  if (vf === 'adv' && b.adv) {
    const mf = b.indef ? [agent, b.mod, subj, b.rest] : [subj, agent, b.mod, b.rest];
    return [b.adv, aux, ...mf, pp].filter(Boolean);
  }
  return [subj, aux, b.adv, agent, b.mod, b.rest, pp].filter(Boolean);
}
const S = (toks) => sentence(toks);
/** Vorfeld choice: indefinite subjects (viel Bier, sechs Zahlen) mostly stand behind werden. */
const pickVf = (rng, b, p = 0.5) => (b.adv && (b.indef || rng.chance(p)) ? 'adv' : 'subj');

/** Aktiv sentence: subject ('man' or the agent) + verb + object (Akk) … with the same Vorfeld choice. */
function activeToks(b, vf, subj, v) {
  const obj = b.subjAkk;
  const tail = [b.mod, b.rest, b.v.sep].filter(Boolean);
  if (vf === 'adv' && b.adv) return [b.adv, v, subj, obj, ...tail];
  if (b.adv) return b.indef ? [subj, v, b.adv, obj, ...tail] : [subj, v, obj, b.adv, ...tail];
  return [subj, v, obj, ...tail];
}
const manToks = (b, vf) => activeToks(b, vf, 'man', b.v.p3[0]);
const aktivToks = (b, vf) => activeToks(b, vf, agNP(b.ag, 'nom'), b.v.p3[b.ag.g === 'pl' ? 1 : 0]);
/** Typical error: "man" kept in the passive sentence (+ object stays Akkusativ). */
function manKept(b, vf) {
  const tail = [b.mod, b.rest, b.v.pp].filter(Boolean);
  if (vf === 'adv' && b.adv) return [b.adv, 'wird', 'man', b.subjAkk, ...tail];
  return ['man', 'wird', b.subjAkk, b.adv, ...tail].filter(Boolean);
}

const numTr = (b) => (b.num === 'sg' ? 'tekil' : 'çoğul');
const agreeWhy = (b) => `Özne <i>${b.subj}</i> ${numTr(b)} → <b>${b.aux}</b>.`;
const posWhy = (b) => `<i>${cap(b.adv)}</i> 1. pozisyonda → <i>${b.aux}</i> 2. pozisyonda, özne (<i>${b.subj}</i>) ${b.indef && (b.ag || b.mod) ? '<i>werden</i>\'den sonra' : 'hemen arkasında'}, Partizip II en sonda.`;

// Gap segment helper: replaces chosen tokens by gaps. marks: { index: answers[] }
function gapSegments(toks, marks, punct = '.') {
  const segs = [];
  let buf = '';
  toks.forEach((t, i) => {
    const word = i === 0 ? cap(t) : t;
    if (marks[i]) {
      segs.push(buf + (i === 0 ? '' : ' '));
      segs.push({ gap: true, answers: marks[i] });
      buf = '';
    } else buf += (i === 0 ? '' : ' ') + word;
  });
  segs.push(buf + punct);
  return segs;
}
// merge adjacent string segments
function tidy(segs) {
  const out = [];
  for (const s of segs) {
    if (typeof s === 'string' && typeof out[out.length - 1] === 'string') out[out.length - 1] += s;
    else out.push(s);
  }
  return out.filter((s) => s !== '');
}

// Word-order acceptance: chunks {t, k}; k: subj (definite, first in middle field) | isubj | adv | agent | dir (last in middle field) | fin | end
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
    for (const p of perms(mids.filter((c) => c !== first))) {
      const si = p.findIndex((c) => c.k === 'subj');
      if (si > 0) continue;
      const di = p.findIndex((c) => c.k === 'dir');
      if (di >= 0 && di !== p.length - 1) continue;
      const arr = [first.t, fin.t, ...p.map((c) => c.t), ...ends.map((c) => c.t)];
      const key = arr.join('|');
      if (!seen.has(key)) { seen.add(key); out.push(arr); }
    }
  }
  return out;
}

const SEQ = ['zuerst', 'dann', 'danach', 'zum Schluss', 'am Ende'];
const notSeq = (a) => !SEQ.includes(a);
const distinct = (arr) => arr.filter((x, i) => x && arr.indexOf(x) === i);

// ---------------------------------------------------------------------------
// Processes for the bulk text. 'M' = main noun (sg or pl for the whole text).
const PROC = [
  {
    title: 'Ein Brief geht auf die Reise', main: 'Brief', nums: ['sg', 'pl'], chrono: true,
    steps: [
      { s: 'M', v: 'schreiben', rest: 'am Computer' },
      { s: 'M', v: 'unterschreiben' },
      { s: 'M', v: 'stecken', rest: { sg: 'in einen Briefumschlag', pl: 'in Briefumschläge' } },
      { s: 'Adresse', v: 'schreiben', rest: { sg: 'auf den Umschlag', pl: 'auf die Umschläge' } },
      { s: 'Briefmarke', v: 'kleben', rest: { sg: 'auf den Umschlag', pl: 'auf die Umschläge' } },
      { s: 'M', v: 'bringen', rest: 'zur Post' },
      { s: 'M', v: 'sortieren', adv: 'auf der Post' },
      { s: 'M', v: 'transportieren', rest: 'mit dem Lkw' },
      { s: 'M', v: 'bringen', rest: 'vom Postboten zum Empfänger' },
      { s: 'M', v: 'öffnen' },
      { s: 'M', v: 'lesen' },
    ],
  },
  {
    title: 'Weihnachten im Schuhkarton', chrono: true,
    steps: [
      { s: sg('Schuhkarton'), v: 'bekleben', rest: 'mit Geschenkpapier' },
      { s: ['raw', 'kleine Geschenke', 'pl'], v: 'kaufen' },
      { s: ['raw', 'Mützen, Schals und Süßigkeiten', 'pl'], v: 'legen', rest: 'in den Karton' },
      { s: ['raw', 'Alter und Geschlecht', 'pl'], v: 'ankreuzen', adv: 'auf dem Etikett' },
      { s: sg('Karton'), v: 'verschließen', rest: 'mit einem Gummiband' },
      { s: pl('Päckchen'), v: 'sammeln', adv: 'in der Schule' },
      { s: pl('Päckchen'), v: 'transportieren', rest: 'mit Lkws nach Osteuropa' },
      { s: pl('Päckchen'), v: 'verteilen', rest: 'an arme Kinder', adv: 'im Dezember' },
      { s: pl('Päckchen'), v: 'öffnen', rest: 'von den Kindern' },
    ],
  },
  {
    title: 'Im Büro: Was wird heute gemacht?', chrono: false,
    steps: [
      { s: sg('Kaffee', 'none'), v: 'kochen', adv: 'zuerst' },
      { s: sg('Post'), v: 'öffnen', adv: 'um acht Uhr' },
      { s: pl('E-Mail'), v: 'beantworten', adv: 'am Vormittag' },
      { s: sg('Termin', 'ein'), v: 'vereinbaren', rest: 'mit einem Kunden', adv: 'um zehn Uhr' },
      { s: pl('Rechnung'), v: 'bezahlen', adv: 'mittags' },
      { s: pl('Brief'), v: 'unterschreiben', rest: 'vom Chef', adv: 'am Nachmittag' },
      { s: pl('Paket'), v: 'bringen', rest: 'zur Post', adv: 'um halb fünf' },
      { s: sg('Büro'), v: 'aufräumen', adv: 'am Abend' },
    ],
  },
  {
    title: 'Weihnachtsplätzchen backen', chrono: true,
    steps: [
      { s: ['raw', 'Butter, Zucker und Eier', 'pl'], v: 'mischen' },
      { s: sg('Mehl'), v: 'dazugeben' },
      { s: sg('Teig'), v: 'stellen', rest: 'eine Stunde in den Kühlschrank' },
      { s: pl('Plätzchen'), v: 'formen' },
      { s: pl('Plätzchen'), v: 'backen', rest: '15 Minuten' },
      { s: pl('Plätzchen'), v: 'dekorieren', rest: 'mit Schokolade' },
    ],
  },
  {
    title: 'Was wird auf der Post gemacht?', chrono: false,
    steps: [
      { s: pl('Briefmarke', 'none'), v: 'verkaufen', adv: 'am Schalter' },
      { s: pl('Paket', 'none'), v: 'wiegen', adv: 'hier' },
      { s: pl('Formular', 'none'), v: 'ausfüllen', adv: 'am Tisch' },
      { s: sg('Rückschein'), v: 'unterschreiben', rest: 'vom Empfänger' },
      { s: pl('Paket', 'none'), v: 'abholen', adv: 'am Nachmittag' },
      { s: pl('Brief'), v: 'sortieren', adv: 'in der Nacht' },
      { s: sg('Absender'), v: 'informieren', adv: 'mit dem Rückschein' },
    ],
  },
];

function procSentences(rng) {
  const p = rng.pick(PROC);
  const n = p.main ? rng.pick(p.nums) : null;
  const k = rng.int(4, Math.min(6, p.steps.length));
  const idx = p.chrono
    ? [0, ...rng.sample(p.steps.map((_, i) => i).slice(1), k - 1)].sort((a, b) => a - b)
    : rng.sample(p.steps.map((_, i) => i), k).sort((a, b) => a - b);
  const mids = rng.chance(0.5) ? ['dann', 'danach'] : ['danach', 'dann'];
  const items = idx.map((i, j) => {
    const st = p.steps[i];
    let spec = st.s;
    if (spec === 'M') spec = [p.main, 'def', n];
    else if (typeof spec === 'string') spec = [spec, 'def', n];
    const num = spec[2];
    let lead = st.adv ?? null;
    if (p.chrono && !lead) lead = j === 0 ? 'zuerst' : j === k - 1 ? rng.pick(['zum Schluss', 'schließlich']) : mids[j % 2];
    if (p.chrono && st.adv && j === 0) lead = st.adv;
    const rest = st.rest && typeof st.rest === 'object' ? st.rest[num] : st.rest ?? null;
    const v = VB[st.v];
    const subj = NP(spec, 'nom');
    const toks = lead ? [lead, AUX[num], subj, rest, v.pp] : [subj, AUX[num], rest, v.pp];
    return { toks: toks.filter(Boolean), num, subj, v, lead };
  });
  return { p, items };
}

// ---------------------------------------------------------------------------
export default {
  id: 'passiv',
  unit: 'L14',
  title: 'Passiv Präsens',
  short: 'werden (wird/werden) 2. pozisyonda + Partizip II en sonda. Kimin yaptığı önemli değil, iş/süreç önemli.',
  explanation: `
<p><b>Passiv</b> (edilgen) bir işin <b>kim tarafından</b> yapıldığı değil, <b>ne yapıldığı</b> önemli olduğunda kullanılır:
posta, tarifler, kullanım kılavuzları, istatistikler. Yapı: <b>werden</b> (çekimli, 2. pozisyon) + <b>Partizip II</b> (en sonda).</p>
<table class="tbl"><tr><th>Özne</th><th>werden</th><th>…</th><th>Partizip II</th></tr>
<tr><td>Der Brief</td><td><b>wird</b></td><td>zur Post</td><td><b>gebracht</b>.</td></tr>
<tr><td>Die Päckchen</td><td><b>werden</b></td><td>an arme Kinder</td><td><b>verteilt</b>.</td></tr>
<tr><td>Zuerst</td><td><b>wird</b></td><td>der Karton mit Geschenkpapier</td><td><b>beklebt</b>.</td></tr></table>
<p><b>werden</b> özneye uyar: tekil → <b>wird</b>, çoğul → <b>werden</b>. Başta başka bir öğe varsa (Zuerst, Am Abend, In Bayern) özne <i>werden</i>'den hemen sonra gelir.</p>
<p><b>Partizip II</b>:</p>
<table class="tbl"><tr><th>Tür</th><th>Örnek</th></tr>
<tr><td>düzenli: ge-…-t</td><td>packen → gepackt, kleben → geklebt, öffnen → geöffnet</td></tr>
<tr><td>düzensiz: ge-…-en</td><td>schreiben → geschrieben, wiegen → gewogen, trinken → getrunken</td></tr>
<tr><td>karışık</td><td>bringen → gebracht</td></tr>
<tr><td>ayrılabilen: önek + ge + kök</td><td>ankreuzen → an<b>ge</b>kreuzt, ausfüllen → aus<b>ge</b>füllt, einpacken → ein<b>ge</b>packt</td></tr>
<tr><td>ayrılmaz önek (be-, ver-, er-, ent-, zer-, ge-, miss-, emp-, unter-, über-): <b>ge- yok</b></td><td>verteilen → verteilt, bezahlen → bezahlt, unterschreiben → unterschrieben, übersetzen → übersetzt</td></tr>
<tr><td>-ieren: <b>ge- yok</b></td><td>korrigieren → korrigiert, transportieren → transportiert</td></tr></table>
<p><b>Aktiv → Passiv:</b> Akkusativ nesne özne (Nominativ) olur, <i>man</i> düşer. Yapan kişi önemliyse <b>von + Dativ</b>:</p>
<ul>
<li><i>In Bayern trinkt man viel Bier.</i> → <i>In Bayern <u>wird</u> viel Bier <u>getrunken</u>.</i></li>
<li><i>Im Büro vereinbart man <u>einen</u> Termin.</i> → <i>Im Büro wird <u>ein</u> Termin vereinbart.</i> (Akk → Nom)</li>
<li><i>Die Lehrerin korrigiert die Tests.</i> → <i>Die Tests werden <u>von der Lehrerin</u> korrigiert.</i></li>
<li><i>Der Postbote bringt das Paket.</i> → <i>Das Paket wird <u>vom Postboten</u> gebracht.</i></li>
</ul>
<p><b>Tipik hatalar:</b></p>
<ul>
<li><s>Gebrauchsanweisungen wird oft nicht verstanden.</s> → Gebrauchsanweisungen <b>werden</b> … (çoğul özne)</li>
<li><s>Ein Termin wird vereinbaren.</s> → Ein Termin wird <b>vereinbart</b>. (sonda mastar değil Partizip II)</li>
<li><s>Die Rechnungen wurden sofort bezahlt.</s> → Präsens isteniyorsa <b>werden</b>; <i>wurde/wurden</i> geçmiş zamandır.</li>
<li><s>gabracht</s> → <b>gebracht</b>; <s>geankreuzt</s> → <b>angekreuzt</b>; <s>gekorrigiert</s> → <b>korrigiert</b></li>
</ul>`,
  generators: [
    {
      id: 'mc', label: 'Seçmeli: wird/werden + Partizip', weight: 3,
      make(rng) {
        const b = build(rng, rng.pick(SC));
        const vf = pickVf(rng, b);
        const toks = ptoks(b, vf);
        const type = rng.pick(['aux', 'aux', 'pp', 'pp', 'both']);
        const ai = toks.indexOf(b.aux), pi = toks.length - 1;
        const blank = (is) => S(toks.map((t, i) => (is.includes(i) ? '___' : t)));
        if (type === 'aux') {
          const choices = rng.shuffle([b.aux, OTHER[b.num], PRAT[b.num], b.num === 'sg' ? 'wirst' : 'werdet']);
          return {
            kind: 'mc', instruction: 'Passiv Präsens: Was ist richtig? Kreuzen Sie an.', stem: blank([ai]), choices, answer: choices.indexOf(b.aux),
            explain: `${agreeWhy(b)}${vf === 'adv' ? ` Özne <i>${b.aux}</i>'den sonra gelse de fiil yine özneye uyar.` : ''} <i>${PRAT[b.num]}</i> Präteritum'dur, burada Präsens isteniyor.`,
          };
        }
        if (type === 'pp') {
          const choices = rng.shuffle(distinct([b.v.pp, b.v.inf, ...rng.sample(b.v.bad, 2)]));
          return {
            kind: 'mc', instruction: 'Was ist richtig? Kreuzen Sie an.', stem: blank([pi]), choices, answer: choices.indexOf(b.v.pp),
            explain: `Passiv: werden + <b>Partizip II</b> (mastar değil). ${ppWhy(b.v)}.`,
          };
        }
        const right = `${b.aux} … ${b.v.pp}`;
        const wrongPp = b.v.pp === b.v.inf ? b.v.bad[0] : b.v.inf;
        const choices = rng.shuffle([right, `${OTHER[b.num]} … ${b.v.pp}`, `${b.aux} … ${wrongPp}`, `${PRAT[b.num]} … ${b.v.pp}`]);
        return {
          kind: 'mc', instruction: 'Passiv Präsens: Was ist richtig? Kreuzen Sie an.', stem: blank([ai, pi]), choices, answer: choices.indexOf(right),
          explain: `${agreeWhy(b)} Sonda Partizip II: ${ppWhy(b.v)}. <i>${PRAT[b.num]}</i> = Präteritum.`,
        };
      },
    },
    {
      id: 'richtig', label: 'Doğru cümleyi seç', weight: 2,
      make(rng) {
        const mode = rng.pick(['plain', 'plain', 'man', 'agent']);
        const pool = mode === 'agent' ? SC.filter((s) => s.ag) : mode === 'man' ? SC.filter((s) => s.man) : SC;
        const sc = rng.pick(pool);
        const b = build(rng, sc, { agent: mode === 'agent', noAdv: mode === 'agent' && rng.chance(0.5) });
        const vf = pickVf(rng, b);
        const right = S(ptoks(b, vf));
        const wrong = [];
        wrong.push([S(ptoks(b, vf, { aux: OTHER[b.num] })), `wird/werden özneye uymalı: <i>${b.subj}</i> ${numTr(b)} → ${b.aux}`]);
        wrong.push([S(ptoks(b, vf, { pp: b.v.inf })), 'sonda mastar değil Partizip II olmalı']);
        if (b.v.bad.length) wrong.push([S(ptoks(b, vf, { pp: b.v.bad[0] })), `Partizip yanlış: ${b.v.pp}`]);
        if (vf === 'adv') {
          const t = ptoks(b, vf); const si = t.indexOf(b.subj);
          const w = [t[0], b.subj, ...t.slice(1).filter((_, i) => i + 1 !== si)];
          wrong.push([S(w), 'başta zarf varsa önce werden, sonra özne gelir']);
        } else {
          const t = ptoks(b, vf); const pp = t.pop();
          if (t.length > 2) wrong.push([S([t[0], t[1], pp, ...t.slice(2)]), 'Partizip II en sona gider']);
        }
        if (akkChanges(b.spec)) wrong.push([S(ptoks(b, vf, { subj: b.subjAkk })), `Passiv'de özne Nominativ: ${b.subj}`]);
        let stem, instruction = 'Welcher Satz ist richtig? Kreuzen Sie an.', extra = '';
        if (mode === 'man') {
          stem = `<i>Aktiv:</i> ${S(manToks(b, vf))}`;
          instruction = 'Welcher Passivsatz passt? Kreuzen Sie an.';
          wrong.unshift([S(manKept(b, vf)), '<i>man</i> Passiv\'de düşer']);
          extra = ` <i>man</i> düşer, ${akkChanges(b.spec) ? `Akkusativ <i>${b.subjAkk}</i> → Nominativ <i>${b.subj}</i>` : `<i>${b.subj}</i> özne olur`}.`;
        } else if (mode === 'agent') {
          stem = `<i>Aktiv:</i> ${S(aktivToks(b, vf))}`;
          instruction = 'Welcher Passivsatz passt? Kreuzen Sie an.';
          vonWrong(b.ag).forEach((w) => wrong.unshift([S(ptoks(b, vf, { agent: w })), `von + Dativ: ${vonDat(b.ag)}`]));
          extra = ` Yapan kişi <b>von + Dativ</b>: <i>${agNP(b.ag, 'nom')}</i> → <i>${vonDat(b.ag)}</i>${b.ag.nDekl ? ' (n-Deklination!)' : ''}.`;
        }
        const ws = distinct(wrong.map((w) => w[0])).filter((w) => w !== right);
        const picked = mode === 'plain' ? rng.sample(ws, 3) : [ws[0], ...rng.sample(ws.slice(1), 2)];
        const choices = rng.shuffle([right, ...picked]);
        return {
          kind: 'mc', instruction, stem, choices, answer: choices.indexOf(right),
          explain: `${agreeWhy(b)} ${ppWhy(b.v)}.${extra}${vf === 'adv' ? ` ${posWhy(b)}` : ''}`,
        };
      },
    },
    {
      id: 'prozess', label: 'Metin: werden + Partizip', weight: 3,
      make(rng) {
        const { p, items } = procSentences(rng);
        const mode = rng.pick(['both', 'aux', 'pp']);
        const use = mode === 'both' ? items.slice(0, 4) : items;
        const segs = [`${p.title}\n`];
        use.forEach((it) => {
          const marks = {};
          const ai = it.toks.indexOf(AUX[it.num]);
          if (mode !== 'pp') marks[ai] = [AUX[it.num]];
          if (mode !== 'aux') marks[it.toks.length - 1] = [it.v.pp];
          segs.push(...gapSegments(it.toks, marks, mode === 'aux' ? '.\n' : ` (${it.v.inf}).\n`));
        });
        const sgS = distinct(use.filter((x) => x.num === 'sg').map((x) => x.subj));
        const plS = distinct(use.filter((x) => x.num === 'pl').map((x) => x.subj));
        const agr = [sgS.length ? `tekil özne (${sgS.join(', ')}) → <b>wird</b>` : '', plS.length ? `çoğul özne (${plS.join(', ')}) → <b>werden</b>` : ''].filter(Boolean).join('; ');
        const pps = distinct(use.map((x) => x.v.inf)).map((inf) => ppWhy(VB[inf])).join('; ');
        const instruction = mode === 'both' ? 'Ergänzen Sie werden in der richtigen Form und das Partizip.' : mode === 'aux' ? 'Ergänzen Sie wird oder werden.' : 'Ergänzen Sie das Partizip.';
        return {
          kind: 'gaps', instruction, segments: tidy(segs).map((s, i, a) => (i === a.length - 1 && typeof s === 'string' ? s.replace(/\n$/, '') : s)),
          explain: mode === 'pp' ? `Partizip II her zaman sonda: ${pps}.` : mode === 'aux' ? `${cap(agr)}.` : `${cap(agr)}. Partizip II: ${pps}.`,
        };
      },
    },
    {
      id: 'partizip', label: 'Partizip II', weight: 2,
      make(rng) {
        if (rng.chance(0.35)) {
          // table Infinitiv → Partizip II
          const groups = [
            Object.values(VB).filter((v) => v.sep), Object.values(VB).filter((v) => v.insep),
            Object.values(VB).filter((v) => v.ier), Object.values(VB).filter((v) => !v.sep && !v.insep && !v.ier && v.t !== 'reg'),
            Object.values(VB).filter((v) => !v.sep && !v.insep && !v.ier && v.t === 'reg'),
          ];
          const vs = rng.shuffle([...groups.map((g) => rng.pick(g)), rng.pick(groups[rng.int(0, 1)])].filter((v, i, a) => a.indexOf(v) === i));
          const segs = [];
          vs.forEach((v, i) => { segs.push(`${String.fromCharCode(97 + i)}) ${v.inf} → `, { gap: true, answers: [v.pp] }, '\n'); });
          return { kind: 'gaps', instruction: 'Ergänzen Sie die Tabelle: Infinitiv → Partizip II.', segments: tidy(segs.slice(0, -1)), explain: vs.map(ppWhy).join('<br>') };
        }
        const want = rng.shuffle(['sep', 'insep', 'ier', 'strong', 'any']);
        const used = new Set(); const items = [];
        for (const w of want) {
          const pool = SC.filter((s) => {
            const v = VB[s.v];
            if (used.has(s.v)) return false;
            if (w === 'sep') return v.sep; if (w === 'insep') return v.insep; if (w === 'ier') return v.ier;
            if (w === 'strong') return !v.sep && !v.insep && v.t !== 'reg';
            return true;
          });
          const sc = rng.pick(pool); used.add(sc.v);
          items.push(build(rng, sc));
        }
        const segs = [];
        items.forEach((b, i) => {
          const toks = ptoks(b, pickVf(rng, b));
          segs.push(`${String.fromCharCode(97 + i)}) `, ...gapSegments(toks, { [toks.length - 1]: [b.v.pp] }, ` (${b.v.inf}).`), '\n');
        });
        return { kind: 'gaps', instruction: 'Ergänzen Sie das Partizip.', segments: tidy(segs.slice(0, -1)), explain: items.map((b) => ppWhy(b.v)).join('<br>') };
      },
    },
    {
      id: 'umformen', label: 'Aktiv → Passiv', weight: 3,
      make(rng) {
        const agentMode = rng.chance(0.4);
        const pool = rng.shuffle(SC.filter((s) => (agentMode ? s.ag : s.man)));
        const n = agentMode ? 2 : 3;
        const items = [], used = new Set();
        for (const sc of pool) {
          if (items.length >= n) break;
          if (used.has(sc.v)) continue;
          if (!agentMode && sc.drink && items.some((x) => x.sc.drink)) continue;
          used.add(sc.v);
          items.push(build(rng, sc, { agent: agentMode, noAdv: agentMode && rng.chance(0.6) }));
        }
        const segs = [];
        const notes = [];
        items.forEach((b, i) => {
          const vf = pickVf(rng, b, 0.75);
          const active = S(agentMode ? aktivToks(b, vf) : manToks(b, vf));
          const toks = ptoks(b, vf);
          const marks = {};
          let t2 = toks;
          // article gap when the masculine Akkusativ changes to Nominativ
          if (akkChanges(b.spec)) {
            const si = toks.indexOf(b.subj);
            const [art, ...rest] = b.subj.split(' ');
            t2 = [...toks.slice(0, si), art, rest.join(' '), ...toks.slice(si + 1)];
            marks[si] = distinct([si === 0 ? cap(art) : art, art]);
          }
          marks[t2.indexOf(b.aux)] = [b.aux];
          if (agentMode) { const ai = t2.indexOf(vonDat(b.ag)); marks[ai] = distinct([vonDat(b.ag), vonDat(b.ag).replace(/^vom /, 'von dem ')]); }
          marks[t2.length - 1] = [b.v.pp];
          segs.push(`${String.fromCharCode(97 + i)}) ${active}\n→ `, ...gapSegments(t2, marks), '\n');
          notes.push(`${b.subj}: ${b.aux} … ${b.v.pp}${agentMode ? `, ${vonDat(b.ag)}` : ''}${akkChanges(b.spec) ? ` (${b.subjAkk} → ${b.subj})` : ''}`);
        });
        return {
          kind: 'gaps', instruction: agentMode ? 'Schreiben Sie die Sätze im Passiv. Ergänzen Sie.' : 'Was macht man? Schreiben Sie die Sätze im Passiv. Ergänzen Sie.',
          segments: tidy(segs.slice(0, -1)),
          explain: `${agentMode ? 'Aktiv\'deki özne → <b>von + Dativ</b>; nesne → özne (Nominativ).' : '<i>man</i> düşer, Akkusativ nesne özne (Nominativ) olur ve <i>wird/werden</i>\'i belirler.'}<br>${notes.join('<br>')}`,
        };
      },
    },
    {
      id: 'bauen', label: 'Cümle kur (Passiv)', weight: 2,
      make(rng) {
        const sc = rng.pick(SC.filter((s) => !s.mod && (s.rest || s.adv?.some(notSeq))));
        const useAg = !!sc.ag && rng.chance(0.3);
        const b = build(rng, sc, { agent: useAg, forceAdv: true, advFilter: notSeq });
        const chunks = [
          { t: b.subj, k: b.indef ? 'isubj' : 'subj' }, { t: b.aux, k: 'fin' },
          ...(b.adv ? [{ t: b.adv, k: 'adv' }] : []),
          ...(b.ag ? [{ t: vonDat(b.ag), k: 'adv' }] : []),
          ...(b.rest ? [{ t: b.rest, k: 'dir' }] : []),
          { t: b.v.pp, k: 'end' },
        ];
        const vf = pickVf(rng, b, 0.6);
        const canon = ptoks(b, vf);
        const accept = orders(chunks);
        const parts = [b.subj, `${b.rest ? `${b.rest} ` : ''}${b.v.inf}`, b.adv, b.ag ? vonDat(b.ag) : null].filter(Boolean)
          .map((x) => (x === (vf === 'adv' ? b.adv : b.subj) ? cap(x) : x));
        return {
          kind: 'order', instruction: 'Was wird gemacht? Schreiben Sie Sätze im Passiv.',
          stem: parts.join(' – '),
          tokens: chunks.map((c) => c.t), accept, answerText: S(canon),
          explain: `${agreeWhy(b)} ${ppWhy(b.v)}. ${vf === 'adv' ? posWhy(b) : 'Partizip II her zaman en sonda.'}`,
        };
      },
    },
  ],
};
