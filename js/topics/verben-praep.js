// L18 — Verben mit festen Präpositionen (+ Akkusativ / + Dativ)
import { det, np, PRON, CASE_TR, cap } from '../lib/de.js';

/** Verb + preposition table (also used by worauf-darauf.js). no = prepositions that must not appear as distractors. */
export const REK = {
  freuenAuf: { de: 'sich freuen auf', p: 'auf', c: 'akk', tr: 'bir şeyi sevinçle beklemek (olay <b>gelecekte</b>)', like: 'über', no: ['für', 'von'] },
  freuenUeber: { de: 'sich freuen über', p: 'über', c: 'akk', tr: 'bir şeye sevinmek (şey <b>zaten oldu / burada</b>)', like: 'auf', no: ['für', 'an'] },
  aergern: { de: 'sich ärgern über', p: 'über', c: 'akk', tr: 'bir şeye/birine sinirlenmek', like: 'auf', no: [] },
  interessieren: { de: 'sich interessieren für', p: 'für', c: 'akk', tr: 'bir şeyle ilgilenmek', like: 'mit', no: [] },
  lust: { de: 'Lust haben auf', p: 'auf', c: 'akk', tr: 'canı bir şey istemek', like: 'für', no: ['an'] },
  denken: { de: 'denken an', p: 'an', c: 'akk', tr: 'bir şeyi/birini düşünmek', like: 'auf', no: ['über', 'von', 'für'] },
  sprechenUeber: { de: 'sprechen über', p: 'über', c: 'akk', tr: 'bir <b>konu</b> hakkında konuşmak', like: 'auf', no: ['von', 'für', 'mit'] },
  warten: { de: 'warten auf', p: 'auf', c: 'akk', tr: 'birini/bir şeyi beklemek', like: 'für', no: ['mit'] },
  beschweren: { de: 'sich beschweren über', p: 'über', c: 'akk', tr: 'bir şeyden şikâyet etmek', like: 'von', no: [] },
  kuemmern: { de: 'sich kümmern um', p: 'um', c: 'akk', tr: 'biriyle/bir şeyle ilgilenmek, bakmak', like: 'für', no: [] },
  traeumen: { de: 'träumen von', p: 'von', c: 'dat', tr: 'bir şeyi hayal etmek, rüyasında görmek', like: 'über', no: ['mit'] },
  zufrieden: { de: 'zufrieden sein mit', p: 'mit', c: 'dat', tr: 'bir şeyden memnun olmak', like: 'von', no: [] },
  sprechenMit: { de: 'sprechen mit', p: 'mit', c: 'dat', tr: '<b>biriyle</b> konuşmak', like: 'an', no: ['von', 'für'] },
  treffen: { de: 'sich treffen mit', p: 'mit', c: 'dat', tr: 'biriyle buluşmak', like: 'von', no: [] },
  telefonieren: { de: 'telefonieren mit', p: 'mit', c: 'dat', tr: 'biriyle telefonda konuşmak', like: 'an', no: ['von', 'für'] },
};
const PREPS = ['auf', 'über', 'für', 'an', 'von', 'mit', 'um'];

