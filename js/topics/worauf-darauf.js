// L18 — Fragewörter und Präpositionaladverbien: worauf/darauf (Sachen) – auf wen/auf ihn (Personen)
import { np, PRON, CASE_TR, cap } from '../lib/de.js';
import { REK, orders } from './verben-praep.js';

const VOWEL = /^[aeiouäöü]/;
const wo = (p) => `wo${VOWEL.test(p) ? 'r' : ''}${p}`;
const da = (p) => `da${VOWEL.test(p) ? 'r' : ''}${p}`;
const wer = (r) => `${r.p} ${r.c === 'akk' ? 'wen' : 'wem'}`;

// Things: verb | question after the question word | noun phrase | extra after it | sentence after "Darauf"
const THINGS = `
freuenAuf|freust du dich|def m Sommer||freue ich mich schon sehr
freuenAuf|freuen sich die Kinder|def pl Ferien||freuen sie sich seit Wochen
freuenAuf|freut ihr euch|unser f Reise|nach Rom|freuen wir uns schon lange
freuenAuf|freut sich Leon|sein m Geburtstag||freut er sich schon sehr
freuenUeber|hast du dich so gefreut|dein f Postkarte|aus Wien|habe ich mich wirklich gefreut
freuenUeber|hat sich deine Mutter gefreut|def pl Blumen|von uns|hat sie sich sehr gefreut
aergern|ärgerst du dich|mein n alt Auto||ärgere ich mich jeden Tag
aergern|ärgert sich dein Vater|def m Verkehr|in der Stadt|ärgert er sich oft
aergern|habt ihr euch geärgert|def n schlecht Wetter|im Urlaub|haben wir uns sehr geärgert
interessieren|interessierst du dich|def f deutsch Geschichte||interessiere ich mich schon lange
interessieren|interessiert sich Mia|none f Musik||interessiert sie sich sehr
interessieren|interessieren sich deine Freunde|none m Wintersport||interessieren sie sich besonders
lust|hast du heute Lust|ein n groß Eis||habe ich immer Lust
lust|habt ihr am Wochenende Lust|ein f Radtour|am See|haben wir wirklich Lust
lust|hat Emma keine Lust|def f Schule||hat sie heute keine Lust
denken|denkst du gerade|def f Prüfung|am Montag|denke ich schon den ganzen Tag
denken|denkt dein Opa gern|sein f Kindheit||denkt er sehr oft
denken|müssen wir noch denken|def pl Fahrkarten||müssen wir unbedingt denken
sprechenUeber|sprecht ihr in der Pause|def n Wetter||sprechen wir fast jeden Tag
sprechenUeber|habt ihr im Kurs gesprochen|def pl Jahreszeiten||haben wir lange gesprochen
warten|wartest du|def m Bus|ins Zentrum|warte ich schon zwanzig Minuten
warten|warten die Gäste|ihr n Essen||warten sie seit einer Stunde
beschweren|hat sich der Gast beschwert|def m Lärm|im Hotel|hat er sich zweimal beschwert
kuemmern|kümmert sich dein Bruder|def m Garten||kümmert er sich jeden Samstag
traeumen|träumst du|ein f Reise|nach Island|träume ich schon lange
traeumen|träumt Max|ein m schnell Sportwagen||träumt er jede Nacht
traeumen|träumt ihr|ein n Haus|am Meer|träumen wir seit Jahren
zufrieden|bist du so zufrieden|mein f neu Wohnung||bin ich wirklich sehr zufrieden
zufrieden|sind die Touristen unzufrieden|def n Hotel||sind sie gar nicht zufrieden
`.trim().split('\n').map(parse);
// Persons: … | sentence with ___ for preposition + pronoun
const PEOPLE = `
freuenAuf|freust du dich|mein f Tante|aus Berlin|ich freue mich schon sehr ___
freuenAuf|freuen sich die Kinder|ihr m Opa||sie freuen sich sehr ___
aergern|ärgerst du dich|mein m Chef||ich ärgere mich oft ___
aergern|hast du dich geärgert|mein pl Nachbarn||ich habe mich sehr ___ geärgert
interessieren|interessiert sich Ben|def f neu Studentin||er interessiert sich sehr ___
denken|denkst du|mein m Freund|in Spanien|ich denke jeden Tag ___
denken|denkt Lara so oft|ihr pl Eltern||sie denkt jeden Abend ___
warten|wartest du|mein f Schwester||ich warte schon lange ___
warten|warten die Schüler|ihr m Lehrer||sie warten seit zehn Minuten ___
beschweren|hat sich Frau Wolf beschwert|def m Kellner||sie hat sich ___ beschwert
kuemmern|kümmert sich deine Mutter|mein f Oma||sie kümmert sich jeden Tag ___
kuemmern|kümmerst du dich heute|def pl Kinder||ich kümmere mich gern ___
traeumen|hast du geträumt|mein f alt Lehrerin||ich habe heute Nacht ___ geträumt
zufrieden|ist die Chefin zufrieden|def m neu Kollege||sie ist sehr zufrieden ___
sprechenMit|hast du gerade gesprochen|mein f Ärztin||ich habe lange ___ gesprochen
sprechenMit|möchten Sie sprechen|def m Direktor||ich möchte heute noch ___ sprechen
treffen|triffst du dich heute Abend|mein pl Freunde||ich treffe mich oft ___
treffen|trifft sich Eva am Samstag|ihr m Cousin||sie trifft sich jede Woche ___
telefoniererenX|hast du so lange telefoniert|mein f Mutter||ich habe eine Stunde ___ telefoniert
telefoniererenX|telefoniert Jan jeden Abend|sein f Freundin||er telefoniert jeden Abend ___
`.trim().replace(/telefoniererenX/g, 'telefonieren').split('\n').map(parse);

