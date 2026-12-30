// L22 — Konjunktionen bis / seit(dem) + Prozesse beschreiben (zuerst, dann, danach, anschließend, zum Schluss)
import { V, verb, regPres, conj, clause, sentence, cap } from '../lib/de.js';

const X = {};
const d = (o) => { X[o.key ?? o.inf] = verb(o); };
const weak = (inf, pp, extra = {}) => d({ inf, pp, aux: 'haben', ...extra });
weak('verkaufen', 'verkauft'); weak('nutzen', 'genutzt'); weak('brauchen', 'gebraucht'); weak('buchen', 'gebucht');
weak('teilen', 'geteilt'); weak('sparen', 'gespart'); weak('kochen', 'gekocht'); weak('jobben', 'gejobbt');
weak('warten', 'gewartet'); weak('dauern', 'gedauert'); weak('üben', 'geübt'); weak('rauchen', 'geraucht');
weak('fühlen', 'gefühlt'); weak('bestätigen', 'bestätigt'); weak('suchen', 'gesucht'); weak('wählen', 'gewählt');
weak('installieren', 'installiert'); weak('parken', 'geparkt'); weak('starten', 'gestartet');
weak('verriegeln', 'verriegelt', { pres: ['verriegle', 'verriegelst', 'verriegelt', 'verriegeln', 'verriegelt', 'verriegeln'] });
weak('bezahlen', 'bezahlt'); weak('legen', 'gelegt'); weak('stecken', 'gesteckt'); weak('zeigen', 'gezeigt');
weak('öffnen', 'geöffnet', { pres: ['öffne', 'öffnest', 'öffnet', 'öffnen', 'öffnet', 'öffnen'] });
weak('klicken', 'geklickt'); weak('machen', 'gemacht'); weak('besuchen', 'besucht');
weak('aufhören', 'aufgehört', { sep: 'auf' }); weak('ausdrucken', 'ausgedruckt', { sep: 'aus' });
weak('abholen', 'abgeholt', { sep: 'ab' }); weak('anmelden', 'angemeldet', { sep: 'an', pres: ['melde', 'meldest', 'meldet', 'melden', 'meldet', 'melden'] });
weak('einloggen', 'eingeloggt', { sep: 'ein' }); weak('ausloggen', 'ausgeloggt', { sep: 'aus' }); weak('auswählen', 'ausgewählt', { sep: 'aus' });
weak('anklicken', 'angeklickt', { sep: 'an' }); weak('ausfüllen', 'ausgefüllt', { sep: 'aus' });
weak('abschicken', 'abgeschickt', { sep: 'ab' }); weak('ausschalten', 'ausgeschaltet', { sep: 'aus', pres: ['schalte', 'schaltest', 'schaltet', 'schalten', 'schaltet', 'schalten'] });
weak('volltanken', 'vollgetankt', { sep: 'voll' });
const irr = (inf, pp, du, er, extra = {}) => {
  const base = extra.sep ? inf.slice(extra.sep.length) : inf;
  const p = regPres(base);
  d({ inf, pp, aux: 'haben', pres: [p[0], du, er, p[3], p[4], p[5]], ...extra });
};
irr('finden', 'gefunden', 'findest', 'findet'); irr('essen', 'gegessen', 'isst', 'isst'); irr('nehmen', 'genommen', 'nimmst', 'nimmt');
irr('geben', 'gegeben', 'gibst', 'gibt'); irr('stehen', 'gestanden', 'stehst', 'steht');
irr('abnehmen', 'abgenommen', 'nimmst', 'nimmt', { sep: 'ab' }); irr('eingeben', 'eingegeben', 'gibst', 'gibt', { sep: 'ein' });
irr('herunterladen', 'heruntergeladen', 'lädst', 'lädt', { sep: 'herunter' }); irr('anfangen', 'angefangen', 'fängst', 'fängt', { sep: 'an' });
irr('aufstehen', 'aufgestanden', 'stehst', 'steht', { sep: 'auf', aux: 'sein' }); irr('losfahren', 'losgefahren', 'fährst', 'fährt', { sep: 'los', aux: 'sein' });
irr('weiterfahren', 'weitergefahren', 'fährst', 'fährt', { sep: 'weiter', aux: 'sein' }); irr('einsteigen', 'eingestiegen', 'steigst', 'steigt', { sep: 'ein', aux: 'sein' });
irr('ziehen', 'gezogen', 'ziehst', 'zieht', { aux: 'sein' }); irr('unterschreiben', 'unterschrieben', 'unterschreibst', 'unterschreibt');
irr('abschließen', 'abgeschlossen', 'schließt', 'schließt', { sep: 'ab' }); irr('zurückbringen', 'zurückgebracht', 'bringst', 'bringt', { sep: 'zurück' });
irr('abgießen', 'abgegossen', 'gießt', 'gießt', { sep: 'ab' });
const vb = (k) => X[k] ?? V[k];

// Pronomen, die sich nach der Person richten (nur 1sg, 3sg, 1pl, 3pl kommen vor)
const PI = { '1sg': 0, '2sg': 1, '3sg': 2, '1pl': 3, '3pl': 5 };
const R = ['mich', 'dich', 'sich', 'uns', 'euch', 'sich'];
const RD = ['mir', 'dir', 'sich', 'uns', 'euch', 'sich'];
const POSS = (s) => (s.p === '1sg' ? 'mein' : s.p === '1pl' ? 'unser' : s.g === 'm' ? 'sein' : 'ihr');
const phrase = (mid, s) => mid.map((x) => x.replace('{r}', R[PI[s.p]]).replace('{rd}', RD[PI[s.p]]).replace('{P}', POSS(s)));

