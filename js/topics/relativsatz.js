// L23 — Relativsätze im Nominativ und Akkusativ.
// GROUPS / helpers are also used by relativsatz-dativ.js (Dativ, Präposition, Genitiv).
import { cap } from '../lib/de.js';

// One group = one antecedent noun. f: frames [text up to and incl. the noun, rest of the sentence, final punctuation].
// N/A/D: ['chunk|chunk|finite verb', 'second sentence']   P: [prep, case, chunks, sentence]   G: ['noun|…', sentence]
// Every frame fits every relative clause; the finite verb is always the last chunk.
const RAW = [
  { n: 'der Kollege', g: 'm', f: [['Das ist der Kollege', '', '.'], ['Kennst du den Kollegen', '', '?'], ['Der Kollege', 'ist sehr nett', '.']],
    N: [['aus Wien|kommt', 'Er kommt aus Wien.'], ['neu in unserer Firma|ist', 'Er ist neu in unserer Firma.']],
    A: [['ich|gestern im Bus|getroffen|habe', 'Ich habe ihn gestern im Bus getroffen.'], ['alle|sehr gern|mögen', 'Alle mögen ihn sehr gern.']],
    D: [['ich|neulich|geholfen|habe', 'Ich habe ihm neulich geholfen.']],
    P: [['mit', 'D', 'ich|oft|zu Mittag|esse', 'Ich esse oft mit ihm zu Mittag.'], ['von', 'D', 'ich|dir|erzählt|habe', 'Ich habe dir von ihm erzählt.']],
    G: [['Frau|auch bei uns|arbeitet', 'Seine Frau arbeitet auch bei uns.'], ['Auto|immer vor der Tür|steht', 'Sein Auto steht immer vor der Tür.']] },
  { n: 'die Kollegin', g: 'f', f: [['Das ist die Kollegin', '', '.'], ['Erinnerst du dich an die Kollegin', '', '?'], ['Die Kollegin', 'heißt Frau Weber', '.']],
    N: [['letzte Woche|gekündigt|hat', 'Sie hat letzte Woche gekündigt.'], ['immer|gute Laune|hat', 'Sie hat immer gute Laune.']],
    A: [['ich|neulich im Supermarkt|getroffen|habe', 'Ich habe sie neulich im Supermarkt getroffen.'], ['wir|zum Essen|eingeladen|haben', 'Wir haben sie zum Essen eingeladen.']],
    D: [['ich|zum Geburtstag|gratuliert|habe', 'Ich habe ihr zum Geburtstag gratuliert.'], ['unser Chef|besonders|vertraut', 'Unser Chef vertraut ihr besonders.']],
    P: [['mit', 'D', 'ich|mich|gut|verstehe', 'Ich verstehe mich gut mit ihr.'], ['für', 'A', 'wir|ein Geschenk|gekauft|haben', 'Wir haben für sie ein Geschenk gekauft.']],
    G: [['Tochter|gerade|Abitur|macht', 'Ihre Tochter macht gerade Abitur.'], ['Mann|Landschaftsgärtner|ist', 'Ihr Mann ist Landschaftsgärtner.']] },
  { n: 'der Praktikant', g: 'm', f: [['Wo ist der Praktikant', '', '?'], ['Das ist der Praktikant', '', '.'], ['Der Praktikant', 'heißt Emre', '.']],
    N: [['seit Montag bei uns|arbeitet', 'Er arbeitet seit Montag bei uns.'], ['die Briefe|abschicken|soll', 'Er soll die Briefe abschicken.']],
    A: [['der Chef|zur Post|geschickt|hat', 'Der Chef hat ihn zur Post geschickt.'], ['ich|gestern|angerufen|habe', 'Ich habe ihn gestern angerufen.']],
    D: [['ich|alles|erklären|muss', 'Ich muss ihm alles erklären.'], ['die Arbeit|viel Spaß|macht', 'Die Arbeit macht ihm viel Spaß.']],
    P: [['mit', 'D', 'ich|das Büro|teile', 'Ich teile mit ihm das Büro.'], ['auf', 'A', 'wir|lange|gewartet|haben', 'Wir haben lange auf ihn gewartet.']],
    G: [['Zeugnis|sehr gut|war', 'Sein Zeugnis war sehr gut.'], ['Bewerbung|uns allen|gefallen|hat', 'Seine Bewerbung hat uns allen gefallen.']] },
  { n: 'die Firma', g: 'f', f: [['Das ist die Firma', '', '.'], ['Kennst du die Firma', '', '?'], ['Die Firma', 'ist in Hamburg', '.']],
    N: [['Möbel|produziert', 'Sie produziert Möbel.'], ['jedes Jahr|Praktikanten|sucht', 'Sie sucht jedes Jahr Praktikanten.']],
    A: [['mein Vater|1998|gegründet|hat', 'Mein Vater hat sie 1998 gegründet.'], ['ich|im Internet|gefunden|habe', 'Ich habe sie im Internet gefunden.']],
    D: [['das Gebäude am Fluss|gehört', 'Das Gebäude am Fluss gehört ihr.']],
    P: [['bei', 'D', 'ich|eine Ausbildung|mache', 'Ich mache bei dieser Firma eine Ausbildung.'], ['von', 'D', 'ich|einen Brief|bekommen|habe', 'Ich habe von dieser Firma einen Brief bekommen.']],
    G: [['Chef|aus der Türkei|kommt', 'Ihr Chef kommt aus der Türkei.'], ['Produkte|sehr bekannt|sind', 'Ihre Produkte sind sehr bekannt.']] },
  { n: 'das Buch', g: 'n', f: [['Das ist das Buch', '', '.'], ['Wo ist das Buch', '', '?'], ['Das Buch', 'kostet 18 Euro', '.']],
    N: [['bei der Berufswahl|hilft', 'Es hilft bei der Berufswahl.'], ['gestern noch hier|gelegen|hat', 'Es hat gestern noch hier gelegen.']],
    A: [['ich|in den Ferien|gelesen|habe', 'Ich habe es in den Ferien gelesen.'], ['wir|für den Kurs|brauchen', 'Wir brauchen es für den Kurs.']],
    P: [['in', 'D', 'viele gute Tipps|stehen', 'In diesem Buch stehen viele gute Tipps.'], ['über', 'A', 'wir|im Kurs|gesprochen|haben', 'Wir haben im Kurs über dieses Buch gesprochen.']],
    G: [['Autor|früher Lehrer|war', 'Sein Autor war früher Lehrer.'], ['Titel|so lustig|ist', 'Sein Titel ist so lustig.']] },
  { n: 'die Schule', g: 'f', f: [['Das ist die Schule', '', '.'], ['Wie gefällt dir die Schule', '', '?'], ['Die Schule', 'liegt im Zentrum', '.']],
    N: [['einen großen Garten|hat', 'Sie hat einen großen Garten.'], ['erst fünf Jahre alt|ist', 'Sie ist erst fünf Jahre alt.']],
    A: [['meine beiden Kinder|besuchen', 'Meine beiden Kinder besuchen sie.'], ['wir|gestern|besichtigt|haben', 'Wir haben sie gestern besichtigt.']],
    P: [['in', 'D', 'es|keine Noten|gibt', 'In dieser Schule gibt es keine Noten.'], ['auf', 'A', 'mein Sohn|seit August|geht', 'Mein Sohn geht seit August auf diese Schule.'], ['an', 'D', 'mein Bruder|als Lehrer|arbeitet', 'Mein Bruder arbeitet als Lehrer an dieser Schule.']],
    G: [['Lehrer|alle sehr jung|sind', 'Ihre Lehrer sind alle sehr jung.'], ['Direktorin|ich|gut|kenne', 'Ich kenne ihre Direktorin gut.']] },
  { n: 'der Job', g: 'm', f: [['Das ist der Job', '', '.'], ['Wie findest du den Job', '', '?'], ['Der Job', 'ist in München', '.']],
    N: [['gut zu mir|passt', 'Er passt gut zu mir.'], ['mir|sehr gut|gefällt', 'Er gefällt mir sehr gut.']],
    A: [['ich|im Internet|gefunden|habe', 'Ich habe ihn im Internet gefunden.'], ['meine Schwester|unbedingt|haben|möchte', 'Meine Schwester möchte ihn unbedingt haben.']],
    P: [['für', 'A', 'ich|mich|interessiere', 'Ich interessiere mich für diesen Job.'], ['um', 'A', 'ich|mich|beworben|habe', 'Ich habe mich um diesen Job beworben.'], ['mit', 'D', 'man|viel Geld|verdienen|kann', 'Mit diesem Job kann man viel Geld verdienen.']],
    G: [['Arbeitszeiten|sehr gut|sind', 'Seine Arbeitszeiten sind sehr gut.']] },
  { n: 'das Zeugnis', g: 'n', f: [['Wo ist das Zeugnis', '', '?'], ['Das ist das Zeugnis', '', '.'], ['Das Zeugnis', 'liegt auf dem Tisch', '.']],
    N: [['gestern mit der Post|gekommen|ist', 'Es ist gestern mit der Post gekommen.'], ['für die Bewerbung wichtig|ist', 'Es ist für die Bewerbung wichtig.']],
    A: [['ich|im Juni|bekommen|habe', 'Ich habe es im Juni bekommen.'], ['wir|noch|kopieren|müssen', 'Wir müssen es noch kopieren.']],
    P: [['für', 'A', 'ich|so viel|gelernt|habe', 'Ich habe so viel für dieses Zeugnis gelernt.'], ['mit', 'D', 'ich|mich|bewerben|will', 'Ich will mich mit diesem Zeugnis bewerben.']] },
  { n: 'die Freunde', g: 'pl', f: [['Das sind die Freunde', '', '.'], ['Wann kommen die Freunde', '', '?'], ['Die Freunde', 'wohnen in Berlin', '.']],
    N: [['auch|Deutsch|lernen', 'Sie lernen auch Deutsch.'], ['neulich|umgezogen|sind', 'Sie sind neulich umgezogen.']],
    A: [['ich|im Sprachkurs|kennengelernt|habe', 'Ich habe sie im Sprachkurs kennengelernt.'], ['wir|zur Party|eingeladen|haben', 'Wir haben sie zur Party eingeladen.']],
    D: [['ich|eine Karte|geschrieben|habe', 'Ich habe ihnen eine Karte geschrieben.'], ['das rote Auto|gehört', 'Das rote Auto gehört ihnen.']],
    P: [['mit', 'D', 'wir|früher|Fußball|gespielt|haben', 'Wir haben früher mit ihnen Fußball gespielt.'], ['auf', 'A', 'ich|mich|sehr|freue', 'Ich freue mich sehr auf sie.']],
    G: [['Wohnung|so schön|ist', 'Ihre Wohnung ist so schön.'], ['Hund|immer so laut|bellt', 'Ihr Hund bellt immer so laut.']] },
  { n: 'die Nachbarin', g: 'f', f: [['Das ist die Nachbarin', '', '.'], ['Kennst du die Nachbarin', '', '?'], ['Die Nachbarin', 'heißt Frau Keller', '.']],
    N: [['unsere Blumen|gießt', 'Sie gießt unsere Blumen.'], ['im dritten Stock|wohnt', 'Sie wohnt im dritten Stock.']],
    A: [['ich|jeden Morgen im Bus|treffe', 'Ich treffe sie jeden Morgen im Bus.'], ['wir|um Hilfe|gebeten|haben', 'Wir haben sie um Hilfe gebeten.']],
    D: [['ich|den Schlüssel|gegeben|habe', 'Ich habe ihr den Schlüssel gegeben.'], ['der kleine Hund|gehört', 'Der kleine Hund gehört ihr.']],
    P: [['bei', 'D', 'ich|gestern|Kaffee|getrunken|habe', 'Ich habe gestern bei ihr Kaffee getrunken.'], ['über', 'A', 'sich|alle|ärgern', 'Alle ärgern sich über sie.', 'alle|sich|ärgern']],
    G: [['Sohn|Medizin|studiert', 'Ihr Sohn studiert Medizin.'], ['Katze|so oft bei uns|ist', 'Ihre Katze ist so oft bei uns.']] },
  { n: 'der Mann', g: 'm', f: [['Das ist der Mann', '', '.'], ['Wer ist der Mann', '', '?'], ['Der Mann', 'heißt Herr Arslan', '.']],
    N: [['gerade im Garten|arbeitet', 'Er arbeitet gerade im Garten.'], ['dort drüben|steht', 'Er steht dort drüben.']],
    A: [['ich|jeden Tag im Park|sehe', 'Ich sehe ihn jeden Tag im Park.'], ['du|gerade|gegrüßt|hast', 'Du hast ihn gerade gegrüßt.']],
    D: [['du|gestern|geholfen|hast', 'Du hast ihm gestern geholfen.'], ['die kleine Werkstatt|gehört', 'Die kleine Werkstatt gehört ihm.']],
    P: [['mit', 'D', 'du|gerade|gesprochen|hast', 'Du hast gerade mit ihm gesprochen.'], ['neben', 'D', 'du|im Kurs|sitzt', 'Du sitzt im Kurs neben ihm.'], ['an', 'A', 'du|immer|denken|musst', 'Du musst immer an ihn denken.']],
    G: [['Haus|gerade|renoviert|wird', 'Sein Haus wird gerade renoviert.'], ['Kinder|so laut|sind', 'Seine Kinder sind so laut.']] },
  { n: 'das Kind', g: 'n', f: [['Das ist das Kind', '', '.'], ['Wie heißt das Kind', '', '?'], ['Das Kind', 'ist fünf Jahre alt', '.']],
    N: [['dort drüben|spielt', 'Es spielt dort drüben.'], ['schon gut|lesen|kann', 'Es kann schon gut lesen.']],
    A: [['wir|gestern im Zoo|gesehen|haben', 'Wir haben es gestern im Zoo gesehen.'], ['Frau Yıldız|vom Kindergarten|abholen|muss', 'Frau Yıldız muss es vom Kindergarten abholen.']],
    D: [['ich|ein Buch|geschenkt|habe', 'Ich habe ihm ein Buch geschenkt.'], ['der rote Ball|gehört', 'Der rote Ball gehört ihm.']],
    P: [['mit', 'D', 'meine Tochter|oft|spielt', 'Meine Tochter spielt oft mit ihm.'], ['auf', 'A', 'du|heute|aufpassen|sollst', 'Du sollst heute auf das Kind aufpassen.']],
    G: [['Eltern|wir|gut|kennen', 'Wir kennen seine Eltern gut.'], ['Mutter|Lehrerin|ist', 'Seine Mutter ist Lehrerin.']] },
  { n: 'die Stadt', g: 'f', f: [['Das ist die Stadt', '', '.'], ['Magst du die Stadt', '', '?'], ['Die Stadt', 'ist sehr teuer', '.']],
    N: [['direkt am Meer|liegt', 'Sie liegt direkt am Meer.'], ['drei Universitäten|hat', 'Sie hat drei Universitäten.']],
    A: [['wir|im Sommer|besucht|haben', 'Wir haben sie im Sommer besucht.'], ['viele Touristen|lieben', 'Viele Touristen lieben sie.']],
    P: [['in', 'D', 'ich|studieren|möchte', 'Ich möchte in dieser Stadt studieren.'], ['in', 'D', 'meine Großeltern|leben', 'Meine Großeltern leben in dieser Stadt.'], ['von', 'D', 'ich|schon viel|gehört|habe', 'Ich habe schon viel von dieser Stadt gehört.']],
    G: [['Altstadt|so berühmt|ist', 'Ihre Altstadt ist so berühmt.'], ['Straßen|immer voll|sind', 'Ihre Straßen sind immer voll.']] },
  { n: 'das Haus', g: 'n', f: [['Das ist das Haus', '', '.'], ['Wie findest du das Haus', '', '?'], ['Das Haus', 'steht am See', '.']],
    N: [['sehr modern|ist', 'Es ist sehr modern.'], ['einen großen Garten|hat', 'Es hat einen großen Garten.']],
    A: [['meine Eltern|gekauft|haben', 'Meine Eltern haben es gekauft.'], ['mein Onkel|selbst|gebaut|hat', 'Mein Onkel hat es selbst gebaut.']],
    P: [['in', 'D', 'ich|mit meiner Familie|wohne', 'Ich wohne mit meiner Familie in diesem Haus.'], ['vor', 'D', 'das rote Auto|steht', 'Das rote Auto steht vor diesem Haus.']],
    G: [['Garten|so groß|ist', 'Sein Garten ist so groß.'], ['Fenster|immer offen|sind', 'Seine Fenster sind immer offen.']] },
  { n: 'der Lehrer', g: 'm', f: [['Das ist der Lehrer', '', '.'], ['Erinnerst du dich an den Lehrer', '', '?'], ['Der Lehrer', 'heißt Herr Yılmaz', '.']],
    N: [['uns|in der Grundschule|unterrichtet|hat', 'Er hat uns in der Grundschule unterrichtet.'], ['nie|schlechte Laune|hat', 'Er hat nie schlechte Laune.']],
    A: [['alle Schüler|mögen', 'Alle Schüler mögen ihn.'], ['wir|nach den Noten|gefragt|haben', 'Wir haben ihn nach den Noten gefragt.']],
    D: [['alle Schüler|vertrauen', 'Alle Schüler vertrauen ihm.'], ['wir|Blumen|geschenkt|haben', 'Wir haben ihm Blumen geschenkt.']],
    P: [['bei', 'D', 'ich|Deutsch|gelernt|habe', 'Ich habe bei ihm Deutsch gelernt.'], ['vor', 'D', 'manche Schüler|Angst|haben', 'Manche Schüler haben Angst vor ihm.']],
    G: [['Unterricht|immer interessant|ist', 'Sein Unterricht ist immer interessant.'], ['Prüfungen|so schwer|sind', 'Seine Prüfungen sind so schwer.']] },
  { n: 'der Kurs', g: 'm', f: [['Das ist der Kurs', '', '.'], ['Wie findest du den Kurs', '', '?'], ['Der Kurs', 'beginnt im Herbst', '.']],
    N: [['nur acht Teilnehmer|hat', 'Er hat nur acht Teilnehmer.'], ['nicht viel|kostet', 'Er kostet nicht viel.']],
    A: [['ich|neulich|gebucht|habe', 'Ich habe ihn neulich gebucht.'], ['mein Freund|besuchen|will', 'Mein Freund will ihn besuchen.']],
    P: [['für', 'A', 'ich|mich|angemeldet|habe', 'Ich habe mich für diesen Kurs angemeldet.'], ['in', 'D', 'man|viel|sprechen|muss', 'In diesem Kurs muss man viel sprechen.']],
    G: [['Teilnehmer|alle sehr nett|sind', 'Seine Teilnehmer sind alle sehr nett.']] },
  { n: 'der Koffer', g: 'm', f: [['Wo ist der Koffer', '', '?'], ['Das ist der Koffer', '', '.'], ['Der Koffer', 'ist sehr schwer', '.']],
    N: [['mir|gehört', 'Er gehört mir.'], ['keine Rollen|hat', 'Er hat keine Rollen.']],
    A: [['wir|für den Urlaub|brauchen', 'Wir brauchen ihn für den Urlaub.'], ['ich|gestern|gepackt|habe', 'Ich habe ihn gestern gepackt.']],
    P: [['in', 'D', 'meine warmen Sachen|sind', 'In diesem Koffer sind meine warmen Sachen.'], ['ohne', 'A', 'ich|nicht|fahren|kann', 'Ich kann ohne diesen Koffer nicht fahren.']],
    G: [['Schloss|kaputt|ist', 'Sein Schloss ist kaputt.']] },
  { n: 'die Bewerbungen', g: 'pl', f: [['Wo sind die Bewerbungen', '', '?'], ['Das sind die Bewerbungen', '', '.'], ['Die Bewerbungen', 'sind sehr gut', '.']],
    N: [['heute|gekommen|sind', 'Sie sind heute gekommen.'], ['auf deinem Schreibtisch|gelegen|haben', 'Sie haben auf deinem Schreibtisch gelegen.']],
    A: [['ich|heute noch|lesen|muss', 'Ich muss sie heute noch lesen.'], ['der Praktikant|kopiert|hat', 'Der Praktikant hat sie kopiert.']],
    P: [['über', 'A', 'wir|morgen|sprechen|wollen', 'Wir wollen morgen über diese Bewerbungen sprechen.'], ['mit', 'D', 'der Chef|zufrieden|war', 'Der Chef war mit diesen Bewerbungen zufrieden.']] },
  { n: 'die Ausbildung', g: 'f', f: [['Das ist die Ausbildung', '', '.'], ['Wie findest du die Ausbildung', '', '?'], ['Die Ausbildung', 'dauert drei Jahre', '.']],
    N: [['gut zu dir|passt', 'Sie passt gut zu dir.'], ['im September|beginnt', 'Sie beginnt im September.']],
    A: [['mein Cousin|gerade|macht', 'Mein Cousin macht sie gerade.'], ['viele Jugendliche|machen|wollen', 'Viele Jugendliche wollen sie machen.']],
    P: [['für', 'A', 'ich|mich|entschieden|habe', 'Ich habe mich für diese Ausbildung entschieden.'], ['mit', 'D', 'mein Freund|sehr zufrieden|ist', 'Mein Freund ist mit dieser Ausbildung sehr zufrieden.']] },
  { n: 'die Leute', g: 'pl', f: [['Das sind die Leute', '', '.'], ['Kennst du die Leute', '', '?'], ['Die Leute', 'kommen aus Spanien', '.']],
    N: [['nebenan|eingezogen|sind', 'Sie sind nebenan eingezogen.'], ['freiwillig im Tierheim|arbeiten', 'Sie arbeiten freiwillig im Tierheim.']],
    A: [['ich|im Zug|kennengelernt|habe', 'Ich habe sie im Zug kennengelernt.'], ['wir|nach dem Weg|gefragt|haben', 'Wir haben sie nach dem Weg gefragt.']],
    D: [['das neue Café|gehört', 'Das neue Café gehört ihnen.'], ['wir|den Weg|gezeigt|haben', 'Wir haben ihnen den Weg gezeigt.']],
    P: [['von', 'D', 'ich|gestern|erzählt|habe', 'Ich habe gestern von ihnen erzählt.'], ['mit', 'D', 'mein Vater|gerade|telefoniert|hat', 'Mein Vater hat gerade mit ihnen telefoniert.']],
    G: [['Auto|vor unserer Garage|steht', 'Ihr Auto steht vor unserer Garage.'], ['Sohn|auf unsere Schule|geht', 'Ihr Sohn geht auf unsere Schule.']] },
  { n: 'das Handy', g: 'n', f: [['Wo ist das Handy', '', '?'], ['Das ist das Handy', '', '.'], ['Das Handy', 'war sehr teuer', '.']],
    N: [['so laut|geklingelt|hat', 'Es hat so laut geklingelt.'], ['nicht mehr|funktioniert', 'Es funktioniert nicht mehr.']],
    A: [['ich|zum Geburtstag|bekommen|habe', 'Ich habe es zum Geburtstag bekommen.'], ['du|gestern|gesucht|hast', 'Du hast es gestern gesucht.']],
    P: [['ohne', 'A', 'mein Bruder|nicht|leben|kann', 'Mein Bruder kann ohne dieses Handy nicht leben.'], ['mit', 'D', 'man|gute Fotos|machen|kann', 'Mit diesem Handy kann man gute Fotos machen.']],
    G: [['Akku|immer leer|ist', 'Sein Akku ist immer leer.'], ['Display|kaputt|ist', 'Sein Display ist kaputt.']] },
];

