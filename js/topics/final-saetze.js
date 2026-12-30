// Final — sentence types the teacher announced for "Teil 1: Grammatik" (lesson 13, 29.12.2026):
// Relativpronomen, Welch-, indirekte Sätze, bis / seitdem, Sätze mit lassen. Answers are typed, like on paper.

const letter = (i) => `${'abcdefgh'[i]}) `;
const lines = (rows) => rows.flatMap((r, i) => [(i ? '\n' : '') + letter(i) + r[0], ...r.slice(1)]);
const gap = (...answers) => ({ gap: true, answers });
/** Glue neighbouring strings together (the renderer and the checks expect alternating text / gap). */
const glue = (segs) => segs.reduce((a, s) => { if (typeof s === 'string' && typeof a[a.length - 1] === 'string') a[a.length - 1] += s; else a.push(s); return a; }, []);

// ── Relativpronomen: same noun, three cases ──
const REL = { m: ['der', 'den', 'dem'], f: ['die', 'die', 'der'], n: ['das', 'das', 'dem'], pl: ['die', 'die', 'denen'] };
const WEL = { m: ['welcher', 'welchen', 'welchem'], f: ['welche', 'welche', 'welcher'], n: ['welches', 'welches', 'welchem'], pl: ['welche', 'welche', 'welchen'] };
const G_TR = { m: 'maskulin', f: 'feminin', n: 'neutral', pl: 'Plural' };
const PEOPLE = [
  ['m', 'einen Mann'], ['m', 'einen Studenten'], ['m', 'einen Arzt'], ['m', 'einen Lehrer'],
  ['f', 'eine Frau'], ['f', 'eine Studentin'], ['f', 'eine Ärztin'], ['f', 'eine Lehrerin'],
  ['n', 'ein Mädchen'], ['n', 'ein Kind'], ['pl', 'zwei Brüder'], ['pl', 'viele Leute'], ['pl', 'ein paar Studenten'],
];
// [singular, plural] — the relative pronoun is the subject
const P_NOM = [['in meiner Straße wohnt', 'in meiner Straße wohnen'], ['drei Sprachen spricht', 'drei Sprachen sprechen'], ['sehr gut Klavier spielt', 'sehr gut Klavier spielen'],
  ['immer gute Laune hat', 'immer gute Laune haben'], ['aus Izmir kommt', 'aus Izmir kommen'], ['jeden Tag schwimmen geht', 'jeden Tag schwimmen gehen'], ['oft zu spät kommt', 'oft zu spät kommen']];
const P_AKK = ['ich jeden Morgen im Bus sehe', 'ich sehr nett finde', 'meine Eltern auch kennen', 'ich gestern im Park getroffen habe', 'du vielleicht auch kennst', 'ich lange nicht gesehen habe', 'ich manchmal am Bahnhof treffe'];
const P_DAT = [['mit', 'ich nicht mehr spreche'], ['mit', 'ich oft Schach spiele'], ['mit', 'ich gern lache'], ['von', 'ich dir schon erzählt habe'], ['von', 'ich viel gelernt habe'], ['bei', 'ich gestern zu Besuch war'],
  ['', 'ich oft helfe'], ['', 'ich eine E-Mail geschrieben habe'], ['', 'dieses Fahrrad gehört']];