const SUBJ = [
  { de: 'ich', pron: 'ich', p: '1sg' }, { de: 'wir', pron: 'wir', p: '1pl' },
  { de: 'Paul', pron: 'er', p: '3sg', g: 'm' }, { de: 'Marie', pron: 'sie', p: '3sg', g: 'f' },
  { de: 'mein Bruder', pron: 'er', p: '3sg', g: 'm' }, { de: 'meine Schwester', pron: 'sie', p: '3sg', g: 'f' },
  { de: 'meine Eltern', pron: 'sie', p: '3pl', g: 'pl' },
];
const fix = (de, p = '3sg') => ({ de, pron: de, p, g: 'm' });
// [verb, mid, tense, infinitive after a modal]; o.ts / o.ms = fixed subject of the subordinate / main clause;
// o.no = 'pl' (not for wir / parents) or 'eltern' (not for parents)
const S = (w, t, m, o = {}) => ({ w, t, m, ...o });
const SEIT = [
  S('seit', ['wohnen', ['in der Stadt'], 'pres'], ['fahren', ['viel mehr Rad'], 'pres']),
  S('seit', ['verkaufen', ['das Auto'], 'perf'], ['nutzen', ['nur noch öffentliche Verkehrsmittel'], 'pres']),
  S('seit', ['sein', ['Mitglied bei einer Carsharing-Organisation'], 'pres'], ['brauchen', ['kein eigenes Auto mehr'], 'pres'], { no: 'pl' }),
  S('seit', ['aufhören', ['mit dem Rauchen'], 'perf'], ['fühlen', ['{r}', 'viel gesünder'], 'pres']),
  S('seit', ['haben', ['die neue App'], 'pres'], ['kaufen', ['keine Fahrkarten am Automaten mehr'], 'pres']),
  S('seit', ['haben', ['einen Hund'], 'pres'], ['gehen', ['viel öfter'], 'pres', 'spazieren']),
  S('seit', ['ziehen', ['aufs Land'], 'perf'], ['schlafen', ['viel besser'], 'pres']),
  S('seit', ['arbeiten', ['zu Hause'], 'pres'], ['stehen', ['nicht mehr im Stau'], 'pres']),
  S('seit', ['machen', ['regelmäßig', 'Sport'], 'pres'], ['sein', ['nicht mehr so müde'], 'pres']),
  S('seit', ['teilen', ['{rd}', 'ein Auto mit den Nachbarn'], 'pres'], ['bezahlen', ['viel weniger für Benzin'], 'pres']),
  S('seit', ['lernen', ['Deutsch'], 'pres'], ['verstehen', ['deutsche Lieder viel besser'], 'pres']),
  S('seit', ['haben', ['Kinder'], 'pres'], ['haben', ['kaum noch Zeit für Hobbys'], 'pres'], { no: 'eltern' }),
  S('seit', ['essen', ['kein Fleisch mehr'], 'pres'], ['kochen', ['viel mehr Gemüse'], 'pres']),
  S('seit', ['fahren', ['mit dem Rad zur Arbeit'], 'pres'], ['abnehmen', ['schon drei Kilo'], 'perf'], { no: 'pl' }),
  S('seit', ['studieren', ['in Wien'], 'pres'], ['wohnen', ['nicht mehr bei den Eltern'], 'pres'], { no: 'eltern' }),
  S('seit', ['haben', ['den Führerschein'], 'pres'], ['fahren', ['fast nie mehr mit dem Bus'], 'pres'], { no: 'pl' }),
  S('seit', ['bestehen', ['die Prüfung'], 'perf'], ['sein', ['viel entspannter'], 'pres'], { no: 'eltern' }),
  S('seit', ['machen', ['eine Ausbildung'], 'pres'], ['aufstehen', ['viel früher'], 'pres'], { no: 'pl' }),
  S('seit', ['wohnen', ['außerhalb'], 'pres'], ['müssen', ['viel länger'], 'pres', 'fahren']),
  S('seit', ['kennenlernen', ['die neuen Nachbarn'], 'perf'], ['sein', ['nicht mehr so oft allein'], 'pres']),
  S('seit', ['installieren', ['die neue App'], 'perf'], ['finden', ['viel schneller einen Parkplatz'], 'pres']),
  S('seit', ['fahren', [], 'pres'], ['kommen', ['viel schneller ins Zentrum'], 'pres'], { ts: fix('die neue U-Bahn') }),
];
const BIS = [
  S('bis', ['kommen', [], 'pres'], ['müssen', ['noch zehn Minuten'], 'pres', 'warten'], { ts: fix('der nächste Bus') }),
  S('bis', ['aufhören', [], 'pres'], ['bleiben', ['zu Hause'], 'pres'], { ts: fix('der Regen') }),
  S('bis', ['sein', ['mit dem Studium fertig'], 'pres'], ['wohnen', ['noch bei den Eltern'], 'pres'], { no: 'pl' }),
  S('bis', ['bekommen', ['den Führerschein'], 'pres'], ['fahren', ['noch mit dem Bus'], 'pres'], { no: 'pl' }),
  S('bis', ['können', ['{rd}', 'ein eigenes Auto'], 'pres', 'kaufen'], ['müssen', ['noch viel Geld'], 'pres', 'sparen']),
  S('bis', ['haben', ['Zeit'], 'pres'], ['warten', ['im Wartezimmer'], 'pres'], { ts: fix('der Arzt') }),
  S('bis', ['sein', ['wieder', 'repariert'], 'pres'], ['nehmen', ['die U-Bahn'], 'pres'], { ts: fix('das Auto') }),
  S('bis', ['ausdrucken', ['alle Verträge'], 'perf'], ['bleiben', ['im Büro'], 'pres'], { no: 'eltern' }),
  S('bis', ['finden', ['hier einen Parkplatz'], 'pres'], ['dauern', ['oft zwanzig Minuten'], 'pres'], { ms: fix('es') }),
  S('bis', ['sein', ['mit der Ausbildung fertig'], 'pres'], ['dauern', ['noch zwei Jahre'], 'pres'], { ms: fix('es'), no: 'pl' }),
  S('bis', ['ankommen', ['am Ziel'], 'pres'], ['dauern', ['höchstens eine Stunde'], 'pres'], { ms: fix('es') }),
  S('bis', ['finden', ['eine feste Stelle'], 'pres'], ['jobben', ['in einem Café'], 'pres'], { no: 'pl' }),
  S('bis', ['anfangen', [], 'pres'], ['warten', ['vor dem Kursraum'], 'pres'], { ts: fix('der Deutschkurs') }),
  S('bis', ['bestehen', ['die Prüfung'], 'pres'], ['müssen', ['noch viel'], 'pres', 'lernen'], { no: 'eltern' }),
  S('bis', ['umziehen', ['nach Köln'], 'perf'], ['wohnen', ['auf dem Land'], 'perf']),
  S('bis', ['werden', ['Mitglied bei einer Carsharing-Organisation'], 'perf'], ['haben', ['ein eigenes Auto'], 'prat'], { no: 'pl' }),
  S('bis', ['werden', ['krank'], 'perf'], ['rauchen', ['jeden Tag'], 'perf'], { no: 'pl' }),
  S('bis', ['bekommen', ['die neue Stelle'], 'perf'], ['haben', ['viel Freizeit'], 'prat'], { no: 'pl' }),
  S('bis', ['finden', ['einen neuen Job'], 'perf'], ['sein', ['sechs Monate arbeitslos'], 'prat'], { no: 'pl' }),
  S('bis', ['herunterladen', ['die App'], 'perf'], ['kaufen', ['die Fahrkarten immer am Automaten'], 'perf']),
  S('bis', ['kommen', ['endlich'], 'perf'], ['warten', ['fast eine Stunde'], 'perf'], { ts: fix('der Zug') }),
  S('bis', ['finden', ['den richtigen Weg'], 'perf'], ['dauern', ['ziemlich lange'], 'perf'], { ms: fix('es') }),
  S('bis', ['finden', ['das richtige Passwort'], 'perf'], ['können', ['{r}', 'nicht'], 'prat', 'einloggen']),
];