export const GROUPS = RAW.map((x) => ({
  ...x,
  rels: ['N', 'A', 'D', 'P', 'G'].flatMap((k) => (x[k] ?? []).map((r) => (k === 'P'
    ? { k, prep: r[0], c: r[1], ch: r[2].split('|'), s2: r[3], alt: r[4]?.split('|') }
    : { k, c: k, ch: r[0].split('|'), s2: r[1] }))),
}));

export const REL = {
  m: { N: 'der', A: 'den', D: 'dem', G: 'dessen' }, f: { N: 'die', A: 'die', D: 'der', G: 'deren' },
  n: { N: 'das', A: 'das', D: 'dem', G: 'dessen' }, pl: { N: 'die', A: 'die', D: 'denen', G: 'deren' },
};
const WELCH = {
  m: { N: 'welcher', A: 'welchen', D: 'welchem' }, f: { N: 'welche', A: 'welche', D: 'welcher' },
  n: { N: 'welches', A: 'welches', D: 'welchem' }, pl: { N: 'welche', A: 'welche', D: 'welchen' },
};
const PERS = {
  m: { N: 'er', A: 'ihn', D: 'ihm', G: 'seine' }, f: { N: 'sie', A: 'sie', D: 'ihr', G: 'ihre' },
  n: { N: 'es', A: 'es', D: 'ihm', G: 'seine' }, pl: { N: 'sie', A: 'sie', D: 'ihnen', G: 'ihre' },
};
export const GEN_TR = { m: 'maskulin', f: 'feminin', n: 'neutral', pl: 'Plural' };
export const CASE_DE = { N: 'Nominativ', A: 'Akkusativ', D: 'Dativ', G: 'Genitiv' };
// typical learner error for the pronoun (never correct in that slot)
const WRONG = {
  N: { m: 'den', f: 'der', n: 'der', pl: 'denen' }, A: { m: 'der', f: 'den', n: 'den', pl: 'den' },
  D: { m: 'den', f: 'die', n: 'das', pl: 'den' }, G: { m: 'deren', f: 'dessen', n: 'deren', pl: 'dessen' },
};
const PREP_A = ['für', 'ohne', 'um'];

