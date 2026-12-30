// L24: Präteritum of regular, irregular and mixed verbs (+ haben/sein, modals in the stories)
import { regPres, cap } from '../lib/de.js';

// inf | Präteritum (ich-Form, ohne Präfix) | Partizip II | aux (h/s) | type (r = regelmäßig, u = unregelmäßig, m = gemischt, x = haben/sein/Modalverb) | er-Form Präsens | Türkisch (3. Sg.) | Präfix
const TABLE = `
sein|war|gewesen|s|x|ist|idi, bulundu
haben|hatte|gehabt|h|x|hat|vardı, sahipti
können|konnte|gekonnt|h|x|kann|-ebildi
müssen|musste|gemusst|h|x|muss|-mek zorundaydı
wollen|wollte|gewollt|h|x|will|istedi
dürfen|durfte|gedurft|h|x|darf|izni vardı
sollen|sollte|gesollt|h|x|soll|-meliydi
kommen|kam|gekommen|s|u|kommt|geldi
bekommen|bekam|bekommen|h|u|bekommt|aldı (eline geçti)
ankommen|kam|angekommen|s|u|kommt|vardı, ulaştı|an
geben|gab|gegeben|h|u|gibt|verdi; es gab: vardı
finden|fand|gefunden|h|u|findet|buldu
sehen|sah|gesehen|h|u|sieht|gördü
gehen|ging|gegangen|s|u|geht|gitti
stehen|stand|gestanden|h|u|steht|ayakta durdu
aufstehen|stand|aufgestanden|s|u|steht|kalktı|auf
verstehen|verstand|verstanden|h|u|versteht|anladı
fahren|fuhr|gefahren|s|u|fährt|(araçla) gitti
abfahren|fuhr|abgefahren|s|u|fährt|hareket etti|ab
fliegen|flog|geflogen|s|u|fliegt|uçtu
nehmen|nahm|genommen|h|u|nimmt|aldı
essen|aß|gegessen|h|u|isst|yedi
trinken|trank|getrunken|h|u|trinkt|içti
sprechen|sprach|gesprochen|h|u|spricht|konuştu
treffen|traf|getroffen|h|u|trifft|(birisiyle) buluştu
helfen|half|geholfen|h|u|hilft|yardım etti
lesen|las|gelesen|h|u|liest|okudu
schreiben|schrieb|geschrieben|h|u|schreibt|yazdı
bleiben|blieb|geblieben|s|u|bleibt|kaldı
schlafen|schlief|geschlafen|h|u|schläft|uyudu
rufen|rief|gerufen|h|u|ruft|çağırdı
anrufen|rief|angerufen|h|u|ruft|telefonla aradı|an
beginnen|begann|begonnen|h|u|beginnt|başladı
singen|sang|gesungen|h|u|singt|şarkı söyledi
verlieren|verlor|verloren|h|u|verliert|kaybetti
einsteigen|stieg|eingestiegen|s|u|steigt|bindi|ein
umsteigen|stieg|umgestiegen|s|u|steigt|aktarma yaptı|um
umziehen|zog|umgezogen|s|u|zieht|taşındı|um
vergessen|vergaß|vergessen|h|u|vergisst|unuttu
sitzen|saß|gesessen|h|u|sitzt|oturdu
werden|wurde|geworden|s|u|wird|oldu
denken|dachte|gedacht|h|m|denkt|düşündü
bringen|brachte|gebracht|h|m|bringt|getirdi
kennen|kannte|gekannt|h|m|kennt|tanıyordu
wissen|wusste|gewusst|h|m|weiß|biliyordu
sagen|sagte|gesagt|h|r|sagt|söyledi
machen|machte|gemacht|h|r|macht|yaptı
arbeiten|arbeitete|gearbeitet|h|r|arbeitet|çalıştı
wohnen|wohnte|gewohnt|h|r|wohnt|oturdu, ikamet etti
leben|lebte|gelebt|h|r|lebt|yaşadı
lernen|lernte|gelernt|h|r|lernt|öğrendi
kennenlernen|lernte|kennengelernt|h|r|lernt|tanıştı|kennen
spielen|spielte|gespielt|h|r|spielt|oynadı
kaufen|kaufte|gekauft|h|r|kauft|satın aldı
suchen|suchte|gesucht|h|r|sucht|aradı
besuchen|besuchte|besucht|h|r|besucht|ziyaret etti
warten|wartete|gewartet|h|r|wartet|bekledi
kosten|kostete|gekostet|h|r|kostet|(fiyatı) tuttu
antworten|antwortete|geantwortet|h|r|antwortet|cevap verdi
leiten|leitete|geleitet|h|r|leitet|yönetti
fragen|fragte|gefragt|h|r|fragt|sordu
kochen|kochte|gekocht|h|r|kocht|yemek yaptı
feiern|feierte|gefeiert|h|r|feiert|kutladı
hören|hörte|gehört|h|r|hört|dinledi, duydu
reisen|reiste|gereist|s|r|reist|seyahat etti
studieren|studierte|studiert|h|r|studiert|üniversitede okudu
telefonieren|telefonierte|telefoniert|h|r|telefoniert|telefonla konuştu
übernachten|übernachtete|übernachtet|h|r|übernachtet|geceledi
vermissen|vermisste|vermisst|h|r|vermisst|özledi
verpassen|verpasste|verpasst|h|r|verpasst|kaçırdı
beantragen|beantragte|beantragt|h|r|beantragt|başvurdu (resmî)
verdienen|verdiente|verdient|h|r|verdient|(para) kazandı
erzählen|erzählte|erzählt|h|r|erzählt|anlattı
abholen|holte|abgeholt|h|r|holt|(gidip) aldı|ab
aufhören|hörte|aufgehört|h|r|hört|bıraktı, sona erdi|auf
regnen|regnete|geregnet|h|r|regnet|yağmur yağdı
kümmern|kümmerte|gekümmert|h|r|kümmert|ilgilendi
freuen|freute|gefreut|h|r|freut|sevindi
aussehen|sah|ausgesehen|h|u|sieht|(dış görünüşüyle) göründü|aus
verabreden|verabredete|verabredet|h|r|verabredet|(buluşmak üzere) sözleşti
heiraten|heiratete|geheiratet|h|r|heiratet|evlendi
öffnen|öffnete|geöffnet|h|r|öffnet|açtı`;

