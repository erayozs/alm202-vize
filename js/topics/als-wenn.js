// L13 — Temporalsätze mit "als" und "wenn" (reference implementation for topic modules)
import { V, conj, clause, sentence, cap } from '../lib/de.js';

// Verb phrases. past: tense to use for past narration (Präteritum for sein/haben/modals, else Perfekt).
const P = (verb, mid, past = 'perf', extra = {}) => ({ verb: V[verb], mid, past, ...extra });

// Scenarios: a time clause + a main clause that make sense together.
const SCEN = [
  { t: P('sein', ['ein Kind'], 'prat'), m: P('können', ['nicht'], 'prat', { inf: 'schwimmen' }), modes: ['als'] },
  { t: P('sein', ['in Berlin'], 'prat'), m: P('sprechen', ['viel', 'Deutsch']) },
  { t: P('sein', ['zehn Jahre alt'], 'prat'), m: P('lernen', ['Französisch']), modes: ['als'] },
  { t: P('sein', ['in der 7. Klasse'], 'prat'), m: P('lernen', ['Englisch']), modes: ['als'] },
  { t: P('kommen', ['nach Deutschland']), m: P('verstehen', ['kein Wort']), modes: ['als'] },
  { t: P('studieren', ['in Madrid']), m: P('kennenlernen', ['viele Leute']), modes: ['als'] },
  { t: P('sein', ['krank'], 'prat'), m: P('bleiben', ['zu Hause']) },
  { t: P('haben', ['Zeit'], 'prat'), m: P('lesen', ['viele Bücher']) },
  { t: P('bekommen', ['den ersten Job']), m: P('kaufen', ['ein Auto']), modes: ['als', 'wenn-now'] },
  { t: P('bestehen', ['die Prüfung']), m: P('feiern', ['eine große Party']), modes: ['als', 'wenn-now'] },
  { t: P('sein', ['mit der Schule fertig'], 'prat'), m: P('reisen', ['nach Australien']), modes: ['als', 'wenn-now'] },
  { t: P('ankommen', ['in Wien']), m: P('anrufen', ['die Familie']) },
  { t: P('sein', ['in Linz'], 'prat'), m: P('sprechen', ['Deutsch']) },
  { t: P('sein', ['müde'], 'prat'), m: P('schlafen', ['lange']) },
  { t: P('umziehen', ['nach Hamburg']), m: P('kennenlernen', ['neue Freunde']), modes: ['als', 'wenn-now'] },
  { t: P('sein', ['mit den Übungen fertig'], 'prat'), m: P('schauen', ['auf das Handy']) },
  { t: P('haben', ['Probleme'], 'prat'), m: P('anrufen', ['den Lehrer']) },
  { t: P('fahren', ['in die Türkei']), m: P('besuchen', ['die Großeltern']) },
  { t: P('hören', ['das Lied']), m: P('denken', ['an Marie']) },
];
// denken is not in the shared lexicon
SCEN[18].m = { verb: { inf: 'denken', pres: ['denke', 'denkst', 'denkt', 'denken', 'denkt', 'denken'], prat: ['dachte', 'dachtest', 'dachte', 'dachten', 'dachtet', 'dachten'], pp: 'gedacht', aux: 'haben' }, mid: ['an Marie'], past: 'perf' };

const PRONOUN_SUBJ = [
  { de: 'ich', p: '1sg' }, { de: 'du', p: '2sg' }, { de: 'er', p: '3sg' }, { de: 'sie', p: '3sg' },
  { de: 'wir', p: '1pl' }, { de: 'ihr', p: '2pl' },
];

// Build one sentence. mode: 'als' | 'wenn-now' | 'wenn-repeat'
function build(rng, mode, opts = {}) {
  const s = rng.pick(SCEN.filter((x) => !x.modes || x.modes.includes(mode)));
  const subj = rng.pick(PRONOUN_SUBJ);
  const tense = (vp) => (mode === 'wenn-now' ? 'pres' : vp.past);
  const tc = conj(s.t, subj.p, tense(s.t));
  const mc = conj(s.m, subj.p, tense(s.m));
  const word = mode === 'als' ? 'als' : 'wenn';
  const lead = mode === 'wenn-repeat' ? 'immer' : null;
  const sub = clause.sub(word, subj.de, tc);
  const mainInv = clause.invertedNoFirst(subj.de, mc);
  const main = clause.main(subj.de, mc);
  const nsFirst = [...(lead ? [lead] : []), ...sub, ',', ...mainInv];
  const hsFirst = [...main, ',', ...(lead ? [lead] : []), ...sub];
  return { s, subj, word, lead, sub, main, mainInv, nsFirst, hsFirst, tc, mc, mode };
}