/** Build one scenario with a random subject. */
function build(rng, s) {
  const pool = SUBJ.filter((x) => (s.no === 'pl' ? !/pl/.test(x.p) : s.no === 'eltern' ? x.p !== '3pl' : true));
  const sub = rng.pick(pool);
  const word = s.w === 'bis' ? 'bis' : rng.pick(['seit', 'seitdem', 'seitdem']);
  const vp = ([v, mid, , inf], who) => ({ verb: vb(v), mid: phrase(mid, who), inf });
  const tS = s.ts ?? sub, mS = s.ms ?? sub;
  const tc = conj(vp(s.t, tS), tS.p, s.t[2]);
  const mc = conj(vp(s.m, mS), mS.p, s.m[2]);
  const same = !s.ts && !s.ms;
  const ns1 = clause.sub(word, tS.de, tc);            // subordinate clause first: noun here, pronoun in the main clause
  const ns2 = clause.sub(word, same ? tS.pron : tS.de, tc);
  const mainInv = clause.invertedNoFirst(same ? mS.pron : mS.de, mc);
  const main = clause.main(mS.de, mc);
  return { s, sub, word, tS, mS, tc, mc, same, ns1, ns2, main, mainInv, nsFirst: [...ns1, ',', ...mainInv], hsFirst: [...main, ',', ...ns2] };
}
const join = (t) => sentence(t).replace(/ ,/g, ',');
const strip = (a) => a.filter((t) => t !== ',');
const ALL = [...SEIT, ...BIS];
const pickS = (rng) => rng.pick(rng.chance(0.5) ? SEIT : BIS);

function why(b) {
  if (b.s.w === 'seit') {
    return b.s.t[2] === 'perf'
      ? `<i>${b.tc.nsVerb}</i>: olay geçmişte oldu, sonucu hâlâ sürüyor („…‑dığından beri“, Seit wann?) → <b>seit / seitdem</b>.`
      : `<i>${[...b.tc.mid, b.tc.nsVerb].join(' ')}</i>: geçmişte başladı, şimdi de devam ediyor („…‑dığından beri“, Seit wann?) → <b>seit / seitdem</b>.`;
  }
  return `Ana cümledeki durum (<i>${[b.mc.v2, ...b.mc.mid, b.mc.end].filter(Boolean).join(' ')}</i>) yan cümledeki ana kadar sürüyor („…‑ene kadar“, Bis wann?) → <b>bis</b>.`;
}

const TENSE_DE = { pres: 'Präsens', perf: 'Perfekt', prat: 'Präteritum' };