/** All six Präteritum forms from the ich-form. */
function sixForms(p) {
  if (p.endsWith('e')) return [p, p + 'st', p, p + 'n', p + 't', p + 'n'];
  const td = /[td]$/.test(p), s = /(s|ß)$/.test(p);
  return [p, p + (td ? 'est' : s ? 't' : 'st'), p, p + 'en', p + (td ? 'et' : 't'), p + 'en'];
}

export const VERBS = {};
for (const line of TABLE.trim().split('\n')) {
  const [inf, p, pp, aux, type, p3, tr, sep] = line.split('|');
  const base = sep ? inf.slice(sep.length) : inf;
  const reg = regPres(base);
  const irrPres = inf === 'sein' ? ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'] : null;
  VERBS[inf] = {
    inf, base, sep, p, pp, type, tr, aux: aux === 's' ? 'sein' : 'haben',
    prat: sixForms(p),
    pres: irrPres ?? [type === 'x' || inf === 'wissen' ? p3 : reg[0], reg[1], p3, base, reg[4], base],
    noDu: /(s|ß)$/.test(p),
  };
}
VERBS.haben.pres[0] = 'habe';
const AUXF = { haben: VERBS.haben.pres, sein: VERBS.sein.pres };

const ENDINGS = { r: ['-te', '-test', '-te', '-ten', '-tet', '-ten'], u: ['ek yok', '-st', 'ek yok', '-en', '-t', '-en'] };
const WHO = ['ich', 'du', 'er/es/sie', 'wir', 'ihr', 'sie/Sie'];
const full = (v, i) => v.prat[i] + (v.sep ? ` … ${v.sep}` : '');

/** Item-specific Turkish explanation for one form. */
function why(v, i) {
  const f = `<b>${full(v, i)}</b>`;
  const who = WHO[i];
  if (v.type === 'r') {
    const e = /(t|d|gn|ffn)ete$/.test(v.p) ? ' (kök -t/-d ya da zor bir ünsüz grubuyla bitiyor → araya <b>-e-</b>)' : '';
    return `<i>${v.inf}</i> (${v.tr}): düzenli, ${who} → ${ENDINGS.r[i]}: ${f}${e}`;
  }
  if (v.type === 'u') {
    if (v.inf === 'werden') return `<i>werden</i> (${v.tr}): düzensiz, wurde → ${who}: ${f}`;
    const e = i === 0 || i === 2 ? 'ek yok' : /[td]$/.test(v.p) && (i === 1 || i === 4) ? (i === 1 ? '-est' : '-et') : v.noDu && i === 1 ? '-t' : ENDINGS.u[i];
    return `<i>${v.inf}</i> (${v.tr}): düzensiz, gövde <b>${v.p}</b>, ${who} → ${e}: ${f}`;
  }
  if (v.type === 'm') return `<i>${v.inf}</i> (${v.tr}): karma, kök değişir <u>ve</u> -te gelir (${v.p}), ${who}: ${f}`;
  return `<i>${v.inf}</i> (${v.tr}): ${v.p} → ${who}: ${f}`;
}