const THINGS = [
  ['m', 'einen Koffer', 'keine Rollen hat', 'ich nur im Urlaub brauche', 'mit', 'ich schon oft verreist bin'],
  ['m', 'einen Laptop', 'sehr langsam ist', 'mir mein Bruder geschenkt hat', 'mit', 'ich jeden Tag arbeite'],
  ['m', 'einen Hund', 'nie laut bellt', 'alle Nachbarn lieben', 'mit', 'ich jeden Morgen spazieren gehe'],
  ['f', 'eine Wohnung', 'sehr hell ist', 'ich im Internet gefunden habe', 'in', 'ich mich sehr wohlfühle'],
  ['f', 'eine App', 'nichts kostet', 'ich jeden Tag benutze', 'mit', 'ich Wörter lerne'],
  ['f', 'eine Tasche', 'viele Fächer hat', 'ich in Rom gekauft habe', 'in', 'alle meine Bücher Platz haben'],
  ['n', 'ein Fahrrad', 'schon zwanzig Jahre alt ist', 'ich gebraucht gekauft habe', 'mit', 'ich jeden Tag zur Uni fahre'],
  ['n', 'ein Zimmer', 'sehr klein ist', 'ich mit meiner Schwester teile', 'in', 'es immer warm ist'],
  ['n', 'ein Wörterbuch', 'sehr dick ist', 'ich immer im Kurs dabeihabe', 'mit', 'ich gern arbeite'],
  ['pl', 'Freunde', 'in Berlin leben', 'ich jeden Sommer besuche', 'mit', 'ich oft telefoniere'],
  ['pl', 'zwei Katzen', 'den ganzen Tag schlafen', 'ich aus dem Tierheim geholt habe', 'mit', 'meine Kinder gern spielen'],
  ['pl', 'Nachbarn', 'sehr freundlich sind', 'ich schon lange kenne', 'mit', 'ich oft im Garten sitze'],
];

function relativ(rng) {
  let g, start, nom, akk, prep, dat;
  if (rng.chance(0.6)) {
    let noun; [g, noun] = rng.pick(PEOPLE);
    start = `Ich kenne ${noun}, `; nom = rng.pick(P_NOM)[g === 'pl' ? 1 : 0]; akk = rng.pick(P_AKK); [prep, dat] = rng.pick(P_DAT);
  } else { let noun; [g, noun, nom, akk, prep, dat] = rng.pick(THINGS); start = `Ich habe ${noun}, `; }
  const rows = rng.shuffle([
    { c: 0, pre: '', rest: nom, why: 'fiilin <b>öznesi</b> → Nominativ' },
    { c: 1, pre: '', rest: akk, why: 'cümlenin kendi öznesi var, zamir <b>nesne</b> (kimi/neyi?) → Akkusativ' },
    { c: 2, pre: prep ? `${prep} ` : '', rest: dat, why: prep ? `<b>${prep}</b> + Dativ` : `fiil <b>Dativ</b> ister (kime?)` },
  ]);
  return {
    kind: 'gaps', instruction: 'Ergänzen Sie das Relativpronomen.',
    segments: glue(lines(rows.map((r) => [start + r.pre, gap(REL[g][r.c], WEL[g][r.c]), ` ${r.rest}.`]))),
    explain: `İsim ${G_TR[g]}. ` + rows.map((r, i) => `${letter(i)}<b>${r.pre}${REL[g][r.c]}</b>: ${r.why}`).join('; ') + '. Fiil yan cümlenin sonunda.',
  };
}