// "darauf, dass …" (lesson notes Lektion 18): the da-word announces a whole clause
const DASS = [
  ['Ich interessiere mich [dafür], wie man Filme macht.', 'sich interessieren für'], ['Mein Bruder interessiert sich [dafür], wie alte Autos funktionieren.', 'sich interessieren für'],
  ['Ich erinnere mich [daran], dass wir als Kinder hier gespielt haben.', 'sich erinnern an'], ['Erinnerst du dich [daran], dass heute Gäste kommen?', 'sich erinnern an'],
  ['Die Chefin ist [damit] zufrieden, dass alles pünktlich fertig ist.', 'zufrieden sein mit'], ['Ich bin [damit] zufrieden, dass du mich jeden Tag anrufst.', 'zufrieden sein mit'],
  ['Ich ärgere mich [darüber], dass der Bus immer zu spät kommt.', 'sich ärgern über'], ['Mein Vater ärgert sich [darüber], dass ich so viel Geld ausgebe.', 'sich ärgern über'], ['Wir haben uns [darüber] geärgert, dass das Schwimmbad geschlossen war.', 'sich ärgern über'],
  ['Wir warten [darauf], dass der Regen aufhört.', 'warten auf'], ['Die Schüler warten [darauf], dass die Ferien beginnen.', 'warten auf'], ['Ich warte [darauf], dass mein Visum kommt.', 'warten auf'],
  ['Wir hoffen [darauf], dass das Wetter besser wird.', 'hoffen auf'], ['Lena träumt [davon], dass sie ein eigenes Café hat.', 'träumen von'], ['Ich träume [davon], dass wir einmal nach Australien reisen.', 'träumen von'],
  ['Denk bitte [daran], dass morgen alle Geschäfte geschlossen sind.', 'denken an'], ['Ich muss immer [daran] denken, dass bald die Prüfung ist.', 'denken an'],
  ['Die Gäste haben sich [darüber] beschwert, dass das Zimmer schmutzig war.', 'sich beschweren über'], ['Unsere Nachbarin beschwert sich [darüber], dass wir laut Musik hören.', 'sich beschweren über'],
  ['Ich freue mich [darüber], dass du gekommen bist.', 'sich freuen über (olmuş bir şey)'], ['Oma hat sich [darüber] gefreut, dass wir sie besucht haben.', 'sich freuen über (olmuş bir şey)'],
  ['Wir freuen uns [darauf|darüber], dass ihr uns im Sommer besucht.', 'sich freuen auf (gelecekteki bir şey)'], ['Kannst du dich bitte [darum] kümmern, dass die Kinder pünktlich essen?', 'sich kümmern um'], ['Frau Wolf kümmert sich [darum], dass alle Gäste ein Zimmer bekommen.', 'sich kümmern um'],
].map(([s, v]) => { const [, pre, a, post] = /^(.*)\[([^\]]+)\](.*)$/.exec(s); return { pre, answers: a.split('|'), post, v }; });