/** A concrete sentence: group + frame + relative clause. */
export function build(rng, kinds, group = null) {
  const pool = GROUPS.filter((x) => x.rels.some((r) => kinds.includes(r.k)));
  const kind = kinds.length > 1 ? rng.pick(kinds) : kinds[0];
  const g = group ?? rng.pick(pool.filter((x) => x.rels.some((r) => r.k === kind)));
  const r = rng.pick(g.rels.filter((x) => x.k === kind));
  return { grp: g, g: g.g, frame: rng.pick(g.f), r, pron: REL[g.g][r.c] };
}

export const lead = (b, pron = b.pron) => (b.r.prep ? [b.r.prep, pron] : [pron]);
export const relText = (b, pron = b.pron, ch = b.r.ch) => [...lead(b, pron), ...ch].join(' ');
/** Whole sentence with a given relative clause text. */
export const full = (b, rel) => `${b.frame[0]}, ${rel}${b.frame[1] ? ', ' + b.frame[1] : ''}${b.frame[2]}`;
export const s1 = (b) => `${b.frame[0]}${b.frame[1] ? ' ' + b.frame[1] : ''}${b.frame[2]}`;
export const pronAnswers = (b, pre = '') => [b.pron, WELCH[b.g][b.r.c]].filter(Boolean).map((x) => pre + x);
export const wrongPron = (b) => WRONG[b.r.c][b.g];