// verb | text before | determiner gender (adjective) noun | text after
const RAW = `
freuenAuf|Nur noch zwei Wochen! Wir freuen uns sehr|def m Urlaub|am Meer.
freuenAuf|Morgen kommt Oma. Die Kinder freuen sich schon|ihr m Besuch|.
freuenAuf|Endlich ist bald Sommer! Ich freue mich|def f Wärme|.
freuenAuf|Am Samstag heiratet mein Bruder. Ich freue mich schon|def f Hochzeit|.
freuenAuf|Draußen ist es eisig. Jetzt freue ich mich|ein n heiß Bad|zu Hause.
freuenAuf|Nächste Woche fahren wir weg. Paul freut sich besonders|def pl Berge|.
freuenAuf|Heute Abend spielt meine Lieblingsband. Ich freue mich seit Wochen|def n Konzert|.
freuenAuf|Freust du dich auch schon|unser m nächst Ausflug|?
freuenUeber|Vielen Dank! Ich habe mich gestern sehr|dein n toll Geschenk|gefreut.
freuenUeber|Heute Morgen war Post von Jana da. Ich habe mich sehr|ihr f Karte|gefreut.
freuenUeber|Anna hat die Prüfung bestanden und freut sich jetzt|ihr f gut Note|.
freuenUeber|Endlich hat es geregnet! Die Bauern haben sich|def m Regen|gefreut.
freuenUeber|Danke! Wir haben uns gestern sehr|euer pl Blumen|gefreut.
aergern|Der Bus kommt nie pünktlich. Meine Mutter ärgert sich oft|def m Bus|.
aergern|Es regnet seit Tagen. Wir ärgern uns|def n schlecht Wetter|.
aergern|Mein Chef hat gestern nicht gegrüßt. Ich habe mich|mein m Chef|geärgert.
aergern|Um Mitternacht war es noch laut. Wir haben uns|unser pl Nachbarn|geärgert.
aergern|Sechs Euro für einen Kaffee! Ich ärgere mich|def m Preis|.
aergern|Im Zelt konnten wir nicht schlafen. Alle haben sich|def pl Mücken|geärgert.
aergern|Mein Handy ist schon wieder kaputt. Ich ärgere mich|mein n alt Handy|.
interessieren|Meine Schwester liest viel und interessiert sich|def f Geschichte|der Stadt.
interessieren|Interessierst du dich eigentlich|none m Wintersport|?
interessieren|Tim ist oft im Museum. Er interessiert sich sehr|none f Kunst|.
interessieren|Wir suchen eine Wohnung und interessieren uns|def f klein Wohnung|im Zentrum.
interessieren|Ich brauche ein Auto und interessiere mich|dein m alt Wagen|.
interessieren|Lena möchte Spanisch lernen und interessiert sich|ein m Sprachkurs|in Madrid.
interessieren|Der Reporter interessiert sich|unser f Meinung|zum Wetter.
lust|Mir ist so heiß! Ich habe große Lust|ein n groß Eis|.
lust|Es ist kalt. Hast du auch Lust|ein f warm Suppe|?
lust|Die Sonne scheint. Wir haben Lust|ein m Spaziergang|am See.
lust|Bei diesem Regen habe ich keine Lust|ein f Radtour|.
lust|Heute Abend haben wir Lust|ein m spannend Film|.
lust|Die Kinder haben keine Lust|none f Schule|.
denken|Im Winter denke ich oft|def m letzt Sommer|.
denken|Lisa ist verliebt. Sie denkt den ganzen Tag|ihr m neu Freund|.
denken|Es soll heute regnen. Denk bitte|dein m Regenschirm|!
denken|Mein Großvater denkt gern|sein f Kindheit|in den Bergen.
denken|Du hast frei! Denk jetzt nicht|dein f Arbeit|!
denken|Morgen ist der Deutschtest. Ich muss immer|def f Prüfung|denken.
sprechenUeber|In der Pause sprechen die Kollegen gern|def n Wetter|.
sprechenUeber|Gestern haben wir lange|unser m Urlaub|in Schweden gesprochen.
sprechenUeber|Im Kurs sprechen wir heute|def pl Jahreszeiten|.
sprechenUeber|Mein Vater spricht nicht gern|sein f Arbeit|.
sprechenUeber|Können wir bitte kurz|def n Problem|sprechen?
warten|Es ist schon halb neun. Wir warten immer noch|def m Bus|.
warten|Ich habe Hunger! Seit einer Stunde warten wir|unser n Essen|.
warten|Der Zug fährt gleich ab. Warum wartet Eva noch|ihr m Bruder|?
warten|Die Wintersportler warten|def m erst Schnee|.
warten|Letzte Woche war das Vorstellungsgespräch. Jetzt warte ich|ein f Antwort|der Firma.
beschweren|Das Zimmer war schmutzig. Der Gast hat sich|def n Zimmer|beschwert.
beschweren|Es war sehr laut. Wir haben uns an der Rezeption|def m Lärm|beschwert.
beschweren|Die Suppe war kalt. Frau Berg hat sich|def n Essen|beschwert.
beschweren|Herr Kurz ist nie zufrieden. Er beschwert sich immer|def f Hitze|im Büro.
kuemmern|Im Urlaub kümmert sich meine Nachbarin|mein f Katze|.
kuemmern|Unsere Oma ist krank. Meine Mutter kümmert sich|unser f Oma|.
kuemmern|Die Heizung ist kaputt? Ich kümmere mich sofort|def n Problem|.
kuemmern|Meine Tante kümmert sich am Wochenende gern|ihr m Garten|.
traeumen|Es schneit schon wieder. Ich träume|ein f Reise|in die Karibik.
traeumen|Unsere Wohnung ist zu klein. Wir träumen|ein n eigen Haus|mit Garten.
traeumen|Max fährt immer mit dem Bus. Er träumt|ein m schnell Sportwagen|.
traeumen|Im Februar träumen viele Menschen|def m Sommer|.
traeumen|Meine Schwester träumt schon lange|ein m Urlaub|auf einer Insel.
traeumen|Heute Nacht habe ich|mein f alt Schule|geträumt.
zufrieden|Es war warm und trocken. Wir waren sehr zufrieden|def n Wetter|.
zufrieden|Die Kollegen sind nett. Jonas ist zufrieden|sein f neu Arbeit|.
zufrieden|Das Hotel war super. Alle waren zufrieden|def m Service|.
zufrieden|Ich habe nur eine Drei. Ich bin nicht zufrieden|mein f Note|.
zufrieden|Der Kurs macht Spaß. Seid ihr auch zufrieden|euer m Lehrer|?
zufrieden|Nichts funktioniert hier! Die Gäste sind nicht zufrieden|ihr pl Zimmer|.
sprechenMit|Ich möchte morgen frei haben. Deshalb spreche ich heute|mein f Chefin|über den Termin.
sprechenMit|Hast du schon|dein pl Eltern|über deine Pläne gesprochen?
sprechenMit|Der Arzt hat lange|def m Patient|über seine Allergie gesprochen.
sprechenMit|Frau Meier spricht gerade|ein m neu Kollege|über das Projekt.
treffen|Heute Abend trifft sich Mia|ihr f best Freundin|im Café.
treffen|Am Samstag treffe ich mich|mein m Bruder|zum Skifahren.
treffen|Nach dem Kurs treffen wir uns|def pl ander Studenten|in der Mensa.
treffen|Wann triffst du dich denn|dein pl Freunde|?
telefonieren|Ich telefoniere jeden Sonntag lange|mein pl Großeltern|.
telefonieren|Sei bitte leise! Papa telefoniert gerade|ein f Kundin|.
telefonieren|Gestern habe ich eine Stunde|mein f Tante|in Wien telefoniert.
freuenAuf|Du kommst uns morgen endlich besuchen! Wir freuen uns schon sehr|pron 2sg|.
aergern|Mein Mitbewohner macht nie sauber. Ich ärgere mich oft|pron m|.
aergern|Du hast mich schon wieder nicht angerufen! Ich habe mich|pron 2sg|geärgert.
denken|Lena ist weit weg. Tom denkt jeden Tag|pron f|.
denken|Ich habe morgen Prüfung. Denk bitte|pron 1sg|!
warten|Seid ihr bald fertig? Wir warten im Auto|pron 2pl|.
warten|Wo ist denn Paul? Alle warten|pron m|!
kuemmern|Die Kinder sind heute allein. Oma kümmert sich|pron pl|.
interessieren|Jan ruft Maria jeden Tag an. Ich glaube, er interessiert sich|pron f|.
traeumen|Heute Nacht habe ich|pron 2sg|geträumt.
zufrieden|Der neue Kollege ist sehr fleißig. Die Chefin ist zufrieden|pron m|.
sprechenMit|Frau Wolf, darf ich kurz|pron Sie|über das Wetter sprechen?
sprechenMit|Da kommt Sara. Hast du schon|pron f|über die Party gesprochen?
treffen|Meine Freunde sind wieder in der Stadt. Heute treffe ich mich|pron pl|.
telefonieren|Wo bist du gerade? Ich möchte kurz|pron 2sg|telefonieren.
`;
const NDEKL = { Patient: 'Patienten', Kollege: 'Kollegen' };
const PRON_NAME = { f: 'sie, Singular', pl: 'sie, Plural' };