function parse(line) {
  const [v, q, spec, extra, more] = line.split('|');
  const w = spec.split(' ');
  const r = REK[v], n = w[w.length - 1];
  const noun = { sg: n, pl: n, g: w[1], nDekl: { Kollege: 'Kollegen' }[n] };
  const phrase = `${r.p} ${np(noun, w[0], r.c, w.length === 4 ? w[2] : null)}`;
  return { v, r, q, g: w[1], a: `${phrase}${extra ? ` ${extra}` : ''}`, more };
}

// Yes/no question with the full phrase → answer with darauf / auf ihn. t: S = thing, P = person (g = gender of the pronoun)
const ANSWERS = `
freuenAuf|S|Freust du dich auf den Winter?|Ja, ich freue mich sehr ___.
freuenAuf|S|Freut ihr euch auf das Konzert am Samstag?|Ja, wir freuen uns schon lange ___.
freuenAuf|P:f|Freust du dich auf deine Schwester?|Ja, ich freue mich sehr ___.
freuenAuf|P:pl|Freut ihr euch auf eure Großeltern?|Ja, wir freuen uns schon ___.
freuenUeber|S|Hat sich Oma über die Karte gefreut?|Ja, sie hat sich sehr ___ gefreut.
aergern|S|Ärgerst du dich über den Regen?|Nein, ich ärgere mich nie ___.
aergern|S|Ärgern sich die Leute über die Preise?|Ja, alle ärgern sich ___.
aergern|P:m|Ärgerst du dich manchmal über deinen Bruder?|Ja, ich ärgere mich oft ___.
aergern|P:pl|Hast du dich über deine Kollegen geärgert?|Ja, ich habe mich heute ___ geärgert.
interessieren|S|Interessiert sich Paul für Kunst?|Nein, er interessiert sich gar nicht ___.
interessieren|S|Interessierst du dich für das Klima in Kasachstan?|Ja, ich interessiere mich sehr ___.
interessieren|P:f|Interessiert sich Jan für Maria?|Ja, er interessiert sich sehr ___.
lust|S|Hast du Lust auf einen Spaziergang?|Nein, bei dieser Kälte habe ich keine Lust ___.
lust|S|Habt ihr Lust auf eine heiße Suppe?|Ja, wir haben große Lust ___.
denken|S|Denkst du bitte an den Regenschirm?|Ja, ich denke ___.
denken|S|Denkt ihr noch oft an euren Urlaub in Schweden?|Ja, wir denken jeden Tag ___.
denken|P:m|Denkst du oft an deinen Großvater?|Ja, ich denke oft ___.
denken|P:f|Denkt Emil immer noch an seine alte Freundin?|Ja, er denkt immer noch ___.
sprechenUeber|S|Sprecht ihr im Kurs über die Prüfung?|Ja, wir sprechen morgen ___.
sprechenUeber|S|Habt ihr über das Problem gesprochen?|Ja, wir haben gestern ___ gesprochen.
warten|S|Wartest du auch auf den Zug nach Köln?|Ja, ich warte schon eine Stunde ___.
warten|P:m|Wartet ihr auf Herrn Kaya?|Ja, wir warten seit zehn Minuten ___.
warten|P:pl|Wartest du auf deine Freunde?|Ja, ich warte hier ___.
kuemmern|S|Kümmerst du dich um das Essen?|Ja, ich kümmere mich ___.
kuemmern|P:m|Kümmert sich deine Tante um deinen Opa?|Ja, sie kümmert sich jeden Tag ___.
beschweren|S|Hat sich der Gast über den Lärm beschwert?|Ja, er hat sich sofort ___ beschwert.
traeumen|S|Träumst du von einem Haus am Meer?|Ja, ich träume schon lange ___.
traeumen|S|Hast du schon einmal von einer Prüfung geträumt?|Ja, ich träume oft ___.
traeumen|P:f|Hast du von deiner Lehrerin geträumt?|Ja, ich habe heute Nacht ___ geträumt.
zufrieden|S|Bist du zufrieden mit deinem Zimmer?|Nein, ich bin gar nicht zufrieden ___.
zufrieden|S|Wart ihr mit dem Wetter zufrieden?|Ja, wir waren sehr zufrieden ___.
zufrieden|P:m|Ist die Chefin mit dem neuen Kollegen zufrieden?|Ja, sie ist sehr zufrieden ___.
sprechenMit|P:f|Hast du schon mit Frau Berger gesprochen?|Nein, ich spreche morgen ___.
sprechenMit|P:pl|Sprichst du oft mit deinen Nachbarn?|Ja, ich spreche fast jeden Tag ___.
treffen|P:m|Triffst du dich heute mit deinem Freund?|Ja, ich treffe mich um acht ___.
telefonieren|P:pl|Telefonierst du oft mit deinen Eltern?|Ja, ich telefoniere jeden Sonntag ___.
`.trim().split('\n').map((l) => {
  const [v, t, q, a] = l.split('|');
  const r = REK[v], g = t.split(':')[1];
  return { v, r, q, a, g, person: !!g, right: g ? `${r.p} ${PRON[r.c][g]}` : da(r.p) };
});