// ---------------------------------------------------------------------------
// Sentence bank: verb | first position | subjects | rest ({r} = reflexive pronoun)
const PERS = { ich: 0, du: 1, er: 2, es: 2, wir: 3, ihr: 4, Lena: 2, Jonas: 2, 'meine Freunde': 5, 'Lena und Jonas': 5 };
const SETS = { A: ['ich', 'er', 'wir', 'Lena', 'Jonas', 'meine Freunde', 'Lena und Jonas'], S: ['ich', 'er', 'Lena', 'Jonas'], P: ['wir', 'meine Freunde', 'Lena und Jonas'], Q: ['du', 'ihr'] };
const REFL = ['mich', 'dich', 'sich', 'uns', 'euch', 'sich'];
const BANK = `
kommen|gestern|A|erst um zehn Uhr nach Hause
kommen|letzte Woche|A|zu spät zum Unterricht
kommen|damals|der Bus|nur einmal in der Stunde
kommen|nach kurzer Zeit|die Lehrerin|in den Kursraum
bekommen|vor der Reise|A|zwei Impfungen
bekommen|letzten Monat|S|ein Visum für Kanada
bekommen|zum Geburtstag|A|viele Geschenke
ankommen|gestern Abend|A|müde am Flughafen
ankommen|am Freitag|der Zug|pünktlich in Wien
geben|im Dorf|es|keinen Supermarkt
geben|in dem kleinen Hotel|es|kein Internet
geben|damals|es|an der Grenze lange Kontrollen
geben|nach dem Konzert|die Sängerin|ein Interview
finden|zum Glück|A|schnell eine Unterkunft
finden|letzten Sommer|A|einen Job auf einem Bauernhof
finden|am Anfang|A|die Arbeit sehr anstrengend
finden|heute Morgen|S|den Pass nicht
sehen|am Wochenende|A|einen tollen Film
sehen|im Urlaub|A|jeden Tag das Meer
sehen|auf dem Bauernhof|A|viele Tiere
gehen|am Samstag|A|ins Kino
gehen|nach der Arbeit|A|noch einkaufen
gehen|früher|A|jeden Sonntag schwimmen
aufstehen|im Sommer|A|jeden Tag um sechs Uhr
aufstehen|am Sonntag|A|erst um elf Uhr
verstehen|am ersten Tag|A|kein Wort
verstehen|am Bahnhof|A|die Durchsage nicht
fahren|letzten Sommer|A|mit dem Zug nach Italien
fahren|am Montag|A|mit dem Bus zur Arbeit
fahren|in den Ferien|A|an die Küste
abfahren|gestern|der Zug|mit einer Stunde Verspätung
fliegen|vor zwei Jahren|A|nach Argentinien
fliegen|im Januar|A|zu einem Kongress nach Madrid
nehmen|am Morgen|A|ein Taxi zum Flughafen
nehmen|gestern|A|den falschen Bus
essen|am Abend|A|in einem kleinen Restaurant
essen|im Urlaub|A|jeden Tag Fisch
trinken|zum Frühstück|A|nur einen Kaffee
trinken|nach dem Sport|A|viel Wasser
sprechen|im Ausland|A|jeden Tag Englisch
sprechen|gestern|A|lange mit dem Chef
treffen|am Bahnhof|A|einen alten Lehrer
treffen|im Zug|A|eine nette Familie aus Spanien
helfen|nach dem Unfall|A|einer alten Frau
helfen|am Samstag|A|den Nachbarn beim Umzug
lesen|im Zug|A|die Zeitung
lesen|vor dem Einschlafen|S|ein Buch über Afrika
schreiben|aus dem Urlaub|A|viele Postkarten
schreiben|nach der Reise|A|einen Bericht für die Zeitung
bleiben|letztes Wochenende|A|zu Hause
bleiben|nach dem Kurs|A|noch zwei Wochen in Hamburg
schlafen|in der ersten Nacht|A|sehr schlecht
schlafen|im Hotel|A|bis neun Uhr
anrufen|nach der Ankunft|A|sofort die Familie
anrufen|gestern Abend|A|einen Freund in Köln
beginnen|gestern|der Unterricht|erst um zehn Uhr
beginnen|im Juli|das Projekt|in Nigeria
singen|auf der Party|A|ein deutsches Lied
verlieren|auf der Reise|S|den Pass
verlieren|im Urlaub|A|die Fotokamera
einsteigen|in Bremen|A|in den falschen Zug
umsteigen|in Frankfurt|A|in einen anderen Zug
umziehen|vor drei Jahren|A|nach Berlin
vergessen|gestern|A|den Termin beim Zahnarzt
sitzen|im Flugzeug|A|am Fenster
denken|im Ausland|A|oft an die alten Freunde
denken|vor der Prüfung|A|nur an die Grammatik
bringen|zum Picknick|A|einen Kuchen
bringen|am Morgen|A|die Kinder in den Kindergarten
sagen|am Telefon|A|kein Wort
machen|nach der Schule|S|ein Praktikum im Krankenhaus
machen|am Sonntag|A|einen Ausflug in die Berge
arbeiten|letztes Jahr|A|drei Monate in Sydney
arbeiten|gestern|A|bis acht Uhr im Büro
wohnen|im Studium|A|in einem Studentenwohnheim
leben|früher|A|in einem kleinen Dorf
lernen|in Lissabon|A|ein bisschen Portugiesisch
lernen|vor der Prüfung|A|jeden Tag drei Stunden
kennenlernen|im Sprachkurs|A|viele nette Leute
spielen|am Abend|P|oft Karten
spielen|in der Freizeit|A|Volleyball
kaufen|am Bahnhof|A|zwei Fahrkarten
suchen|den ganzen Tag|A|ein billiges Hotel
besuchen|letztes Wochenende|A|die Großeltern
warten|am Flughafen|A|zwei Stunden auf den Anschluss
warten|gestern|A|sehr lange auf den Bus
kosten|vor zehn Jahren|das Ticket|nur zwanzig Euro
antworten|gestern|A|sofort auf die E-Mail
leiten|im Sudan|S|ein kleines Team
fragen|am Bahnhof|A|einen Polizisten nach dem Weg
kochen|am Freitag|A|zusammen mit den Nachbarn
feiern|im Dezember|A|Weihnachten in Australien
hören|in der Pause|A|Musik
reisen|nach dem Studium|A|durch ganz Europa
studieren|vor zwei Jahren|A|ein Semester in Groningen
übernachten|auf der Reise|A|bei netten Leuten
vermissen|im Ausland|A|das türkische Essen
verpassen|gestern Morgen|A|den Zug
beantragen|im Mai|S|ein Visum beim Konsulat
verdienen|im Ferienjob|A|nicht viel Geld
erzählen|nach der Reise|A|viele lustige Geschichten
abholen|am Dienstag|A|die Gäste vom Flughafen
regnen|im Urlaub|es|leider jeden Tag
kümmern|auf dem Bauernhof|A|{r} um die Tiere
freuen|zum Geburtstag|A|{r} über die Blumen
freuen|am Bahnhof|A|{r} über den schönen Empfang
aussehen|nach der Reise|A|sehr müde
aussehen|auf dem alten Foto|A|ganz anders
verabreden|am Wochenende|A|{r} oft mit Freunden
heiraten|vor fünf Jahren|Lena und Jonas|in Salzburg
öffnen|gestern|das Museum|erst um elf Uhr`.trim().split('\n').map((l) => {
  const [v, first, s, mid] = l.split('|');
  return { v: VERBS[v], first, subjs: SETS[s] ?? [s], mid };
});
const pidxOf = (s) => PERS[s] ?? 2;

