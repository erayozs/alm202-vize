// L20 — Modalverben im Präteritum: konnte, wollte, durfte, sollte, musste, mochte (+ möchten → wollte)
const PERS = ['1sg', '2sg', '3sg', '1pl', '2pl', '3pl'];
const pi = (p) => PERS.indexOf(p);
const END = ['te', 'test', 'te', 'ten', 'tet', 'ten'];
const MODAL = {
  können: { stem: 'konn', pres: ['kann', 'kannst', 'kann', 'können', 'könnt', 'können'], tr: '-ebilmek (beceri, imkân)' },
  wollen: { stem: 'woll', pres: ['will', 'willst', 'will', 'wollen', 'wollt', 'wollen'], tr: 'istemek (plan, istek)' },
  dürfen: { stem: 'durf', pres: ['darf', 'darfst', 'darf', 'dürfen', 'dürft', 'dürfen'], tr: 'izinli olmak (nicht/kein ile: yasak)' },
  sollen: { stem: 'soll', pres: ['soll', 'sollst', 'soll', 'sollen', 'sollt', 'sollen'], tr: 'başkasının isteği, görev, tavsiye' },
  müssen: { stem: 'muss', pres: ['muss', 'musst', 'muss', 'müssen', 'müsst', 'müssen'], tr: 'zorunda olmak' },
  mögen: { stem: 'moch', pres: ['mag', 'magst', 'mag', 'mögen', 'mögt', 'mögen'], tr: 'sevmek, hoşlanmak' },
  möchten: { stem: 'woll', pres: ['möchte', 'möchtest', 'möchte', 'möchten', 'möchtet', 'möchten'], tr: 'istemek (kibar)' },
};
const prat = (m, p) => MODAL[m].stem + END[pi(p)];
const pres = (m, p) => MODAL[m].pres[pi(p)];
const HABEN = ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'];
const SEIN = ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'];
const WHO = { '1sg': 'ich', '2sg': 'du', '3sg': 'er/es/sie', '1pl': 'wir', '2pl': 'ihr', '3pl': 'sie/Sie' };
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const letter = (i) => String.fromCharCode(97 + i) + ') ';

/** Short Turkish note on how the form is built. */
const formNote = (m, p) => {
  const extra = { können: ' (ö → o)', dürfen: ' (ü → u)', müssen: ' (ü → u)', mögen: ' (ö → o, g → ch)', möchten: ' (<i>möchten</i>’in Präteritum’u yok, <i>wollte</i> kullanılır)' }[m] ?? '';
  return `<i>${m}</i>${extra}, ${WHO[p]} → -${END[pi(p)]}: <b>${prat(m, p)}</b>`;
};

const SUBJ = [
  { de: 'ich', p: '1sg' }, { de: 'du', p: '2sg' }, { de: 'er', p: '3sg' }, { de: 'Julia', p: '3sg' }, { de: 'mein Bruder', p: '3sg' },
  { de: 'meine Schwester', p: '3sg' }, { de: 'Anton', p: '3sg' }, { de: 'wir', p: '1pl' }, { de: 'ihr', p: '2pl' },
  { de: 'Lena und Paul', p: '3pl' }, { de: 'meine Cousins', p: '3pl' },
];
const pickSubj = (rng) => {
  const p = rng.pick(PERS);
  return rng.pick(SUBJ.filter((s) => s.p === p));
};