// ── Präpositionen seit + Dativ / bis ──
const EVENTS = [ // dat, nom, sinnvolle Fortsetzungen
  ['dem Umzug', 'der Umzug', ['habe ich ein eigenes Zimmer', 'brauche ich kein Auto mehr', 'fahre ich mit dem Rad zur Arbeit', 'kenne ich viele neue Leute']],
  ['der Prüfung', 'die Prüfung', ['schlafe ich wieder gut', 'habe ich mehr Zeit für meine Freunde', 'bin ich viel entspannter']],
  ['dem Unfall', 'der Unfall', ['fahre ich nicht mehr Auto', 'nehme ich lieber den Bus', 'habe ich oft Kopfschmerzen']],
  ['dem Urlaub', 'der Urlaub', ['geht es mir viel besser', 'habe ich wieder mehr Energie', 'bin ich viel entspannter']],
  ['der Hochzeit', 'die Hochzeit', ['wohnen wir zusammen', 'haben wir ein gemeinsames Konto', 'heißt meine Schwester Keller']],
  ['dem Deutschkurs', 'der Deutschkurs', ['spreche ich viel besser Deutsch', 'verstehe ich deutsche Filme', 'habe ich keine Angst vor Fehlern mehr']],
  ['der Operation', 'die Operation', ['geht es mir viel besser', 'habe ich keine Schmerzen mehr', 'darf ich keinen Sport machen']],
  ['dem Studium', 'das Studium', ['arbeite ich in Berlin', 'verdiene ich mein eigenes Geld', 'habe ich eine feste Stelle']],
];
const SPANS = [ // nominative cue, dative
  ['ein Jahr', 'einem Jahr'], ['ein Monat', 'einem Monat'], ['eine Woche', 'einer Woche'], ['zwei Jahre', 'zwei Jahren'], ['drei Monate', 'drei Monaten'],
  ['vier Tage', 'vier Tagen'], ['ein halbes Jahr', 'einem halben Jahr'], ['zehn Jahre', 'zehn Jahren'], ['sechs Wochen', 'sechs Wochen'],
  ['der letzte Sommer', 'dem letzten Sommer'], ['das letzte Semester', 'dem letzten Semester'], ['der erste Mai', 'dem ersten Mai'],
];
const SPAN_FRAMES = [['Ich lerne seit ', ' Deutsch.'], ['Wir wohnen seit ', ' in Köln.'], ['Paul arbeitet seit ', ' bei dieser Firma.'], ['Marie hat seit ', ' ein eigenes Auto.'],
  ['Meine Eltern leben seit ', ' auf dem Land.'], ['Ich bin seit ', ' Mitglied im Sportverein.'], ['Mein Bruder macht seit ', ' eine Ausbildung.'], ['Wir nutzen seit ', ' Carsharing.']];
const ONLYWORD = [
  ...['drei Jahren', 'einem Monat', 'zwei Wochen', 'einem halben Jahr'].flatMap((t) => [
    [`Ich wohne ___ ${t} in Istanbul.`, 'seit', t], [`Marie lernt ___ ${t} Deutsch.`, 'seit', t], [`Wir haben ___ ${t} kein eigenes Auto mehr.`, 'seit', t],
  ]),
  ...['nächsten Freitag', 'morgen Abend', '18 Uhr', 'Ende Juni'].flatMap((t) => [
    [`Sie müssen das Formular ___ ${t} abschicken.`, 'bis', t], [`Bitte bringen Sie das Fahrzeug ___ ${t} zurück.`, 'bis', t], [`Kannst du mir das Buch ___ ${t} leihen?`, 'bis', t],
  ]),
];