const ITEMS = RAW.trim().split('\n').map((line) => {
  const [v, pre, spec, post] = line.split('|');
  const w = spec.split(' ');
  const it = { v, pre, post: /^[.!?]/.test(post) ? post : ` ${post}`, r: REK[v] };
  const c = it.r.c;
  if (w[0] === 'pron') {
    it.pron = w[1];
    it.base = PRON_NAME[w[1]] ?? PRON.nom[w[1]];
    it.np = PRON[c][w[1]];
  } else {
    it.t = w[0]; it.g = w[1];
    it.adj = w.length === 4 ? w[2] : null;
    const n = w[w.length - 1];
    it.noun = { sg: n, pl: n, g: it.g, nDekl: NDEKL[n] };
    it.base = np(it.noun, it.t, 'nom', it.adj);
    if (it.t === 'none') it.base = n;
    it.np = np(it.noun, it.t, c, it.adj);
    it.det = det(it.t, it.g, c);
    it.rest = it.np.slice(it.det.length).trim();
  }
  it.short = it.r.p === 'von' && it.det === 'dem'; // vom
  it.phrase = it.short ? `vom ${it.rest}` : `${it.r.p} ${it.np}`;
  return it;
});

const G_TR = { m: 'maskulin', f: 'feminin', n: 'neutral', pl: 'Plural' };
const CASE_WHY = (r) => `<b>${r.de}</b> + <b>${CASE_TR[r.c]}</b>: ${r.tr}.`;
const why = (it) => {
  const form = it.pron ? `Zamir (${it.base}) ${CASE_TR[it.r.c]} → <b>${it.phrase}</b>.`
    : it.t === 'none' ? `Artikelsiz: <b>${it.phrase}</b>.`
      : `${G_TR[it.g]} (${it.base}) → <b>${it.phrase}</b>${it.short ? ' (von dem = vom)' : ''}.`;
  return `${CASE_WHY(it.r)} ${form}`;
};
const abc = (i) => String.fromCharCode(97 + i);
const phraseAnswers = (it) => {
  const out = [it.phrase];
  if (it.short) out.push(`von ${it.np}`);
  if (it.det === 'das') { const k = { an: 'ans', auf: 'aufs', für: 'fürs', über: 'übers', um: 'ums' }[it.r.p]; if (k) out.push(`${k} ${it.rest}`); }
  if (it.v === 'sprechenUeber') { // "sprechen von + Dativ" is also correct German
    const d = np(it.noun, it.t, 'dat', it.adj);
    out.push(`von ${d}`); if (d.startsWith('dem ')) out.push(`vom ${d.slice(4)}`);
  }
  return out;
};
const pickDistinct = (rng, pool, n) => {
  const out = [], seen = new Set();
  for (const it of rng.shuffle(pool)) { if (seen.has(it.v)) continue; seen.add(it.v); out.push(it); if (out.length === n) break; }
  return out;
};