// Phrases that fit every subject. k: 'K' = childhood (früher), 'G' = one situation in the past (gestern).
// x: middle of the sentence, "|" separates chunks whose order is fixed. inf: null for mögen + noun.
const ph = (k, m, list) => list.map(([x, inf]) => ({ k, m, x, inf: inf ?? null }));
const PHRASES = [
  ...ph('K', 'dürfen', [['keine Comics', 'lesen'], ['abends|nicht', 'fernsehen'], ['nicht allein', 'verreisen'], ['bei Freunden', 'übernachten'],
    ['nur am Wochenende|Computerspiele', 'spielen'], ['abends im Bett noch', 'lesen'], ['keine Horrorfilme', 'sehen'], ['nicht allein|in die Stadt', 'gehen']]),
  ...ph('K', 'müssen', [['jeden Abend das Zimmer', 'aufräumen'], ['im Haushalt', 'helfen'], ['um acht Uhr|ins Bett', 'gehen'], ['oft|Verwandte', 'besuchen'],
    ['viele Gedichte', 'lernen'], ['immer|Gemüse', 'essen'], ['jeden Morgen|früh', 'aufstehen']]),
  ...ph('K', 'können', [['sehr gut|Schach', 'spielen'], ['gut|Ski', 'fahren'], ['noch nicht', 'schwimmen'], ['viele Lieder auf Englisch', 'singen'],
    ['kein Wort Deutsch', 'verstehen'], ['ohne Brille|nichts', 'sehen']]),
  ...ph('K', 'sollen', [['ein Instrument', 'lernen'], ['nicht so viele Süßigkeiten', 'essen'], ['mehr Sport', 'machen'], ['mehr Bücher', 'lesen'],
    ['nicht so spät|ins Bett', 'gehen'], ['immer pünktlich|nach Hause', 'kommen']]),
  ...ph('K', 'wollen', [['immer draußen', 'spielen'], ['jeden Abend|eine Geschichte', 'hören'], ['einen Hund', 'haben'], ['jeden Tag|Nudeln', 'essen'],
    ['einen eigenen Laptop', 'haben'], ['nur Krimis', 'lesen']]),
  ...ph('K', 'mögen', [['keinen Salat'], ['keine Schulbücher'], ['Bilderbücher sehr'], ['Märchen sehr'], ['kein Gemüse'], ['Hörbücher überhaupt nicht'], ['Gedichte nicht besonders']]),
  ...ph('G', 'müssen', [['lange', 'arbeiten'], ['zum Arzt', 'gehen'], ['das Auto|in die Werkstatt', 'bringen'], ['ein Paket|zur Post', 'bringen'],
    ['für die Prüfung', 'lernen'], ['lange|auf den Bus', 'warten']]),
  ...ph('G', 'können', [['leider nicht', 'mitkommen'], ['den Schlüssel|nicht', 'finden'], ['nicht gut', 'schlafen'], ['die Rechnung|nicht', 'bezahlen']]),
  ...ph('G', 'möchten', [['ins Kino', 'gehen'], ['eine Zeitschrift', 'kaufen'], ['ins Theater', 'gehen'], ['ein Hörbuch', 'hören'], ['zu einer Lesung', 'gehen']]),
  ...ph('G', 'wollen', [['einen Roman', 'kaufen'], ['ans Meer', 'fahren'], ['zu Hause', 'bleiben']]),
  ...ph('G', 'sollen', [['die Chefin', 'anrufen'], ['ein Formular', 'ausfüllen'], ['die E-Mail sofort', 'beantworten'], ['Tabletten', 'nehmen']]),
  ...ph('G', 'dürfen', [['nur Suppe', 'essen'], ['nicht|Auto', 'fahren'], ['früher|nach Hause', 'gehen']]),
];
const chunks = (f) => f.x.split('|');
const flat = (f) => f.x.replace(/\|/g, ' ');
const tail = (f) => flat(f) + (f.inf ? ' ' + f.inf : '');
const past = (f) => (f.k === 'K' ? 'Früher' : 'Gestern');