const WHY = (r) => `<b>${r.de}</b> + ${CASE_TR[r.c]}.`;
const rNote = (p) => (VOWEL.test(p) ? ` (<i>${p}</i> ünlüyle başlıyor → araya <b>r</b> girer)` : '');
const whyThing = (r) => `${WHY(r)} Cevap bir <b>şey</b> → <i>wo${VOWEL.test(r.p) ? '(r)' : ''} + ${r.p}</i> = <b>${wo(r.p)}</b>${rNote(r.p)}.`;
const whyPerson = (r) => `${WHY(r)} Cevap bir <b>kişi</b> → edat + ${r.c === 'akk' ? 'wen (Akk.)' : 'wem (Dat.)'} = <b>${wer(r)}</b>.`;
const whyDa = (it) => (it.person
  ? `${WHY(it.r)} Söz edilen bir <b>kişi</b> → edat + kişi zamiri (${CASE_TR[it.r.c]}) = <b>${it.right}</b>; <i>${da(it.r.p)}</i> yalnızca şeyler içindir.`
  : `${WHY(it.r)} Söz edilen bir <b>şey</b> → <b>${it.right}</b>${rNote(it.r.p)}; edat + zamir yalnızca kişiler içindir.`);
const abc = (i) => String.fromCharCode(97 + i);
const similar = (r) => [...new Set(Object.values(REK).map((x) => x.p))].filter((p) => p !== r.p);

// [gap answers …] in {}: alternatives separated by /
const TEXTS = [
  ['Wochenendpläne', `■ {Worauf} hast du am Wochenende Lust?
▲ {Auf} eine Wanderung in den Bergen.
■ Oh ja, {darauf} habe ich auch Lust! {Mit wem} gehst du?
▲ {Mit} meiner Schwester. Ich telefoniere heute Abend {mit ihr}.`, 'Lust haben auf + Akk.: şey → <b>worauf / darauf</b>. gehen/telefonieren mit + Dat.: kişi → <b>mit wem / mit ihr</b>.'],
  ['Im Büro', `■ Du siehst nicht glücklich aus. {Worüber} ärgerst du dich?
▲ {Über} mein neues Büro. Es ist so kalt!
■ {Darüber} ärgere ich mich auch. Sprich doch {mit} dem Chef!
▲ {Mit ihm} habe ich schon gesprochen. Er kümmert sich morgen {darum}.`, 'sich ärgern über: şey → <b>worüber / darüber</b>. sprechen mit: kişi → <b>mit ihm</b>. sich kümmern um: şey → <b>darum</b>.'],
  ['Träume', `■ {Wovon} träumst du?
▲ {Von} einer Reise nach Australien. {Davon} träume ich schon seit Jahren.
■ Und {an wen} denkst du gerade?
▲ {An} meinen Freund. Er ist zurzeit in Sydney und ich denke jeden Tag {an ihn}.`, 'träumen von: şey → <b>wovon / davon</b>. denken an + Akk.: kişi → <b>an wen / an ihn</b>.'],
  ['An der Haltestelle', `■ {Worauf} warten Sie?
▲ {Auf} den Bus nach Bonn. Und Sie?
■ {Darauf} warte ich auch. Und {auf wen} warten die Kinder dort?
▲ {Auf} ihre Lehrerin. Sie warten schon lange {auf sie}.`, 'warten auf + Akk.: şey → <b>worauf / darauf</b>; kişi → <b>auf wen / auf sie</b>.'],
  ['Hobbys', `■ {Wofür} interessierst du dich?
▲ {Für} Eishockey. {Dafür} interessiert sich auch mein Bruder.
■ Und {womit} bist du nicht zufrieden?
▲ {Mit} dem letzten Spiel.
■ Ist der Trainer zufrieden mit dir?
▲ Nein, er ist auch nicht zufrieden {mit mir}.`, 'sich interessieren für: şey → <b>wofür / dafür</b>. zufrieden sein mit: şey → <b>womit</b>; kişi → <b>mit mir</b>.'],
  ['Bald ist Sommer', `■ {Worauf} freust du dich im Sommer?
▲ {Auf} die langen Abende am See. {Darauf} freue ich mich das ganze Jahr.
■ {Auf wen} freust du dich im Urlaub besonders?
▲ {Auf} meine Cousins aus Kanada. Ich freue mich sehr {auf sie}.`, 'sich freuen auf + Akk.: şey → <b>worauf / darauf</b>; kişi → <b>auf wen / auf sie</b>.'],
  ['Nach der Prüfung', `■ {Woran} denkst du?
▲ {An} die Prüfung. Ich kann nicht aufhören, ich muss immer {daran} denken.
■ {Mit wem} hast du gelernt?
▲ {Mit} Selin. Morgen treffe ich mich wieder {mit ihr}.`, 'denken an: şey → <b>woran / daran</b>. sich treffen / lernen mit + Dat.: kişi → <b>mit wem / mit ihr</b>.'],
  ['An der Rezeption', `■ {Worüber} möchten Sie sich beschweren?
▲ {Über} das Bad. Es ist schmutzig.
■ Oh, das tut mir leid. Ich kümmere mich sofort {darum}.
▲ Danke. {Mit} dem Frühstück bin ich aber zufrieden.
■ Schön. {Damit} sind alle Gäste zufrieden. Warten Sie auf Ihren Mann?
▲ Ja, ich warte {auf ihn}.`, 'sich beschweren über: şey → <b>worüber</b>. sich kümmern um → <b>darum</b>. zufrieden mit → <b>damit</b>. warten auf: kişi → <b>auf ihn</b>.'],
].map(([title, t, key]) => ({ title, key, parts: t.split(/(\{[^}]+\})/).filter(Boolean).map((s) => (s[0] === '{' ? { a: s.slice(1, -1) } : s)) }));

