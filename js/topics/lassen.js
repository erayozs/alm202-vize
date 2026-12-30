// L21 — lassen + Infinitiv: etwas machen lassen (yaptırmak) / selbst machen (kendisi yapmak)
import { verb, np, pron3, pidx, cap } from '../lib/de.js';

const LASS = ['lasse', 'lässt', 'lässt', 'lassen', 'lasst', 'lassen'];
const FORMS = ['lasse', 'lässt', 'lassen', 'lasst'];
const DAT = ['mir', 'dir', 'sich', 'uns', 'euch', 'sich'];
const MODAL = {
  müssen: ['muss', 'musst', 'muss', 'müssen', 'müsst', 'müssen'],
  wollen: ['will', 'willst', 'will', 'wollen', 'wollt', 'wollen'],
  möchten: ['möchte', 'möchtest', 'möchte', 'möchten', 'möchtet', 'möchten'],
};
const VERBS = {
  waschen: verb({ inf: 'waschen', pres: ['wasche', 'wäschst', 'wäscht', 'waschen', 'wascht', 'waschen'] }),
  einbauen: verb({ inf: 'einbauen', sep: 'ein' }),
};
const vb = (inf) => (VERBS[inf] ??= verb({ inf }));

// n/g(/pl): object noun; v: verb; p: who/where (for longer sentences); ok: other verbs that would also fit this object
// tr: [1sg object, 3sg object, "kendisi yapıyor", "yaptırıyor"]
const AUTO = ['reparieren', 'waschen', 'putzen', 'reinigen', 'sichern', 'streichen'];
const WHG = ['putzen', 'renovieren', 'streichen', 'reinigen', 'sichern'];
const KLEID = ['bügeln', 'reinigen', 'waschen', 'ändern', 'kürzen', 'nähen'];
const FENSTER = ['putzen', 'sichern', 'reparieren', 'streichen', 'reinigen', 'wechseln', 'renovieren', 'einbauen', 'waschen'];
const GER = ['reparieren', 'reinigen', 'putzen', 'sichern', 'wechseln', 'einbauen'];
const T = ['morgen', 'heute', 'nächste Woche', 'am Samstag', 'am Montag'];
const OFT = ['jede Woche', 'am Samstag', 'heute', 'morgen'];
const ACT = [
  { n: 'Auto', g: 'n', v: 'reparieren', p: 'in der Werkstatt', ok: AUTO, t: T, tr: ['arabamı', 'arabasını', 'tamir ediyor', 'tamir ettiriyor'] },
  { n: 'Auto', g: 'n', v: 'waschen', p: 'an der Tankstelle', ok: AUTO, t: OFT, tr: ['arabamı', 'arabasını', 'yıkıyor', 'yıkatıyor'] },
  { n: 'Fahrrad', own: true, g: 'n', v: 'reparieren', p: 'im Fahrradgeschäft', ok: AUTO, t: T, tr: ['bisikletimi', 'bisikletini', 'tamir ediyor', 'tamir ettiriyor'] },
  { pl: 'Reifen', g: 'pl', v: 'wechseln', p: 'in der Werkstatt', ok: GER, t: T, tr: ['lastiklerimi', 'lastiklerini', 'değiştiriyor', 'değiştirtiyor'] },
  { n: 'Wohnung', g: 'f', v: 'putzen', p: 'von einer Putzfirma', ok: WHG, t: OFT, tr: ['evimi', 'evini', 'temizliyor', 'temizletiyor'] },
  { n: 'Wohnung', g: 'f', v: 'renovieren', p: 'von einer Firma', ok: WHG, t: ['nächste Woche', 'im Sommer', 'im Mai'], tr: ['evimi', 'evini', 'yeniliyor', 'yeniletiyor'] },
  { n: 'Küche', g: 'f', v: 'streichen', p: 'von einem Maler', ok: [...WHG, 'einbauen', 'wechseln', 'reparieren'], t: T, tr: ['mutfağımı', 'mutfağını', 'boyuyor', 'boyatıyor'] },
  { n: 'Bad', g: 'n', v: 'renovieren', p: 'von einer Firma', ok: [...WHG, 'einbauen'], t: ['nächste Woche', 'im Sommer', 'im Mai'], tr: ['banyomu', 'banyosunu', 'yeniliyor', 'yeniletiyor'] },
  { pl: 'Hemden', g: 'pl', v: 'bügeln', p: 'in der Reinigung', ok: KLEID, t: OFT, tr: ['gömleklerimi', 'gömleklerini', 'ütülüyor', 'ütületiyor'] },
  { n: 'Mantel', own: true, g: 'm', v: 'reinigen', p: 'in der Reinigung', ok: KLEID, t: T, tr: ['paltomu', 'paltosunu', 'temizliyor', 'temizletiyor'] },
  { n: 'Jacke', own: true, g: 'f', v: 'ändern', p: 'in der Schneiderei', ok: KLEID, t: T, tr: ['ceketimi', 'ceketini', 'tadil ediyor', 'tadil ettiriyor'] },
  { n: 'Hose', own: true, g: 'f', v: 'kürzen', p: 'in der Schneiderei', ok: KLEID, t: T, tr: ['pantolonumu', 'pantolonunu', 'kısaltıyor', 'kısalttırıyor'] },
  { n: 'Computer', own: true, g: 'm', v: 'reparieren', p: 'im Computergeschäft', ok: GER, t: T, tr: ['bilgisayarımı', 'bilgisayarını', 'tamir ediyor', 'tamir ettiriyor'] },
  { n: 'Handy', own: true, g: 'n', v: 'reparieren', p: 'im Handygeschäft', ok: [...GER, 'sperren'], t: T, tr: ['telefonumu', 'telefonunu', 'tamir ediyor', 'tamir ettiriyor'] },
  { n: 'Waschmaschine', g: 'f', v: 'reparieren', p: 'vom Kundendienst', ok: GER, t: T, tr: ['çamaşır makinemi', 'çamaşır makinesini', 'tamir ediyor', 'tamir ettiriyor'] },
  { n: 'Heizung', g: 'f', v: 'reparieren', p: 'vom Hausmeister', ok: [...GER, 'streichen'], t: T, tr: ['kaloriferimi', 'kaloriferini', 'tamir ediyor', 'tamir ettiriyor'] },
  { pl: 'Fenster', g: 'pl', v: 'putzen', p: 'von einer Putzfirma', ok: FENSTER, t: T, tr: ['pencerelerimi', 'pencerelerini', 'siliyor', 'sildiriyor'] },
  { pl: 'Fenster', g: 'pl', v: 'sichern', p: 'von einer Firma', ok: FENSTER, t: T, tr: ['pencerelerimi', 'pencerelerini', 'güvenli hâle getiriyor', 'güvenli hâle getirtiyor'] },
  { n: 'Briefkasten', g: 'm', v: 'leeren', p: 'von einem Freund', ok: [...GER, 'streichen'], t: ['jeden Tag', 'am Samstag', 'heute'], tr: ['posta kutumu', 'posta kutusunu', 'boşaltıyor', 'boşalttırıyor'] },
  { pl: 'Blumen', g: 'pl', v: 'gießen', p: 'von einer Freundin', ok: [], t: ['am Wochenende', 'heute', 'morgen'], tr: ['çiçeklerimi', 'çiçeklerini', 'suluyor', 'sulatıyor'] },
  { n: 'Katze', g: 'f', v: 'füttern', p: 'von einer Freundin', ok: ['waschen'], t: ['am Wochenende', 'heute', 'morgen'], tr: ['kedimi', 'kedisini', 'besliyor', 'besletiyor'] },
  { pl: 'Schuhe', g: 'pl', v: 'reparieren', p: 'beim Schuster', ok: [...GER, 'waschen', 'nähen', 'ändern'], t: T, tr: ['ayakkabılarımı', 'ayakkabılarını', 'tamir ediyor', 'tamir ettiriyor'] },
  { n: 'Garten', g: 'm', v: 'pflegen', p: 'von einer Firma', ok: ['sichern', 'gießen', 'ändern', 'renovieren'], t: ['im Sommer', 'jede Woche', 'am Samstag'], tr: ['bahçemi', 'bahçesini', 'düzenliyor', 'düzenletiyor'] },
  { n: 'EC-Karte', own: true, g: 'f', v: 'sperren', p: 'von der Bank', ok: ['wechseln', 'ändern'], t: ['heute', 'jetzt', 'morgen'], tr: ['banka kartımı', 'banka kartını', '', 'bloke ettiriyor'], noSelf: true },
  { n: 'Pass', own: true, g: 'm', v: 'verlängern', p: 'im Konsulat', ok: ['ändern'], t: T, tr: ['pasaportumu', 'pasaportunu', '', 'uzattırıyor'], noSelf: true },
  { n: 'Tür', g: 'f', v: 'reparieren', p: 'vom Hausmeister', ok: FENSTER, t: T, tr: ['kapımı', 'kapısını', 'tamir ediyor', 'tamir ettiriyor'] },
  { fix: 'ein Sicherheitsschloss', g: 'n', v: 'einbauen', p: 'von einer Firma', ok: ['reparieren', 'wechseln', 'sichern'], t: T, tr: ['bir emniyet kilidi', 'bir emniyet kilidi', 'takıyor', 'taktırıyor'] },
];
// sich (Dativ) etwas machen lassen
const REFL = [
  { o: 'die Haare', v: 'schneiden', t: T, tr: ['saçlarımı', 'saçlarını', 'kestiriyor'] },
  { o: 'die Haare', v: 'färben', t: T, tr: ['saçlarımı', 'saçlarını', 'boyatıyor'] },
  { o: 'die Haare', v: 'waschen', t: ['heute', 'morgen', 'am Samstag'], tr: ['saçlarımı', 'saçlarını', 'yıkatıyor'] },
  { o: 'einen Anzug', v: 'nähen', t: T, tr: ['bir takım elbise', 'bir takım elbise', 'diktiriyor'], who: 'm' },
  { o: 'ein Kleid', v: 'nähen', t: T, tr: ['bir elbise', 'bir elbise', 'diktiriyor'], who: 'f' },
  { o: 'eine Pizza', v: 'bringen', t: ['heute', 'am Samstag', 'heute Abend'], tr: ['bir pizza', 'bir pizza', 'getirtiyor'] },
  { o: 'die Getränke', v: 'bringen', t: T, tr: ['içecekleri', 'içecekleri', 'getirtiyor'] },
  { o: 'den Weg', v: 'erklären', t: ['heute', 'morgen'], tr: ['yolu', 'yolu', 'tarif ettiriyor'] },
  { o: 'das neue Programm', v: 'installieren', t: T, tr: ['yeni programı', 'yeni programı', 'kurduruyor'] },
  { o: 'die Regeln', v: 'erklären', t: ['heute', 'morgen'], tr: ['kuralları', 'kuralları', 'açıklatıyor'] },
];
const SUBJ = [
  { de: 'ich', p: '1sg', poss: 'mein', tr: 'ben', pr: 'ich', w: 2 },
  { de: 'du', p: '2sg', poss: 'dein', tr: 'sen', pr: 'du', w: 2 },
  { de: 'Paul', p: '3sg', poss: 'sein', tr: 'Paul', pr: 'er', g: 'm', fur: 'Paul' },
  { de: 'Marie', p: '3sg', poss: 'ihr', tr: 'Marie', pr: 'sie', g: 'f', fur: 'Marie' },
  { de: 'Herr Kaya', p: '3sg', poss: 'sein', tr: 'Bay Kaya', pr: 'er', g: 'm', fur: 'Herrn Kaya' },
  { de: 'Frau Winter', p: '3sg', poss: 'ihr', tr: 'Bayan Winter', pr: 'sie', g: 'f', fur: 'Frau Winter' },
  { de: 'mein Bruder', p: '3sg', poss: 'sein', tr: 'erkek kardeşim', pr: 'er', g: 'm', fur: 'meinen Bruder' },
  { de: 'wir', p: '1pl', poss: 'unser', tr: 'biz', pr: 'wir' },
  { de: 'ihr', p: '2pl', poss: 'euer', tr: 'siz', pr: 'ihr', w: 2 },
  { de: 'meine Eltern', p: '3pl', poss: 'ihr', tr: 'annemle babam', pr: 'sie', fur: 'meine Eltern' },
  { de: 'unsere Nachbarn', p: '3pl', poss: 'ihr', tr: 'komşularımız', pr: 'sie', fur: 'unsere Nachbarn' },
  { de: 'Sie', p: '3pl', poss: 'Ihr', tr: 'siz', pr: 'Sie', formal: true },
];