// ── Prozesse ── steps: [verb, mid]; '{r}' = Reflexivpronomen
const PROC = [
  { t: 'Carsharing', q: 'Ich möchte ein Auto mieten.', s: [['anmelden', ['{r}', 'online']], ['abholen', ['die Chipkarte in der Filiale']], ['öffnen', ['die Autotür mit der Chipkarte']], ['losfahren', []], ['zurückbringen', ['das Auto']], ['abschließen', ['das Auto']]] },
  { t: 'Ein Auto mit der App mieten', q: 'Ich möchte ein Auto mit der App mieten.', s: [['suchen', ['in der App ein freies Auto']], ['öffnen', ['die Tür mit dem QR-Code']], ['einsteigen', ['ins Auto']], ['starten', ['den Motor']], ['fahren', ['zum Ziel']], ['parken', ['das Auto']], ['verriegeln', ['das Auto über die App']]] },
  { t: 'Ein Handy-Ticket buchen', q: 'Ich möchte ein Handy-Ticket buchen.', s: [['öffnen', ['die Webseite der Bahn']], ['suchen', ['eine passende Verbindung']], ['anklicken', ['die Verbindung']], ['bestätigen', ['die Buchung']], ['herunterladen', ['das Ticket']], ['zeigen', ['das Ticket im Zug']]] },
  { t: 'Ein Fahrrad mieten', q: 'Ich möchte ein Fahrrad mieten.', s: [['herunterladen', ['die App']], ['anmelden', ['{r}', 'als Kunde']], ['suchen', ['ein freies Rad in der Nähe']], ['öffnen', ['das Schloss mit der App']], ['fahren', ['zum Ziel']], ['abschließen', ['das Rad']]] },
  { t: 'Einen Kurs buchen', q: 'Ich möchte online einen Deutschkurs buchen.', s: [['gehen', ['auf die Homepage der Schule']], ['auswählen', ['einen Kurs']], ['anklicken', ['den Kurs']], ['ausfüllen', ['das Formular']], ['abschicken', ['das Formular']], ['warten', ['auf eine Antwort']]] },
  { t: 'Am Fahrkartenautomaten', q: 'Ich möchte am Automaten eine Fahrkarte kaufen.', s: [['wählen', ['die Sprache']], ['eingeben', ['das Ziel']], ['stecken', ['das Geld in den Automaten']], ['nehmen', ['die Fahrkarte']], ['einsteigen', ['in den Zug']]] },
  { t: 'Eine E-Mail schreiben', q: 'Ich möchte am Computer eine E-Mail schreiben.', s: [['öffnen', ['die Webseite']], ['einloggen', ['{r}', 'mit dem Passwort']], ['schreiben', ['die E-Mail']], ['abschicken', ['die E-Mail']], ['ausloggen', ['{r}']]] },
  { t: 'Nudeln kochen', q: 'Ich möchte Nudeln kochen.', s: [['machen', ['das Wasser heiß']], ['geben', ['die Nudeln ins Wasser']], ['warten', ['zehn Minuten']], ['abgießen', ['das Wasser']], ['essen', ['die Nudeln mit Tomatensoße']]] },
  { t: 'Den Führerschein machen', q: 'Ich möchte den Führerschein machen.', s: [['anmelden', ['{r}', 'in einer Fahrschule']], ['besuchen', ['den Theorieunterricht']], ['bestehen', ['die Theorieprüfung']], ['bestehen', ['die praktische Prüfung']], ['abholen', ['den Führerschein']]] },
  { t: 'An der Tankstelle', q: 'Ich möchte tanken.', s: [['fahren', ['an die Tankstelle']], ['ausschalten', ['den Motor']], ['öffnen', ['den Tank']], ['volltanken', ['das Auto']], ['bezahlen', ['an der Kasse']], ['weiterfahren', []]] },
  { t: 'Einen Vertrag schicken', q: 'Ich möchte einen Vertrag mit der Post schicken.', s: [['öffnen', ['die Datei auf dem Computer']], ['ausdrucken', ['den Vertrag']], ['unterschreiben', ['den Vertrag']], ['stecken', ['den Vertrag in einen Umschlag']], ['bringen', ['den Brief zur Post']]] },
];
X.bringen = verb({ inf: 'bringen', pp: 'gebracht', aux: 'haben' });
const WHO = [{ de: 'du', p: '2sg', help: 'Kannst du mir das erklären?', ok: 'Na klar!' }, { de: 'Sie', p: '3pl', help: 'Können Sie mir das erklären?', ok: 'Gern!' }, { de: 'man', p: '3sg', help: 'Wie geht das?', ok: 'Das ist ganz einfach.' }];
const MIDCONN = ['dann', 'danach', 'anschließend'];
const LAST = ['zum Schluss', 'zuletzt', 'am Ende'];
const stepClause = (st, who, modal) => {
  const mid = st[1].map((x) => x.replace('{r}', R[PI[who.p]]));
  const c = modal ? conj({ verb: V.müssen, mid, inf: st[0] }, who.p, 'pres') : conj({ verb: vb(st[0]), mid }, who.p, 'pres');
  return clause.invertedNoFirst(who.de, c);
};
const infPhrase = (st) => [...st[1].map((x) => x.replace('{r}', 'sich')), st[0]].join(' ');
/** n steps in the right order: the first and last step always stay. */
const pickSteps = (rng, p, n) => {
  const inner = p.s.map((_, i) => i).slice(1, -1);
  const keep = rng.sample(inner, n - 2).sort((a, b) => a - b);
  return [p.s[0], ...keep.map((i) => p.s[i]), p.s[p.s.length - 1]];
};