// ── Welch-: only the ending is written ──
const END = { nom: { m: 'er', f: 'e', n: 'es', pl: 'e' }, akk: { m: 'en', f: 'e', n: 'es', pl: 'e' }, dat: { m: 'em', f: 'er', n: 'em', pl: 'en' } };
const W = [
  ['Welch', 'nom', 'm', 'Bus fährt zum Bahnhof?'], ['Welch', 'nom', 'n', 'Kind weint da?'], ['Welch', 'nom', 'f', 'Tasche gehört dir?'], ['Welch', 'nom', 'pl', 'Schuhe sind bequemer?'],
  ['Welch', 'nom', 'n', 'Hotel ist billiger?'], ['Welch', 'nom', 'f', 'Lehrerin ist heute krank?'], ['Welch', 'nom', 'm', 'Film läuft heute im Kino?'], ['Welch', 'nom', 'n', 'Restaurant hat am Sonntag geöffnet?'],
  ['Welch', 'nom', 'f', 'Farbe steht mir besser?'], ['Welch', 'nom', 'pl', 'Kinder spielen im Garten?'], ['Welch', 'nom', 'm', 'Zug kommt zuerst an?'], ['Welch', 'nom', 'pl', 'Fahrkarten sind noch gültig?'],
  ['Welch', 'akk', 'm', 'Film möchtest du sehen?'], ['Welch', 'akk', 'n', 'Buch liest du gerade?'], ['Welch', 'akk', 'f', 'Sprache lernst du?'], ['Welch', 'akk', 'm', 'Mantel soll ich kaufen?'],
  ['Welch', 'akk', 'pl', 'Fotos hast du gemacht?'], ['Welch', 'akk', 'm', 'Täter hat die Frau wiedererkannt?'], ['Welch', 'akk', 'n', 'Zimmer möchten Sie buchen?'], ['Welch', 'akk', 'f', 'Zeitung lesen Sie jeden Tag?'],
  ['Für welch', 'akk', 'm', 'Kurs hast du dich angemeldet?', 'für + Akkusativ'], ['Für welch', 'akk', 'n', 'Thema interessierst du dich?', 'für + Akkusativ'], ['In welch', 'akk', 'f', 'Schule geht dein Sohn?', 'Wohin? in + Akkusativ'],
  ['In welch', 'akk', 'n', 'Café gehen wir?', 'Wohin? in + Akkusativ'], ['An welch', 'akk', 'm', 'Strand fahren wir morgen?', 'Wohin? an + Akkusativ'], ['An welch', 'akk', 'f', 'Adresse soll ich das Paket schicken?', 'Wohin? an + Akkusativ'],
  ['Durch welch', 'akk', 'm', 'Park bist du gelaufen?', 'durch + Akkusativ'], ['Auf welch', 'akk', 'pl', 'Fragen soll ich antworten?', 'antworten auf + Akkusativ'],
  ['Zu welch', 'dat', 'n', 'Kind gehört dieser Ball?', 'zu + Dativ'], ['Mit welch', 'dat', 'm', 'Bus fährst du zur Uni?', 'mit + Dativ'], ['In welch', 'dat', 'f', 'Straße wohnst du?', 'Wo? in + Dativ'], ['In welch', 'dat', 'n', 'Haus wohnen deine Großeltern?', 'Wo? in + Dativ'],
  ['Aus welch', 'dat', 'n', 'Land kommen Sie?', 'aus + Dativ'], ['Aus welch', 'dat', 'f', 'Stadt kommst du?', 'aus + Dativ'], ['Mit welch', 'dat', 'pl', 'Freunden warst du im Urlaub?', 'mit + Dativ'], ['Bei welch', 'dat', 'f', 'Firma arbeitet dein Vater?', 'bei + Dativ'],
  ['Von welch', 'dat', 'm', 'Lehrer hast du das gehört?', 'von + Dativ'], ['Welch', 'dat', 'm', 'Kollegen hast du geholfen?', 'helfen + Dativ'], ['Welch', 'dat', 'f', 'Frau gehört diese Tasche?', 'gehören + Dativ'], ['Zu welch', 'dat', 'f', 'Tasche passt mein Mantel?', 'passen zu + Dativ'],
  ['An welch', 'dat', 'm', 'Tag hast du Zeit?', 'Wann? an + Dativ'], ['In welch', 'dat', 'm', 'Monat hast du Geburtstag?', 'Wann? in + Dativ'], ['Mit welch', 'dat', 'f', 'Karte haben Sie bezahlt?', 'mit + Dativ'], ['In welch', 'dat', 'pl', 'Ländern spricht man Deutsch?', 'Wo? in + Dativ'],
  ['Von welch', 'dat', 'n', 'Gleis fährt der Zug ab?', 'von + Dativ'], ['Zu welch', 'dat', 'm', 'Arzt gehst du?', 'zu + Dativ'], ['Welch', 'dat', 'pl', 'Leuten hast du die Fotos gezeigt?', 'zeigen + Dativ (kime?)'],
];
const CASE_WHY = { nom: 'özne (Nominativ)', akk: 'nesne (Akkusativ)' };
function welch(rng) {
  const by = (c) => W.filter((w) => w[1] === c);
  const dat = rng.sample(by('dat'), 2), others = [rng.pick(by('nom')), rng.pick(by('akk'))];
  const rows = rng.shuffle([...dat, ...others]);
  return {
    kind: 'gaps', instruction: 'Ergänzen Sie die Endung von welch-.', hint: 'Sadece eki yaz: Welch<b>es</b> Kind weint?',
    segments: glue(lines(rows.map(([pre, c, g, rest]) => { const e = END[c][g]; return [pre, gap(e, `welch${e}`), ` ${rest}`]; }))),
    explain: rows.map(([, c, g, , why], i) => `${letter(i)}<b>-${END[c][g]}</b>: ${G_TR[g]}, ${why ?? CASE_WHY[c]}`).join('<br>') + '<br>welch- ekleri der/die/das ile aynıdır: de<b>r</b> → welche<b>r</b>, de<b>m</b> → welche<b>m</b>.',
  };
}