// Context decides the modal verb. bad = verbs that make no sense here. why = Turkish clue.
const CTX = [
  { m: 'dürfen', p: '1sg', s: 'Ich ___ als Kind keine Comics lesen. Meine Eltern haben es verboten.', bad: ['müssen', 'wollen'], why: '<i>verboten</i> = yasak' },
  { m: 'dürfen', p: '3sg', s: 'Julia ___ nur bis acht Uhr fernsehen. Mehr haben ihre Eltern nicht erlaubt.', bad: ['wollen', 'mögen', 'müssen'], why: '<i>erlaubt</i> = izin' },
  { m: 'dürfen', p: '1pl', s: 'Wir ___ in der Schule nicht telefonieren. Handys waren dort verboten.', bad: ['müssen', 'wollen'], why: '<i>verboten</i> = yasak' },
  { m: 'dürfen', p: '2sg', s: '___ du früher allein verreisen oder waren deine Eltern dagegen?', bad: ['müssen', 'sollen'], why: '<i>waren dagegen</i> = karşıydılar → izin sorusu' },
  { m: 'dürfen', p: '2pl', s: 'Haben eure Eltern wirklich Ja gesagt? ___ ihr bis Mitternacht auf der Party bleiben?', bad: ['müssen', 'sollen'], why: '<i>Ja gesagt</i> = izin verdiler' },
  { m: 'dürfen', p: '3sg', s: 'Im Museum ___ man nicht fotografieren. An der Tür war ein Verbotsschild.', bad: ['müssen', 'wollen'], why: '<i>Verbotsschild</i> = yasak levhası' },
  { m: 'dürfen', p: '3sg', s: 'Paul ___ bei seinem Freund übernachten. Seine Mutter hat es endlich erlaubt.', bad: ['müssen', 'mögen'], why: '<i>erlaubt</i> = izin verdi' },
  { m: 'dürfen', p: '1sg', s: 'Nach der Operation ___ ich keinen Sport machen. Der Arzt hat es verboten.', bad: ['müssen', 'wollen'], why: '<i>verboten</i> = yasak' },
  { m: 'dürfen', p: '3pl', s: 'Die Kinder ___ im Treppenhaus nicht spielen. Der Hausmeister hat es verboten.', bad: ['müssen', 'wollen'], why: '<i>verboten</i> = yasak' },
  { m: 'müssen', p: '1sg', s: 'Ich ___ ein Taxi nehmen, weil kein Bus mehr gefahren ist.', bad: ['dürfen', 'mögen'], why: 'Otobüs yok, başka çare yok → zorunluluk' },
  { m: 'müssen', p: '1pl', s: 'Wir hatten kein Brot mehr. Deshalb ___ wir noch schnell einkaufen gehen.', bad: ['dürfen', 'mögen'], why: 'Ekmek bitmiş → zorunluluk' },
  { m: 'müssen', p: '1sg', s: 'Der Roman war so traurig, ich ___ die ganze Zeit weinen.', bad: ['dürfen', 'wollen', 'sollen'], why: 'Elinde olmadan ağlamak → <i>müssen</i>' },
  { m: 'müssen', p: '3sg', s: 'Das Auto war kaputt. Mein Vater ___ es in die Werkstatt bringen.', bad: ['dürfen', 'mögen'], why: 'Araba bozuk → zorunluluk' },
  { m: 'müssen', p: '1sg', s: 'Warum bist du nicht gekommen? – Ich ___ leider bis zehn Uhr arbeiten.', bad: ['dürfen', 'mögen', 'wollen'], why: '<i>leider</i> + mazeret → zorunluluk' },
  { m: 'müssen', p: '3sg', s: 'Anna war sehr krank und ___ eine Woche im Bett bleiben.', bad: ['dürfen', 'wollen', 'mögen'], why: 'Hasta → zorunluluk' },
  { m: 'müssen', p: '2sg', s: '___ du gestern lange warten? – Ja, fast eine Stunde! Das war furchtbar.', bad: ['dürfen', 'wollen'], why: 'Hoş olmayan zorunlu bekleyiş' },
  { m: 'müssen', p: '3pl', s: 'Meine Großeltern hatten keine Waschmaschine. Sie ___ die Wäsche mit der Hand waschen.', bad: ['dürfen', 'mögen'], why: 'Makine yok → zorunluluk' },
  { m: 'müssen', p: '2pl', s: 'War die Prüfung schwer? ___ ihr viel dafür lernen?', bad: ['dürfen', 'mögen'], why: 'Zor sınav → çok çalışma zorunluluğu' },
  { m: 'können', p: '3sg', s: 'Oskar ___ schon mit vier Jahren lesen. Das hat alle überrascht.', bad: ['müssen', 'sollen'], why: 'Küçük yaşta beceri' },
  { m: 'können', p: '1pl', s: 'Wir ___ die Adresse nicht finden und sind deshalb zu spät gekommen.', bad: ['dürfen', 'sollen', 'wollen'], why: 'Bulamadık → imkân/beceri' },
  { m: 'können', p: '1sg', s: 'Das Buch war so spannend, ich ___ einfach nicht aufhören.', bad: ['dürfen', 'sollen'], why: 'Bırakamadım → <i>können</i>' },
  { m: 'können', p: '3sg', s: 'Ohne Brille ___ mein Opa die Zeitung nicht lesen. Die Buchstaben waren zu klein für ihn.', bad: ['dürfen', 'wollen', 'sollen'], why: 'Harfler küçük, okuyamıyor → beceri/imkân' },
  { m: 'können', p: '1sg', s: 'Ich war erkältet und ___ nichts riechen.', bad: ['dürfen', 'wollen', 'sollen'], why: 'Koku alamıyordum → <i>können</i>' },
  { m: 'können', p: '2pl', s: '___ ihr letzte Nacht gut schlafen oder war es zu laut?', bad: ['müssen', 'sollen', 'dürfen'], why: 'Uyuyabildiniz mi? → <i>können</i>' },
  { m: 'können', p: '1sg', s: 'Tut mir leid, ich ___ dich nicht anrufen. Mein Akku war leer.', bad: ['dürfen', 'wollen', 'sollen'], why: 'Şarj bitmiş → imkân yok' },
  { m: 'können', p: '3sg', s: 'Lisa hatte kein Geld dabei und ___ das Hörbuch nicht bezahlen.', bad: ['dürfen', 'sollen', 'mögen'], why: 'Parası yok → ödeyemedi' },
  { m: 'können', p: '2sg', s: '___ du die Lehrerin verstehen oder hat sie zu schnell gesprochen?', bad: ['müssen', 'sollen', 'dürfen'], why: 'Anlayabildin mi? → <i>können</i>' },
  { m: 'können', p: '3pl', s: 'Meine Cousins waren sehr sportlich. Sie ___ schon als kleine Kinder super Ski fahren.', bad: ['müssen', 'sollen'], why: 'Sportif, iyi yapıyorlar → beceri' },
  { m: 'wollen', p: '1sg', s: 'Als Kind ___ ich Autorin werden. Das war mein großer Traum.', bad: ['müssen', 'dürfen'], why: '<i>Traum</i> = hayal → istek' },
  { m: 'wollen', p: '3sg', s: 'Tom hat sich so auf den Krimi gefreut. Er ___ ihn sofort lesen.', bad: ['dürfen', 'mögen', 'sollen'], why: 'Sevinç, heves → istek' },
  { m: 'wollen', p: '1pl', s: 'Wir hatten einen schönen Plan: Wir ___ am Sonntag wandern. Aber dann hat es geregnet.', bad: ['müssen', 'dürfen', 'mögen'], why: '<i>Plan</i> → istek/niyet' },
  { m: 'wollen', p: '2sg', s: 'Hier, ein Hörbuch für dich! Du ___ doch schon lange eins haben.', bad: ['müssen', 'dürfen', 'können'], why: 'Uzun zamandır istiyordun → istek' },
  { m: 'wollen', p: '2pl', s: '___ ihr nicht nach Wien fahren? – Doch, aber dann hatten wir keine Lust mehr.', bad: ['können', 'mögen', 'dürfen'], why: '<i>keine Lust mehr</i> → önceki istek/plan' },
  { m: 'wollen', p: '3sg', s: 'Das Kind ___ keine Suppe essen. Es hatte einfach keine Lust darauf.', bad: ['müssen', 'dürfen', 'sollen'], why: '<i>keine Lust</i> = canı istemiyor' },
  { m: 'wollen', p: '1sg', s: 'Warum hast du den Ratgeber gekauft? – Ich ___ mehr über gesunde Ernährung erfahren.', bad: ['dürfen', 'mögen'], why: 'Satın alma amacı → istek' },
  { m: 'wollen', p: '3sg', s: 'Meine Schwester hat sich nicht für Bücher interessiert. Sie ___ lieber Musik machen.', bad: ['müssen', 'sollen', 'dürfen'], why: '<i>lieber</i> = tercih → istek' },
  { m: 'wollen', p: '3pl', s: 'Die Kinder waren noch gar nicht müde. Sie ___ unbedingt noch eine Geschichte hören.', bad: ['müssen', 'dürfen', 'mögen'], why: '<i>unbedingt</i> + uykusu yok → istek' },
  { m: 'sollen', p: '1sg', s: 'Der Arzt hat mir einen Rat gegeben: Ich ___ mehr trinken.', bad: ['mögen', 'wollen'], why: '<i>Rat</i> = başkasının tavsiyesi' },
  { m: 'sollen', p: '2sg', s: 'Warum ist die Milch nicht da? Mama hat dich doch gebeten: Du ___ Milch kaufen!', bad: ['dürfen', 'mögen', 'wollen'], why: '<i>gebeten</i> = başkasının ricası' },
  { m: 'sollen', p: '1pl', s: 'Unsere Lehrerin hat uns eine Aufgabe gegeben: Wir ___ ein Gedicht schreiben.', bad: ['mögen', 'wollen'], why: '<i>Aufgabe</i> = verilen görev' },
  { m: 'sollen', p: '2pl', s: 'Papa hat euch doch gebeten: Ihr ___ nicht so laut sein!', bad: ['mögen', 'wollen', 'müssen'], why: '<i>gebeten</i> = başkasının ricası' },
  { m: 'sollen', p: '1sg', s: 'Meine Eltern waren gegen das Fernsehen. Sie meinten, ich ___ lieber ein gutes Buch lesen.', bad: ['dürfen', 'können'], why: '<i>Sie meinten</i> = başkasının tavsiyesi' },
  { m: 'sollen', p: '3sg', s: 'Die Ärztin hat meinem Vater geraten, er ___ weniger arbeiten.', bad: ['mögen', 'wollen'], why: '<i>geraten</i> = tavsiye etti' },
  { m: 'sollen', p: '3pl', s: 'Der Trainer hat den Spielern einen Rat gegeben: Sie ___ mehr schlafen.', bad: ['mögen', 'wollen'], why: '<i>Rat</i> = tavsiye' },
  { m: 'mögen', p: '1sg', s: 'Ich ___ als Kind keinen Fisch. Heute esse ich ihn sehr gern.', bad: ['müssen', 'sollen'], why: 'İkinci fiil yok, nesne var: bir şeyi sevmek' },
  { m: 'mögen', p: '2sg', s: '___ du früher Märchen? – Ja, besonders Rotkäppchen!', bad: ['müssen', 'sollen', 'können'], why: 'İkinci fiil yok: masalları sever miydin?' },
  { m: 'mögen', p: '3sg', s: 'Mein Bruder ___ seinen Lehrer nicht. Er hat ihn furchtbar gefunden.', bad: ['müssen', 'können', 'sollen'], why: '<i>furchtbar gefunden</i> → sevmiyordu' },
  { m: 'mögen', p: '2pl', s: 'Welche Bücher ___ ihr als Kinder am liebsten?', bad: ['müssen', 'sollen', 'dürfen'], why: '<i>am liebsten</i> + ikinci fiil yok → en çok sevmek' },
  { m: 'mögen', p: '1pl', s: 'Wir ___ unsere Nachbarin sehr. Sie war immer nett zu uns.', bad: ['müssen', 'sollen', 'dürfen', 'können'], why: 'Bir kişiyi sevmek' },
  { m: 'mögen', p: '3pl', s: 'Meine Großeltern ___ Krimis sehr. Sie hatten mehr als hundert.', bad: ['müssen', 'können', 'sollen'], why: 'İkinci fiil yok: polisiye sevmek' },
  { m: 'mögen', p: '3sg', s: 'Julia ___ die Schule überhaupt nicht. Sie hat sich immer auf die Ferien gefreut.', bad: ['sollen', 'dürfen', 'können'], why: 'İkinci fiil yok: okulu sevmiyordu' },
  { m: 'mögen', p: '1sg', s: 'Am liebsten ___ ich Hörbücher. Selbst lesen war mir zu anstrengend.', bad: ['müssen', 'sollen', 'können'], why: '<i>am liebsten</i> + ikinci fiil yok → en çok sevmek' },
];
const atStart = (s) => /(^|[.?!] )___/.test(s);
const ctxNote = (c) => `${c.why} → <b>${c.m}</b> (${MODAL[c.m].tr}); ${formNote(c.m, c.p)}`;