// Q = question (first token fixed), S = statement: verb | type | subject | finite verb | reflexive | mids | end
const ORDER = `
freuenAuf|Q:worauf|deine Kinder|freuen|sich|besonders|
freuenAuf|Q:auf wen|du|freust|dich|am meisten|
aergern|Q:worüber|du|hast|dich|gestern|geärgert
aergern|Q:über wen|dein Chef|ärgert|sich|so oft|
interessieren|Q:wofür|ihr|interessiert|euch|im Urlaub|
interessieren|Q:für wen|Maria|interessiert|sich|zurzeit|
lust|Q:worauf|du|hast||heute Abend;Lust|
denken|Q:woran|du|denkst||im Winter;gern|
denken|Q:an wen|Lisa|denkt||jeden Tag|
warten|Q:worauf|die Leute|warten||hier|
warten|Q:auf wen|ihr|wartet||so lange|
traeumen|Q:wovon|du|hast||heute Nacht|geträumt
traeumen|Q:von wem|Paul|träumt||jede Nacht|
zufrieden|Q:womit|die Gäste|sind||nicht zufrieden|
sprechenMit|Q:mit wem|du|hast||heute schon|gesprochen
sprechenUeber|Q:worüber|wir|sprechen||morgen im Kurs|
treffen|Q:mit wem|du|triffst|dich|heute Abend|
telefonieren|Q:mit wem|deine Schwester|hat||so lange|telefoniert
kuemmern|Q:um wen|die Ärztin|kümmert|sich|jetzt|
beschweren|Q:worüber|der Gast|hat|sich|gestern|beschwert
freuenAuf|S|ich|freue|mich|darauf;!schon sehr|
aergern|S|meine Mutter|ärgert|sich|darüber;jeden Tag|
interessieren|S|wir|interessieren|uns|dafür;schon lange|
traeumen|S|mein Bruder|träumt||davon;seit Jahren|
denken|S|ich|habe||daran;gestern|gedacht
sprechenUeber|S|wir|haben||darüber;im Kurs|gesprochen
warten|S|die Kinder|warten||darauf;seit Tagen|
kuemmern|S|Herr Lang|kümmert|sich|darum;morgen|
`.trim().split('\n').map((l) => {
  const [k, t, s, v, r, m, end] = l.split('|');
  return { k, first: t.startsWith('Q:') ? t.slice(2) : null, s, v, r, mids: m.split(';'), end };
});