// ── Indirekte Sätze ──
const WF = [
  ['Wann kommt der Bus?', 'wann der Bus kommt'], ['Wo ist der Bahnhof?', 'wo der Bahnhof ist'], ['Wie viel kostet die Fahrkarte?', 'wie viel die Fahrkarte kostet'], ['Um wie viel Uhr beginnt der Film?', 'um wie viel Uhr der Film beginnt'],
  ['Wer hat das Fenster geöffnet?', 'wer das Fenster geöffnet hat'], ['Warum hat der Zug Verspätung?', 'warum der Zug Verspätung hat'], ['Wie lange dauert die Prüfung?', 'wie lange die Prüfung dauert'], ['Wo kann man hier parken?', 'wo man hier parken kann'],
  ['Wann fährt der letzte Zug ab?', 'wann der letzte Zug abfährt'], ['Wie komme ich zum Konsulat?', 'wie ich zum Konsulat komme'], ['Was ist gestern passiert?', 'was gestern passiert ist'], ['Wohin fährt dieser Bus?', 'wohin dieser Bus fährt'],
  ['Wie heißt die neue Lehrerin?', 'wie die neue Lehrerin heißt'], ['Seit wann lebt Patricia in Indien?', 'seit wann Patricia in Indien lebt'], ['Wo kann man ein Visum beantragen?', 'wo man ein Visum beantragen kann'], ['Wann macht das Museum auf?', 'wann das Museum aufmacht'],
  ['Welcher Bus fährt zum Flughafen?', 'welcher Bus zum Flughafen fährt'], ['Wem gehört diese Tasche?', 'wem diese Tasche gehört'], ['Wie wird das Wetter morgen?', 'wie das Wetter morgen wird'],
];
const OB = [
  ['Kommt der Bus?', 'ob der Bus kommt'], ['Regnet es heute?', 'ob es heute regnet'], ['Gibt es hier eine Bank?', 'ob es hier eine Bank gibt'], ['Ist das Frühstück inklusive?', 'ob das Frühstück inklusive ist'],
  ['Hat das Hotel einen Parkplatz?', 'ob das Hotel einen Parkplatz hat'], ['Fährt am Sonntag ein Zug nach Bonn?', 'ob am Sonntag ein Zug nach Bonn fährt', 'ob ein Zug am Sonntag nach Bonn fährt'], ['Kann man hier mit Karte bezahlen?', 'ob man hier mit Karte bezahlen kann'], ['Braucht man für Indien ein Visum?', 'ob man für Indien ein Visum braucht'],
  ['Ist der Arzt heute da?', 'ob der Arzt heute da ist'], ['Hat die Apotheke noch geöffnet?', 'ob die Apotheke noch geöffnet hat'], ['Fällt der Kurs morgen aus?', 'ob der Kurs morgen ausfällt'], ['Muss man einen Tisch reservieren?', 'ob man einen Tisch reservieren muss'],
  ['Ist der Zug schon abgefahren?', 'ob der Zug schon abgefahren ist'], ['Darf man hier fotografieren?', 'ob man hier fotografieren darf'], ['Kommt Maria heute Abend mit?', 'ob Maria heute Abend mitkommt'], ['Hat jemand angerufen?', 'ob jemand angerufen hat'],
  ['Ist die Prüfung schwer?', 'ob die Prüfung schwer ist'], ['Spricht die Ärztin Türkisch?', 'ob die Ärztin Türkisch spricht'], ['Muss man sich impfen lassen?', 'ob man sich impfen lassen muss'],
];
const INTRO = [['Darf ich Sie fragen, ', '?'], ['Ich möchte gerne wissen, ', '.'], ['Ich weiß nicht, ', '.'], ['Können Sie mir bitte sagen, ', '?'], ['Wissen Sie, ', '?']];
function indirekt(rng) {
  const rows = rng.shuffle([rng.pick(WF), ...rng.sample(OB, 2), rng.pick(WF)]).filter((x, i, a) => a.indexOf(x) === i).slice(0, 3);
  const intro = rng.sample(INTRO, rows.length);
  return {
    kind: 'gaps', instruction: 'Schreiben Sie indirekte Sätze.', hint: 'Cümlenin devamını tamamen yaz.',
    segments: glue(lines(rows.map(([q, ...a], i) => [`„${q}“\n${intro[i][0]}`, gap(...a), intro[i][1]]))),
    explain: rows.map(([q, a], i) => `${letter(i)}${a.startsWith('ob ') ? 'Soru kelimesi yok (evet/hayır sorusu) → <b>ob</b>' : `Soru kelimesi aynen kalır → <b>${a.split(' ')[0]}${/^(um wie|wie viel|wie lange|seit wann|welcher)/.test(a) ? ' …' : ''}</b>`}, çekimli fiil sona: … <b>${a.split(' ').pop()}</b>`).join('<br>') + '<br>Giriş soruysa sonda ?, giriş düz cümleyse (Ich weiß nicht …) nokta olur.',
  };
}

