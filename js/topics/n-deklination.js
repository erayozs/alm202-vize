// L21 — n-Deklination: der Polizist → den / dem Polizisten
import { det, cap, CASE_TR } from '../lib/de.js';

// weak nouns: [oblique singular form, group]
const WEAK = {
  Polizist: ['Polizisten', '-ist'], Tourist: ['Touristen', '-ist'], Journalist: ['Journalisten', '-ist'],
  Student: ['Studenten', '-ent'], Patient: ['Patienten', '-ent'], Assistent: ['Assistenten', '-ent'],
  Praktikant: ['Praktikanten', '-ant'], Elefant: ['Elefanten', '-ant'],
  Kollege: ['Kollegen', '-e'], Kunde: ['Kunden', '-e'], Junge: ['Jungen', '-e'], Zeuge: ['Zeugen', '-e'],
  Neffe: ['Neffen', '-e'], Experte: ['Experten', '-e'], Affe: ['Affen', '-e'], Löwe: ['Löwen', '-e'],
  Nachbar: ['Nachbarn', 'x'], Herr: ['Herrn', 'x'], Mensch: ['Menschen', 'x'], Bär: ['Bären', 'x'],
  Architekt: ['Architekten', 'x'], Fotograf: ['Fotografen', 'x'], Pilot: ['Piloten', 'x'],
};
const isWeak = (n) => n in WEAK;
const form = (n, c) => (isWeak(n) && c !== 'nom' ? WEAK[n][0] : n);