export default {
  id: 'worauf-darauf',
  unit: 'L18',
  title: 'worauf / darauf – auf wen / auf ihn',
  short: 'Şey: wo(r)- / da(r)- + edat. Kişi: edat + wen/wem, edat + zamir.',
  explanation: `
<p>Edatlı fiillerde soru sorarken ve tekrar ederken önce şuna bak: <b>şey mi, kişi mi?</b></p>
<table class="tbl"><tr><th></th><th>Soru</th><th>"ona / onu / ondan …"</th></tr>
<tr><td><b>Sachen</b> (şey, olay)</td><td>wo(r) + edat: <b>Worauf</b> freust du dich?</td><td>da(r) + edat: <b>Darauf</b> freue ich mich.</td></tr>
<tr><td><b>Personen</b> (kişi)</td><td>edat + wen/wem: <b>Auf wen</b> freust du dich?</td><td>edat + zamir: Ich freue mich <b>auf ihn</b>.</td></tr></table>
<p>Edat <b>ünlüyle</b> başlıyorsa (auf, über, an, um) araya <b>r</b> girer:</p>
<table class="tbl"><tr><th>Edat</th><th>Şey: soru</th><th>Şey: cevap</th><th>Kişi: soru</th><th>Kişi: cevap</th></tr>
<tr><td>auf + Akk.</td><td>wo<b>r</b>auf</td><td>da<b>r</b>auf</td><td>auf wen</td><td>auf ihn / sie</td></tr>
<tr><td>über + Akk.</td><td>wo<b>r</b>über</td><td>da<b>r</b>über</td><td>über wen</td><td>über ihn / sie</td></tr>
<tr><td>an + Akk.</td><td>wo<b>r</b>an</td><td>da<b>r</b>an</td><td>an wen</td><td>an ihn / sie</td></tr>
<tr><td>um + Akk.</td><td>wo<b>r</b>um</td><td>da<b>r</b>um</td><td>um wen</td><td>um ihn / sie</td></tr>
<tr><td>für + Akk.</td><td>wofür</td><td>dafür</td><td>für wen</td><td>für ihn / sie</td></tr>
<tr><td>mit + Dat.</td><td>womit</td><td>damit</td><td>mit <b>wem</b></td><td>mit ihm / ihr / ihnen</td></tr>
<tr><td>von + Dat.</td><td>wovon</td><td>davon</td><td>von <b>wem</b></td><td>von ihm / ihr / ihnen</td></tr></table>
<ul>
<li><i><b>Worüber</b> ärgerst du dich? – <b>Über</b> den Lärm. <b>Darüber</b> ärgere ich mich jeden Tag.</i></li>
<li><i><b>Über wen</b> ärgerst du dich? – Über meinen Nachbarn. Ich ärgere mich oft <b>über ihn</b>.</i></li>
<li><i><b>Wovon</b> träumst du? – Von einem Haus. <b>Davon</b> träume ich schon lange.</i></li>
<li><i><b>Mit wem</b> triffst du dich? – Mit Anna. Ich treffe mich oft <b>mit ihr</b>.</i></li>
</ul>
<p><b>darauf, dass …</b> (hocanın Lektion 18 notundan): Edatlı fiilden sonra isim değil bütün bir cümle geliyorsa önce <b>da(r) + edat</b>, sonra <b>dass</b> cümlesi gelir. dass cümlesinde fiil sondadır.</p>
<table class="tbl"><tr><th>İsimle</th><th>Cümleyle</th></tr>
<tr><td>Ich warte <b>auf</b> den Unterricht.</td><td>Ich warte <b>darauf</b>, dass der Unterricht <b>beginnt</b>.</td></tr>
<tr><td>Ich ärgere mich <b>über</b> dich.</td><td>Ich ärgere mich <b>darüber</b>, dass du meinen Stift <b>nimmst</b>.</td></tr>
<tr><td>Ich erinnere mich <b>an</b> meine Kindheit.</td><td>Ich erinnere mich <b>daran</b>, dass ich viel gespielt <b>habe</b>.</td></tr></table>
<p><b>Tipik hatalar:</b></p>
<ul>
<li>r'yi unutmak: <s>woauf, daüber</s> → <i>wo<b>r</b>auf, da<b>r</b>über</i>. Ünsüzde r yok: <s>worfür, darmit</s> → <i>wofür, damit</i>.</li>
<li>Kişi için <i>worauf/darauf</i> kullanmak: <s>Worauf wartest du? – Auf Paul.</s> → <i><b>Auf wen</b> wartest du?</i></li>
<li><i>mit</i> ve <i>von</i> + <s>wen</s> → <b>wem</b> (Dativ).</li>
<li><i>darauf</i> cümle başındaysa fiil 2. sırada kalır: <i>Darauf <b>freue ich</b> mich.</i></li>
</ul>`,
  generators: [
    {
      id: 'dass', label: 'darauf, dass … (yan cümleyle)', weight: 3,
      make(rng) {
        const rows = rng.sample(DASS, 4);
        return {
          kind: 'gaps', instruction: 'Ergänzen Sie darauf, darüber, daran, davon …',
          segments: rows.flatMap((r, i) => [`${i ? `${rows[i - 1].post}\n` : ''}${'abcd'[i]}) ${r.pre}`, { gap: true, answers: r.answers }]).concat(rows[rows.length - 1].post),
          explain: rows.map((r, i) => `${'abcd'[i]}) <i>${r.v}</i> → <b>${r.answers[0]}</b>`).join('<br>') + '<br>Edattan sonra isim yerine tam cümle geliyorsa: <b>da(r) + edat</b>, sonra dass-cümlesi (fiil sonda).',
        };
      },
    },
    {
      id: 'frage', label: 'Doğru soru kelimesini seç', weight: 3,
      make(rng) {
        const person = rng.chance(0.5);
        const it = rng.pick(person ? PEOPLE : THINGS);
        const { r } = it;
        const right = person ? wer(r) : wo(r.p);
        const third = person ? `${r.p} ${r.c === 'akk' ? 'wem' : 'wen'}` : wo(rng.pick(similar(r)));
        const choices = rng.shuffle([right, person ? wo(r.p) : wer(r), da(r.p), third].map(cap));
        return {
          kind: 'mc', instruction: 'Was ist richtig? Kreuzen Sie an.', stem: `■ ___ ${it.q}?<br>▲ ${cap(it.a)}.`,
          choices, answer: choices.indexOf(cap(right)), explain: person ? whyPerson(r) : whyThing(r),
        };
      },
    },
    {
      id: 'antwort', label: 'darauf mı, auf ihn mi?', weight: 3,
      make(rng) {
        const it = rng.pick(ANSWERS);
        const p = it.r.p;
        const g = it.g ?? rng.pick(['m', 'f']);
        const wrongCase = it.r.c === 'akk' ? 'dat' : 'akk';
        const pool = it.person
          ? [da(p), `${p} ${PRON[wrongCase][g]}`, wo(p)]
          : [`${p} ${PRON[it.r.c][g]}`, wo(p), da(rng.pick(similar(it.r)))];
        const choices = rng.shuffle([it.right, ...pool]);
        return {
          kind: 'mc', instruction: 'Sache oder Person? Kreuzen Sie an.', stem: `■ ${it.q}<br>▲ ${it.a}`,
          choices, answer: choices.indexOf(it.right), explain: whyDa(it),
        };
      },
    },
    {
      id: 'schreiben', label: 'Soru kelimesini kendin yaz', weight: 4,
      make(rng) {
        const pick = rng.shuffle([...rng.sample(THINGS, 2), ...rng.sample(PEOPLE, 2)]);
        const segments = [];
        pick.forEach((it, i) => {
          const person = PEOPLE.includes(it);
          segments.push(`${i ? '\n' : ''}${abc(i)}) ■ `, { gap: true, answers: [cap(person ? wer(it.r) : wo(it.r.p))], width: 11 }, ` ${it.q}?\n▲ ${cap(it.a)}.`);
        });
        return {
          kind: 'gaps', instruction: 'Ergänzen Sie die Fragewörter.', segments,
          hint: 'Cevap şey mi, kişi mi? → <i>wo(r)…</i> ya da edat + <i>wen/wem</i>',
          explain: pick.map((it, i) => `${abc(i)}) ${PEOPLE.includes(it) ? whyPerson(it.r) : whyThing(it.r)}`).join('<br>'),
        };
      },
    },
    {
      id: 'kasten', label: 'Kutudan yerleştir (soru + cevap)', weight: 4,
      make(rng) {
        const used = new Set(), th = [], pe = [];
        for (const it of rng.shuffle(THINGS)) { if (!used.has(it.r.p) && th.length < 2) { used.add(it.r.p); th.push(it); } }
        const usedP = new Set();
        for (const it of rng.shuffle(PEOPLE)) { if (!usedP.has(it.r.p) && pe.length < 2) { usedP.add(it.r.p); pe.push(it); } }
        const segments = [], box = [], exp = [];
        rng.shuffle([...th, ...pe]).forEach((it, i) => {
          const person = pe.includes(it);
          const w = cap(person ? wer(it.r) : wo(it.r.p));
          box.push(w);
          segments.push(`${i ? '\n' : ''}${abc(i)}) ■ `, { gap: true, answers: [w], width: 11 });
          if (person) {
            segments.push(` ${it.q}?\n▲ ${cap(it.a)}.`);
            exp.push(`${abc(i)}) ${whyPerson(it.r)}`);
          } else {
            const d = cap(da(it.r.p)); box.push(d);
            segments.push(` ${it.q}?\n▲ ${cap(it.a)}. `, { gap: true, answers: [d], width: 11 }, ` ${it.more}.`);
            exp.push(`${abc(i)}) ${whyThing(it.r)} Tekrar ederken: <b>${d}</b>.`);
          }
        });
        return { kind: 'gaps', instruction: 'Ordnen Sie zu.', box: rng.shuffle(box), segments, explain: exp.join('<br>') };
      },
    },
    {
      id: 'dialog', label: 'Diyalog tamamla (karışık)', weight: 4,
      make(rng) {
        // either a coherent dialogue or four short question–answer pairs with darauf / auf ihn
        if (rng.chance(0.45)) {
          const t = rng.pick(TEXTS);
          const idx = t.parts.map((x, i) => (typeof x === 'string' ? -1 : i)).filter((i) => i >= 0);
          const use = new Set(rng.sample(idx, 5));
          const segments = [];
          let last = '';
          t.parts.forEach((x, i) => {
            if (use.has(i)) { if (last) segments.push(last); last = ''; segments.push({ gap: true, answers: [x.a], width: 10 }); } else last += typeof x === 'string' ? x : x.a;
          });
          if (last) segments.push(last);
          const ans = [...use].sort((a, b) => a - b).map((i) => t.parts[i].a);
          return { kind: 'gaps', instruction: `${t.title}. Ergänzen Sie.`, hint: 'Edat, <i>wo(r)…</i>, <i>da(r)…</i> ya da edat + zamir / <i>wen, wem</i>', segments, explain: `Sırayla: ${ans.map((a) => `<b>${a}</b>`).join(', ')}.<br>${t.key}` };
        }
        const items = rng.shuffle([...rng.sample(ANSWERS.filter((x) => x.person), 2), ...rng.sample(ANSWERS.filter((x) => !x.person), 2)]);
        const segments = [];
        items.forEach((it, i) => {
          const [a, b] = it.a.split('___');
          segments.push(`${i ? '\n' : ''}${abc(i)}) ■ ${it.q}\n▲ ${a}`, { gap: true, answers: [it.right], width: 11 }, b);
        });
        return {
          kind: 'gaps', instruction: 'Antworten Sie. Ergänzen Sie darauf, davon, … oder Präposition + Pronomen (auf ihn, mit ihr, …).', segments,
          explain: items.map((it, i) => `${abc(i)}) ${whyDa(it)}`).join('<br>'),
        };
      },
    },
    {
      id: 'satz', label: 'Soru / cümle kur', weight: 3,
      make(rng) {
        const o = rng.pick(ORDER);
        const accept = orders(o);
        const r = REK[o.k];
        const main = o.first ? accept[0] : accept.find((a) => a[0] === o.mids[0]);
        return {
          kind: 'order', instruction: o.first ? 'Schreiben Sie Fragen.' : 'Schreiben Sie Sätze.', tokens: rng.shuffle(main), accept,
          answerText: `${cap(main.join(' '))}${o.first ? '?' : '.'}`,
          explain: o.first
            ? `${WHY(r)} ${o.first.startsWith('wo') ? 'Şey soruluyor' : 'Kişi soruluyor'} → <b>${o.first}</b> başta, çekimli fiil 2. sırada, sonra özne.`
            : `${WHY(r)} Şey için <b>${da(r.p)}</b>. Fiil 2. sırada; <i>${da(r.p)}</i> başa gelirse özne fiilden sonra.`,
        };
      },
    },
  ],
};