// ── bis / seitdem from cues ──
const SB = [
  ['s', 'Ich verstehe alles besser', 'ich – leben – in Deutschland', 'ich in Deutschland lebe'], ['s', 'Ich schlafe viel besser', 'ich – trinken – keinen Kaffee mehr', 'ich keinen Kaffee mehr trinke'],
  ['s', 'Meine Schwester ist viel glücklicher', 'sie – haben – einen neuen Job', 'sie einen neuen Job hat'], ['s', 'Wir fahren nur noch mit dem Rad', 'wir – haben – kein Auto mehr', 'wir kein Auto mehr haben'],
  ['s', 'Paul ruft mich viel seltener an', 'er – wohnen – in Hamburg', 'er in Hamburg wohnt'], ['s', 'Ich habe viele neue Freunde', 'ich – studieren – in Ankara', 'ich in Ankara studiere'],
  ['s', 'Meine Eltern haben viel mehr Zeit', 'sie – arbeiten – nicht mehr', 'sie nicht mehr arbeiten'], ['s', 'Unser Sohn ist abends immer müde', 'er – gehen – in die Schule', 'er in die Schule geht'],
  ['s', 'Ich spreche viel besser Deutsch', 'ich – besuchen – einen Sprachkurs', 'ich einen Sprachkurs besuche'], ['s', 'Lena geht viel mehr spazieren', 'sie – haben – einen Hund', 'sie einen Hund hat'],
  ['s', 'Ich sehe Maria jeden Tag', 'wir – arbeiten – bei derselben Firma', 'wir bei derselben Firma arbeiten'], ['s', 'Meine Großmutter ist nicht mehr allein', 'sie – leben – bei uns', 'sie bei uns lebt'],
  ['s', 'Ich gebe viel weniger Geld aus', 'ich – kochen – zu Hause', 'ich zu Hause koche'], ['s', 'Du bist viel ruhiger', 'du – machen – Yoga', 'du Yoga machst'],
  ['b', 'Ich bleibe in Deutschland', 'mein Studium – sein – fertig', 'mein Studium fertig ist'], ['b', 'Wir warten hier', 'der Regen – aufhören', 'der Regen aufhört'],
  ['b', 'Ich bleibe bei dir', 'deine Mutter – kommen – nach Hause', 'deine Mutter nach Hause kommt'], ['b', 'Die Kinder dürfen draußen spielen', 'es – werden – dunkel', 'es dunkel wird'],
  ['b', 'Lena wohnt noch bei ihren Eltern', 'sie – finden – eine Wohnung', 'sie eine Wohnung findet'], ['b', 'Paul muss im Bett bleiben', 'er – sein – wieder gesund', 'er wieder gesund ist'],
  ['b', 'Ich lerne jeden Tag', 'ich – bestehen – die Prüfung', 'ich die Prüfung bestehe'], ['b', 'Wir müssen noch sparen', 'wir – können – das Auto – kaufen', 'wir das Auto kaufen können'],
  ['b', 'Es dauert noch zwei Stunden', 'der Zug – ankommen – in Köln', 'der Zug in Köln ankommt'], ['b', 'Ich warte im Café', 'der Film – anfangen', 'der Film anfängt'],
  ['b', 'Bitte warten Sie einen Moment', 'ich – zurückkommen', 'ich zurückkomme'], ['b', 'Du darfst nicht aufstehen', 'der Arzt – es – erlauben', 'der Arzt es erlaubt'],
  ['b', 'Ihr müsst zu Hause bleiben', 'der Handwerker – kommen', 'der Handwerker kommt'],
];
const INV = [
  ['Seitdem ich in Berlin wohne', 'ich – fahren – immer mit der U-Bahn', 'fahre ich immer mit der U-Bahn'], ['Seitdem Lena einen Hund hat', 'sie – aufstehen – jeden Tag früh', 'steht sie jeden Tag früh auf'],
  ['Bis der Bus kommt', 'wir – trinken – noch einen Kaffee', 'trinken wir noch einen Kaffee'], ['Bis der Arzt kommt', 'du – bleiben – im Bett', 'bleibst du im Bett'],
  ['Seitdem wir Kinder haben', 'wir – schlafen – sehr wenig', 'schlafen wir sehr wenig'], ['Seitdem Paul studiert', 'er – haben – wenig Geld', 'hat er wenig Geld'],
  ['Bis das Essen fertig ist', 'die Kinder – spielen – im Garten', 'spielen die Kinder im Garten'], ['Seitdem ich die App habe', 'ich – lernen – jeden Tag zehn Wörter', 'lerne ich jeden Tag zehn Wörter'],
  ['Bis ich eine Wohnung finde', 'ich – wohnen – bei einem Freund', 'wohne ich bei einem Freund'], ['Seitdem mein Vater nicht mehr raucht', 'er – sich fühlen – viel besser', 'fühlt er sich viel besser'],
  ['Bis das Auto repariert ist', 'meine Eltern – nehmen – den Bus', 'nehmen meine Eltern den Bus'], ['Seitdem du Sport machst', 'du – aussehen – viel jünger', 'siehst du viel jünger aus'],
  ['Bis mein Visum fertig ist', 'ich – können – nicht – reisen', 'kann ich nicht reisen'], ['Seitdem Maria im Ausland lebt', 'sie – vermissen – ihre Familie', 'vermisst sie ihre Familie'],
];
function bisSeitdem(rng) {
  const s = rng.pick(SB.filter((x) => x[0] === 's')), b = rng.pick(SB.filter((x) => x[0] === 'b')), v = rng.pick(INV);
  const rows = rng.shuffle([s, b, v]);
  return {
    kind: 'gaps', instruction: 'Schreiben Sie die Sätze weiter. Ergänzen Sie bis oder seitdem, wenn es fehlt.', hint: 'Parantezdeki kelimelerle cümleyi tamamla. Fiili çekmeyi unutma.',
    segments: glue(lines(rows.map((r) => (r === v
      ? [`${r[0]}, `, gap(r[2]), `. (${r[1]})`]
      : [`${r[1]}, `, r[0] === 's' ? gap(`seitdem ${r[3]}`, `seit ${r[3]}`) : gap(`bis ${r[3]}`), `. (${r[2]})`])))),
    explain: rows.map((r, i) => letter(i) + (r === v ? `Yan cümle başta → ana cümle <b>fiille</b> başlar: <b>${r[2].split(' ')[0]}</b> …`
      : r[0] === 's' ? 'Durum geçmişte başladı, hâlâ sürüyor („-dığından beri“) → <b>seitdem</b>, fiil sonda' : 'Durum o ana kadar sürüyor („-ene kadar“) → <b>bis</b>, fiil sonda')).join('<br>'),
  };
}