function realize(rng, it) {
  const subj = rng.pick(it.subjs), i = pidxOf(subj);
  const mid = it.mid.replace('{r}', REFL[i]);
  const v = it.v, F = cap(it.first), tail = v.sep ? ` ${v.sep}` : '';
  return {
    v, i, subj, mid, first: F,
    pre: `${F} `, post: ` ${subj} ${mid}${tail}.`,
    prat: (form = v.prat[i]) => `${F} ${form} ${subj} ${mid}${tail}.`,
    perf: (aux = AUXF[v.aux][i]) => `${F} ${aux} ${subj} ${mid} ${v.pp}.`,
  };
}
/** n realized sentences with different verbs, optionally filtered. */
function drawSentences(rng, n, filter = () => true) {
  const out = [], seen = new Set();
  for (const it of rng.shuffle(BANK)) {
    if (seen.has(it.v.base) || !filter(it)) continue;
    seen.add(it.v.base); out.push(realize(rng, it));
    if (out.length === n) break;
  }
  return out;
}
const abc = (k) => `${String.fromCharCode(97 + k)}) `;

/** Typical wrong forms for verb v and person index i (never a correct form). */
function wrongForms(v, i) {
  const end = ['e', 'est', 'e', 'en', 'et', 'en'][i];
  const stem = v.base.replace(/e?n$/, '');
  const link = /(t|d|gn|ffn)$/.test(stem) ? 'e' : '';
  const plural = i >= 3;
  const list = [];
  if (v.type === 'u' || v.type === 'm') {
    list.push(stem + link + 't' + end);                       // kommte, denkte
    if (v.type === 'u' && v.inf !== 'werden') list.push(v.p + 't' + end); // kamte
    if (v.inf === 'bringen') list.push(plural ? 'brangen' : 'brang');
  } else if (v.type === 'r') {
    if (link) list.push(stem + 't' + end);                    // arbeitte
    list.push(v.prat[4]);                                     // er arbeitetet
  }
  list.push(plural ? v.prat[0] : v.prat[3]);                  // number mismatch
  list.push(v.pres[i]);                                       // Präsens
  return [...new Set(list)].filter((f) => f !== v.prat[i]);
}