// Sentence frames. {} = determiner + noun; d: determiner; n: nouns that make sense here (weak and normal masculine ones).
const F = [
  { c: 'akk', d: 'ein', s: 'Ich habe auf der Straße {} nach dem Weg gefragt.', n: ['Polizist', 'Student', 'Tourist', 'Junge', 'Herr', 'Mann'], why: '<i>fragen</i> + Akkusativ' },
  { c: 'akk', d: 'mein', s: 'Ich habe im Supermarkt {} getroffen.', n: ['Nachbar', 'Kollege', 'Neffe', 'Lehrer', 'Freund', 'Arzt'], why: '<i>treffen</i> + Akkusativ' },
  { c: 'akk', d: 'def', s: 'Kennst du {} aus Zimmer 12?', n: ['Patient', 'Herr', 'Tourist', 'Student', 'Mann'], why: '<i>kennen</i> + Akkusativ' },
  { c: 'akk', d: 'def', s: 'Der Kommissar hat {} viele Dinge gefragt.', n: ['Zeuge', 'Nachbar', 'Kunde', 'Student', 'Täter'], why: '<i>fragen</i> + Akkusativ' },
  { c: 'akk', d: 'ein', s: 'Mein Chef sucht {}.', n: ['Praktikant', 'Assistent', 'Architekt', 'Fotograf', 'Experte', 'Verkäufer'], why: '<i>suchen</i> + Akkusativ' },
  { c: 'akk', d: 'ein', s: 'Vor dem Haus habe ich {} gesehen.', n: ['Polizist', 'Junge', 'Journalist', 'Mann', 'Hund', 'Einbrecher'], why: '<i>sehen</i> + Akkusativ' },
  { c: 'akk', d: 'unser', s: 'Wir laden {} zum Essen ein.', n: ['Nachbar', 'Kollege', 'Neffe', 'Chef', 'Lehrer'], why: '<i>einladen</i> + Akkusativ' },
  { c: 'akk', d: 'mein', s: 'Ich rufe morgen {} an.', n: ['Kollege', 'Neffe', 'Nachbar', 'Bruder', 'Arzt'], why: '<i>anrufen</i> + Akkusativ' },
  { c: 'akk', d: 'ein', s: 'Im Zoo haben wir {} fotografiert.', n: ['Löwe', 'Affe', 'Bär', 'Elefant', 'Tiger'], why: '<i>fotografieren</i> + Akkusativ' },
  { c: 'akk', d: 'mein', s: 'Das Geschenk ist für {}.', n: ['Neffe', 'Kollege', 'Nachbar', 'Bruder', 'Vater'], why: '<b>für</b> her zaman Akkusativ ister' },
  { c: 'akk', d: 'def', s: 'Der Arzt untersucht {}.', n: ['Patient', 'Junge', 'Polizist', 'Mann'], why: '<i>untersuchen</i> + Akkusativ' },
  { c: 'akk', d: 'mein', s: 'Ohne {} schaffe ich die Arbeit nicht.', n: ['Kollege', 'Assistent', 'Praktikant', 'Chef', 'Freund'], why: '<b>ohne</b> her zaman Akkusativ ister' },
  { c: 'akk', d: 'def', s: 'Der Verkäufer begrüßt {} freundlich.', n: ['Kunde', 'Tourist', 'Herr', 'Mann'], why: '<i>begrüßen</i> + Akkusativ' },
  { c: 'akk', d: 'def', s: 'Ich warte schon lange auf {}.', n: ['Kollege', 'Nachbar', 'Architekt', 'Kunde', 'Hausmeister'], why: '<i>warten <b>auf</b></i> + Akkusativ' },
  { c: 'akk', d: 'mein', s: 'Im Krankenhaus besuche ich {}.', n: ['Kollege', 'Nachbar', 'Neffe', 'Onkel', 'Vater'], why: '<i>besuchen</i> + Akkusativ' },
  { c: 'akk', d: 'def', s: 'Der Einbrecher hat {} nicht gesehen.', n: ['Zeuge', 'Nachbar', 'Polizist', 'Junge', 'Hund'], why: '<i>sehen</i> + Akkusativ' },
  { c: 'akk', d: 'def', s: 'Ich finde {} sehr lustig.', n: ['Affe', 'Bär', 'Junge', 'Hund', 'Schauspieler'], why: '<i>finden</i> + Akkusativ' },
  { c: 'dat', d: 'ein', s: 'Ich spreche gerade mit {}.', n: ['Student', 'Kunde', 'Journalist', 'Kollege', 'Verkäufer', 'Lehrer'], why: '<b>mit</b> her zaman Dativ ister' },
  { c: 'dat', d: 'def', s: 'Ich sage {} Bescheid.', n: ['Polizist', 'Nachbar', 'Kollege', 'Architekt', 'Chef', 'Hausmeister'], why: '<i>Bescheid sagen</i>: kişi Dativ' },
  { c: 'dat', d: 'def', s: 'Der Zeuge zeigt {} die kaputte Tür.', n: ['Polizist', 'Journalist', 'Nachbar', 'Fotograf', 'Hausmeister'], why: '<i>zeigen</i>: kişi Dativ, şey Akkusativ' },
  { c: 'dat', d: 'def', s: 'Die Tasche gehört {}.', n: ['Junge', 'Kunde', 'Student', 'Kollege', 'Lehrer'], why: '<i>gehören</i> + Dativ' },
  { c: 'dat', d: 'mein', s: 'Ich helfe {} bei der Arbeit.', n: ['Kollege', 'Nachbar', 'Assistent', 'Bruder', 'Vater'], why: '<i>helfen</i> + Dativ' },
  { c: 'dat', d: 'mein', s: 'Das Fahrrad ist von {}.', n: ['Nachbar', 'Neffe', 'Kollege', 'Freund', 'Bruder'], why: '<b>von</b> her zaman Dativ ister' },
  { c: 'dat', d: 'def', s: 'Die Ärztin gibt {} ein Rezept.', n: ['Patient', 'Herr', 'Student', 'Mann'], why: '<i>geben</i>: kişi Dativ, şey Akkusativ' },
  { c: 'dat', d: 'def', s: 'Der Kellner bringt {} die Rechnung.', n: ['Tourist', 'Herr', 'Journalist', 'Mann', 'Gast'], why: '<i>bringen</i>: kişi Dativ, şey Akkusativ' },
  { c: 'dat', d: 'unser', s: 'Wir gratulieren {} zum Geburtstag.', n: ['Kollege', 'Nachbar', 'Neffe', 'Chef', 'Lehrer'], why: '<i>gratulieren</i> + Dativ' },
  { c: 'dat', d: 'unser', s: 'Der Schlüssel liegt bei {}.', n: ['Nachbar', 'Kollege', 'Praktikant', 'Hausmeister'], why: '<b>bei</b> her zaman Dativ ister' },
  { c: 'dat', d: 'def', s: 'Die Lehrerin antwortet {}.', n: ['Student', 'Junge', 'Praktikant', 'Schüler'], why: '<i>antworten</i> + Dativ' },
  { c: 'dat', d: 'ein', s: 'Der Täter hat {} das Handy gestohlen.', n: ['Tourist', 'Student', 'Journalist', 'Junge', 'Mann'], why: '<i>stehlen</i>: kimden çalındıysa o kişi Dativ' },
  { c: 'dat', d: 'def', s: 'Die Touristin dankt {} für die Hilfe.', n: ['Polizist', 'Student', 'Junge', 'Mann', 'Verkäufer'], why: '<i>danken</i> + Dativ' },
  { c: 'dat', d: 'ein', s: 'Ich wohne neben {}.', n: ['Polizist', 'Journalist', 'Fotograf', 'Architekt', 'Arzt', 'Lehrer'], why: '<i>neben</i> + Wo? → Dativ' },
  { c: 'dat', d: 'ein', s: 'Seit Mai arbeite ich mit {} zusammen.', n: ['Architekt', 'Fotograf', 'Experte', 'Praktikant', 'Verkäufer'], why: '<b>mit</b> her zaman Dativ ister' },
  { c: 'dat', d: 'ein', s: 'Das Bild ist von {} aus Paris.', n: ['Fotograf', 'Student', 'Journalist', 'Künstler'], why: '<b>von</b> her zaman Dativ ister' },
  { c: 'dat', d: 'def', s: 'Die Kinder geben {} eine Banane.', n: ['Affe', 'Elefant'], why: '<i>geben</i>: alan Dativ, verilen şey Akkusativ' },
  { c: 'dat', d: 'mein', s: 'Ich erzähle {} von dem Einbruch.', n: ['Nachbar', 'Kollege', 'Neffe', 'Freund', 'Bruder'], why: '<i>erzählen</i>: kişi Dativ' },
  { c: 'dat', d: 'def', s: 'Hast du {} schon geschrieben?', n: ['Kunde', 'Architekt', 'Praktikant', 'Chef'], why: '<i>schreiben</i>: kişi Dativ' },
  { c: 'nom', d: 'ein', s: '{} hat den Einbruch gesehen.', n: ['Nachbar', 'Student', 'Tourist', 'Junge', 'Mann'], why: 'Cümlenin <b>öznesi</b> (kim gördü?)' },
  { c: 'nom', d: 'ein', s: 'Gestern hat {} bei uns angerufen.', n: ['Journalist', 'Polizist', 'Kunde', 'Herr', 'Verkäufer'], why: 'Cümlenin <b>öznesi</b> (kim aradı?)' },
  { c: 'nom', d: 'ein', s: 'Dort steht {}.', n: ['Polizist', 'Tourist', 'Herr', 'Junge', 'Mann'], why: 'Cümlenin <b>öznesi</b> (kim duruyor?)' },
  { c: 'nom', d: 'def', s: 'Wie heißt {}?', n: ['Praktikant', 'Patient', 'Junge', 'Hund', 'Schauspieler'], why: '<i>heißen</i> fiilinin <b>öznesi</b>' },
  { c: 'nom', d: 'mein', s: 'Heute kommt {} zu Besuch.', n: ['Neffe', 'Nachbar', 'Kollege', 'Bruder'], why: 'Cümlenin <b>öznesi</b> (kim geliyor?)' },
  { c: 'nom', d: 'def', s: 'Warum ist {} so nervös?', n: ['Zeuge', 'Kunde', 'Pilot', 'Praktikant', 'Chef'], why: 'Cümlenin <b>öznesi</b>' },
  { c: 'nom', d: 'mein', s: 'Das ist {}.', n: ['Nachbar', 'Kollege', 'Neffe', 'Assistent', 'Chef'], why: '<i>sein</i> fiilinden sonra Nominativ' },
];
const ITEMS = F.flatMap((f) => f.n.map((n) => ({ f, n, c: f.c, art: det(f.d, 'm', f.c), noun: form(n, f.c), base: `${det(f.d, 'm', 'nom')} ${n}` })));