export function why(b) {
  const noun = `<b>${b.grp.n}</b> (${GEN_TR[b.g]})`;
  const p = `<b>${b.pron}</b>`;
  const s = `<i>${b.r.s2}</i>`;
  if (b.r.k === 'N') return `${noun}: ${s} İsim, yan cümlede <b>özne</b> → Nominativ → ${p}.`;
  if (b.r.k === 'A') return `${noun}: ${s} İsim, yan cümlede <b>nesne</b> (wen/was?) → Akkusativ → ${p}.`;
  if (b.r.k === 'D') return `${noun}: ${s} İsim, yan cümlede <b>wem?</b> sorusunun cevabı → Dativ → ${p}.`;
  if (b.r.k === 'G') return `${noun}: ${s} Aitlik (onun …) → Genitiv → ${p}; hemen ardından <b>artikelsiz</b> isim gelir: <i>${b.pron} ${b.r.ch[0]}</i>.`;
  const reason = b.r.c === 'D' ? `burada <b>${b.r.prep}</b> + Dativ` : PREP_A.includes(b.r.prep) ? `<b>${b.r.prep}</b> her zaman + Akkusativ` : `burada <b>${b.r.prep}</b> + Akkusativ`;
  return `${noun}: ${s} ${reason} → <b>${b.r.prep} ${b.pron}</b>. Edat, zamirin önünde kalır.`;
}
export const verbWhy = (b) => `Çekimli fiil yan cümlenin en sonunda: <i>${b.r.ch[b.r.ch.length - 1]}</i>.`;