// Coherent texts; {verb:person} = gap. Five sentences are sampled in order, each one works alone.
const TEXTS = [
  ['Lesen – mein Hobby', [
    'Mit sechs Jahren {können:1sg} ich endlich selbst lesen.', 'Meine Mutter {müssen:3sg} mir jeden Abend eine Geschichte vorlesen.',
    'Am liebsten {mögen:1sg} ich Märchen.', 'Um neun Uhr {sollen:1sg} ich eigentlich schlafen.', 'Abends {wollen:1sg} ich immer noch eine Seite lesen.',
    'Oft habe ich heimlich gelesen, und meine Eltern {dürfen:3pl} das nicht wissen.', 'Mit zwölf Jahren {dürfen:1sg} ich endlich Krimis lesen.', 'Später {wollen:1sg} ich dann selbst ein Buch schreiben.']],
  ['Julias Schulzeit', [
    'Julia {mögen:3sg} die Schule nicht besonders.', 'Sie {müssen:3sg} jeden Morgen um sechs Uhr aufstehen.', 'Im Unterricht {dürfen:3sg} man nicht essen.',
    'Alle Schüler {müssen:3pl} lange Gedichte lernen.', 'Mathematik {können:3sg} Julia sehr gut.', 'Einmal {sollen:3sg} sie vor der ganzen Klasse singen.',
    'In der Pause {wollen:3sg} Julia immer Comics lesen.', 'Nach der Schule {können:3sg} sie endlich ihre Freunde treffen.']],
  ['Als meine Großeltern Kinder waren', [
    'Meine Großeltern {können:3pl} als Kinder nicht fernsehen, denn es gab zu Hause keinen Fernseher.', 'Beide {müssen:3pl} viel im Haushalt helfen.', 'Mein Großvater {wollen:3sg} eigentlich Lehrer werden.',
    'Mit 14 Jahren {müssen:3sg} mein Großvater schon arbeiten.', 'Meine Großmutter {mögen:3sg} Bücher sehr.', 'Leider {können:3sg} die Familie nur wenige Bücher kaufen.',
    'Abends {dürfen:3pl} die Kinder manchmal Radio hören.', 'Sonntags {sollen:3pl} alle zusammen spazieren gehen.']],
  ['Unser Urlaub', [
    'Letztes Jahr {wollen:1pl} wir ans Meer fahren.', 'Am ersten Tag {können:1pl} wir das Hotel nicht finden.', 'Im Hotel {dürfen:3sg} unser Hund leider nicht übernachten.',
    'Eine Nacht {müssen:1pl} wir im Auto schlafen.', 'Die Kinder {mögen:3pl} den Strand sofort.', 'Mein Mann {wollen:3sg} jeden Tag am Strand liegen.',
    'Ich {können:1sg} endlich in Ruhe meinen Roman lesen.', 'Am letzten Tag {müssen:1pl} wir leider sehr früh aufstehen.']],
  ['Fragen an euch: Wie war eure Kindheit?', [
    '{Mögen:2pl} ihr als Kinder Märchen?', '{Dürfen:2pl} ihr abends lange fernsehen?', '{Müssen:2pl} ihr oft euer Zimmer aufräumen?', 'Mia, {können:2sg} du schon vor der Schule lesen?',
    'Jan, {wollen:2sg} du früher auch Fußballprofi werden?', '{Sollen:2pl} ihr ein Instrument lernen?', 'Und du, Lea: {Dürfen:2sg} du als Kind Comics lesen?', 'Welche Bücher {müssen:2pl} ihr in der Schule lesen?']],
  ['Krank im Bett', [
    'Letzte Woche war ich krank und {können:1sg} nicht zur Arbeit gehen.', 'Ich {müssen:1sg} drei Tage im Bett bleiben.', 'Der Arzt hat gesagt, ich {sollen:1sg} viel Tee trinken.',
    'Sport {dürfen:1sg} ich natürlich nicht machen.', 'Meine Freunde {wollen:3pl} mich jeden Tag besuchen.', 'Die Kinder {dürfen:3pl} nicht in mein Zimmer kommen.',
    'Im Bett {können:1sg} ich endlich viele Zeitschriften lesen.', 'Meine Schwester {müssen:3sg} für mich einkaufen gehen.']],
  ['Mein erster Tag im Büro', [
    'An meinem ersten Tag {müssen:1sg} ich schon um sieben Uhr im Büro sein.', 'Zuerst {sollen:1sg} ich ein langes Formular ausfüllen.', 'Leider {können:1sg} ich den Computer nicht anmachen.',
    'Die Kollegen {wollen:3pl} mir sofort helfen.', 'Mein Chef {können:3sg} meinen Namen nicht richtig aussprechen.', 'Mittags {dürfen:1pl} wir eine Stunde Pause machen.',
    'Ich {mögen:1sg} die Kollegen sofort.', 'Um vier Uhr {dürfen:1sg} ich nach Hause gehen.']],
  ['Neu in Deutschland', [
    'Vor zwei Jahren {wollen:1pl} wir in Deutschland Deutsch lernen.', 'Am Anfang {können:1pl} wir nur wenige Wörter sagen.', 'Im Kurs {dürfen:1pl} wir nur Deutsch sprechen.',
    'Jeden Tag {müssen:1pl} wir Hausaufgaben machen.', 'Unsere Lehrerin {mögen:1pl} wir sehr.', 'Einmal {sollen:1pl} wir im Kurs ein Buch vorstellen.',
    'Mein Freund {wollen:3sg} über einen Comic sprechen.', 'Nach sechs Monaten {können:1pl} wir schon eine deutsche Zeitung lesen.']],
];
const lowerFirst = (s) => s.charAt(0).toLowerCase() + s.slice(1);