// ---------------------------------------------------------------------------
// Stories: {infinitive:person index 1–6}. Every generated text blanks a random selection of the marked verbs.
const STORIES = [
  ['Reisebericht: Allein in Portugal', 'Letzten Sommer {fahren:1} ich zum ersten Mal allein weg. Ich {nehmen:1} den Nachtzug nach Paris und {fliegen:1} von dort nach Lissabon. Am Flughafen {warten:1} ich lange auf mein Gepäck, aber mein Koffer {kommen:3} nicht. Zum Glück {geben:3} es ein Büro mit netten Mitarbeitern. Eine Frau {schreiben:3} einen Bericht und {sagen:3}: „Morgen ist Ihr Koffer da.“ In der ersten Nacht {schlafen:1} ich ohne Schlafanzug und {finden:1} das sogar lustig. Am nächsten Tag {bringen:3} ein Taxifahrer den Koffer ins Hotel.'],
  ['Tagebuch: Mein erster Tag im Ausland', 'Liebes Tagebuch, heute {aufstehen:1} ich schon um fünf Uhr auf, denn mein Flug {gehen:3} um acht. Meine Eltern {bringen:6} mich zum Flughafen. Meine Mutter {sagen:3} nicht viel, aber ich {wissen:1}: Sie ist traurig. Im Flugzeug {sitzen:1} ich neben einer Studentin aus Graz. Wir {sprechen:4} die ganze Zeit über unsere Pläne. Am Abend {ankommen:1} ich im Studentenwohnheim an. Ich {kennen:1} dort niemanden, aber zwei Mädchen {kochen:6} gerade Nudeln und {fragen:6} mich: „Hast du Hunger?“ Wir {essen:4} zusammen und {hören:4} Musik.'],
  ['Biografie: Meine Urgroßmutter', 'Meine Urgroßmutter Ella {leben:3} in einem kleinen Dorf an der Nordsee. Ihre Eltern {haben:6} nicht viel Geld. Mit 14 Jahren {müssen:3} sie schon arbeiten. Sie {finden:3} eine Stelle in einer Bäckerei und {aufstehen:3} jeden Tag um vier Uhr auf. Mit 20 {kennenlernen:3} sie meinen Urgroßvater kennen. Zwei Jahre später {heiraten:6} die beiden. Sie {bekommen:6} vier Kinder und {umziehen:6} nach Bremen um. Dort {öffnen:3} Ella ihre eigene Bäckerei. Sie {leiten:3} das Geschäft bis zu ihrem 70. Geburtstag. Alle im Viertel {kennen:6} sie.'],
  ['Ein Semester in Finnland', 'Vor drei Jahren {studieren:1} ich ein Semester in Finnland. Ich {wohnen:1} in einem Apartment mit zwei Studenten aus Spanien. Vormittags {gehen:4} wir zur Universität, nachmittags {arbeiten:1} ich in einem Café. Am Anfang {verstehen:1} ich kein Wort Finnisch, aber alle {sprechen:6} sehr gut Englisch. Im Winter {sein:3} es fast den ganzen Tag dunkel. Das {finden:1} ich schwierig. Am Wochenende {treffen:4} wir oft Freunde und {spielen:4} Karten. Es {geben:3} viele schöne Abende. Am meisten {vermissen:1} ich die Sonne.'],
  ['Pech im Zug', 'Letzten Freitag {wollen:4} wir nach Salzburg fahren. Der Zug {haben:3} eine Stunde Verspätung. Deshalb {verpassen:4} wir in München den Anschluss. Wir {warten:4} zwei Stunden am Bahnhof und {trinken:4} schlechten Kaffee. Dann {kommen:3} endlich ein Zug und wir {einsteigen:4} schnell ein. Nach zehn Minuten {sehen:3} meine Freundin aus dem Fenster und {rufen:3}: „Das ist der falsche Zug!“ Der Schaffner {geben:3} uns eine neue Verbindung. Erst um Mitternacht {ankommen:4} wir in Salzburg an.'],
  ['Als Arzt in Nigeria', 'Doktor Peters {arbeiten:3} acht Monate für eine Organisation in Nigeria. Vor der Abreise {beantragen:3} er ein Visum und {bekommen:3} mehrere Impfungen. In dem kleinen Krankenhaus {leiten:3} er ein Team mit fünf Kollegen. Jeden Morgen {warten:6} schon viele Patienten vor der Tür. Es {geben:3} zu wenige Betten und manchmal {haben:6} sie kein Wasser. Trotzdem {finden:3} Doktor Peters die Arbeit sehr sinnvoll. Abends {sitzen:3} er mit den Kollegen vor dem Haus. Sie {essen:6} zusammen und {erzählen:6} von ihren Familien. Oft {denken:3} er an sein Zuhause.'],
  ['Ferienjob auf dem Weingut', 'Letzten Sommer {haben:4} wir kein Geld für Urlaub. Das {sein:3} schade! Mein Freund und ich {suchen:4} im Internet und {finden:4} einen Job auf einem Weingut in der Pfalz. Die Arbeit {beginnen:3} jeden Tag um sieben Uhr. Am Anfang {machen:4} wir viele Fehler, aber die Chefin {bleiben:3} immer freundlich. Mittags {kochen:3} ihr Mann für alle. Abends {gehen:4} wir müde ins Bett und {schlafen:4} wie Babys. Nach vier Wochen {fahren:4} wir mit 1200 Euro nach Hause.'],
  ['Pass weg!', 'Am letzten Tag in Marokko {verlieren:3} Tobias seinen Pass. Er {suchen:3} überall: im Hotel, am Strand und im Restaurant. Niemand {wissen:3} etwas. Dann {gehen:3} er zur Polizei. Der Polizist {sprechen:3} gut Deutsch und {helfen:3} ihm sofort. Danach {fahren:3} Tobias zum Konsulat. Dort {bekommen:3} er einen neuen Pass, aber er {müssen:3} 60 Euro bezahlen. Am Abend {anrufen:3} das Hotel an: „Ihr Pass ist unter dem Bett!“ Tobias {denken:3}: Das glaubt mir niemand.'],
  ['Unser Leben früher', 'Als ich klein {sein:1}, {wohnen:4} wir in einem Haus ohne Garten. Im Hof {spielen:6} immer viele Kinder. Meine Schwester und ich {kommen:4} erst nach Hause, wenn es dunkel {werden:3}. Handys {haben:3} damals niemand. Mein Vater {rufen:3} einfach aus dem Fenster und wir {hören:4} ihn sofort. Nach dem Essen {lesen:3} meine Mutter immer die Zeitung. Am Sonntag {besuchen:4} wir meine Tante. Sie {geben:3} uns immer Schokolade. Das {finden:4} wir natürlich super.'],
  ['Meine Weltreise', 'Nach dem Abitur {arbeiten:1} ich ein Jahr in einem Supermarkt, denn ich {wollen:1} eine Weltreise machen. Im September {fliegen:1} ich nach Indien. Ich {reisen:1} mit Bus und Zug durch das Land und {übernachten:1} meistens bei Familien. Die Leute {helfen:6} mir immer und {bringen:6} mir oft Tee und Obst. In Thailand {werden:1} ich leider krank und {bleiben:1} eine Woche im Bett. Danach {feiern:1} ich in Australien Weihnachten am Strand. Im Juni {kommen:1} ich wieder nach Hause. Meine Freunde {stehen:6} mit Blumen am Flughafen.'],
  ['Biografie: Der Koch Emil Brandt', 'Emil Brandt {werden:3} mit 18 Jahren Koch. Sein erster Chef {geben:3} ihm wenig Geld, aber Emil {lernen:3} sehr viel. Später {gehen:3} er nach Frankreich und {arbeiten:3} dort in einem berühmten Restaurant. Er {schreiben:3} alle Rezepte in ein kleines Buch. Nach zehn Jahren {kommen:3} er wieder nach Leipzig und {kaufen:3} ein altes Haus. Dort {beginnen:3} er mit seinem eigenen Restaurant. Bald {kennen:3} ihn die ganze Stadt. Seine Gäste {sagen:6} oft: „Bei Emil schmeckt es wie zu Hause.“'],
  ['Der Umzug', 'Vor zwei Jahren {umziehen:3} meine Familie von Ankara nach Köln um. Am ersten Schultag {stehen:1} ich allein vor der Klasse. Ich {verstehen:1} die Lehrerin nicht und {sagen:1} nichts. In der Pause {kommen:3} ein Mädchen zu mir und {fragen:3}: „Spielst du mit?“ Sie {sprechen:3} ganz langsam und {helfen:3} mir mit den Hausaufgaben. Nach drei Monaten {können:1} ich schon viel sagen. Meine Eltern {lernen:6} auch Deutsch und {finden:6} bald eine Arbeit. Im Sommer {haben:4} wir schon viele Freunde.'],
  ['Couchsurfing in Schottland', 'Im Mai {fahren:6} Mia und Ole nach Schottland. Sie {übernachten:6} bei Leuten, die im Internet einen Schlafplatz anbieten. In Glasgow {wohnen:6} sie bei einem Musiker. Er {abholen:3} sie am Bahnhof ab und {zeigen:3} ihnen die Stadt. Abends {singen:3} er alte Lieder und seine Freunde {trinken:6} Tee dazu. In Inverness {regnen:3} es jeden Tag. Mia und Ole {bleiben:6} im Haus, {lesen:6} und {kochen:6} für alle. Das Sofa {sein:3} viel zu klein, aber die Reise {kosten:3} nur 300 Euro.'],
  ['Ärger am Flughafen', 'Gestern {fliegen:3} meine Chefin nach New York. Aber der Tag {beginnen:3} nicht gut. Der Wecker {funktionieren:3} nicht und sie {aufstehen:3} viel zu spät auf. Sie {nehmen:3} ein Taxi, aber auf der Straße {stehen:6} viele Autos. Am Flughafen {suchen:3} sie ihren Pass. Er {sein:3} nicht in der Tasche! Sie {anrufen:3} ihren Mann an. Er {bringen:3} den Pass mit dem Motorrad. Sie {haben:3} nur noch fünf Minuten Zeit. „Schnell!“, {rufen:3} ein Mitarbeiter. Um neun Uhr {sitzen:3} sie endlich im Flugzeug.'],
];
VERBS.zeigen = mini('zeigen', 'zeigte', 'gezeigt', 'zeigt', 'gösterdi');
VERBS.funktionieren = mini('funktionieren', 'funktionierte', 'funktioniert', 'funktioniert', 'çalıştı (cihaz)');
function mini(inf, p, pp, p3, tr) {
  return { inf, base: inf, p, pp, type: 'r', tr, aux: 'haben', prat: sixForms(p), pres: regPres(inf) };
}