/** Verb in second position instead of at the end. */
function verbWrong(b) {
  const ch = b.r.ch.slice(0, -1), v = b.r.ch[b.r.ch.length - 1];
  const at = b.r.k === 'N' || ch.length < 2 ? 0 : 1;
  return [...ch.slice(0, at), v, ...ch.slice(at)];
}

export function correctQuestion(rng, b) {
  const right = full(b, relText(b));
  const wrongPers = b.r.k === 'G' ? (b.g === 'm' || b.g === 'n' ? 'dem sein' : b.g === 'f' ? 'der ihr' : 'die ihr') : PERS[b.g][b.r.c];
  const opts = rng.shuffle([right, full(b, relText(b, wrongPron(b))), full(b, relText(b, b.pron, verbWrong(b))), full(b, relText(b, wrongPers))]);
  return { kind: 'mc', instruction: 'Welcher Satz ist richtig? Kreuzen Sie an.', choices: opts, answer: opts.indexOf(right), explain: `${why(b)} ${verbWhy(b)}` };
}

const lower1 = (s) => s.charAt(0).toLowerCase() + s.slice(1);
export function orderQuestion(rng, b) {
  const mk = (ch) => [lower1(b.frame[0]), ...lead(b), ...ch, ...(b.frame[1] ? [b.frame[1]] : [])];
  const accept = [mk(b.r.ch), ...(b.r.alt ? [mk(b.r.alt)] : [])];
  return {
    kind: 'order', instruction: 'Verbinden Sie die Sätze. Schreiben Sie einen Relativsatz.', stem: `${s1(b)} ${b.r.s2}`,
    tokens: rng.shuffle(accept[0]), accept, answerText: full(b, relText(b)),
    explain: `${why(b)} ${verbWhy(b)}${b.frame[1] ? ' Relativsatz ismin hemen arkasına girer, ana cümle sonra devam eder.' : ''}`,
  };
}