export default {
  id: 'modal-praeteritum',
  unit: 'L20',
  title: 'Modalverben im Präteritum',
  short: 'konnte, wollte, durfte, sollte, musste, mochte: Umlaut yok, -te- var. möchten → wollte.',
  explanation: `
<p>Geçmişten söz ederken modal fiiller neredeyse her zaman <b>Präteritum</b>'da kullanılır (<i>Ich durfte keine Comics lesen</i>).</p>
<table class="tbl"><tr><th></th><th>können</th><th>wollen</th><th>dürfen</th><th>sollen</th><th>müssen</th><th>mögen</th></tr>
<tr><td>ich</td><td>konn<b>te</b></td><td>woll<b>te</b></td><td>durf<b>te</b></td><td>soll<b>te</b></td><td>muss<b>te</b></td><td>moch<b>te</b></td></tr>
<tr><td>du</td><td>konn<b>test</b></td><td>woll<b>test</b></td><td>durf<b>test</b></td><td>soll<b>test</b></td><td>muss<b>test</b></td><td>moch<b>test</b></td></tr>
<tr><td>er/es/sie</td><td>konn<b>te</b></td><td>woll<b>te</b></td><td>durf<b>te</b></td><td>soll<b>te</b></td><td>muss<b>te</b></td><td>moch<b>te</b></td></tr>
<tr><td>wir</td><td>konn<b>ten</b></td><td>woll<b>ten</b></td><td>durf<b>ten</b></td><td>soll<b>ten</b></td><td>muss<b>ten</b></td><td>moch<b>ten</b></td></tr>
<tr><td>ihr</td><td>konn<b>tet</b></td><td>woll<b>tet</b></td><td>durf<b>tet</b></td><td>soll<b>tet</b></td><td>muss<b>tet</b></td><td>moch<b>tet</b></td></tr>
<tr><td>sie/Sie</td><td>konn<b>ten</b></td><td>woll<b>ten</b></td><td>durf<b>ten</b></td><td>soll<b>ten</b></td><td>muss<b>ten</b></td><td>moch<b>ten</b></td></tr></table>
<p><b>Kural:</b> Umlaut düşer (k<b>ö</b>nnen → k<b>o</b>nnte, d<b>ü</b>rfen → d<b>u</b>rfte, m<b>ü</b>ssen → m<b>u</b>sste). <i>mögen</i>'de ayrıca g → ch olur: mo<b>ch</b>te. <i>ich</i> ve <i>er/es/sie</i> biçimleri aynıdır.</p>
<p><b>möchten</b> fiilinin kendi geçmişi yoktur → <b>wollte</b>: <i>Ich möchte ins Kino gehen. → Gestern wollte ich ins Kino gehen.</i></p>
<table class="tbl"><tr><th>Fiil</th><th>Anlam</th><th>Örnek</th></tr>
<tr><td>konnte</td><td>-ebiliyordu (beceri, imkân)</td><td><i>Oskar konnte schon mit vier Jahren lesen.</i></td></tr>
<tr><td>durfte (nicht)</td><td>izni vardı (yoktu)</td><td><i>Julia durfte nicht fernsehen. Es war verboten.</i></td></tr>
<tr><td>musste</td><td>zorundaydı</td><td><i>Wir mussten oft Verwandte besuchen.</i></td></tr>
<tr><td>sollte</td><td>başkası istedi / tavsiye etti</td><td><i>Der Arzt hat gesagt, ich sollte mehr trinken.</i></td></tr>
<tr><td>wollte</td><td>istiyordu, niyeti vardı</td><td><i>Als Kind wollte ich Autorin werden.</i></td></tr>
<tr><td>mochte</td><td>severdi (genelde ikinci fiil yok)</td><td><i>Ich mochte keine Schulbücher.</i></td></tr></table>
<p><b>Kelime sırası:</b> modal fiil 2. sırada, asıl fiil mastar hâlinde <b>en sonda</b>. Yan cümlede modal fiil <b>en sona</b> gider:</p>
<p class="ex">Früher <u>durfte</u> ich keine Comics <u>lesen</u>.<br><u>Durftest</u> du Comics <u>lesen</u>?<br>…, weil ich keine Comics lesen <u>durfte</u>.</p>
<p><b>Perfekt (derste gösterildi):</b> <i>haben</i> + … + mastar + modal fiilin <b>mastarı</b> (çift mastar). Partizip II (gekonnt) kullanılmaz:</p>
<p class="ex">Ich <u>habe</u> heute Abend mit dir ins Kino <u>gehen können</u>. = Ich <u>konnte</u> heute Abend mit dir ins Kino <u>gehen</u>.</p>
<p>İkisi aynı anlama gelir; günlük dilde Präteritum daha yaygındır. Yardımcı fiil her zaman <b>haben</b>'dir (gehen ile bile).</p>
<p><b>Tipik hatalar:</b></p>
<ul>
<li><i>könnte, müsste, dürfte, möchte</i> geçmiş zaman <b>değildir</b> (Konjunktiv II: -ebilirdi, isterdi). Geçmiş: <i>konnte, musste, durfte, mochte</i>.</li>
<li><i>nicht müssen</i> = zorunda olmamak; <i>nicht dürfen</i> = yasak. <i>Ich durfte nicht fernsehen</i> ≠ <i>Ich musste nicht fernsehen</i>.</li>
<li><i>er durftet</i> ✗ → <i>er durfte</i> (3. tekil kişide -t eklenmez).</li>
</ul>`,
  generators: [
    {
      id: 'choice', label: 'Hangi modal fiil uyar?', weight: 3,
      make(rng) {
        const c = rng.pick(CTX);
        const start = atStart(c.s);
        const f = (m) => (start ? cap(prat(m, c.p)) : prat(m, c.p));
        const right = f(c.m);
        const choices = rng.shuffle([right, ...rng.sample(c.bad, 2).map(f)]);
        return { kind: 'mc', instruction: 'Was passt? Kreuzen Sie an.', stem: c.s, choices, answer: choices.indexOf(right), explain: `${ctxNote(c)}.` };
      },
    },
    {
      id: 'testform', label: 'Test: fiili seç ve doğru biçimi yaz', weight: 4,
      make(rng) {
        const items = rng.sample(CTX, 4);
        const segments = [];
        items.forEach((c, i) => {
          const pair = rng.shuffle([c.m, rng.pick(c.bad)]);
          const [a, b] = c.s.split('___');
          segments.push(`${letter(i)}${a}`, { gap: true, answers: [atStart(c.s) ? cap(prat(c.m, c.p)) : prat(c.m, c.p)], width: 10 }, ` (${pair.join(' / ')})${b}${i < items.length - 1 ? '\n' : ''}`);
        });
        return {
          kind: 'gaps', instruction: 'Was ist richtig? Wählen Sie das Modalverb und ergänzen Sie die richtige Form im Präteritum.', segments,
          explain: items.map((c, i) => `${letter(i)}${ctxNote(c)}`).join('<br>'),
        };
      },
    },
    {
      id: 'text', label: 'Metin: Präteritum ile tamamla', weight: 4,
      make(rng) {
        const [title, sents] = rng.pick(TEXTS);
        const idx = rng.sample(sents.map((_, i) => i), 5).sort((a, b) => a - b);
        const segments = [`${title}\n`];
        const notes = [];
        idx.forEach((k, i) => {
          const m = sents[k].match(/^(.*)\{([^:]+):(\w+)\}(.*)$/);
          const verb = lowerFirst(m[2]);
          const form = prat(verb, m[3]);
          segments.push(letter(i) + m[1], { gap: true, answers: [m[2] !== verb ? cap(form) : form], width: 10 }, ` (${verb})${m[4]}${i < idx.length - 1 ? '\n' : ''}`);
          notes.push(letter(i) + formNote(verb, m[3]));
        });
        return { kind: 'gaps', instruction: 'Ergänzen Sie im Präteritum.', segments, explain: notes.join('<br>') };
      },
    },
    {
      id: 'transform', label: 'Präsens → Präteritum', weight: 3,
      make(rng) {
        const items = [];
        const used = new Set();
        while (items.length < 3) {
          const f = rng.pick(PHRASES);
          if (used.has(f.m)) continue;
          used.add(f.m);
          items.push({ f, s: pickSubj(rng) });
        }
        const segments = [];
        const notes = [];
        items.forEach(({ f, s }, i) => {
          segments.push(`${letter(i)}${cap(s.de)} ${pres(f.m, s.p)} ${tail(f)}. → ${past(f)} `, { gap: true, answers: [prat(f.m, s.p)], width: 10 });
          if (f.inf) segments.push(` ${s.de} ${flat(f)} `, { gap: true, answers: [f.inf], width: 10 }, '.');
          else segments.push(` ${s.de} ${flat(f)}.`);
          if (i < items.length - 1) segments.push('\n');
          notes.push(`${letter(i)}${formNote(f.m, s.p)}${f.inf ? `; <i>${f.inf}</i> mastar olarak sonda kalır` : ''}`);
        });
        return { kind: 'gaps', instruction: 'Schreiben Sie die Sätze im Präteritum.', segments, explain: notes.join('<br>') };
      },
    },
    {
      id: 'order', label: 'Cümle kur', weight: 3,
      make(rng) {
        const f = rng.pick(PHRASES);
        const type = rng.pick(['main', 'main', 'sub', 'ask']);
        const s = type === 'ask' ? rng.pick(SUBJ.filter((x) => ['2sg', '2pl', '3sg', '3pl'].includes(x.p) && x.de !== 'er')) : pickSubj(rng);
        const v = prat(f.m, s.p);
        const rest = [...chunks(f), ...(f.inf ? [f.inf] : [])];
        const right = type === 'sub' ? [s.de, ...rest, v] : [v, s.de, ...rest];
        const prefix = { main: past(f), sub: 'Ich weiß noch, dass', ask: '' }[type];
        const suffix = type === 'ask' ? '?' : '.';
        const why = {
          main: `<i>${past(f)}</i> 1. sırada → modal fiil <b>${v}</b> 2. sırada, özne ondan sonra gelir${f.inf ? `; <i>${f.inf}</i> en sonda` : ''}`,
          sub: `<i>dass</i> yan cümlesinde çekimli modal fiil <b>${v}</b> en sona gider${f.inf ? `, mastar (<i>${f.inf}</i>) ondan önce gelir` : ''}`,
          ask: `Evet/hayır sorusunda modal fiil <b>${v}</b> en başta${f.inf ? `, <i>${f.inf}</i> en sonda` : ''}`,
        }[type];
        const sent = (type === 'ask' ? cap(right.join(' ')) : `${prefix} ${right.join(' ')}`) + suffix;
        let tokens = rng.shuffle(right);
        if (tokens.join() === right.join()) tokens = right.slice().reverse();
        return {
          kind: 'order', instruction: type === 'ask' ? 'Schreiben Sie eine Ja-/Nein-Frage.' : 'Schreiben Sie den Satz.',
          ...(prefix ? { prefix } : {}), tokens, accept: [right], answerText: sent, explain: `${why}. ${formNote(f.m, s.p)}.`,
        };
      },
    },
    {
      id: 'perfekt', label: 'Perfekt: çift mastar', weight: 2,
      make(rng) {
        const f = rng.pick(PHRASES.filter((x) => x.inf && x.m !== 'möchten'));
        const s = pickSubj(rng);
        const h = HABEN[pi(s.p)];
        const t = past(f);
        const pratS = `${t} ${prat(f.m, s.p)} ${s.de} ${tail(f)}.`;
        const perfS = `${t} ${h} ${s.de} ${tail(f)} ${f.m}.`;
        const rule = `Modal fiil başka bir fiille birlikteyse Perfekt: <b>${h}</b> + … + <b>${f.inf} ${f.m}</b> (çift mastar).`;
        const mode = rng.pick(['toPerf', 'toPrat', 'gap']);
        if (mode === 'gap') {
          return {
            kind: 'gaps', instruction: 'Schreiben Sie den Satz im Perfekt.',
            segments: [`${pratS}\n= ${t} `, { gap: true, answers: [h], width: 8 }, ` ${s.de} ${tail(f)} `, { gap: true, answers: [f.m], width: 10 }, '.'],
            explain: `${rule} Partizip II kullanılmaz.`,
          };
        }
        if (mode === 'toPerf') {
          const part = `ge${MODAL[f.m].stem}t`;
          const choices = rng.shuffle([perfS, `${t} ${h} ${s.de} ${tail(f)} ${part}.`, `${t} ${SEIN[pi(s.p)]} ${s.de} ${tail(f)} ${f.m}.`]);
          return {
            kind: 'mc', instruction: 'Welcher Satz im Perfekt ist richtig?', stem: pratS, choices, answer: choices.indexOf(perfS),
            explain: `${rule} <i>${part}</i> burada olmaz; yardımcı fiil <i>sein</i> değil, her zaman <i>haben</i>.`,
          };
        }
        const others = rng.sample(['können', 'müssen', 'dürfen', 'wollen', 'sollen'].filter((m) => m !== f.m), 2);
        const choices = rng.shuffle([pratS, ...others.map((m) => `${t} ${prat(m, s.p)} ${s.de} ${tail(f)}.`)]);
        return {
          kind: 'mc', instruction: 'Welcher Satz bedeutet das Gleiche? Kreuzen Sie an.', stem: perfS, choices, answer: choices.indexOf(pratS),
          explain: `Sondaki mastar <b>${f.m}</b> modal fiili gösterir → Präteritum <b>${prat(f.m, s.p)}</b>. ${rule}`,
        };
      },
    },
  ],
};