const PREP_POOL = ITEMS.filter((it) => !it.short && !['1pl', '2pl'].includes(it.pron));
const CASE_POOL = ITEMS.filter((it) => !it.short && it.t !== 'none');
const END_POOL = ITEMS.filter((it) => !it.short && !it.pron && it.t !== 'none' && it.t !== 'euer' && it.v !== 'sprechenUeber' && !(it.r.c === 'akk' && it.g === 'n' && it.t !== 'def'));
const PRON_CH = { '1sg': ['ich', 'mich', 'mir'], '2sg': ['du', 'dich', 'dir'], m: ['er', 'ihn', 'ihm'], f: ['sie', 'ihr', 'ihnen'], '2pl': ['ihr', 'euch', 'euer'], pl: ['sie', 'ihnen', 'ihr'], Sie: ['Sie', 'Ihnen', 'Ihr'] };

// {p:…} = preposition, {w:…} = verb/adjective/noun of the fixed expression
const TEXTS = [
  ['Winter', `■ Der Winter ist da! Ich {w:freue} mich schon {p:auf} den Schnee.
▲ Ich nicht. Ich {w:ärgere} mich jeden Winter {p:über} die Kälte.
■ Dann {w:interessierst} du dich wohl nicht {p:für} Wintersport?
▲ Nein. Ich {w:träume} lieber {p:von} einem Strand in Spanien.
■ Hast du denn {w:Lust} {p:auf} einen heißen Kakao?
▲ Ja, gern. {p:Mit} einem Kakao bin ich immer {w:zufrieden}.`],
  ['Am Telefon', `■ Hallo Nina! {w:Störe|x} ich dich?
▲ Nein, ich {w:warte} nur {p:auf} den Bus. Er hat Verspätung.
■ Ärgerst du dich {p:über} den Bus?
▲ Ein bisschen. Aber ich {w:denke} einfach {p:an} das Wochenende.
■ Hast du am Samstag {w:Lust} {p:auf} eine Radtour?
▲ Leider nicht. Ich {w:treffe} mich {p:mit} meinen Eltern.
■ Schade. Dann {w:sprechen} wir morgen noch einmal {p:über} den Sonntag.`],
  ['Im Hotel', `■ Guten Tag, Frau Sommer. Sind Sie {w:zufrieden} {p:mit} Ihrem Zimmer?
▲ Leider nein. Ich möchte mich {p:über} den Lärm {w:beschweren}.
■ Das tut mir leid. Ich {w:kümmere} mich sofort {p:um} das Problem.
▲ Danke. Wir haben uns so sehr {p:auf} eine ruhige Woche {w:gefreut}.
■ Ich habe schon {p:mit} den Gästen in Zimmer 12 {w:gesprochen}.
▲ Sehr gut. Und wir {w:warten} noch {p:auf} unser Frühstück.`],
  ['E-Mail aus Norwegen', `Liebe Oma,
vielen Dank für dein Päckchen! Ich habe mich sehr {p:über} die warmen Socken {w:gefreut}.
Wir sind {p:mit} dem Wetter {w:zufrieden}: Es ist kalt, aber trocken.
Jan {w:interessiert} sich {p:für} die alten Schiffe und geht jeden Tag ins Museum.
Ich habe mehr {w:Lust} {p:auf} Natur und mache lange Wanderungen.
Abends {w:träumen} wir {p:von} einem Haus am Fjord.
Ich {w:denke} oft {p:an} dich!
Deine Marie`],
  ['Neue Arbeit', `■ Na, wie ist die neue Arbeit?
▲ Super! Ich bin sehr {w:zufrieden} {p:mit} meinen Aufgaben.
■ Und die Kollegen?
▲ Nett. Mittags {w:sprechen} wir oft {p:über} den Urlaub oder das Wetter.
■ {w:Ärgerst} du dich nie {p:über} deinen Chef?
▲ Nein. Er {w:kümmert} sich wirklich gut {p:um} das Team.
■ Und {w:interessiert} er sich auch {p:für} deine Ideen?
▲ Ja. Ich {w:freue} mich schon {p:auf} das nächste Projekt.`],
  ['Im Café', `■ {w:Wartest} du {p:auf} jemanden?
▲ Ja, ich {w:treffe} mich gleich {p:mit} meiner Schwester.
■ Und? Hast du {w:Lust} {p:auf} ein Stück Kuchen?
▲ Später. Ich habe gerade {p:mit} ihr {w:telefoniert}. Sie kommt etwas später.
■ Sag mal, {w:träumst} du auch schon {p:von} den Ferien?
▲ Natürlich! Ich {w:denke} nur noch {p:an} Sonne und Strand.`],
  ['Aprilwetter', `■ Schon wieder Regen! Ich {w:ärgere} mich so {p:über} dieses Wetter.
▲ Du {w:beschwerst} dich wirklich immer {p:über} das Wetter!
■ Ja, denn ich {w:warte} seit Wochen {p:auf} den Frühling.
▲ {w:Freust} du dich denn nicht {p:auf} deinen Urlaub?
■ Doch! Ich {w:träume} jede Nacht {p:von} der Reise nach Griechenland.
▲ Na also! Dann {w:denk} jetzt {p:an} die Sonne in Athen.`],
  ['Im Deutschkurs', `■ Wofür {w:interessieren} Sie sich, Herr Aydın?
▲ Ich interessiere mich sehr {p:für} deutsche Musik.
■ Schön! Und worüber möchten Sie heute {w:sprechen}?
▲ Gern {p:über} die Jahreszeiten. Ich {w:freue} mich nämlich schon {p:auf} den Sommer.
■ Sind Sie {w:zufrieden} {p:mit} unserem Kurs?
▲ Ja, sehr. Ich {w:denke} nur nicht gern {p:an} die Prüfung.
■ Keine Angst! {w:Treffen} Sie sich doch {p:mit} den anderen und lernen Sie zusammen.`],
  ['Familienbesuch', `■ Am Sonntag kommt Opa. Die Kinder {w:freuen} sich schon {p:auf} ihn.
▲ Schön! {w:Kümmerst} du dich {p:um} das Essen?
■ Ja. Hast du {w:Lust} {p:auf} einen Braten?
▲ Gute Idee. Ich habe gestern {p:mit} Opa {w:telefoniert}. Er isst gern Fleisch.
■ Hast du ihm auch {p:für} die Bücher {w:gedankt|x}?
▲ Ja. Er {w:interessiert} sich sehr {p:für} Geschichte und liest viel.
■ Und er {w:spricht} immer gern {p:über} seine Kindheit.`],
  ['Campingurlaub', `■ Wie war euer Urlaub? Wart ihr {w:zufrieden} {p:mit} dem Campingplatz?
▲ Der Platz war gut. Wir haben uns nur {p:über} die Mücken {w:geärgert}.
■ Und das Wetter?
▲ Es war heiß. Jeden Tag haben wir {p:auf} ein Gewitter {w:gewartet}.
■ Oje! Hattet ihr da überhaupt {w:Lust} {p:auf} Wanderungen?
▲ Nein. Aber Tom {w:interessiert} sich {p:für} alte Kirchen. Dort war es kühl.
■ Und nächstes Jahr?
▲ Wir {w:träumen} {p:von} einer Reise nach Island!`],
];
const parseText = (t) => t.split(/(\{[pw]:[^}]+\})/).filter(Boolean).map((s) => {
  const m = /^\{([pw]):([^}|]+)(\|x)?\}$/.exec(s);
  return m ? { k: m[3] ? 'x' : m[1], a: m[2] } : s;
});
const PARSED = TEXTS.map(([title, t]) => ({ title, parts: parseText(t) }));
const TEXT_KEYS = { // explains the pairs that occur in a text
  auf: 'sich freuen / warten / Lust haben <b>auf</b> + Akk.', über: 'sich ärgern / sich beschweren / sich freuen (olmuş şey) / sprechen <b>über</b> + Akk.', für: 'sich interessieren / danken <b>für</b> + Akk.',
  an: 'denken <b>an</b> + Akk.', um: 'sich kümmern <b>um</b> + Akk.', von: 'träumen <b>von</b> + Dat.', mit: 'zufrieden sein / sprechen / telefonieren / sich treffen <b>mit</b> + Dat.',
};