/** Mixed selection: mostly weak nouns in Akk/Dat, some traps (Nominativ, normal nouns). No noun or frame twice. */
function pickItem(rng, not = []) {
  const r = rng.next();
  const pool = ITEMS.filter((x) => (r < 0.68 ? isWeak(x.n) && x.c !== 'nom' : r < 0.84 ? isWeak(x.n) && x.c === 'nom' : !isWeak(x.n) && x.c !== 'nom')
    && !not.some((y) => y.f === x.f || y.n === x.n));
  return rng.pick(pool);
}
const pickItems = (rng, k) => { const out = []; while (out.length < k) out.push(pickItem(rng, out)); return out; };

const groupWhy = (n) => {
  if (!isWeak(n)) return `<i>der ${n}</i> normal bir eril isimdir (n-Deklination değil) → isim değişmez`;
  const g = WEAK[n][1];
  return g === 'x' ? `<i>der ${n}</i> n-Deklination listesinde (ezberle)` : `<i>der ${n}</i> eril ve <b>${g}</b> ile bitiyor → n-Deklination`;
};
const why = (x) => (x.c === 'nom' && isWeak(x.n)
  ? `${x.f.why} → Nominativ: <b>${x.art} ${x.noun}</b>. Nominativ tekilde -(e)n eklenmez.`
  : `${x.f.why}; ${groupWhy(x.n)}. ${CASE_TR[x.c]}: <b>${x.art} ${x.noun}</b>.`);