export default {
  id: 'bis-seitdem',
  unit: 'L22',
  title: 'bis / seit(dem) (zaman bağlaçları)',
  short: 'seit(dem) = …‑dığından beri, bis = …‑ene kadar. Fiil sona gider. + Zuerst, dann, danach, anschließend, zum Schluss.',
  explanation: `
<p><b>seit</b> ve <b>seitdem</b> bağlaç olarak aynı anlama gelir. İkisi de <b>bis</b> gibi yan cümle (Nebensatz) kurar.</p>
<table class="tbl"><tr><th></th><th>Anlam</th><th>Soru</th><th>Mantık</th></tr>
<tr><td><b>seit / seitdem</b></td><td>…‑dığından beri</td><td>Seit wann? / Wie lange (schon)?</td><td>geçmişte başladı → şimdi de sürüyor</td></tr>
<tr><td><b>bis</b></td><td>…‑ene kadar</td><td>Bis wann?</td><td>o ana kadar sürüyor → sonra bitiyor</td></tr></table>
<p><b>Kelime sırası:</b> Yan cümlede çekimli fiil <b>en sonda</b>. Yan cümle önce gelirse ana cümle <b>fiille</b> başlar.</p>
<table class="tbl"><tr><th>Nebensatz</th><th>Hauptsatz</th></tr>
<tr><td>Seitdem ich in Istanbul <u>studiere</u>,</td><td><u>wohne</u> ich in einer WG.</td></tr>
<tr><td>Bis der Bus <u>kommt</u>,</td><td><u>muss</u> ich noch zehn Minuten warten.</td></tr>
<tr><th>Hauptsatz</th><th>Nebensatz</th></tr>
<tr><td>Ich wohne in einer WG,</td><td>seitdem ich in Istanbul <u>studiere</u>.</td></tr>
<tr><td>Ich muss noch zehn Minuten warten,</td><td>bis der Bus <u>kommt</u>.</td></tr></table>
<p><b>Zaman:</b></p>
<table class="tbl"><tr><th></th><th>Nebensatz</th><th>Hauptsatz</th></tr>
<tr><td><b>seit(dem)</b>, hâlâ süren durum</td><td>Präsens: <i>Seitdem ich hier wohne, …</i></td><td>genelde Präsens: <i>… fahre ich Rad.</i></td></tr>
<tr><td><b>seit(dem)</b>, bir kez olmuş olay</td><td>Perfekt: <i>Seit ich das Auto verkauft habe, …</i></td><td>genelde Präsens: <i>… fahre ich Rad.</i></td></tr>
<tr><td><b>bis</b>, şimdi / gelecek</td><td>Präsens: <i>bis ich eine Stelle finde</i></td><td>Präsens: <i>Ich jobbe im Café, …</i></td></tr>
<tr><td><b>bis</b>, geçmiş</td><td>Perfekt: <i>bis ich umgezogen bin</i></td><td>Perfekt / Präteritum: <i>Ich hatte ein Auto, …</i></td></tr></table>
<p>Türkçede "oturuyorum" dediğimiz gibi Almancada da <b>Präsens</b> kullanılır: <i>Ich wohne seit vier Jahren in Istanbul.</i> (<s>habe gewohnt</s>). Şimdiye kadarki sonuç ise Perfekt olur: <i>Seitdem ich Rad fahre, habe ich drei Kilo abgenommen.</i></p>
<p><b>Bağlaç mı, edat mı?</b> Arkasından cümle geliyorsa bağlaç, isim geliyorsa edattır:</p>
<table class="tbl"><tr><th></th><th>+ isim (Präposition)</th><th>+ cümle (Konjunktion)</th></tr>
<tr><td>seit</td><td><b>seit + Dativ</b>: seit einem Jahr, seit dem Umzug, seit vier Jahren</td><td>seit ich hier wohne</td></tr>
<tr><td>seitdem</td><td>olmaz (<s>seitdem einem Jahr</s>)</td><td>seitdem ich hier wohne</td></tr>
<tr><td>bis</td><td>bis Freitag, bis 18 Uhr, bis nächsten Montag (Akk.), <b>bis zu + Dativ</b>: bis zum Wochenende</td><td>bis ich fertig bin</td></tr></table>
<p><b>Bir süreci anlatmak:</b> <b>Zuerst</b> → <b>Dann</b> → <b>Danach</b> → <b>Anschließend</b> → <b>Zum Schluss</b> (= Zuletzt / Am Ende). Bu kelimeler 1. pozisyondadır, hemen arkasından <b>fiil</b> gelir:</p>
<p class="ex">Zuerst <u>muss</u> man sich online anmelden. Dann <u>sucht</u> man ein Auto. Zum Schluss <u>parkt</u> man das Auto.</p>
<p><b>Sık hatalar:</b></p>
<ul>
<li><s>Seitdem ich wohne in Köln, …</s> → Seitdem ich in Köln <b>wohne</b>, …</li>
<li><s>…, ich fahre Rad.</s> (yan cümleden sonra) → …, <b>fahre ich</b> Rad.</li>
<li><s>Dann man klickt …</s> → Dann <b>klickt man</b> …</li>
<li><s>Zum Schluß</s> eski yazımdır → <b>Zum Schluss</b>.</li>
</ul>`,
  generators: [
    {
      id: 'mc', label: 'Seçmeli: bağlaç ve kelime sırası', weight: 3,
      make(rng) {
        const nsFirst = rng.chance(0.5);
        if (rng.chance(0.5)) {
          const b = build(rng, pickS(rng));
          const w = b.s.w === 'bis' ? 'bis' : b.word;
          const t = (nsFirst ? b.nsFirst : b.hsFirst).slice();
          t[t.indexOf(b.word)] = '___';
          const choices = [b.word === 'seit' ? 'seit' : 'seitdem', 'bis', 'wann'];
          return { kind: 'mc', instruction: 'Was passt? Kreuzen Sie an.', stem: join(t), choices, answer: choices.indexOf(w), explain: `${why(b)} <i>wann</i> yalnızca soru kelimesidir.` };
        }
        const b = build(rng, rng.pick(ALL.filter((s) => s.t[1].length)));
        const right = join(nsFirst ? b.nsFirst : b.hsFirst);
        const sub = nsFirst ? b.ns1 : b.ns2;
        const fin = b.tc.v2;                                     // finite verb without prefix
        const v2 = clause.main(sub[1], b.tc);                    // main-clause order inside the subordinate clause
        const v2Sub = [b.word, ...v2];
        const wrong = nsFirst
          ? [[...v2Sub, ',', ...b.mainInv], [...sub, ',', ...clause.main(b.same ? b.mS.pron : b.mS.de, b.mc)], [...v2Sub, ',', ...clause.main(b.same ? b.mS.pron : b.mS.de, b.mc)]]
          : [[...b.main, ',', ...v2Sub], [...b.main, ',', b.word, ...clause.invertedNoFirst(sub[1], b.tc)], [b.mS.de, ...b.mc.mid, ...b.mc.nsVerb.split(' '), ',', ...sub]];
        const choices = rng.shuffle([right, ...wrong.map(join)]);
        return {
          kind: 'mc', instruction: 'Welcher Satz ist richtig?', choices, answer: choices.indexOf(right),
          explain: `<b>${b.word}</b> yan cümle kurar: çekimli fiil (<i>${b.tc.nsVerb.split(' ').pop()}</i>) en sona gider, <i>${fin}</i> özneden hemen sonra gelmez. ${nsFirst ? `Yan cümle önde olduğu için ana cümle fiille başlar: <i>…, ${b.mainInv.slice(0, 2).join(' ')} …</i>` : `Ana cümle önde: fiil normal yerinde, 2. pozisyonda (<i>${b.main.slice(0, 2).join(' ')} …</i>).`}`,
        };
      },
    },
    {
      id: 'gap', label: 'Boşluk: bis / seit(dem)', weight: 3,
      make(rng) {
        const nBis = rng.int(2, 3);
        const items = rng.shuffle([...rng.sample(BIS, nBis), ...rng.sample(SEIT, 5 - nBis)]).map((s) => build(rng, s));
        const segments = [];
        items.forEach((b, i) => {
          const nsFirst = rng.chance(0.5);
          const w = b.s.w === 'bis' ? ['bis'] : ['seitdem', 'seit'];
          const a = nsFirst ? w.map(cap) : w;
          const before = nsFirst ? '' : `${join(b.main).slice(0, -1)}, `;
          const rest = nsFirst ? [...b.ns1.slice(1), ',', ...b.mainInv] : b.ns2.slice(1);
          segments.push(`${'abcde'[i]}) ${before}`, { gap: true, answers: a }, ` ${rest.join(' ').replace(/ ,/g, ',')}.${i < 4 ? '\n' : ''}`);
        });
        return { kind: 'gaps', instruction: 'Ergänzen Sie bis oder seit(dem).', segments, explain: items.map((b, i) => `${'abcde'[i]}) ${why(b)}`).join('<br>') };
      },
    },
    {
      id: 'order', label: 'İki cümleyi birleştir', weight: 3,
      make(rng) {
        const b = build(rng, pickS(rng));
        const nsFirst = rng.chance(0.55);
        const right = nsFirst ? b.nsFirst : b.hsFirst;
        const accept = [strip(right)];
        // noun subject + reflexive pronoun: "seitdem Marie sich …" and "seitdem sich Marie …" are both correct
        if (nsFirst && b.tS.g && right[2] === 'sich') accept.push(strip([right[0], right[2], right[1], ...right.slice(3)]));
        const one = join(clause.main(b.tS.de, b.tc)), two = join(clause.main(b.same ? b.mS.pron : b.mS.de, b.mc));
        return {
          kind: 'order', instruction: `Verbinden Sie die Sätze mit „${b.word}“. Beginnen Sie mit „${cap(right[0])}“.`,
          stem: `${one} + ${two}`, tokens: strip(right), accept, answerText: join(right),
          explain: `${why(b)} Yan cümlede fiil sonda: <i>… ${b.tc.nsVerb}</i>. ${nsFirst ? `Virgülden sonra ana cümle fiille başlar: <i>${b.mainInv.slice(0, 2).join(' ')} …</i>` : 'Ana cümle başta olduğu için özne + fiil sırası değişmez.'}`,
        };
      },
    },
    {
      id: 'verb', label: 'Fiili doğru biçim ve zamanda yaz', weight: 2,
      make(rng) {
        const items = rng.shuffle([rng.pick(SEIT), rng.pick(BIS)]).map((s) => build(rng, s));
        const segments = [], ex = [];
        items.forEach((b, i) => {
          const [tv, , tt, ti] = b.s.t, [mv, , mt, mi] = b.s.m;
          const pre = [cap(b.word), b.tS.de, ...b.tc.mid, ti].filter(Boolean).join(' ');
          const gapT = ti ? b.tc.v2 : b.tc.nsVerb;
          const mainRest = [b.mainInv[1], ...b.mc.mid, b.mc.end].filter(Boolean).join(' ');
          segments.push(`${'ab'[i]}) ${pre} `, { gap: true, answers: [gapT] }, ` (${tv}, ${TENSE_DE[tt]}), `, { gap: true, answers: [b.mc.v2] }, ` (${mv}, ${TENSE_DE[mt]}) ${mainRest}.${i ? '' : '\n'}`);
          ex.push(`${'ab'[i]}) <b>${gapT}</b>: ${tt === 'perf' ? `Perfekt; yan cümlede önce Partizip, en sonda yardımcı fiil (${vb(tv).aux})` : 'Präsens; çekimli fiil en sonda'}. <b>${b.mc.v2}</b>: ana cümle ${mt === 'perf' ? `Perfekt'in yardımcı fiiliyle (${vb(mv).aux}) başlar, Partizip sonda` : `${TENSE_DE[mt]} fiille başlar${mi ? ', mastar sonda' : vb(mv).sep ? `, ön ek (<i>${vb(mv).sep}</i>) sonda` : ''}`}. ${b.s.w === 'seit' ? 'seit(dem): durum bugün hâlâ geçerli.' : mt === 'pres' ? 'bis: şimdi / gelecek.' : 'bis: geçmişte biten bir dönem.'}`);
        });
        return { kind: 'gaps', instruction: 'Ergänzen Sie die Verben in der richtigen Form.', hint: 'Perfekt yan cümlede iki kelimedir: <i>… gemacht habe</i>. Ana cümlede sadece eksik parça yazılır.', segments, explain: ex.join('<br>') };
      },
    },
    {
      id: 'prep', label: 'Edat: seit + Dativ / bis', weight: 2,
      make(rng) {
        const k = rng.next();
        if (k < 0.25) {
          const [dat, nom, rests] = rng.pick(EVENTS), rest = rng.pick(rests);
          const right = `Seit ${dat}`;
          const choices = rng.shuffle([right, `Seit ${nom}`, `Seitdem ${dat}`, `Seitdem ${nom}`]);
          return { kind: 'mc', instruction: 'Was ist richtig? Kreuzen Sie an.', stem: `___ ${rest}.`, choices, answer: choices.indexOf(right), explain: `Arkasından cümle değil isim geliyor → edat <b>seit + Dativ</b>: ${nom} → <b>${dat}</b>. <i>seitdem</i> isimle kullanılmaz, ondan sonra fiilli bir cümle gerekir.` };
        }
        if (k < 0.45) {
          const [stem, a, t] = rng.pick(ONLYWORD);
          const choices = rng.shuffle(['seit', 'seitdem', 'bis']);
          return { kind: 'mc', instruction: 'Was ist richtig? Kreuzen Sie an.', stem, choices, answer: choices.indexOf(a), explain: a === 'seit' ? `<i>${t}</i> bir süre ve isim öbeği (Dativ); durum hâlâ sürüyor → <b>seit</b>. <i>seitdem</i> yalnızca cümleyle kullanılır.` : `<i>${t}</i> son noktayı gösterir („‑e kadar“) → <b>bis</b>.` };
        }
        const sp = rng.sample(SPANS, 3), fr = rng.sample(SPAN_FRAMES, 3);
        const segments = [];
        sp.forEach(([nom, dat], i) => segments.push(`${'abc'[i]}) ${fr[i][0]}`, { gap: true, answers: [dat] }, ` (${nom})${fr[i][1]}${i < 2 ? '\n' : ''}`));
        return { kind: 'gaps', instruction: 'Wie lange schon? Ergänzen Sie die Zeitangaben mit „seit“.', segments, explain: `<b>seit</b> edatı her zaman <b>Dativ</b> ister: ${sp.map(([n, x]) => `${n} → <b>${x}</b>`).join('; ')}. Çoğulda Dativ <b>-n</b> alır (Jahre → Jahren). Fiil Präsens kalır.` };
      },
    },
    {
      id: 'prozess', label: 'Süreç anlatma: zuerst, dann, danach …', weight: 3,
      make(rng) {
        const p = rng.pick(PROC), who = rng.pick(WHO), k = rng.next();
        if (k < 0.5) {
          const st = pickSteps(rng, p, 5);
          const last = rng.pick(LAST);
          const conn = ['zuerst', ...rng.shuffle(MIDCONN), last];
          const segments = [`■ ${p.q} ${who.de === 'man' ? 'Wie geht das?' : `Wie geht das? ${who.help}`}\n▲ ${who.de === 'man' ? who.ok : `${who.ok} Das ist ganz einfach.`} `];
          st.forEach((s, i) => {
            const alt = i === 0 ? ['zuerst'] : i === 4 ? [last, ...LAST.filter((x) => x !== last)] : [conn[i], ...MIDCONN.filter((x) => x !== conn[i])];
            segments.push({ gap: true, answers: alt.map(cap) }, ` ${stepClause(s, who, i === 0 || i === 4).join(' ')}.${i < 4 ? ' ' : ''}`);
          });
          return { kind: 'gaps', instruction: 'Ordnen Sie zu.', box: rng.shuffle(conn.map(cap)), segments,
            explain: `İlk adım: <b>Zuerst</b>. Aradaki adımlar: <b>Dann / Danach / Anschließend</b> (yerleri değişebilir). Son adım: <b>${cap(last)}</b>. Hepsinden hemen sonra fiil gelir: <i>${cap(conn[1])} ${stepClause(st[1], who, false).slice(0, 2).join(' ')} …</i>` };
        }
        if (k < 0.75) {
          const st = pickSteps(rng, p, 5);
          const seq = st.map(infPhrase);
          return { kind: 'order', instruction: 'Ordnen Sie die Schritte. Was macht man zuerst, was zum Schluss?', stem: `<b>${p.t}</b>`, tokens: rng.shuffle(seq), accept: [seq], answerText: seq.map(cap).join(' → '),
            explain: `Sıra: <b>Zuerst</b> ${seq[0]}, <b>dann</b> ${seq[1]}, <b>danach</b> ${seq[2]}, <b>anschließend</b> ${seq[3]}, <b>zum Schluss</b> ${seq[4]}.` };
        }
        const i = rng.int(0, p.s.length - 1), modal = rng.chance(0.5);
        const c = i === 0 ? 'zuerst' : i === p.s.length - 1 ? rng.pick(LAST) : rng.pick(MIDCONN);
        const toks = [c, ...stepClause(p.s[i], who, modal)];
        return { kind: 'order', instruction: `Schreiben Sie einen Satz. Beginnen Sie mit „${cap(c)}“.`, stem: `<b>${p.t}</b>: ${infPhrase(p.s[i])}`, tokens: toks, accept: [toks], answerText: sentence(toks),
          explain: `<b>${cap(c)}</b> 1. pozisyondadır → 2. pozisyonda fiil (<i>${toks[1]}</i>), sonra özne (<i>${who.de}</i>). ${modal ? 'müssen varsa asıl fiil mastar olarak sonda.' : vb(p.s[i][0]).sep ? `Ayrılan fiil: <i>${vb(p.s[i][0]).sep}</i> en sonda.` : 'Fiil özneye göre çekilir.'}` };
      },
    },
  ],
};