/** Book style: two sentences are given, the student writes the whole relative clause. */
export function writeQuestion(b) {
  const pres = pronAnswers(b);
  const answers = [b.r.ch, ...(b.r.alt ? [b.r.alt] : [])].flatMap((ch) => pres.map((p) => relText(b, p, ch)));
  return {
    kind: 'gaps', instruction: 'Verbinden Sie die Sätze und schreiben Sie Relativsätze.', hint: 'Yan cümlenin tamamını yazın.',
    segments: [`${s1(b)} ${b.r.s2}\n→ ${b.frame[0]}, `, { gap: true, answers, width: 32 }, `${b.frame[1] ? ', ' + b.frame[1] : ''}${b.frame[2]}`],
    explain: `${why(b)} ${verbWhy(b)}`,
  };
}

/** n sentences with different nouns. */
export function several(rng, n, kinds) {
  const out = [], used = new Set();
  while (out.length < n) {
    const b = build(rng, kinds);
    if (used.has(b.grp.n)) continue;
    used.add(b.grp.n); out.push(b);
  }
  return out;
}
export const letter = (k) => `${String.fromCharCode(97 + k)}) `;

// Definitions with unit vocabulary: [noun, start, relative clause, gender of the antecedent, case]
const DEFS = [
  ['Praktikant', 'Ein Praktikant ist ein Mitarbeiter,', 'der in einer Firma erste Erfahrungen sammelt.', 'm', 'N'],
  ['Berufsschule', 'Die Berufsschule ist eine Schule,', 'die man während einer Lehre besucht.', 'f', 'A'],
  ['Grundschule', 'Die Grundschule ist eine Schule,', 'die Kinder in den ersten vier Schuljahren besuchen.', 'f', 'A'],
  ['Zeugnis', 'Ein Zeugnis ist ein Dokument,', 'das die Noten in allen Fächern zeigt.', 'n', 'N'],
  ['Kündigung', 'Eine Kündigung ist ein Brief,', 'der einen Arbeitsvertrag beendet.', 'm', 'N'],
  ['Bewerbung', 'Eine Bewerbung ist ein Brief,', 'den man für einen neuen Job schreibt.', 'm', 'A'],
  ['Lebenslauf', 'Ein Lebenslauf ist ein Text,', 'der alle Stationen in Schule und Beruf nennt.', 'm', 'N'],
  ['Schreiner', 'Ein Schreiner ist ein Handwerker,', 'der Möbel aus Holz baut.', 'm', 'N'],
  ['Landschaftsgärtner', 'Ein Landschaftsgärtner ist ein Mann,', 'der Gärten und Parks pflegt.', 'm', 'N'],
  ['Elektroinstallateur', 'Ein Elektroinstallateur ist ein Handwerker,', 'der Lampen und Steckdosen montiert.', 'm', 'N'],
  ['Architektin', 'Eine Architektin ist eine Frau,', 'die Häuser plant.', 'f', 'N'],
  ['Abitur', 'Das Abitur ist ein Schulabschluss,', 'den man für ein Studium an der Universität braucht.', 'm', 'A'],
  ['Semester', 'Ein Semester ist ein Zeitraum,', 'der an der Universität sechs Monate dauert.', 'm', 'N'],
  ['Einkommen', 'Das Einkommen ist das Geld,', 'das man mit seiner Arbeit verdient.', 'n', 'A'],
  ['Ratgeber', 'Ein Ratgeber ist ein Buch,', 'das praktische Tipps gibt.', 'n', 'N'],
  ['Kollegen', 'Kollegen sind Personen,', 'die in derselben Firma arbeiten.', 'pl', 'N'],
  ['Chefin', 'Eine Chefin ist eine Frau,', 'die eine Firma leitet.', 'f', 'N'],
  ['Semesterferien', 'Die Semesterferien sind Wochen,', 'die zwischen zwei Semestern liegen.', 'pl', 'N'],
  ['Kindergarten', 'Ein Kindergarten ist ein Ort,', 'den Kinder von drei bis sechs Jahren besuchen.', 'm', 'A'],
  ['Nebenjobs', 'Studentenjobs sind Tätigkeiten,', 'die Studenten neben dem Studium machen.', 'pl', 'A'],
];