const lass = (s) => LASS[pidx(s.p)];
const obj = (a, s) => a.fix ?? np(a.g === 'pl' ? { pl: a.pl, g: 'pl' } : { sg: a.n, g: a.g }, s.poss, 'akk');
// own: things everybody has individually -> only singular subjects (and formal Sie); who: Anzug/Kleid
const fits = (s, a, used = []) => !used.includes(s) && !(a.own && /pl/.test(s.p) && !s.formal) && (!a.who || ['ich', 'du', 'Sie'].includes(s.de) || s.g === a.who);
const subjFor = (rng, a, used) => rng.weighted(SUBJ.filter((s) => fits(s, a, used)), (s) => s.w ?? 1);
/** One different subject per item. */
const subjects = (rng, items) => { const used = []; for (const a of items) used.push(subjFor(rng, a, used)); return used; };
const selbst = (s, a, not = '') => { const v = vb(a.v); return `${cap(s.de)} ${v.pres[pidx(s.p)]} ${obj(a, s)} ${not ? not + ' ' : ''}selbst${v.sep ? ' ' + v.sep : ''}.`; };

// --- Turkish helper sentence ---
const VEND = { '1sg': 'um', '2sg': 'sun', '3sg': '', '1pl': 'uz', '2pl': 'sunuz', '3pl': '' };
const capTr = (s) => (s[0] === 'i' ? 'İ' : s[0].toUpperCase()) + s.slice(1);
function trObj(tr, s) {
  if (tr[0] === tr[1]) return tr[0];
  const last = tr[0].slice(-1), stem = tr[0].slice(0, -2); // …m + vowel
  if (s.p === '1sg') return tr[0];
  if (s.p === '2sg') return `${stem}n${last}`;
  if (s.p === '1pl') return `${stem}m${last}z${last}`;
  if (s.p === '2pl' || s.formal) return `${stem}n${last}z${last}`;
  return tr[1];
}
const trSent = (s, tr, verbTr, self = false) => {
  const end = s.formal ? 'sunuz' : VEND[s.p];
  const me = { '1sg': 'kendim', '2sg': 'kendin', '3sg': 'kendisi', '1pl': 'kendimiz', '2pl': 'kendiniz', '3pl': s.formal ? 'kendiniz' : 'kendileri' }[s.p];
  return capTr([s.g || s.fur ? s.tr : '', trObj(tr, s), self ? me : '', verbTr + end].filter(Boolean).join(' ')) + '.';
};
const why = (s) => ({
  '1sg': 'ich → <b>lasse</b>', '2sg': 'du → <b>lässt</b> (a → ä)', '3sg': 'er/sie/es → <b>lässt</b> (a → ä)',
  '1pl': 'wir → <b>lassen</b>', '2pl': 'ihr → <b>lasst</b> (ä yok!)', '3pl': 'sie/Sie → <b>lassen</b>',
}[s.p]);
const letter = (i) => `${String.fromCharCode(97 + i)}) `;