// ── Sätze mit lassen ──
const LASS = { ich: 'lasse', du: 'lässt', er: 'lässt', wir: 'lassen', ihr: 'lasst', sie: 'lassen' };
const MOD = { wollen: { ich: 'will', du: 'willst', er: 'will', wir: 'wollen', ihr: 'wollt', sie: 'wollen' }, müssen: { ich: 'muss', du: 'musst', er: 'muss', wir: 'müssen', ihr: 'müsst', sie: 'müssen' } };
// [Situation, subject, person, (reflexive), object, verb]
const L = [
  ['Mein Auto ist kaputt.', 'ich', 'ich', '', 'mein Auto', 'reparieren'], ['Die Haare von Lena sind zu lang.', 'Lena', 'er', 'sich', 'die Haare', 'schneiden'],
  ['Unsere Wände sind nicht mehr schön.', 'wir', 'wir', '', 'die Wohnung', 'streichen'], ['Dein Pass ist nicht mehr gültig.', 'du', 'du', '', 'deinen Pass', 'verlängern'],
  ['Der Anzug ist schmutzig.', 'Paul', 'er', '', 'den Anzug', 'reinigen'], ['Die Waschmaschine funktioniert nicht.', 'meine Eltern', 'sie', '', 'die Waschmaschine', 'reparieren'],
  ['Ihr habt eure EC-Karte verloren.', 'ihr', 'ihr', '', 'die EC-Karte', 'sperren'], ['Für die Reise braucht man eine Impfung.', 'ich', 'ich', 'mich', '', 'impfen'],
  ['Frau Kaya hat keine Zeit zum Putzen.', 'sie', 'er', '', 'ihre Wohnung', 'putzen'], ['Herr Weber hat Angst vor Einbrechern.', 'er', 'er', '', 'ein neues Schloss', 'einbauen'],
  ['Die Hose ist mir zu lang.', 'ich', 'ich', '', 'die Hose', 'kürzen'], ['Der Drucker im Büro ist kaputt.', 'die Chefin', 'er', '', 'den Drucker', 'reparieren'],
  ['Ihr versteht den Vertrag nicht.', 'ihr', 'ihr', '', 'den Vertrag', 'übersetzen'], ['Das Kind ist krank.', 'die Mutter', 'er', '', 'das Kind', 'untersuchen'],
  ['Du hast keinen Drucker.', 'du', 'du', '', 'die Fotos', 'ausdrucken'], ['Wir können nicht so gut nähen.', 'wir', 'wir', '', 'die Kleider', 'ändern'],
  ['Meine Uhr geht nicht mehr.', 'ich', 'ich', '', 'die Uhr', 'reparieren'], ['Vor der Reise nach Indien geht Tom zum Arzt.', 'er', 'er', 'sich', '', 'impfen'],
  ['Das Auto von Herrn und Frau Lang ist schmutzig.', 'sie', 'sie', '', 'das Auto', 'waschen'], ['Der Hund ist krank.', 'wir', 'wir', '', 'den Hund', 'untersuchen'],
];
const START = ['Morgen', 'Heute', 'Nächste Woche', 'Am Samstag'];
const NAME = /^(Lena|Paul|die |meine )/;
const capital = (s) => s[0].toUpperCase() + s.slice(1);
const words = (...p) => p.filter(Boolean).join(' ');
function lassen(rng) {
  const rows = rng.sample(L, 3).map(([sit, s, p, refl, obj, v], i) => {
    const cue = [s, refl, obj, v].filter(Boolean).join(' – ');
    const kind = rng.pick(i === 0 ? ['plain'] : ['plain', 'time', 'modal']);
    if (kind === 'time') {
      const t = rng.pick(START);
      const a = [words(LASS[p], s, refl, obj, v)];
      if (refl && NAME.test(s)) a.push(words(LASS[p], refl, s, obj, v));
      return [`${sit} ${t} `, gap(...a), `. (${cue})`, `<b>${t}</b> başta → hemen sonra fiil: <b>${LASS[p]}</b>, <b>${v}</b> en sonda`];
    }
    if (kind === 'modal') {
      const m = rng.pick(['wollen', 'müssen']);
      return [`${sit} `, gap(capital(words(s, MOD[m][p], refl, obj, v, 'lassen'))), `. (${s} – ${m} – ${[refl, obj, v].filter(Boolean).join(' – ')} lassen)`, `Modal fiil 2. sırada (<b>${MOD[m][p]}</b>), sonda iki mastar: <b>${v} lassen</b>`];
    }
    return [`${sit} `, gap(capital(words(s, LASS[p], refl, obj, v))), `. (${cue})`, `<b>${LASS[p]}</b> 2. sırada, <b>${v}</b> mastar olarak en sonda`];
  });
  return {
    kind: 'gaps', instruction: 'Schreiben Sie Sätze mit lassen.', hint: 'İşi başkası yapıyor: lassen + Infinitiv.',
    segments: glue(lines(rows.map((r) => r.slice(0, 3)))),
    explain: rows.map((r, i) => letter(i) + r[3]).join('<br>'),
  };
}