/** All natural orders of a main clause. mids starting with "!" cannot stand in position 1. */
export function orders({ s, v, r, mids, end, first }) {
  const clean = (x) => x.replace(/^!/, '');
  const perms = (a) => (a.length < 2 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map((p) => [x, ...p])));
  const pronoun = /^(ich|du|er|sie|es|wir|ihr|man)$/i.test(s);
  const e = end ? [end] : [];
  const out = [];
  const inv = (front, rest) => {
    for (const p of perms(rest)) {
      out.push([front, v, s, ...(r ? [r] : []), ...p, ...e]);
      if (r && !pronoun) out.push([front, v, r, s, ...p, ...e]);
    }
  };
  if (first) { inv(first, mids.map(clean)); return out; }
  for (const p of perms(mids.map(clean))) out.push([s, v, ...(r ? [r] : []), ...p, ...e]);
  mids.forEach((m, i) => { if (!m.startsWith('!')) inv(m, mids.filter((_, j) => j !== i).map(clean)); });
  return out;
}

// verb | subject | finite verb | reflexive | mids separated by ; | clause end
const ORDER = `
freuenAuf|wir|freuen|uns|schon lange;auf die Reise nach Wien|
freuenAuf|die Kinder|freuen|sich|jedes Jahr;auf den ersten Schnee|
freuenAuf|meine Eltern|freuen|sich|im Winter;auf den Skiurlaub|
freuenUeber|Laura|hat|sich|gestern;über die Blumen|gefreut
freuenUeber|ich|habe|mich|am Montag;über deine Nachricht|gefreut
aergern|mein Vater|ärgert|sich|oft;über den Verkehr|
aergern|wir|haben|uns|im Urlaub;über die Mücken|geärgert
aergern|Frau Peters|ärgert|sich|jeden Morgen;über ihren Nachbarn|
interessieren|mein Bruder|interessiert|sich|seit einem Jahr;für alte Autos|
interessieren|ich|interessiere|mich|schon lange;für fremde Kulturen|
interessieren|viele Touristen|interessieren|sich|im Sommer;für die Insel|
lust|ich|habe||heute;keine Lust;auf Fisch|
lust|die Studenten|haben||am Freitag;große Lust;auf eine Party|
lust|wir|haben||bei dieser Hitze;keine Lust;auf Sport|
denken|Tim|denkt||jeden Tag;an seine Freundin|
denken|meine Oma|denkt||oft;an ihre Kindheit|
denken|ich|denke||im Winter;an den Strand in Izmir|
warten|wir|warten||seit einer Stunde;auf den Zug|
warten|die Gäste|warten||schon lange;auf das Essen|
warten|Emma|wartet||heute;auf einen Anruf|
beschweren|der Gast|hat|sich|an der Rezeption;über das Zimmer|beschwert
beschweren|die Nachbarn|beschweren|sich|manchmal;über die laute Musik|
kuemmern|meine Schwester|kümmert|sich|am Wochenende;um den Hund|
kuemmern|Herr Lang|kümmert|sich|heute;um die neuen Gäste|
traeumen|ich|träume||schon lange;von einem Haus am Meer|
traeumen|Lukas|hat||heute Nacht;von der Prüfung|geträumt
traeumen|viele Menschen|träumen||im Februar;vom Sommer|
zufrieden|die Touristen|sind||sehr zufrieden;mit dem Wetter|
zufrieden|meine Chefin|ist||heute;zufrieden;mit meiner Arbeit|
zufrieden|wir|waren||im Urlaub;zufrieden;mit dem Hotel|
sprechenMit|Julia|hat||gestern;mit ihrem Lehrer|gesprochen
sprechenMit|ich|möchte||morgen;mit Ihrem Kollegen|sprechen
sprechenUeber|die Kollegen|sprechen||in der Pause;über den Urlaub|
sprechenUeber|wir|haben||im Kurs;über das Klima|gesprochen
treffen|ich|treffe|mich|heute Abend;mit meinen Freunden|
treffen|Paul|trifft|sich|nach der Arbeit;mit seiner Schwester|
telefonieren|meine Mutter|telefoniert||jeden Sonntag;mit unserer Tante|
telefonieren|Mia|hat||gestern;mit ihren Eltern|telefoniert
`.trim().split('\n').map((l) => { const [k, s, v, r, m, end] = l.split('|'); return { k, s, v, r, mids: m.split(';'), end }; });