// Where does the clause go? Every part ends in a noun; genders differ, so only one position is possible.
const PLACE = [
  [['Der Student', 'wohnt in einer Wohnung'], ['der Medizin studiert', 'die sehr klein ist']],
  [['Meine Tante', 'arbeitet in einem Büro'], ['die Architektin ist', 'das mitten im Zentrum liegt']],
  [['Das Mädchen', 'spielt mit seinem Bruder', 'auf der Wiese'], ['das sechs Jahre alt ist', 'der schon zur Schule geht', 'die hinter dem Haus liegt']],
  [['Ich sehe jeden Tag eine Frau', 'in meinem Bus'], ['die immer Zeitung liest', 'der um acht Uhr fährt']],
  [['Der Praktikant', 'kopiert die Akten'], ['der seit Montag bei uns ist', 'die auf dem Tisch liegen']],
  [['Die Lehrerin', 'spricht mit einem Schüler'], ['die neu an der Schule ist', 'der schlechte Noten hat']],
  [['Das Buch', 'liegt auf dem Tisch'], ['das ich gerade lese', 'der am Fenster steht']],
  [['Mein Freund', 'macht eine Ausbildung', 'in einem Hotel'], ['der Koch werden will', 'die drei Jahre dauert', 'das direkt am Strand liegt']],
  [['Die Firma', 'sucht einen Praktikanten'], ['die Möbel produziert', 'der gut Englisch spricht']],
  [['Mein Onkel', 'wohnt in einer Stadt'], ['der als Schreiner arbeitet', 'die im Sommer immer voll ist']],
  [['Das Hotel', 'hat einen Garten'], ['das wir gebucht haben', 'der sehr schön ist']],
  [['Die Kinder', 'besuchen einen Kindergarten'], ['die nebenan wohnen', 'der ganz neu ist']],
  [['Der Arzt', 'arbeitet in einer Klinik'], ['den wir gut kennen', 'die sehr bekannt ist']],
  [['Meine Nachbarin', 'hat ein Auto'], ['die ich oft treffe', 'das nie funktioniert']],
  [['Der Mann', 'verkauft alte Fahrräder'], ['den du gerade gegrüßt hast', 'die er selbst repariert']],
  [['Die Studentin', 'sucht einen Job'], ['die bei uns wohnt', 'der gut zu ihr passt']],
  [['Der Film', 'erzählt von einem Mädchen'], ['den wir gestern gesehen haben', 'das in Afrika lebt']],
];
function placeQuestion(rng) {
  const [parts, rels] = rng.pick(PLACE);
  const i = rng.int(0, rels.length - 1);
  const rel = rels[i];
  const at = (k) => parts.map((p, j) => (j === k ? `${p}, ${rel}${j < parts.length - 1 ? ',' : ''}` : p)).join(' ') + '.';
  const front = `${cap(rel)}, ${lower1(parts.join(' '))}.`;
  const right = at(i);
  const opts = rng.shuffle([...parts.map((_, k) => at(k)), front]);
  const noun = parts[i].split(' ').slice(-1)[0];
  return {
    kind: 'mc', instruction: 'Wo steht der Relativsatz richtig? Kreuzen Sie an.', stem: `${parts.join(' ')}. + „${rel}“`,
    choices: opts, answer: opts.indexOf(right),
    explain: `<b>${rel.split(' ')[0]}</b> zamiri cins/sayı olarak <b>${noun}</b> ismine uyar; Relativsatz ilgili ismin <b>hemen arkasına</b> girer. Türkçedeki gibi ismin önüne konmaz.`,
  };
}

const DP = ['der', 'die', 'das', 'den'];