export default {
  id: 'final-saetze',
  unit: 'Final',
  title: 'Sınav tipi: cümleyi yaz',
  short: 'Hocanın 29 Aralık’ta gösterdiği soru biçimleri, cevaplar elle yazılıyor',
  explanation: `
<p>Hoca 13. derste (29.12.2026) gramer bölümünde çıkacak konuları <b>örnek cümlelerle</b> yazdı. Bu sayfa o örneklerin aynı tipte yeni sorularını üretir. Şıklı değil: cevabı kendin yazarsın.</p>
<table class="tbl"><tr><th>Konu</th><th>Hocanın örneği</th><th>Dikkat</th></tr>
<tr><td>Relativpronomen</td><td>Ich kenne einen Mann, <b>der</b> in Istanbul wohnt.<br>Ich kenne einen Mann, <b>den</b> ich jeden Morgen treffe.<br>Ich kenne einen Mann, mit <b>dem</b> ich nicht spreche.</td><td>Cinsiyet isimden, hâl yan cümleden gelir. Yan cümlede başka özne varsa Nominativ olamaz.</td></tr>
<tr><td>Welch-</td><td>Welch<b>es</b> Kind weint?<br>Zu welch<b>em</b> Kind gehören diese Spielzeuge?</td><td>Ek = der/die/das’ın son harfi. Önce edata bak: zu, mit, bei, von, aus → Dativ.</td></tr>
<tr><td>Indirekte Sätze</td><td>Darf ich Sie fragen, <b>wann</b> der Bus <b>kommt</b>?<br>Ich möchte gerne wissen, <b>ob</b> der Bus <b>kommt</b>.<br>Ich weiß nicht, <b>ob</b> es heute <b>regnet</b>.</td><td>Soru kelimesi varsa aynen kalır, yoksa <b>ob</b>. Fiil sona gider, ayrılan fiil birleşir: kommt … an → <b>ankommt</b>.</td></tr>
<tr><td>bis / seitdem</td><td>Ich verstehe alles besser, <b>seitdem</b> ich in Deutschland <b>lebe</b>.<br>Ich bleibe in Deutschland, <b>bis</b> mein Studium fertig <b>ist</b>.</td><td>seitdem = -dığından beri; bis = -ene kadar. Yan cümle başta ise ana cümle fiille başlar.</td></tr>
<tr><td>lassen</td><td>Ich <b>lasse</b> mein Auto <b>reparieren</b>.<br>Man muss sich <b>impfen lassen</b>.</td><td>du/er <b>lässt</b>, ihr <b>lasst</b>. Diğer fiil mastar hâlinde en sonda, <i>zu</i> yok.</td></tr></table>
<p>Präteritum da listede: onun için „Präteritum“ ve „Modalverben im Präteritum“ konularını çöz.</p>`,
  generators: [
    { id: 'relativ', label: 'Relativpronomen: der / den / mit dem', weight: 3, make: relativ },
    { id: 'welch', label: 'Welch- ekleri', weight: 3, make: welch },
    { id: 'indirekt', label: 'Dolaylı cümleyi yaz (ob / soru kelimesi)', weight: 3, make: indirekt },
    { id: 'bisseitdem', label: 'bis / seitdem ile devam et', weight: 3, make: bisSeitdem },
    { id: 'lassen', label: 'lassen ile cümle kur', weight: 3, make: lassen },
  ],
};