function story(rng) {
  const [title, text] = rng.pick(STORIES);
  const parts = text.split(/\{([^}]+)\}/);
  const idx = parts.map((_, k) => k).filter((k) => k % 2 === 1);
  const chosen = new Set(rng.sample(idx, Math.min(idx.length, rng.int(7, 9))));
  const segments = [], notes = [];
  const add = (s) => { if (typeof segments.at(-1) === 'string') segments[segments.length - 1] += s; else segments.push(s); };
  add(`${title}\n`);
  parts.forEach((s, k) => {
    if (k % 2 === 0) { if (s) add(s); return; }
    const [inf, p] = s.split(':'), v = VERBS[inf], i = p - 1;
    if (!chosen.has(k)) { add(v.prat[i]); return; }
    segments.push({ gap: true, answers: [v.prat[i]] });
    add(` (${inf})`);
    notes.push(why(v, i));
  });
  return { kind: 'gaps', instruction: 'Ergänzen Sie die Verben im Präteritum in der richtigen Form.', segments, explain: notes.join('<br>') };
}

const FORM_POOL = Object.values(VERBS).filter((v) => !v.sep && !['regnen', 'kosten', 'kümmern', 'freuen', 'verabreden', 'funktionieren'].includes(v.inf));
const PRON = ['ich', 'du', 'er', 'wir', 'ihr', 'sie (Pl.)'];