export default {
  id: 'verben-praep',
  unit: 'L18',
  title: 'Verben mit Präpositionen',
  short: 'sich freuen auf + Akk., träumen von + Dat. … — hangi edat, hangi hâl?',
  explanation: `
<p>Bazı fiiller (ve <i>zufrieden</i>, <i>Lust</i> gibi kelimeler) <b>sabit bir edatla</b> kullanılır. Edat Türkçeye birebir çevrilmez; <b>fiil + edat + hâl</b> birlikte ezberlenir.</p>
<table class="tbl"><tr><th>+ Akkusativ</th><th>Türkçesi</th></tr>
<tr><td>sich freuen <b>auf</b></td><td>(gelecekteki şeyi) sevinçle beklemek</td></tr>
<tr><td>sich freuen <b>über</b></td><td>(olmuş / eldeki şeye) sevinmek</td></tr>
<tr><td>sich ärgern <b>über</b></td><td>-e sinirlenmek</td></tr>
<tr><td>sich interessieren <b>für</b></td><td>ile ilgilenmek</td></tr>
<tr><td>Lust haben <b>auf</b></td><td>canı istemek</td></tr>
<tr><td>sprechen <b>über</b></td><td>(konu) hakkında konuşmak</td></tr>
<tr><td>denken <b>an</b></td><td>-i düşünmek</td></tr>
<tr><td>warten <b>auf</b></td><td>-i beklemek</td></tr>
<tr><td>sich beschweren <b>über</b></td><td>-den şikâyet etmek</td></tr>
<tr><td>sich kümmern <b>um</b></td><td>-e bakmak, ilgilenmek</td></tr></table>
<table class="tbl"><tr><th>+ Dativ</th><th>Türkçesi</th></tr>
<tr><td>zufrieden sein <b>mit</b></td><td>-den memnun olmak</td></tr>
<tr><td>sprechen / telefonieren <b>mit</b></td><td>(kişi) ile konuşmak</td></tr>
<tr><td>sich treffen <b>mit</b></td><td>ile buluşmak</td></tr>
<tr><td>träumen <b>von</b></td><td>-i hayal etmek, rüyada görmek</td></tr></table>
<p><b>Kısa yol:</b> <i>mit</i> ve <i>von</i> her zaman Dativ, <i>für</i> ve <i>um</i> her zaman Akkusativ. Bu listedeki <i>auf, über, an</i> da Akkusativ alır.</p>
<table class="tbl"><tr><th></th><th>maskulin</th><th>neutral</th><th>feminin</th><th>Plural</th></tr>
<tr><td>Akk.</td><td>auf d<b>en</b> / ein<b>en</b></td><td>auf d<b>as</b> / ein</td><td>auf d<b>ie</b> / ein<b>e</b></td><td>auf d<b>ie</b> / mein<b>e</b></td></tr>
<tr><td>Dat.</td><td>mit d<b>em</b> / ein<b>em</b></td><td>mit d<b>em</b> / ein<b>em</b></td><td>mit d<b>er</b> / ein<b>er</b></td><td>mit d<b>en</b> / mein<b>en</b> …n</td></tr></table>
<p>Kişi zamirleri: Akk. <i>mich, dich, ihn, sie, es, uns, euch, sie/Sie</i> – Dat. <i>mir, dir, ihm, ihr, ihm, uns, euch, ihnen/Ihnen</i>.</p>
<ul>
<li><i>Ich freue mich <b>auf den</b> Urlaub.</i> (tatil daha gelmedi)</li>
<li><i>Ich habe mich <b>über das</b> Geschenk gefreut.</i> (hediyeyi aldım)</li>
<li><i>Hast du Lust <b>auf eine</b> Suppe?</i></li>
<li><i>Wir sind zufrieden <b>mit dem</b> Wetter.</i></li>
<li><i>Er träumt <b>vom</b> Sommer.</i> (von dem = vom)</li>
<li><i>Ich spreche <b>mit meiner</b> Chefin <b>über den</b> Termin.</i> (kişi: mit + Dat., konu: über + Akk.)</li>
</ul>
<p><b>Tipik hatalar:</b></p>
<ul>
<li>Dönüşlü zamiri unutmak: <s>Ich freue auf …</s> → <i>Ich freue <b>mich</b> auf …</i>. Ama <i>träumen, denken, warten, sprechen</i> dönüşlü değildir.</li>
<li>Türkçeden çevirmek: "senden memnunum" → <s>von dir</s> → <i>zufrieden <b>mit</b> dir</i>; "seni bekliyorum" → <s>ich warte dich</s> → <i>ich warte <b>auf</b> dich</i>.</li>
<li><i>auf</i> görünce "Wo?" diye düşünüp Dativ yazmak: <s>Ich warte auf dem Bus</s> → <i>auf <b>den</b> Bus</i>.</li>
</ul>`,
  generators: [
    {
      id: 'prep', label: 'Doğru edatı seç', weight: 3,
      make(rng) {
        const it = rng.pick(PREP_POOL);
        const r = it.r;
        const others = rng.shuffle(PREPS.filter((p) => p !== r.p && p !== r.like && !r.no.includes(p)));
        const choices = rng.shuffle([r.p, r.like, ...others.slice(0, 2)]);
        return {
          kind: 'mc', instruction: 'Welche Präposition passt? Kreuzen Sie an.', stem: `${it.pre} ___ ${it.np}${it.post}`,
          choices, answer: choices.indexOf(r.p), explain: why(it),
        };
      },
    },
    {
      id: 'case', label: 'Akkusativ mı Dativ mi?', weight: 3,
      make(rng) {
        const it = rng.pick(CASE_POOL);
        let right, all, tail;
        if (it.pron) { right = it.np; all = PRON_CH[it.pron]; tail = ''; } else {
          right = it.det; tail = ` ${it.rest}`;
          all = [...new Set([det(it.t, it.g, 'akk'), det(it.t, it.g, 'dat'), ...rng.shuffle(['m', 'f', 'n'].flatMap((g) => ['nom', 'akk', 'dat'].map((c) => det(it.t, g, c))))])];
        }
        const choices = rng.shuffle([right, ...all.filter((x) => x !== right).slice(0, 2)]);
        return {
          kind: 'mc', instruction: 'Akkusativ oder Dativ? Kreuzen Sie an.', stem: `${it.pre} ${it.r.p} ___${tail}${it.post} (${it.base})`,
          choices, answer: choices.indexOf(right), explain: why(it),
        };
      },
    },
    {
      id: 'phrase', label: 'Edat + isim yaz', weight: 4,
      make(rng) {
        const items = pickDistinct(rng, ITEMS, 4);
        const segments = [];
        items.forEach((it, i) => segments.push(`${i ? '\n' : ''}${abc(i)}) ${it.pre} `, { gap: true, answers: phraseAnswers(it), width: 20 }, `${it.post} (${it.base})`));
        return {
          kind: 'gaps', instruction: 'Ergänzen Sie.', segments,
          hint: 'Edatı ekle, parantezdeki kelimeyi doğru hâle getir (ör. <i>mit dem Wetter</i>).',
          explain: items.map((it, i) => `${abc(i)}) ${why(it)}`).join('<br>'),
        };
      },
    },
    {
      id: 'endung', label: 'Edat + artikel eki (TEST tipi)', weight: 4,
      make(rng) {
        const items = pickDistinct(rng, END_POOL, 4);
        const segments = [];
        items.forEach((it, i) => {
          const stem = it.t === 'def' ? 'd' : it.t;
          segments.push(`${i ? '\n' : ''}${abc(i)}) ${it.pre} `, { gap: true, answers: [it.r.p], width: 6 }, ` ${stem}`, { gap: true, answers: [it.det.slice(stem.length)], width: 4 }, ` ${it.rest}${it.post}`);
        });
        return {
          kind: 'gaps', instruction: 'Ergänzen Sie die Präpositionen und die Endungen.', segments,
          explain: items.map((it, i) => `${abc(i)}) ${why(it)}`).join('<br>'),
        };
      },
    },
    {
      id: 'text', label: 'Diyalog / metin tamamla', weight: 4,
      make(rng) {
        const t = rng.pick(PARSED);
        const mode = rng.chance(0.55) ? 'p' : 'w';
        const idx = t.parts.map((x, i) => (x.k === mode ? i : -1)).filter((i) => i >= 0);
        const use = new Set(rng.sample(idx, 5));
        const segments = [];
        let last = '';
        t.parts.forEach((x, i) => {
          if (use.has(i)) { if (last) segments.push(last); last = ''; segments.push({ gap: true, answers: [x.a], width: mode === 'p' ? 6 : 13 }); } else last += typeof x === 'string' ? x : x.a;
        });
        if (last) segments.push(last);
        const ans = [...use].sort((a, b) => a - b).map((i) => t.parts[i].a);
        const preps = [...new Set((mode === 'p' ? ans : t.parts.filter((x) => x.k === 'p').map((x) => x.a)).map((a) => a.toLowerCase()))];
        const q = {
          kind: 'gaps', instruction: `${t.title}. ${mode === 'p' ? 'Ergänzen Sie die Präpositionen.' : 'Ordnen Sie zu.'}`, segments,
          explain: `Sırayla: ${ans.map((a) => `<b>${a}</b>`).join(', ')}.<br>${preps.map((p) => TEXT_KEYS[p]).join('<br>')}`,
        };
        if (mode === 'w') q.box = rng.shuffle(ans);
        return q;
      },
    },
    {
      id: 'satz', label: 'Cümle kur', weight: 3,
      make(rng) {
        const o = rng.pick(ORDER);
        const accept = orders(o);
        const text = accept[0].join(' ');
        return {
          kind: 'order', instruction: 'Schreiben Sie Sätze.', tokens: rng.shuffle(accept[0]), accept, answerText: `${cap(text)}.`,
          explain: `${CASE_WHY(REK[o.k])} Çekimli fiil 2. sırada${o.r ? `, <i>${o.r}</i> fiilin (ya da öznenin) hemen yanında` : ''}${o.end ? `, <i>${o.end}</i> en sonda` : ''}.`,
        };
      },
    },
  ],
};