const WHY = {
  als: 'Geçmişte <b>bir kez</b> olan olay ya da geçmişteki bir dönem (çocukken, Berlin\'deyken…) → <b>als</b>.',
  'wenn-now': 'Şimdiki/gelecek zaman → her zaman <b>wenn</b> (tek seferlik olsa bile).',
  'wenn-repeat': 'Geçmişte <b>tekrar eden</b> olay (immer / jedes Mal) → <b>wenn</b>.',
  wann: '<b>wann</b> sadece soru kelimesidir (Wann…? / Weißt du, wann…?). Zaman yan cümlesi kurmaz.',
};
const modes = ['als', 'als', 'wenn-now', 'wenn-repeat'];

const join = (toks) => sentence(toks).replace(/ ,/g, ',');

export default {
  id: 'als-wenn',
  unit: 'L13',
  title: 'als / wenn (zaman yan cümlesi)',
  short: 'Geçmişte tek sefer → als; tekrar eden veya şimdiki zaman → wenn. Fiil yan cümlede sona gider.',
  explanation: `
<p><b>als</b> ve <b>wenn</b> ikisi de "‑dığında / ‑ken" demektir ama kullanımları farklıdır:</p>
<table class="tbl"><tr><th></th><th>Geçmiş</th><th>Şimdi / Gelecek</th></tr>
<tr><td>tek seferlik</td><td><b>als</b></td><td><b>wenn</b></td></tr>
<tr><td>tekrar eden</td><td><b>wenn</b> (immer wenn, jedes Mal wenn)</td><td><b>wenn</b></td></tr></table>
<ul>
<li><i>Als ich ein Kind war, konnte ich nicht schwimmen.</i> (geçmişte bir dönem → als)</li>
<li><i>Als Paco das erste Mal in Deutschland war, hat er kein Wort verstanden.</i></li>
<li><i>Immer wenn ich mit den Übungen fertig bin, schaue ich auf mein Handy.</i> (tekrar → wenn)</li>
<li><i>Wenn ich in Berlin bin, spreche ich viel Deutsch.</i> (şimdiki zaman → wenn)</li>
</ul>
<p><b>Kelime sırası:</b> als/wenn bir yan cümle (Nebensatz) başlatır → çekimli fiil <b>en sona</b> gider.
Yan cümle önce gelirse ana cümle <b>fiille</b> başlar (yan cümle 1. pozisyon sayılır):</p>
<p class="ex">Als ich in Linz <u>war</u>, <u>habe</u> ich Deutsch gesprochen.<br>Ich habe Deutsch gesprochen, als ich in Linz <u>war</u>.</p>
<p><b>Dikkat:</b> <i>wann</i> yalnızca soru kelimesidir: <i>Wann kommst du? / Weißt du, wann der Kurs beginnt?</i></p>
<p>Geçmişte <i>sein, haben</i> ve modal fiiller genelde Präteritum (war, hatte, konnte), diğer fiiller Perfekt kullanılır.</p>`,
  generators: [
    {
      id: 'mc', label: 'Seçmeli: als / wenn / wann', weight: 3,
      make(rng) {
        if (rng.chance(0.12)) {
          const q = rng.pick([
            ['Weißt du, ___ der Deutschkurs beginnt?', 2], ['Können Sie mir sagen, ___ der Zug ankommt?', 2],
            ['___ fährst du nach Hause?', 2], ['Ich weiß nicht, ___ die Prüfung ist.', 2],
          ]);
          return { kind: 'mc', instruction: 'Was ist richtig? Kreuzen Sie an.', stem: q[0], choices: ['als', 'wenn', 'wann'], answer: q[1], explain: WHY.wann };
        }
        const mode = rng.pick(modes);
        const b = build(rng, mode);
        const nsFirst = rng.chance(0.6);
        let toks = nsFirst ? b.nsFirst : b.hsFirst;
        const idx = toks.indexOf(b.word);
        toks = toks.slice(); toks[idx] = '___';
        const stem = join(toks).replace(/^___/, '___');
        return { kind: 'mc', instruction: 'Als oder wenn? Kreuzen Sie an.', stem, choices: ['als', 'wenn', 'wann'], answer: b.word === 'als' ? 0 : 1, explain: WHY[mode] };
      },
    },
    {
      id: 'gap', label: 'Boşluk: als / wenn', weight: 2,
      make(rng) {
        const items = [];
        const used = new Set();
        while (items.length < 4) {
          const mode = rng.pick(modes);
          const b = build(rng, mode);
          const key = b.s.t.mid.join() + mode;
          if (used.has(key)) continue; used.add(key);
          items.push(b);
        }
        const segments = [];
        items.forEach((b, k) => {
          const toks = rng.chance(0.5) ? b.nsFirst : b.hsFirst;
          const sent = join(toks);
          const re = new RegExp(`\\b${b.word}\\b`, 'i');
          const m = sent.match(re);
          segments.push(`${String.fromCharCode(97 + k)}) ` + sent.slice(0, m.index));
          segments.push({ gap: true, answers: [m.index === 0 ? cap(b.word) : b.word, b.word] });
          segments.push(sent.slice(m.index + b.word.length) + '\n');
        });
        return { kind: 'gaps', instruction: 'Ergänzen Sie als oder wenn.', segments, explain: `${WHY.als}<br>${WHY['wenn-now']}<br>${WHY['wenn-repeat']}` };
      },
    },
    {
      id: 'order', label: 'İki cümleyi birleştir', weight: 3,
      make(rng) {
        const mode = rng.pick(['als', 'als', 'wenn-now']);
        const b = build(rng, mode);
        const simpleT = join(clause.main(b.subj.de, b.tc));
        const simpleM = join(clause.main(b.subj.de, b.mc));
        const strip = (a) => a.filter((t) => t !== ',');
        const tokens = strip(b.nsFirst);
        return {
          kind: 'order', instruction: `Verbinden Sie die Sätze mit „${b.word}“.`,
          stem: `${simpleT} ${simpleM}<br><small>(${mode === 'als' ? 'geçmiş, tek sefer' : 'şimdiki zaman'})</small>`,
          tokens, accept: [strip(b.nsFirst), strip(b.hsFirst)],
          answerText: `${join(b.nsFirst)}  /  ${join(b.hsFirst)}`,
          explain: `${WHY[mode]} Yan cümlede çekimli fiil sona gider (<i>${b.sub.slice(-1)[0]}</i>). Yan cümle başta ise ana cümle fiille başlar: <i>…, ${b.mainInv.slice(0, 2).join(' ')} …</i>`,
        };
      },
    },
    {
      id: 'correct', label: 'Doğru cümleyi seç', weight: 2,
      make(rng) {
        const mode = rng.pick(['als', 'wenn-now', 'wenn-repeat']);
        const b = build(rng, mode);
        const right = join(b.nsFirst);
        // wrong 1: finite verb right after the subject in the subordinate clause
        const subWrong = [b.sub[0], b.sub[1], b.sub[b.sub.length - 1], ...b.sub.slice(2, -1)];
        const w1 = join([...(b.lead ? [b.lead] : []), ...subWrong, ',', ...b.mainInv]);
        // wrong 2: no inversion in main clause
        const w2 = join([...(b.lead ? [b.lead] : []), ...b.sub, ',', ...b.main]);
        // wrong 3: wrong conjunction
        const other = b.word === 'als' ? 'wenn' : 'als';
        const w3 = join([...(b.lead ? [b.lead] : []), other, ...b.sub.slice(1), ',', ...b.mainInv]);
        const opts = rng.shuffle([right, w1, w2, w3].filter((x, i, a) => a.indexOf(x) === i));
        return {
          kind: 'mc', instruction: 'Welcher Satz ist richtig?', choices: opts, answer: opts.indexOf(right),
          explain: `${WHY[mode]} Yan cümlede fiil sonda, ardından ana cümle fiille başlar.`,
        };
      },
    },
  ],
};