export default {
  id: 'relativsatz',
  unit: 'L23',
  title: 'Relativsätze: Nominativ & Akkusativ',
  short: 'Der Beruf, der zu mir passt / den ich liebe: cinsi isim, hali yan cümle belirler; fiil sonda.',
  explanation: `
<p><b>Relativsatz</b>, bir ismi açıklayan yan cümledir; Türkçedeki "‑en / ‑dığı" yapısının karşılığıdır: <i>der Beruf, der zu mir passt</i> = bana uyan meslek.</p>
<table class="tbl"><tr><th></th><th>Nominativ (özne)</th><th>Akkusativ (nesne)</th></tr>
<tr><td>maskulin</td><td><b>der</b></td><td><b>den</b></td></tr>
<tr><td>neutral</td><td><b>das</b></td><td><b>das</b></td></tr>
<tr><td>feminin</td><td><b>die</b></td><td><b>die</b></td></tr>
<tr><td>Plural</td><td><b>die</b></td><td><b>die</b></td></tr></table>
<p><b>İki adımda zamir seçimi:</b></p>
<ul><li><b>Cins/sayı</b> → öndeki isimden: <i>der Kollege</i> → maskulin.</li>
<li><b>Hal</b> → yan cümledeki görevden. Yan cümlede başka bir özne (ich, wir, mein Vater…) varsa zamir nesnedir.</li></ul>
<table class="tbl"><tr><th>İki cümle</th><th>Relativsatz</th></tr>
<tr><td>Das ist der Kollege. <u>Er</u> kommt aus Wien.</td><td>Das ist der Kollege, <b>der</b> aus Wien kommt.</td></tr>
<tr><td>Das ist der Kollege. Ich mag <u>ihn</u>.</td><td>Das ist der Kollege, <b>den</b> ich mag.</td></tr>
<tr><td>Wo ist das Zeugnis? Ich habe <u>es</u> kopiert.</td><td>Wo ist das Zeugnis, <b>das</b> ich kopiert habe?</td></tr>
<tr><td>Das sind die Jobs. <u>Sie</u> gefallen mir.</td><td>Das sind die Jobs, <b>die</b> mir gefallen.</td></tr></table>
<p><b>Kelime sırası:</b> Çekimli fiil yan cümlenin <b>en sonunda</b>: <i>…, den ich gestern getroffen <u>habe</u>.</i></p>
<p><b>Yeri:</b> Relativsatz ismin <b>hemen arkasına</b> girer, iki virgül arasına alınır, sonra ana cümle devam eder:</p>
<p class="ex">Der Kollege, <u>den ich gestern getroffen habe</u>, ist sehr nett.<br>Ich sehe jeden Morgen einen Mann, <u>der mein Nachbar ist</u>, auf der Straße.</p>
<p><b>Typische Fehler:</b></p>
<ul>
<li>Zamirin halini ana cümleden almak: <i>Kennst du den Kollegen, <s>den</s> <b>der</b> aus Wien kommt?</i> (yan cümlede özne)</li>
<li>Kişi zamiriyle tekrar: <i>der Kollege, den ich <s>ihn</s> mag</i>.</li>
<li>Fiili ikinci sıraya koymak: <i><s>…, den ich habe getroffen</s></i>.</li>
<li>Relativsatz'ı Türkçedeki gibi ismin önüne koymak ya da virgülü unutmak.</li></ul>`,
  generators: [
    {
      id: 'mc', label: 'Seçmeli: der / die / das / den', weight: 3,
      make(rng) {
        const b = build(rng, ['N', 'A']);
        return { kind: 'mc', instruction: 'Was ist richtig? Kreuzen Sie an.', stem: full(b, relText(b, '___')), choices: DP, answer: DP.indexOf(b.pron), explain: why(b) };
      },
    },
    {
      id: 'gaps', label: 'Boşluk: Relativpronomen', weight: 4,
      make(rng) {
        const bs = several(rng, 4, ['N', 'A']);
        const lines = bs.map((b) => {
          const [pre, post] = full(b, relText(b, '___')).split('___');
          return { pre, post, answers: pronAnswers(b), w: why(b) };
        });
        const d = rng.pick(DEFS);
        const [p, ...rest] = d[2].split(' ');
        lines.push({ pre: `${d[1]} `, post: ` ${rest.join(' ')}`, answers: [p, WELCH[d[3]][d[4]]], w: `${d[1].split(' ').slice(-1)[0].replace(',', '')} (${GEN_TR[d[3]]}), yan cümlede ${d[4] === 'N' ? 'özne' : 'nesne'} → ${CASE_DE[d[4]]} → <b>${p}</b>.` });
        const ord = rng.shuffle(lines);
        const segments = [];
        ord.forEach((l, k) => segments.push(`${k ? '\n' : ''}${letter(k)}${l.pre}`, { gap: true, answers: l.answers }, l.post));
        return { kind: 'gaps', instruction: 'Ergänzen Sie die Relativpronomen.', segments, explain: ord.map((l, k) => letter(k) + l.w).join('<br>') };
      },
    },
    { id: 'write', label: 'Relativsatz yaz', weight: 2, make: (rng) => writeQuestion(build(rng, ['N', 'A'])) },
    { id: 'order', label: 'İki cümleyi birleştir', weight: 3, make: (rng) => orderQuestion(rng, build(rng, ['N', 'A'])) },
    { id: 'correct', label: 'Doğru cümle / doğru yer', weight: 2, make: (rng) => (rng.chance(0.35) ? placeQuestion(rng) : correctQuestion(rng, build(rng, ['N', 'A']))) },
    {
      id: 'match', label: 'Eşleştir: Wer oder was ist das?', weight: 1,
      make(rng) {
        const ds = rng.sample(DEFS, 5);
        const right = rng.shuffle(ds.map((d) => d[2]));
        return {
          kind: 'match', instruction: 'Was passt zusammen? Ordnen Sie zu.', left: ds.map((d) => d[1]), right, pairs: ds.map((d) => right.indexOf(d[2])),
          explain: ds.map((d) => `<b>${d[0]}</b>: ${GEN_TR[d[3]]}, ${CASE_DE[d[4]]} → <b>${d[2].split(' ')[0]}</b>`).join('<br>'),
        };
      },
    },
  ],
};