const fill = (s, w) => cap(s.replace('{}', w));
const letter = (i) => `${String.fromCharCode(97 + i)}) `;
const wrongPl = (n) => (/(er|el)$/.test(n) ? n + 'n' : n + 'en');

// Herr + Name
const HERR = [
  ['nom', '{} ist heute nicht im Büro.', 'özne'], ['nom', 'Morgen kommt {} zu uns.', 'özne'], ['nom', 'Ist {} schon da?', 'özne'],
  ['nom', 'Wo wohnt {}?', 'özne'], ['nom', '{} hat gestern angerufen.', 'özne'],
  ['akk', 'Kennen Sie {}?', '<i>kennen</i> + Akkusativ'], ['akk', 'Ich möchte {} sprechen.', '<i>jemanden sprechen</i> + Akkusativ'],
  ['akk', 'Das Paket ist für {}.', '<b>für</b> + Akkusativ'], ['akk', 'Wir warten auf {}.', '<i>warten auf</i> + Akkusativ'],
  ['akk', 'Können Sie {} bitte anrufen?', '<i>anrufen</i> + Akkusativ'], ['akk', 'Haben Sie {} gesehen?', '<i>sehen</i> + Akkusativ'],
  ['dat', 'Ich habe einen Termin bei {}.', '<b>bei</b> + Dativ'], ['dat', 'Das Auto gehört {}.', '<i>gehören</i> + Dativ'],
  ['dat', 'Die Polizistin zeigt {} ein Foto.', '<i>zeigen</i>: kişi Dativ'], ['dat', 'Können Sie {} helfen?', '<i>helfen</i> + Dativ'],
  ['dat', 'Ich habe gestern mit {} gesprochen.', '<b>mit</b> + Dativ'], ['dat', 'Der Brief ist von {}.', '<b>von</b> + Dativ'],
];
const NAMES = ['Kaya', 'Winter', 'Müller', 'Schneider', 'Yılmaz', 'Berger', 'Huber', 'Demir', 'Wagner', 'Fischer'];

// distractors for "which noun belongs to the n-Deklination?"
const NOT_WEAK = [
  ['der Lehrer', 'eril ama -er'], ['der Arzt', 'normal eril isim'], ['der Freund', 'normal eril isim'], ['der Verkäufer', 'eril ama -er'],
  ['der Täter', 'eril ama -er'], ['der Chef', 'normal eril isim'], ['der Dieb', 'normal eril isim'], ['der Einbrecher', 'eril ama -er'],
  ['der Bruder', 'normal eril isim'], ['der Mann', 'normal eril isim'], ['der Ausweis', 'normal eril isim'], ['der Schlüssel', 'normal eril isim'],
  ['die Kollegin', 'dişil'], ['die Polizistin', 'dişil'], ['die Studentin', 'dişil'], ['die Straße', '-e ama dişil'], ['die Tasche', '-e ama dişil'],
  ['die Karte', '-e ama dişil'], ['die Geldbörse', '-e ama dişil'], ['die Kundin', 'dişil'], ['das Ende', '-e ama nötr'], ['das Gebäude', '-e ama nötr'],
  ['das Mädchen', 'nötr'], ['das Kind', 'nötr'],
];