export default {
  id: 'praeteritum',
  unit: 'L24',
  title: 'Präteritum (kam, sagte, …)',
  short: 'Yazılı anlatımda geçmiş zaman: sagte (düzenli), kam (düzensiz), dachte (karma), war/hatte.',
  explanation: `
<p><b>Präteritum</b> geçmiş zamandır; anlamı çoğunlukla Perfekt ile aynıdır. En çok <b>yazılı anlatımda</b> (rapor, günlük, biyografi, hikâye) kullanılır.
Konuşurken genelde Perfekt tercih edilir; ama <i>sein, haben</i> ve modal fiiller konuşmada da Präteritum olur: <i>war, hatte, musste</i>. <i>es gab, ich fand, kam, sagte</i> de sık duyulur.</p>
<p><b>1. Çekim</b></p>
<table class="tbl"><tr><th></th><th>düzenli<br>sagen</th><th>kök -t/-d<br>arbeiten</th><th>düzensiz<br>kommen</th><th>düzensiz<br>finden</th><th>karma<br>denken</th></tr>
<tr><td>ich</td><td>sag<b>te</b></td><td>arbeit<b>ete</b></td><td>k<b>a</b>m</td><td>f<b>a</b>nd</td><td>d<b>achte</b></td></tr>
<tr><td>du</td><td>sag<b>test</b></td><td>arbeit<b>etest</b></td><td>kam<b>st</b></td><td>fand<b>est</b></td><td>dach<b>test</b></td></tr>
<tr><td>er/es/sie</td><td>sag<b>te</b></td><td>arbeit<b>ete</b></td><td>k<b>a</b>m</td><td>f<b>a</b>nd</td><td>d<b>achte</b></td></tr>
<tr><td>wir</td><td>sag<b>ten</b></td><td>arbeit<b>eten</b></td><td>kam<b>en</b></td><td>fand<b>en</b></td><td>dach<b>ten</b></td></tr>
<tr><td>ihr</td><td>sag<b>tet</b></td><td>arbeit<b>etet</b></td><td>kam<b>t</b></td><td>fand<b>et</b></td><td>dach<b>tet</b></td></tr>
<tr><td>sie/Sie</td><td>sag<b>ten</b></td><td>arbeit<b>eten</b></td><td>kam<b>en</b></td><td>fand<b>en</b></td><td>dach<b>ten</b></td></tr></table>
<p><b>Altın kural:</b> <u>ich ve er/es/sie her zaman aynıdır</u> (ich kam = er kam). Düzensiz fiilde bu iki kişide <b>ek yoktur</b>: <i>er kam</i>, <s>er kamt</s>, <s>er kamte</s>.</p>
<p><b>2. Ezberlenecek düzensiz fiiller</b> (Präteritum / Perfekt)</p>
<table class="tbl"><tr><th>Infinitiv</th><th>Präteritum</th><th>Perfekt</th></tr>
<tr><td>kommen</td><td><b>kam</b></td><td>ist gekommen</td></tr><tr><td>geben</td><td><b>gab</b></td><td>hat gegeben</td></tr>
<tr><td>finden</td><td><b>fand</b></td><td>hat gefunden</td></tr><tr><td>sehen</td><td><b>sah</b></td><td>hat gesehen</td></tr>
<tr><td>gehen</td><td><b>ging</b></td><td>ist gegangen</td></tr><tr><td>fahren</td><td><b>fuhr</b></td><td>ist gefahren</td></tr>
<tr><td>fliegen</td><td><b>flog</b></td><td>ist geflogen</td></tr><tr><td>stehen</td><td><b>stand</b></td><td>hat gestanden</td></tr>
<tr><td>nehmen</td><td><b>nahm</b></td><td>hat genommen</td></tr><tr><td>essen</td><td><b>aß</b></td><td>hat gegessen</td></tr>
<tr><td>sprechen</td><td><b>sprach</b></td><td>hat gesprochen</td></tr><tr><td>treffen</td><td><b>traf</b></td><td>hat getroffen</td></tr>
<tr><td>helfen</td><td><b>half</b></td><td>hat geholfen</td></tr><tr><td>schreiben</td><td><b>schrieb</b></td><td>hat geschrieben</td></tr>
<tr><td>bleiben</td><td><b>blieb</b></td><td>ist geblieben</td></tr><tr><td>schlafen</td><td><b>schlief</b></td><td>hat geschlafen</td></tr>
<tr><td>rufen</td><td><b>rief</b></td><td>hat gerufen</td></tr><tr><td>werden</td><td><b>wurde</b></td><td>ist geworden</td></tr></table>
<p><b>3. Karma fiiller:</b> kök değişir <u>ve</u> -te gelir: denken → <b>dachte</b>, bringen → <b>brachte</b>, kennen → <b>kannte</b>, wissen → <b>wusste</b>.</p>
<p><b>4. Özel fiiller:</b> sein → <b>war</b>, haben → <b>hatte</b>; können → <b>konnte</b>, müssen → <b>musste</b>, dürfen → <b>durfte</b> (Umlaut düşer!), wollen → <b>wollte</b>, sollen → <b>sollte</b>.</p>
<p class="ex">Letztes Jahr <u>arbeitete</u> ich drei Monate in Sydney.<br>Im Dorf <u>gab</u> es keinen Supermarkt.<br>Wir <u>fanden</u> schnell eine Unterkunft.<br>Ich <u>stand</u> jeden Tag um sechs Uhr <u>auf</u>. (ayrılan fiil: ön ek sonda)<br>Als ich nach Hause <u>kam</u>, <u>war</u> ich müde.<br>Damals <u>dachte</u> ich oft an mein Zuhause.</p>
<p><b>Tipik hatalar</b></p>
<ul>
<li>Düzensiz fiile -te eklemek: <s>kommte, gehte, findete</s> → <i>kam, ging, fand</i></li>
<li>er için Präsens gibi -t eklemek: <s>er sagtet, er gabt</s> → <i>er sagte, er gab</i></li>
<li>Kök -t/-d iken -e- unutmak: <s>arbeitte, wartte</s> → <i>arbeitete, wartete</i></li>
<li>Çoğul özneyle tekil form: <s>Meine Eltern kam</s> → <i>Meine Eltern kamen</i></li>
<li><i>es gab</i> hep tekildir: <i>Es <u>gab</u> viele Probleme.</i></li>
</ul>`,
  generators: [
    { id: 'story', label: 'Metin: toplu boşluk doldurma', weight: 4, make: story },
    {
      id: 'satz', label: 'Cümlelerde Präteritum', weight: 3,
      make(rng) {
        const xs = drawSentences(rng, 5);
        const segments = [];
        xs.forEach((x, k) => segments.push(`${k ? '\n' : ''}${abc(k)}${x.pre}`, { gap: true, answers: [x.v.prat[x.i]] }, ` (${x.v.inf})${x.post}`));
        // merge neighbouring strings
        const merged = segments.reduce((a, s) => { if (typeof s === 'string' && typeof a.at(-1) === 'string') a[a.length - 1] += s; else a.push(s); return a; }, []);
        return { kind: 'gaps', instruction: 'Ergänzen Sie die Verben im Präteritum.', segments: merged, explain: xs.map((x) => why(x.v, x.i)).join('<br>') };
      },
    },
    {
      id: 'formen', label: 'Çekim tablosu', weight: 2,
      make(rng) {
        if (rng.chance(0.45)) {
          const v = rng.pick(FORM_POOL.filter((x) => !x.noDu));
          const shown = new Set(rng.sample([0, 1, 2, 3, 4, 5], 2));
          if (shown.has(0) && shown.has(2)) { shown.delete(2); shown.add(3); }
          const segments = [`${v.inf}\n`];
          PRON.forEach((p, i) => {
            const nl = i < 5 ? '\n' : '';
            if (shown.has(i)) segments[segments.length - 1] += `${p} ${v.prat[i]}${nl}`;
            else { segments[segments.length - 1] += `${p} `; segments.push({ gap: true, answers: [v.prat[i]] }, nl); }
          });
          if (segments.at(-1) === '') segments.pop();
          const T = { r: 'düzenli: kök + -te, -test, -te, -ten, -tet, -ten', u: v.inf === 'werden' ? 'düzensiz: wurde-' : `düzensiz: gövde <b>${v.p}</b>; ich ve er eksiz, sonra -st, -en, -t, -en${/[td]$/.test(v.p) ? ' (gövde -d/-t ile bittiği için du -est, ihr -et)' : ''}`, m: `karma: kök değişir + -te → <b>${v.p}</b>`, x: `özel: <b>${v.p}</b>` }[v.type];
          return { kind: 'gaps', instruction: 'Ergänzen Sie die Präteritumformen.', segments, explain: `<i>${v.inf}</i> (${v.tr}) ${T}. ich ve er/es/sie aynıdır: ${v.prat.map((f, i) => `${PRON[i]} <b>${f}</b>`).join(', ')}.` };
        }
        const vs = rng.sample(FORM_POOL, 6), segments = [], notes = [];
        vs.forEach((v, k) => {
          const i = rng.pick(v.noDu ? [0, 2, 3, 5] : [0, 1, 2, 3, 3, 4, 5]);
          segments.push(`${k ? `${segments.pop() ?? ''}` : ''}${abc(k)}${v.inf}: ${PRON[i]} `, { gap: true, answers: [v.prat[i]] }, k < 5 ? '\n' : '');
          notes.push(why(v, i));
        });
        if (segments.at(-1) === '') segments.pop();
        return { kind: 'gaps', instruction: 'Ergänzen Sie die Verben im Präteritum.', segments, explain: notes.join('<br>') };
      },
    },
    {
      id: 'umformen', label: 'Perfekt ↔ Präteritum', weight: 2,
      make(rng) {
        const toPrat = rng.chance(0.6);
        const xs = drawSentences(rng, toPrat ? 4 : 3);
        const segments = [];
        const add = (s) => { if (typeof segments.at(-1) === 'string') segments[segments.length - 1] += s; else segments.push(s); };
        xs.forEach((x, k) => {
          if (k) add('\n');
          if (toPrat) {
            add(`${abc(k)}${x.perf()}\n→ ${x.pre}`); segments.push({ gap: true, answers: [x.v.prat[x.i]] }); add(x.post);
          } else {
            add(`${abc(k)}${x.prat()}\n→ ${x.pre}`); segments.push({ gap: true, answers: [AUXF[x.v.aux][x.i]] });
            add(` ${x.subj} ${x.mid} `); segments.push({ gap: true, answers: [x.v.pp] }); add('.');
          }
        });
        const explain = toPrat ? xs.map((x) => why(x.v, x.i)).join('<br>')
          : xs.map((x) => `<i>${x.v.inf}</i> (${x.v.tr}): Partizip II <b>${x.v.pp}</b>, yardımcı fiil <b>${x.v.aux}</b>${x.v.aux === 'sein' ? (['bleiben', 'sein', 'werden'].includes(x.v.inf) ? ' (her zaman sein ile)' : ' (yer/durum değişimi)') : ''} → ${AUXF[x.v.aux][x.i]} … ${x.v.pp}`).join('<br>');
        return { kind: 'gaps', instruction: toPrat ? 'Schreiben Sie die Sätze im Präteritum.' : 'Schreiben Sie die Sätze im Perfekt.', segments, explain };
      },
    },
    {
      id: 'mc', label: 'Doğru formu bul', weight: 3,
      make(rng) {
        const [x] = drawSentences(rng, 1);
        const right = x.v.prat[x.i], bad = wrongForms(x.v, x.i);
        if (rng.chance(0.55)) {
          const choices = rng.shuffle([right, ...rng.sample(bad, 3)]);
          return { kind: 'mc', instruction: 'Welche Präteritumform ist richtig? Kreuzen Sie an.', stem: `${x.pre}___ (${x.v.inf})${x.post}`, choices, answer: choices.indexOf(right), explain: `${why(x.v, x.i)}.` };
        }
        const past = bad.filter((f) => f !== x.v.pres[x.i]);
        const wrongAux = x.perf(AUXF[x.v.aux === 'sein' ? 'haben' : 'sein'][x.i]);
        const rightS = x.prat();
        const opts = [x.prat(past[0]), ...(x.v.sep ? [`${x.first} ${x.v.sep}${right} ${x.subj} ${x.mid}.`] : past[1] ? [x.prat(past[1])] : []), wrongAux];
        const choices = rng.shuffle([rightS, ...opts]);
        return {
          kind: 'mc', instruction: 'Welcher Satz ist richtig? Kreuzen Sie an.', choices, answer: choices.indexOf(rightS),
          explain: `${why(x.v, x.i)}.${x.v.sep ? ` Ana cümlede ön ek <b>${x.v.sep}</b> ayrılıp sona gider.` : ''} Perfekt'te yardımcı fiil <b>${x.v.aux}</b>: <i>${x.perf()}</i>`,
        };
      },
    },
    {
      id: 'infinitiv', label: 'Formu fiille eşleştir', weight: 1,
      make(rng) {
        const vs = rng.sample(FORM_POOL.filter((v) => v.type !== 'r' || rng.chance(0.25)), 5);
        const left = vs.map((v) => { const i = rng.pick([0, 2, 3, 5]); return `${PRON[i]} ${v.prat[i]}`; });
        let ord = rng.shuffle([0, 1, 2, 3, 4]);
        if (ord.every((o, k) => o === k)) ord = [1, 2, 3, 4, 0];
        return {
          kind: 'match', instruction: 'Welcher Infinitiv passt? Ordnen Sie zu.', left, right: ord.map((o) => vs[o].inf), pairs: vs.map((_, k) => ord.indexOf(k)),
          explain: vs.map((v) => `${v.inf} – <b>${v.p}</b> – ${v.aux === 'sein' ? 'ist' : 'hat'} ${v.pp} (${v.tr})`).join('<br>'),
        };
      },
    },
  ],
};