export default {
  id: 'lassen',
  unit: 'L21',
  title: 'lassen + Infinitiv (yaptırmak)',
  short: 'Ich lasse mein Auto reparieren = tamir ettiriyorum. lassen 2. sırada, mastar en sonda.',
  explanation: `
<p><b>lassen + Infinitiv</b>: işi kendim yapmıyorum, <b>başkası benim için yapıyor</b>. Türkçedeki karşılığı <b>-tırmak / -dirmek / -tmek</b> ekidir: tamir etmek → tamir <b>ettirmek</b>, kesmek → kes<b>tirmek</b>, yıkamak → yıka<b>tmak</b>.</p>
<table class="tbl"><tr><th>selbst machen</th><th>machen lassen</th></tr>
<tr><td><i>Ich wasche mein Auto <b>selbst</b>.</i><br>Arabamı kendim yıkıyorum.</td><td><i>Ich <b>lasse</b> mein Auto <b>waschen</b>.</i><br>Arabamı yıkatıyorum.</td></tr>
<tr><td>Das mache ich selbst.</td><td>Das machen andere für mich.</td></tr></table>
<p><b>Çekim</b> (du ve er/sie/es: a → ä):</p>
<table class="tbl"><tr><td>ich</td><td>lasse</td><td>wir</td><td>lassen</td></tr>
<tr><td>du</td><td><b>lässt</b></td><td>ihr</td><td><b>lasst</b></td></tr>
<tr><td>er/es/sie</td><td><b>lässt</b></td><td>sie/Sie</td><td>lassen</td></tr></table>
<p><b>Cümle kalıbı:</b> lassen 2. sırada çekilir, asıl fiil mastar olarak <b>en sona</b> gider. Araya <i>zu</i> girmez.</p>
<table class="tbl"><tr><th>1</th><th>2</th><th>orta</th><th>son</th></tr>
<tr><td>Ich</td><td><b>lasse</b></td><td>meine Reifen in der Werkstatt</td><td><b>wechseln</b></td></tr>
<tr><td>Morgen</td><td><b>lässt</b></td><td>Marie ihre Hose</td><td><b>kürzen</b></td></tr>
<tr><td>Ich</td><td><b>muss</b></td><td>meine Hose</td><td><b>kürzen lassen</b></td></tr></table>
<ul>
<li><b>Modal fiille:</b> modal fiil çekilir, sonda <b>Infinitiv + lassen</b> durur: <i>Ich muss mein Handy reparieren lassen.</i></li>
<li><b>sich (Dativ) etwas machen lassen:</b> iş kendi üzerimde/benim için yapılıyorsa: <i>Ich lasse <b>mir</b> die Haare schneiden. Du lässt <b>dir</b> … Er lässt <b>sich</b> …</i></li>
<li><b>Kime yaptırıyorum? von + Dativ:</b> <i>Ich lasse meine Blumen <b>von einer Freundin</b> gießen.</i></li>
<li><b>Zamirle:</b> <i>Ich repariere mein Fahrrad nicht selbst. Ich lasse <b>es</b> reparieren.</i> (nesne Akkusativ: ihn / sie / es / sie)</li>
<li><b>Tavsiye / emir:</b> <i>Lassen Sie Ihre EC-Karte sofort sperren!</i></li>
<li><b>Perfekt</b> (tanı yeter): <i>Ich habe mir die Haare schneiden <b>lassen</b>.</i> = Saçımı kestirdim.</li>
</ul>
<p><b>Sık hatalar:</b><br>✗ <i>Ich lasse reparieren mein Auto.</i> → ✓ <i>Ich lasse mein Auto reparieren.</i><br>
✗ <i>Er lasst …</i> → ✓ <i>Er lässt …</i> &nbsp; ✗ <i>ihr lässt</i> → ✓ <i>ihr lasst</i><br>
✗ <i>Ich lasse mein Auto zu waschen.</i> → ✓ <i>… waschen.</i><br>
✗ <i>Ich lasse mich die Haare schneiden.</i> → ✓ <i>Ich lasse <b>mir</b> die Haare schneiden.</i><br>
✗ "Saçımı kestim" için <i>Ich schneide mir die Haare</i> deme: bu, makası senin tuttuğun anlamına gelir.</p>`,
  generators: [
    {
      id: 'form', label: 'lasse / lässt / lassen / lasst', weight: 3,
      make(rng) {
        const a = rng.pick(ACT);
        const s = subjFor(rng, a);
        const o = obj(a, s);
        const type = rng.pick(['stmt', 'time', 'long', ...(/^1/.test(s.p) ? [] : ['w'])]);
        const t = rng.pick(a.t);
        const stem = type === 'stmt' ? `${cap(s.de)} ___ ${t} ${o} ${a.v}.`
          : type === 'time' ? `${cap(t)} ___ ${s.de} ${o} ${a.v}.`
            : type === 'long' ? `${cap(s.de)} ___ ${o} ${a.p} ${a.v}.`
              : `${rng.pick(['Warum', 'Wann'])} ___ ${s.de} ${o} ${a.v}?`;
        return {
          kind: 'mc', instruction: 'Was ist richtig? Kreuzen Sie an.', stem, choices: FORMS, answer: FORMS.indexOf(lass(s)),
          explain: `Özne <i>${s.de}</i>: ${why(s)}. Asıl fiil <i>${a.v}</i> mastar olarak sonda kalır. <i>${o} ${a.v} lassen</i> = işi başkasına yaptırmak (${trSent(s, a.tr, a.tr[3])})`,
        };
      },
    },
    {
      id: 'box', label: 'Kutudan fiil + lassen', weight: 4,
      make(rng) {
        let items;
        do items = rng.sample(ACT, 4);
        while (new Set(items.map((a) => a.v)).size < 4 || items.some((a) => items.some((b) => b !== a && a.ok.includes(b.v))));
        const segments = [], ex = [];
        const subs = subjects(rng, items);
        items.forEach((a, i) => {
          const s = subs[i], o = obj(a, s);
          const L = { gap: true, answers: [lass(s)], width: 8 }, I = { gap: true, answers: [a.v], width: 11 };
          const type = rng.pick(['stmt', 'time', 'time', ...(/^1/.test(s.p) ? [] : ['w'])]);
          if (type === 'stmt') segments.push(`${letter(i)}${cap(s.de)} `, L, ` ${o} `, I, '.\n');
          else if (type === 'time') segments.push(`${letter(i)}${cap(rng.pick(a.t))} `, L, ` ${s.de} ${o} `, I, '.\n');
          else segments.push(`${letter(i)}Warum `, L, ` ${s.de} ${o} `, I, '?\n');
          ex.push(`${letter(i)}${why(s)}; <i>${o} ${a.v}</i>: ${trSent(s, a.tr, a.tr[3])}`);
        });
        return { kind: 'gaps', instruction: 'Ergänzen Sie lassen in der richtigen Form und ordnen Sie die Verben zu. Die Formen von lassen können mehrmals passen.', box: [...rng.shuffle(items.map((a) => a.v)), ...FORMS], segments, hint: '1. boşluk: <b>lassen</b> biçimi (özneye bak; bir biçim birden çok kez gelebilir). 2. boşluk: asıl fiil.', explain: ex.join('<br>') };
      },
    },
    {
      id: 'selbst', label: 'Nicht selbst → lassen + zamir', weight: 3,
      make(rng) {
        const items = rng.sample(ACT.filter((a) => !a.noSelf && !a.fix), 3);
        const segments = [], ex = [];
        const subs = subjects(rng, items);
        items.forEach((a, i) => {
          const s = subs[i], pr = pron3(a.g, 'akk');
          segments.push(`${letter(i)}${selbst(s, a, 'nicht')} ${cap(s.pr)} `, { gap: true, answers: [lass(s)], width: 7 }, ' ', { gap: true, answers: [pr], width: 5 }, ' ', { gap: true, answers: [a.v], width: 11 }, '.\n');
          ex.push(`${letter(i)}${why(s)}; <i>${obj(a, s)}</i> (Akkusativ, ${{ m: 'maskulin', f: 'feminin', n: 'neutral', pl: 'Plural' }[a.g]}) → <b>${pr}</b>; mastar sonda: <b>${a.v}</b>.`);
        });
        return { kind: 'gaps', instruction: 'Notieren Sie: lassen + Pronomen + Verb.', segments, hint: 'Örnek: Ich putze mein Fahrrad nicht selbst. Ich <b>lasse es putzen</b>.', explain: ex.join('<br>') };
      },
    },
    {
      id: 'order', label: 'Cümle kur', weight: 3,
      make(rng) {
        const type = rng.pick(['plain', 'modal', 'refl', 'refl']);
        const a = rng.pick(type === 'refl' ? REFL : ACT);
        const s = subjFor(rng, a);
        const t = rng.pick(a.t);
        const noun = s.pr !== s.de;
        const refl = type === 'refl' ? DAT[pidx(s.p)] : null;
        const o = refl ? a.o : obj(a, s);
        let v2 = lass(s), end = [a.v], m;
        if (type === 'modal') { m = rng.pick(Object.keys(MODAL)); v2 = MODAL[m][pidx(s.p)]; end = [a.v, 'lassen']; }
        const S = s.de, R = refl ? [refl] : [];
        const accept = [
          [S, v2, ...R, t, o, ...end], [S, v2, ...R, o, t, ...end],
          [t, v2, S, ...R, o, ...end], [o, v2, S, ...R, t, ...end],
        ];
        if (refl && noun) accept.push([t, v2, refl, S, o, ...end], [o, v2, refl, S, t, ...end]);
        const trv = refl ? a.tr[2] : a.tr[3];
        return {
          kind: 'order', instruction: 'Schreiben Sie Sätze.', tokens: rng.shuffle(accept[0]), accept,
          answerText: `${cap(accept[0].join(' '))}.  /  ${cap(accept[2].join(' '))}.`,
          explain: type === 'modal'
            ? `Modal fiil 2. sırada (<b>${v2}</b>), en sonda <b>${a.v} lassen</b>: önce asıl fiil, sonra lassen.`
            : `<b>${v2}</b> 2. sırada, mastar <b>${a.v}</b> en sonda.${refl ? ` Kişi Dativ: ${s.pr} → <b>${refl}</b>, çekimli fiile/özneye en yakın yerde durur.` : ''} (${trSent(s, a.tr, trv)})`,
        };
      },
    },
    {
      id: 'sinn', label: 'Selbst mi, yaptırmak mı?', weight: 3,
      make(rng) {
        const a = rng.pick(ACT.filter((x) => !x.noSelf));
        if (rng.chance(0.3)) {
          const s = rng.pick(SUBJ.filter((x) => x.fur));
          const o = a.fix ? 'das Schloss' : np(a.g === 'pl' ? { pl: a.pl, g: 'pl' } : { sg: a.n, g: a.g }, 'def', 'akk');
          const v = vb(a.v), i = pidx(s.p), x = v.sep ? ' ' + v.sep : '';
          const own = rng.chance(0.5);
          const cs = [`${cap(s.de)} ${v.pres[i]} ${o} selbst${x}.`, `Jemand ${v.pres[2]} ${o} für ${s.fur}${x}.`, `${cap(s.de)} ${v.pres[i]} ${o} für andere${x}.`];
          const right = cs[own ? 0 : 1];
          const choices = rng.shuffle(cs);
          return {
            kind: 'mc', instruction: 'Was bedeutet der Satz? Kreuzen Sie an.',
            stem: own ? `${cap(s.de)} ${{ '3sg': 'braucht', '3pl': 'brauchen' }[s.p]} keine Hilfe und ${v.pres[i]} ${obj(a, s)} allein${x}.` : `${cap(s.de)} ${lass(s)} ${obj(a, s)} ${a.v}.`,
            choices, answer: choices.indexOf(right),
            explain: own ? `<i>allein, keine Hilfe</i> → işi kendisi yapıyor = <b>selbst</b>. (${trSent(s, a.tr, a.tr[2], true)})` : `<b>lassen + ${a.v}</b> → işi başkası yapıyor. (${trSent(s, a.tr, a.tr[3])})`,
          };
        }
        const s = subjFor(rng, a);
        const own = rng.chance(0.4);
        const o = obj(a, s), S = cap(s.de), L = lass(s), v = vb(a.v);
        const right = own ? selbst(s, a) : `${S} ${L} ${o} ${a.v}.`;
        const wrong = own
          ? [`${S} ${L} ${o} ${a.v}.`, `${S} ${L} ${o} selbst.`, `${S} ${v.pres[pidx(s.p)]} ${o} lassen.`]
          : [selbst(s, a), `${S} ${L} ${a.v} ${o}.`, v.sep ? `${S} ${L} ${o} ${v.sep}zu${v.base}.` : `${S} ${L} ${o} zu ${a.v}.`];
        const choices = rng.shuffle([right, ...wrong]);
        return {
          kind: 'mc', instruction: 'Welcher Satz passt? Kreuzen Sie an.', stem: `„${trSent(s, a.tr, a.tr[own ? 2 : 3], own)}“`,
          choices, answer: choices.indexOf(right),
          explain: own ? `İşi özne kendisi yapıyor → lassen yok, <b>${v.pres[pidx(s.p)]} … selbst</b>.` : `İşi başkası yapıyor (-tırmak) → <b>${L} … ${a.v}</b>. Mastar en sonda, <i>zu</i> yok.`,
        };
      },
    },
    {
      id: 'modalrefl', label: 'Modal fiil + lassen / mir, dir, sich', weight: 3,
      make(rng) {
        const segments = [], ex = [];
        if (rng.chance(0.5)) {
          const items = rng.sample(ACT, 4), subs = subjects(rng, items);
          items.forEach((a, i) => {
            const s = subs[i], m = rng.pick(Object.keys(MODAL));
            segments.push(`${letter(i)}${cap(s.de)} ${MODAL[m][pidx(s.p)]} ${obj(a, s)} `, { gap: true, answers: [`${a.v} lassen`], width: 20 }, `. (${a.v})\n`);
            ex.push(`${letter(i)}<b>${MODAL[m][pidx(s.p)]}</b> çekildi → sonda <b>${a.v} lassen</b> (ikisi de mastar).`);
          });
          return { kind: 'gaps', instruction: 'Das machen andere. Ergänzen Sie das Verb und lassen.', segments, hint: 'Örnek: Ich muss mein Auto <b>waschen lassen</b>. (waschen)', explain: ex.join('<br>') };
        }
        const items = rng.sample(REFL, 4), subs = subjects(rng, items);
        items.forEach((a, i) => {
          const s = subs[i];
          const d = DAT[pidx(s.p)];
          segments.push(`${letter(i)}${cap(s.de)} ${lass(s)} `, { gap: true, answers: [d], width: 6 }, ` ${rng.pick(a.t)} ${a.o} ${a.v}.\n`);
          ex.push(`${letter(i)}<i>${a.o}</i> Akkusativ nesne, kişi Dativ: ${s.pr} → <b>${d}</b>. (${trSent(s, a.tr, a.tr[2])})`);
        });
        return { kind: 'gaps', instruction: 'Ergänzen Sie mir, dir, sich, uns oder euch.', segments, hint: 'Herkes işi <b>kendisi için</b> yaptırıyor.', explain: ex.join('<br>') };
      },
    },
  ],
};