export default {
  id: 'n-deklination',
  unit: 'L21',
  title: 'n-Deklination (den/dem Polizisten)',
  short: 'Bazı eril isimler Nominativ tekil dışında -(e)n alır: Ich sehe einen Polizisten.',
  explanation: `
<p>Çoğu isim tekilde hâle göre değişmez, sadece artikel değişir: <i>der Lehrer → den Lehrer → dem Lehrer</i>. Ama küçük bir <b>eril</b> isim grubunda isim de <b>-(e)n</b> alır. <b>Nominativ tekil hariç her yerde -(e)n.</b></p>
<table class="tbl"><tr><th></th><th>n-Deklination</th><th>-e ile biten</th><th>normal eril</th></tr>
<tr><td>Nominativ</td><td>der / ein Polizist</td><td>der / ein Junge</td><td>der / ein Lehrer</td></tr>
<tr><td>Akkusativ</td><td>den / einen Polizist<b>en</b></td><td>den / einen Junge<b>n</b></td><td>den / einen Lehrer</td></tr>
<tr><td>Dativ</td><td>dem / einem Polizist<b>en</b></td><td>dem / einem Junge<b>n</b></td><td>dem / einem Lehrer</td></tr>
<tr><td>Genitiv (tanı yeter)</td><td>des Polizist<b>en</b></td><td>des Junge<b>n</b></td><td>des Lehrers</td></tr>
<tr><td>Çoğul (her hâlde)</td><td>die Polizist<b>en</b></td><td>die Junge<b>n</b></td><td>die Lehrer</td></tr></table>
<p><b>Hangi isimler?</b> Hepsi <b>der</b>; çoğu insan ya da hayvan:</p>
<table class="tbl"><tr><th>Bitiş</th><th>Örnekler</th></tr>
<tr><td><b>-e</b></td><td>der Junge, Kollege, Kunde, Zeuge, Neffe, Experte, Affe, Löwe</td></tr>
<tr><td><b>-ist</b></td><td>der Polizist, Tourist, Journalist</td></tr>
<tr><td><b>-ent</b></td><td>der Student, Patient, Assistent</td></tr>
<tr><td><b>-ant</b></td><td>der Praktikant, Elefant</td></tr>
<tr><td>ezberle</td><td>der <b>Herr</b>, <b>Nachbar</b>, <b>Mensch</b>, Bär, Architekt, Fotograf, Pilot</td></tr></table>
<ul>
<li><i>Ich sehe einen Polizist<b>en</b>.</i> (sehen + Akkusativ)</li>
<li><i>Ich spreche mit einem Student<b>en</b>.</i> (mit + Dativ)</li>
<li><i>Das ist die Flasche von einem Junge<b>n</b>.</i> (von + Dativ)</li>
<li><i>Ich sage dem Nachbar<b>n</b> Bescheid.</i> (kişi Dativ)</li>
<li><i>Der Polizist hilft dem Kunde<b>n</b>.</i> (özne Nominativ: ek yok; helfen + Dativ: -n)</li>
</ul>
<p><b>Herr:</b> tekilde sadece <b>-n</b>: <i>Herr Kaya kommt. / Ich kenne Herr<b>n</b> Kaya. / mit Herr<b>n</b> Kaya</i>. <i>Herren</i> yalnızca çoğuldur (die Herren).</p>
<p><b>Sık hatalar:</b><br>✗ <i>Ich sehe einen Polizist.</i> → ✓ <i>einen Polizisten</i><br>
✗ <i>Ein Studenten hat angerufen.</i> → ✓ <i>Ein Student hat angerufen.</i> (özne!)<br>
✗ <i>mit einem Lehrern</i> → ✓ <i>mit einem Lehrer</i> (normal isim)<br>
Dişil biçimler (<i>die Polizistin, die Kollegin</i>) ve die/das ile kullanılan -e'li isimler (<i>die Straße, das Ende</i>) bu gruba girmez. <i>der Käse</i> de istisnadır, -n almaz.</p>
<p>Not: <i>der Verdächtige, der Deutsche</i> farklı bir gruptur; sıfat gibi çekilir (<i>der Verdächtige</i> ama <i>ein Verdächtiger</i>).</p>`,
  generators: [
    {
      id: 'noun', label: 'Student mı, Studenten mi?', weight: 3,
      make(rng) {
        const x = pickItem(rng);
        const other = isWeak(x.n) ? WEAK[x.n][0] : wrongPl(x.n);
        const third = x.n === 'Herr' ? 'Herren' : x.n + 's';
        const choices = rng.shuffle([x.n, other, third]);
        return {
          kind: 'mc', instruction: 'Was ist richtig? Kreuzen Sie an.', stem: fill(x.f.s, `${x.art} ___`), choices, answer: choices.indexOf(x.noun),
          hint: 'Tek kişi / tek hayvan (Singular).', explain: why(x),
        };
      },
    },
    {
      id: 'phrase', label: 'Artikel + isim seç', weight: 3,
      make(rng) {
        const x = pickItem(rng);
        const D = (c) => det(x.f.d, 'm', c);
        const right = `${x.art} ${x.noun}`;
        const other = isWeak(x.n) ? WEAK[x.n][0] : wrongPl(x.n);
        // "meinen/den Kollegen" would also be a correct Dativ PLURAL -> never offered in Dativ sentences
        const cand = x.c === 'nom' ? [`${D('akk')} ${other}`, `${D('nom')} ${other}`, `${D('dat')} ${other}`]
          : x.c === 'akk' ? [`${D('dat')} ${x.noun}`, `${D('akk')} ${isWeak(x.n) ? x.n : other}`, `${D('nom')} ${x.n}`]
            : isWeak(x.n) ? [`${D('dat')} ${x.n}`, `${D('nom')} ${x.n}`, `${D('akk')} ${x.n}`]
              : [`${D('akk')} ${x.n}`, `${D('dat')} ${other}`, `${D('nom')} ${x.n}`];
        const start = x.f.s.startsWith('{}');
        const choices = rng.shuffle([right, ...cand]).map((s) => (start ? cap(s) : s));
        return {
          kind: 'mc', instruction: 'Was passt? Kreuzen Sie an.', stem: x.f.s.replace('{}', '___'), choices, answer: choices.indexOf(start ? cap(right) : right),
          explain: why(x),
        };
      },
    },
    {
      id: 'gapnoun', label: 'İsmi doğru biçimde yaz', weight: 3,
      make(rng) {
        const items = pickItems(rng, 5), segments = [];
        items.forEach((x, i) => {
          const [a, b] = fill(x.f.s, `${x.art} ___`).split('___');
          segments.push(letter(i) + a, { gap: true, answers: [x.noun], width: 14 }, `${b} (${x.n})\n`);
        });
        return { kind: 'gaps', instruction: 'Ergänzen Sie das Nomen im Singular in der richtigen Form.', segments, hint: 'Dikkat: her isim değişmez.', explain: items.map((x, i) => letter(i) + why(x)).join('<br>') };
      },
    },
    {
      id: 'gapphrase', label: 'Artikel + isim yaz', weight: 4,
      make(rng) {
        const items = pickItems(rng, 4), segments = [];
        items.forEach((x, i) => {
          const [a, b] = x.f.s.split('{}');
          segments.push(letter(i) + a, { gap: true, answers: [a ? `${x.art} ${x.noun}` : cap(`${x.art} ${x.noun}`)], width: 22 }, `${b} (${x.base})\n`);
        });
        return { kind: 'gaps', instruction: 'Ergänzen Sie Artikel und Nomen in der richtigen Form.', segments, hint: 'Parantezdeki kelime Nominativ tekildir. Örnek: Ich sehe <b>einen Bären</b>. (ein Bär)', explain: items.map((x, i) => letter(i) + why(x)).join('<br>') };
      },
    },
    {
      id: 'herr', label: 'Herr oder Herrn?', weight: 2,
      make(rng) {
        const fs = [...rng.sample(HERR.filter((h) => h[0] === 'nom'), 1), ...rng.sample(HERR.filter((h) => h[0] !== 'nom'), 2), rng.pick(HERR)];
        const items = rng.shuffle([...new Set(fs)]), names = rng.sample(NAMES, items.length);
        const segments = [];
        items.forEach(([c, s], i) => {
          const [a, b] = s.split('{}');
          segments.push(letter(i) + a, { gap: true, answers: [c === 'nom' ? 'Herr' : 'Herrn'], width: 8 }, ` ${names[i]}${b}\n`);
        });
        return { kind: 'gaps', instruction: 'Ergänzen Sie Herr oder Herrn.', segments, explain: items.map(([c, , w], i) => `${letter(i)}${w} → ${CASE_TR[c]}: <b>${c === 'nom' ? 'Herr' : 'Herrn'}</b>`).join('<br>') };
      },
    },
    {
      id: 'which', label: 'Hangisi n-Deklination?', weight: 1,
      make(rng) {
        const w = rng.pick(Object.keys(WEAK));
        const dis = rng.sample(NOT_WEAK, 3);
        const choices = rng.shuffle([`der ${w}`, ...dis.map((d) => d[0])]);
        return {
          kind: 'mc', instruction: 'Welches Nomen bekommt im Akkusativ und Dativ Singular -(e)n?', choices, answer: choices.indexOf(`der ${w}`),
          explain: `${groupWhy(w)}: <b>den/dem ${WEAK[w][0]}</b>. Diğerleri: ${dis.map((d) => `<i>${d[0]}</i> (${d[1]})`).join(', ')}.`,
        };
      },
    },
  ],
};
