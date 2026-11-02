// L14 — Gründe angeben: weil / denn / nämlich (+ deshalb)
import { V, verb, conj, det, REFL, sentence, cap } from '../lib/de.js';

// ---------------------------------------------------------------------------
// Extra verbs
const X = {
  regnen: verb({ inf: 'regnen', pp: 'geregnet', aux: 'haben' }),
  scheinen: verb({ inf: 'scheinen', pp: 'geschienen', aux: 'haben' }),
  mitnehmen: verb({ inf: 'mitnehmen', sep: 'mit', pres: ['nehme', 'nimmst', 'nimmt', 'nehmen', 'nehmt', 'nehmen'], pp: 'mitgenommen', aux: 'haben' }),
  nehmen: verb({ inf: 'nehmen', pres: ['nehme', 'nimmst', 'nimmt', 'nehmen', 'nehmt', 'nehmen'], pp: 'genommen', aux: 'haben' }),
  aufstehen: verb({ inf: 'aufstehen', sep: 'auf', pres: ['stehe', 'stehst', 'steht', 'stehen', 'steht', 'stehen'], pp: 'aufgestanden', aux: 'sein' }),
  essen: verb({ inf: 'essen', pres: ['esse', 'isst', 'isst', 'essen', 'esst', 'essen'], pp: 'gegessen', aux: 'haben' }),
  anziehen: verb({ inf: 'anziehen', sep: 'an', pres: ['ziehe', 'ziehst', 'zieht', 'ziehen', 'zieht', 'ziehen'], pp: 'angezogen', aux: 'haben' }),
  frühstücken: verb({ inf: 'frühstücken', pp: 'gefrühstückt', aux: 'haben' }),
  trinken: verb({ inf: 'trinken', pp: 'getrunken', aux: 'haben' }),
  sparen: verb({ inf: 'sparen', pp: 'gespart', aux: 'haben' }),
  möchten: verb({ inf: 'möchten', pres: ['möchte', 'möchtest', 'möchte', 'möchten', 'möchtet', 'möchten'], pp: 'gemocht', aux: 'haben' }),
  mitbringen: verb({ inf: 'mitbringen', sep: 'mit', pres: ['bringe', 'bringst', 'bringt', 'bringen', 'bringt', 'bringen'], pp: 'mitgebracht', aux: 'haben' }),
  kontrollieren: verb({ inf: 'kontrollieren', pp: 'kontrolliert', aux: 'haben' }),
  backen: verb({ inf: 'backen', pres: ['backe', 'backst', 'backt', 'backen', 'backt', 'backen'], pp: 'gebacken', aux: 'haben' }),
  tragen: verb({ inf: 'tragen', pres: ['trage', 'trägst', 'trägt', 'tragen', 'tragt', 'tragen'], pp: 'getragen', aux: 'haben' }),
};

// Chunk constructors for the middle field:
//   F = free (time adverb / definite object: may move, may stand in Vorfeld)
//   L = last (indefinite/negated object, predicative, direction: stays at the end of the middle field)
//   R = reflexive pronoun (directly after the subject)
const F = (t) => ({ t, k: 'free' });
const L = (t) => ({ t, k: 'last' });
const R = () => ({ refl: true, k: 'pron' });

const VP = (v, mid = [], o = {}) => ({ verb: v, mid, t: 'pres', ...o });
const PERS = ['1sg', '2sg', '3sg', '1pl', '2pl', '3pl'];

// Subjects: pronoun forms + optional noun forms. g for possessives.
const SUBJ = [
  { de: 'ich', p: 0 }, { de: 'du', p: 1 }, { de: 'er', p: 2, g: 'm' }, { de: 'sie', p: 2, g: 'f' },
  { de: 'wir', p: 3 }, { de: 'ihr', p: 4 },
  { de: 'Paul', pron: 'er', p: 2, g: 'm' }, { de: 'Marie', pron: 'sie', p: 2, g: 'f' },
  { de: 'meine Schwester', pron: 'sie', p: 2, g: 'f' }, { de: 'mein Bruder', pron: 'er', p: 2, g: 'm' },
  { de: 'meine Eltern', pron: 'sie', p: 5, g: 'pl', adult: true },
];
const PRON_SUBJ = SUBJ.slice(0, 6);
const POSS = ['mein', 'dein', null, 'unser', 'euer', 'ihr'];
const possAkkM = (s) => det(s.p === 2 ? (s.g === 'f' ? 'ihr' : 'sein') : POSS[s.p], 'm', 'akk');

// Cause/effect pairs (curated so they make sense). eff = Folge, cause = Grund.
// cs = fixed subject of the cause clause; grp = semantic group; match = safe for the matching exercise; kids = not for parents
const PAIRS = [
  { eff: VP(V.bleiben, [F('heute'), L('zu Hause')]), cause: VP(V.sein, [L('krank')]), grp: 'H', id: 'krank' },
  { eff: VP(V.gehen, [L('zum Arzt')]), cause: VP(V.haben, [L('Halsschmerzen')]), grp: 'H', match: true, id: 'arzt' },
  { eff: VP(X.essen, [L('keine Nüsse')]), cause: VP(V.haben, [L('eine Allergie')]), grp: 'H', match: true },
  { eff: VP(V.sein, [F('heute'), L('so müde')]), cause: VP(V.schlafen, [L('schlecht')], { t: 'perf' }), grp: 'H', id: 'muede' },
  { eff: VP(V.haben, [L('Hunger')]), cause: VP(X.frühstücken, [L('noch nicht')], { t: 'perf' }), grp: 'H', match: true },
  { eff: VP(V.haben, [L('Kopfschmerzen')]), cause: VP(X.trinken, [L('zu wenig Wasser')], { t: 'perf' }), grp: 'H', match: true, id: 'kopf' },
  { eff: VP(V.gehen, [F('heute'), L('früh'), L('ins Bett')]), cause: VP(V.sein, [L('sehr müde')]), grp: 'H', id: 'bett' },
  { eff: VP(V.kommen, [L('zu spät')]), cause: VP(V.verpassen, [F('den Bus')], { t: 'perf' }), grp: 'T', match: true },
  { eff: VP(V.verspäten, [R()], { t: 'perf' }), cause: VP(V.verpassen, [F('den Zug')], { t: 'perf' }), grp: 'T' },
  { eff: VP(X.nehmen, [L('ein Taxi')]), cause: VP(V.verpassen, [F('den Bus')], { t: 'perf' }), grp: 'T', id: 'taxi' },
  { eff: VP(X.mitnehmen, [L('einen Regenschirm')]), cause: VP(X.regnen, []), cs: { de: 'es', p: 2 }, grp: 'T', match: true, id: 'schirm' },
  { eff: VP(X.anziehen, [L('eine warme Jacke')]), cause: VP(V.sein, [L('kalt')]), cs: { de: 'es', p: 2 }, grp: 'T', id: 'jacke' },
  { eff: VP(V.gehen, [F('heute'), L('zu Fuß')]), cause: VP(V.sein, [L('schön')]), cs: { de: 'das Wetter', p: 2 }, grp: 'T', id: 'fuss' },
  { eff: VP(X.tragen, [L('eine Sonnenbrille')]), cause: VP(X.scheinen, []), cs: { de: 'die Sonne', p: 2 }, grp: 'T', match: true },
  { eff: VP(V.lernen, [F('heute'), L('viel')]), cause: VP(V.haben, [F('am Freitag'), L('eine Prüfung')]), grp: 'S', match: true, kids: true, id: 'pruefung' },
  { eff: VP(X.aufstehen, [F('morgen'), L('früh')]), cause: VP(V.haben, [F('um acht Uhr'), L('einen Termin')]), grp: 'S', id: 'termin' },
  { eff: VP(V.haben, [F('heute'), L('keine Zeit')]), cause: VP(V.müssen, [], { inf: 'arbeiten' }), grp: 'S', id: 'zeit' },
  { eff: VP(V.lernen, [L('Deutsch')]), cause: VP(V.wollen, [L('in Deutschland')], { inf: 'studieren' }), grp: 'S', match: true, kids: true, id: 'deutsch' },
  { eff: VP(X.mitbringen, [(s) => F(`${possAkkM(s)} Studentenausweis`)]), cause: VP(X.kontrollieren, [F('die Anwesenheit')]), cs: { de: 'die Lehrerin', p: 2 }, grp: 'S', match: true, kids: true, id: 'ausweis' },
  { eff: VP(V.lesen, [F('die Gebrauchsanweisung')]), cause: VP(V.sein, [L('kompliziert')]), cs: { de: 'das Gerät', p: 2 }, grp: 'S', match: true },
  { eff: VP(V.gehen, [L('zur Post')]), cause: VP(X.möchten, [L('ein Paket')], { inf: 'abschicken' }), grp: 'P', match: true, id: 'post' },
  { eff: VP(V.kaufen, [L('Briefmarken')]), cause: VP(V.wollen, [L('einen Brief nach Spanien')], { inf: 'schicken' }), grp: 'P', match: true, id: 'marken' },
  { eff: VP(X.backen, [L('Plätzchen')]), cause: VP(V.sein, [F('bald'), L('Weihnachten')]), cs: { de: 'es', p: 2 }, grp: 'X', match: true, id: 'plaetzchen' },
  { eff: VP(V.kaufen, [L('einen Weihnachtsbaum')]), cause: VP(V.sein, [F('bald'), L('Weihnachten')]), cs: { de: 'es', p: 2 }, grp: 'X', match: true, id: 'baum' },
  { eff: VP(V.freuen, [R(), L('sehr')]), cause: VP(V.bekommen, [L('ein Päckchen')], { t: 'perf' }), grp: 'X', id: 'freuen' },
  { eff: VP(X.sparen, [L('Geld')]), cause: VP(V.wollen, [F('im Sommer'), L('nach Spanien')], { inf: 'reisen' }), grp: 'S' },
];

// ---------------------------------------------------------------------------
// Clause engine on typed chunks.
function resolve(vp, s) {
  const chunks = vp.mid.map((m) => (typeof m === 'function' ? m(s) : m)).map((c) => (c.refl ? { t: REFL[s.p], k: 'pron' } : c));
  const c = conj({ verb: vp.verb, mid: chunks.map((x) => x.t), inf: vp.inf }, PERS[s.p], vp.t);
  return { chunks, v2: c.v2, end: c.end ? c.end.split(' ') : [], ns: c.nsVerb.split(' ') };
}
/**
 * All acceptable main-clause orders. extra: optional particle chunk {t, k:'part', vf:boolean}
 * (nämlich: never Vorfeld; deshalb: may stand in Vorfeld).
 */
function mainOrders(subj, r, extra = null) {
  const s = { t: subj, k: 'subj' };
  const all = [s, ...r.chunks, ...(extra ? [extra] : [])];
  const out = [], seen = new Set();
  const vfs = all.filter((c) => c.k === 'subj' || c.k === 'free' || (c.k === 'part' && c.vf));
  for (const vf of vfs) {
    const rest = all.filter((c) => c !== vf);
    const prons = rest.filter((c) => c.k === 'pron');
    const free = rest.filter((c) => c.k === 'free' || c.k === 'part');
    const last = rest.filter((c) => c.k === 'last');
    const subjMf = rest.filter((c) => c.k === 'subj');
    for (const p of perms(free)) {
      const arr = [vf.t, r.v2, ...subjMf.map((c) => c.t), ...prons.map((c) => c.t), ...p.map((c) => c.t), ...last.map((c) => c.t), ...r.end];
      const key = arr.join('|');
      if (!seen.has(key)) { seen.add(key); out.push(arr); }
    }
  }
  return out;
}
/** Canonical main clause: subject first (or `first`), particle right after the pronouns. */
function mainCanon(subj, r, part = null, first = null) {
  const prons = r.chunks.filter((c) => c.k === 'pron').map((c) => c.t);
  const others = r.chunks.filter((c) => c.k !== 'pron').map((c) => c.t);
  if (first) return [first, r.v2, subj, ...prons, ...(part ? [part] : []), ...others, ...r.end];
  return [subj, r.v2, ...prons, ...(part ? [part] : []), ...others, ...r.end];
}
const subCanon = (word, subj, r) => [word, subj, ...r.chunks.map((c) => c.t), ...r.ns];
function subOrders(word, subj, r) {
  const prons = r.chunks.filter((c) => c.k === 'pron');
  const free = r.chunks.filter((c) => c.k === 'free');
  const last = r.chunks.filter((c) => c.k === 'last');
  return [...perms(free)].map((p) => [word, subj, ...prons.map((c) => c.t), ...p.map((c) => c.t), ...last.map((c) => c.t), ...r.ns]);
}
function* perms(a) {
  if (a.length <= 1) { yield a.slice(); return; }
  for (let i = 0; i < a.length; i++) for (const p of perms([...a.slice(0, i), ...a.slice(i + 1)])) yield [a[i], ...p];
}

/**
 * Build one sentence for a pair with a connector.
 * mode: 'weil' (Hauptsatz, weil-Satz) | 'weilV' (weil-Satz first) | 'denn' | 'naemlich' | 'deshalb'
 * Returns tokens (with ',' token) plus info for explanations and the order exercise.
 */
function build(pair, s, mode) {
  const cs = pair.cs ?? null;
  const eR = resolve(pair.eff, s);
  const cR = resolve(pair.cause, cs ?? s);
  // first mention of the person uses the noun, later mentions the pronoun
  const effFirst = mode === 'weil' || mode === 'denn' || mode === 'naemlich';
  const pr = s.pron ?? s.de;
  const effSubj = effFirst || cs ? s.de : pr;
  const causeSubj = cs ? cs.de : effFirst ? pr : s.de;
  let toks, clauses;
  if (mode === 'weil') { const a = mainCanon(effSubj, eR), b = subCanon('weil', causeSubj, cR); toks = [...a, ',', ...b]; clauses = [a, b]; }
  if (mode === 'weilV') { const a = subCanon('weil', causeSubj, cR), b = [eR.v2, effSubj, ...mainCanon(effSubj, eR).slice(2)]; toks = [...a, ',', ...b]; clauses = [a, b]; }
  if (mode === 'denn') { const a = mainCanon(effSubj, eR), b = ['denn', ...mainCanon(causeSubj, cR)]; toks = [...a, ',', ...b]; clauses = [a, b]; }
  if (mode === 'naemlich') { const a = mainCanon(effSubj, eR), b = mainCanon(causeSubj, cR, 'nämlich'); toks = [...a, ',', ...b]; clauses = [a, b]; }
  if (mode === 'deshalb') { const a = mainCanon(causeSubj, cR), b = mainCanon(effSubj, eR, null, 'deshalb'); toks = [...a, ',', ...b]; clauses = [a, b]; }
  return { pair, s, mode, eR, cR, effSubj, causeSubj, toks, clauses };
}
const join = (toks, punct = '.') => sentence(toks, punct).replace(/ ,/g, ',');
const WORD = { weil: 'weil', weilV: 'weil', denn: 'denn', naemlich: 'nämlich', deshalb: 'deshalb' };

/** Simple separate sentences (Folge / Grund) for the stem of the order exercise. */
function simple(b) {
  return {
    eff: join(mainCanon(b.s.de, b.eR)),
    cause: join(mainCanon(b.pair.cs ? b.pair.cs.de : (b.s.de), b.cR)),
  };
}
const finOf = (r) => r.v2;
const lastVerb = (b) => b.cR.ns[b.cR.ns.length - 1];

// Turkish explanations per mode
function why(b) {
  const c2 = b.clauses[1];
  const cl = (a) => a.join(' ');
  switch (b.mode) {
    case 'weil': return `<b>weil</b> yan cümle kurar → çekimli fiil en sonda: <i>…, ${cl(b.clauses[1])}</i>.`;
    case 'weilV': return `<b>Weil</b>-cümlesi başta: fiil sonda (<i>${lastVerb(b)}</i>), ardından ana cümle <b>fiille</b> başlar (<i>${c2.slice(0, 2).join(' ')} …</i>).`;
    case 'denn': return `<b>denn</b> 0. pozisyonda (ADUSO: aber, denn, und, sondern, oder) → ardından normal sıra, özne + fiil: <i>denn ${c2.slice(1, 3).join(' ')} …</i>. (weil olsaydı fiil sona giderdi.)`;
    case 'naemlich': return `<b>nämlich</b> ikinci ana cümlede çekimli fiilden (ve özneden) sonra gelir: <i>${cl(c2)}</i>. Asla cümle başında değil.`;
    case 'deshalb': return `<b>deshalb</b> sonucu bağlar ve 1. pozisyondadır → devrik cümle, hemen çekimli fiil gelir: <i>deshalb ${c2.slice(1, 3).join(' ')} …</i>.`;
    default: return '';
  }
}

// Coherent sets for the bulk text (4 of the ids are used; an array = alternatives)
const TEXT_SETS = [
  { theme: 'mail', ids: ['krank', 'arzt', 'kopf', 'muede', 'bett'] },
  { theme: 'mail', ids: ['zeit', 'termin', 'pruefung', 'muede'] },
  { theme: 'dialog', ids: ['schirm', 'jacke', 'taxi', 'arzt'] },
  { theme: 'dialog', ids: ['post', 'marken', ['plaetzchen', 'baum'], 'freuen'] },
  { theme: 'dialog', ids: ['pruefung', 'deutsch', 'ausweis', ['zeit', 'termin']] },
];

function pickPair(rng, s) {
  return rng.pick(PAIRS.filter((p) => !(s.adult && p.kids)));
}

// ---------------------------------------------------------------------------
export default {
  id: 'kausal',
  unit: 'L14',
  title: 'weil / denn / nämlich (deshalb)',
  short: 'weil → fiil sonda; denn → 0. pozisyon, normal sıra; nämlich → ikinci cümlede fiilden sonra; deshalb → sonuç, devrik.',
  explanation: `
<p>Neden (Grund) bildirmenin üç yolu var; anlamları aynı, <b>kelime sırası</b> farklı. <i>deshalb</i> ise sonucu (Folge) bağlar.</p>
<table class="tbl"><tr><th>Bağlaç</th><th>Kural</th><th>Örnek</th></tr>
<tr><td><b>weil</b></td><td>yan cümle → çekimli fiil <b>en sonda</b></td><td>Ich bleibe zu Hause, weil ich krank <u>bin</u>.</td></tr>
<tr><td><b>denn</b></td><td>0. pozisyon (ADUSO) → normal sıra: özne + fiil</td><td>Ich bleibe zu Hause, denn ich <u>bin</u> krank.</td></tr>
<tr><td><b>nämlich</b></td><td>ikinci ana cümle; çekimli fiilden (ve özneden) sonra</td><td>Ich bleibe zu Hause, ich <u>bin</u> nämlich krank.</td></tr>
<tr><td><b>deshalb</b></td><td>1. pozisyon → devrik: deshalb + fiil + özne (sonuç!)</td><td>Ich bin krank, deshalb <u>bleibe</u> ich zu Hause.</td></tr></table>
<p><b>ADUSO</b> = <i>aber, denn, und, sondern, oder</i>: 0. pozisyonda durur, kelime sırasını değiştirmez.</p>
<ul>
<li><i>Ich habe mich verspätet, weil ich den Bus verpasst <u>habe</u>.</i></li>
<li><i>Ich habe mich verspätet, denn ich <u>habe</u> den Bus verpasst.</i></li>
<li><i>Ich habe mich verspätet, ich habe <u>nämlich</u> den Bus verpasst.</i></li>
<li><i>Ich habe den Bus verpasst, <u>deshalb habe ich</u> mich verspätet.</i></li>
<li><i><u>Weil</u> ich krank bin, <u>bleibe</u> ich zu Hause.</i> — weil-cümlesi başta → ana cümle fiille başlar.</li>
</ul>
<p><b>Boşluk testi:</b> boşluktan sonra fiil sonda → <b>weil</b>; özne + fiil → <b>denn</b>; boşluk fiil+özneden sonra → <b>nämlich</b>; boşluktan hemen sonra fiil → <b>deshalb</b>.</p>
<p><b>Tipik hatalar:</b> <s>…, weil ich bin krank</s> · <s>…, denn ich krank bin</s> · <s>Nämlich ich bin krank.</s> · <s>…, deshalb ich bleibe zu Hause</s> · <s>Denn ich bin krank, bleibe ich …</s> (denn-cümlesi hep sonda).</p>`,
  generators: [
    {
      id: 'wortstellung', label: 'Kelime sırası → bağlaç', weight: 4,
      make(rng) {
        const s = rng.pick(SUBJ);
        const pair = pickPair(rng, s);
        const mode = rng.pick(['weil', 'weilV', 'denn', 'denn', 'naemlich', 'naemlich', 'deshalb']);
        const b = build(pair, s, mode);
        const w = WORD[mode];
        const i = b.toks.indexOf(w);
        const stem = join(b.toks.map((t, k) => (k === i ? '___' : t)));
        // always the same four choices, so the number of options never gives the answer away
        const choices = ['weil', 'denn', 'nämlich', 'deshalb'];
        const extra = mode === 'naemlich' ? '<br><i>deshalb</i> olmaz: o <b>sonuç</b> bildirir, buradaki cümle ise <b>sebep</b> söylüyor (Ana cümle = sonuç, nämlich-cümlesi = sebep).' : '';
        return { kind: 'mc', instruction: 'Was passt? Kreuzen Sie an.', stem, choices, answer: choices.indexOf(w), explain: why(b) + extra };
      },
    },
    {
      id: 'richtig', label: 'Doğru cümleyi seç', weight: 3,
      make(rng) {
        const s = rng.pick(SUBJ);
        const pair = pickPair(rng, s);
        const mode = rng.pick(['weil', 'weilV', 'denn', 'naemlich', 'deshalb']);
        const b = build(pair, s, mode);
        const right = join(b.toks);
        const W = {};
        const bw = build(pair, s, 'weil'), bv = build(pair, s, 'weilV'), bd = build(pair, s, 'denn'), bn = build(pair, s, 'naemlich'), bs = build(pair, s, 'deshalb');
        // weil + Verbzweitstellung
        W.weil = join([...bw.clauses[0], ',', 'weil', ...bd.clauses[1].slice(1)]);
        // weil-Satz vorne, Hauptsatz ohne Inversion
        W.weilV = join([...bv.clauses[0], ',', ...mainCanon(bv.effSubj, bv.eR)]);
        // denn + Verb am Ende / denn-Satz vorne
        W.denn = rng.chance(0.5) ? join([...bd.clauses[0], ',', 'denn', ...bw.clauses[1].slice(1)])
          : join(['denn', ...mainCanon(bv.causeSubj, bv.cR), ',', ...bv.clauses[1]]);
        // nämlich am Anfang
        W.naemlich = join([...bn.clauses[0], ',', 'nämlich', ...mainCanon(bn.causeSubj, bn.cR)]);
        // deshalb ohne Inversion
        W.deshalb = join([...bs.clauses[0], ',', 'deshalb', ...mainCanon(bs.effSubj, bs.eR)]);
        const wrongKeys = rng.sample(Object.keys(W).filter((k) => k !== mode && !(mode === 'weilV' && k === 'weil') && !(mode === 'weil' && k === 'weilV')), 2);
        // one wrong version with the same connector
        const same = { weil: W.weil, weilV: W.weilV, denn: W.denn, naemlich: W.naemlich, deshalb: W.deshalb }[mode];
        const choices = rng.shuffle([right, same, ...wrongKeys.map((k) => W[k])].filter((x, i, a) => a.indexOf(x) === i));
        const WRONG_TR = {
          weil: '<i>weil</i> + fiil ikinci sırada ✗', weilV: 'weil-cümlesinden sonra ana cümle fiille başlamalı ✗', denn: '<i>denn</i>: fiil sonda olmaz ve denn-cümlesi başa gelmez ✗',
          naemlich: '<i>nämlich</i> cümle başına gelmez ✗', deshalb: '<i>deshalb</i> kelimesinden hemen sonra fiil gelmeli ✗',
        };
        return {
          kind: 'mc', instruction: 'Welcher Satz ist richtig? Kreuzen Sie an.', choices, answer: choices.indexOf(right),
          explain: `${why(b)}<br>Diğerleri: ${[mode, ...wrongKeys].map((k) => WRONG_TR[k]).filter((x, i, a) => a.indexOf(x) === i).join(' · ')}`,
        };
      },
    },
    {
      id: 'verbinden', label: 'Cümleleri bağla', weight: 3,
      make(rng) {
        const s = rng.pick(PRON_SUBJ);
        const pair = pickPair(rng, s);
        const mode = rng.pick(['weil', 'denn', 'naemlich', 'deshalb']);
        const b = build(pair, s, mode);
        const sim = simple(b);
        const cSubj = pair.cs ? pair.cs.de : s.de;
        let accept = [];
        const strip = (a) => a.filter((t) => t !== ',');
        if (mode === 'weil') {
          const mains = mainOrders(s.de, b.eR), subs = subOrders('weil', cSubj, b.cR);
          for (const m of mains) for (const sb of subs) accept.push([...m, ...sb]);
          const invs = mainOrders(s.de, b.eR).filter((m) => m[0] === s.de).map((m) => [m[1], m[0], ...m.slice(2)]);
          for (const sb of subs) for (const iv of invs) accept.push([...sb, ...iv]);
        }
        if (mode === 'denn') for (const m of mainOrders(s.de, b.eR)) for (const c of mainOrders(cSubj, b.cR)) accept.push([...m, 'denn', ...c]);
        if (mode === 'naemlich') for (const m of mainOrders(s.de, b.eR)) for (const c of mainOrders(cSubj, b.cR, { t: 'nämlich', k: 'part', vf: false })) accept.push([...m, ...c]);
        if (mode === 'deshalb') for (const c of mainOrders(cSubj, b.cR)) for (const m of mainOrders(s.de, b.eR, { t: 'deshalb', k: 'part', vf: true })) accept.push([...c, ...m]);
        const tokens = strip(b.toks);
        const key = (a) => a.join('|');
        accept = accept.filter((a, i, arr) => arr.findIndex((x) => key(x) === key(a)) === i);
        const answerText = mode === 'weil' ? `${join(b.toks)}  /  ${join(build(pair, s, 'weilV').toks)}` : join(b.toks);
        return {
          kind: 'order', instruction: `Verbinden Sie die Sätze mit „${WORD[mode]}“.`,
          stem: `${sim.eff} <small>(Folge)</small><br>${sim.cause} <small>(Grund)</small>`,
          tokens, accept, answerText, explain: why(b),
        };
      },
    },
    {
      id: 'text', label: 'Metin: weil / denn / nämlich / deshalb', weight: 3,
      make(rng) {
        const set = rng.pick(TEXT_SETS);
        const theme = set.theme;
        const s = theme === 'mail' ? rng.pick([PRON_SUBJ[0], PRON_SUBJ[0], PRON_SUBJ[4]]) : PRON_SUBJ[0];
        const byId = (id) => PAIRS.find((p) => p.id === id);
        const picked = rng.sample(set.ids, 4).map((id) => (Array.isArray(id) ? byId(rng.pick(id)) : byId(id)));
        const modes = rng.shuffle(['weil', 'denn', 'naemlich', 'deshalb']).map((m) => (m === 'weil' && rng.chance(0.3) ? 'weilV' : m));
        const segs = [];
        const notes = [];
        const names = ['Frau Weber', 'Herr Schmidt', 'Frau Yılmaz', 'Herr Bauer'];
        const friend = rng.pick(['Lena', 'Anna', 'Elif', 'Sara']);
        const me = rng.pick(['Tim', 'Ali', 'Jonas', 'Max']);
        const fillers = rng.shuffle(['Ach so.', 'Verstehe.', 'Aha.', 'Alles klar.', 'Ich verstehe.']);
        if (theme === 'mail') {
          const n = rng.pick(names);
          segs.push(`${n.startsWith('Frau') ? 'Liebe' : 'Lieber'} ${n},\n${s.p === 0 ? 'leider kann ich diese Woche nicht zum Kurs kommen.' : 'leider können wir diese Woche nicht zum Kurs kommen.'} `);
        } else segs.push(`■ Hallo ${friend}, was gibt's Neues?\n▲ `);
        picked.forEach((p, i) => {
          const b = build(p, s, modes[i]);
          const sent = join(b.toks);
          const w = WORD[b.mode];
          const re = new RegExp(`(^|[ ,])${w}(?=[ ,.])`, 'i');
          const m = sent.match(re);
          const at = m.index + m[1].length;
          if (theme === 'dialog' && i > 0) segs.push(`\n${i % 2 ? '■' : '▲'} ${fillers[i]} `);
          else if (i > 0) segs.push(' ');
          segs.push(sent.slice(0, at));
          segs.push({ gap: true, answers: at === 0 ? [w, cap(w)] : [w] });
          segs.push(sent.slice(at + w.length));
          notes.push(`${i + 1}) ${{ weil: 'fiil sonda → weil', weilV: 'yan cümle başta, fiil sonda → Weil', denn: 'ardından özne + fiil → denn', naemlich: 'fiil + özneden sonra → nämlich', deshalb: 'ardından hemen fiil (devrik) → deshalb' }[b.mode]}`);
        });
        if (theme === 'mail') segs.push(`\nViele Grüße\n${me}`);
        const segments = [];
        for (const x of segs) {
          if (typeof x === 'string' && typeof segments[segments.length - 1] === 'string') segments[segments.length - 1] += x;
          else segments.push(x);
        }
        return {
          kind: 'gaps', instruction: 'Ergänzen Sie weil, denn, nämlich oder deshalb.', segments,
          box: rng.shuffle(['weil', 'denn', 'nämlich', 'deshalb']), explain: notes.join('<br>'),
        };
      },
    },
    {
      id: 'zuordnen', label: 'Eşleştir: neden – sonuç', weight: 2,
      make(rng) {
        const s = rng.pick(PRON_SUBJ);
        const groups = rng.sample(['H', 'T', 'S', 'P', 'X'], 4);
        const pairs = groups.map((gr) => rng.pick(PAIRS.filter((p) => p.match && p.grp === gr)));
        const modes = rng.shuffle(['weil', 'denn', 'naemlich', 'deshalb']);
        const items = pairs.map((p, i) => build(p, s, modes[i]));
        const left = items.map((b) => `${join(b.clauses[0], ',')}`);
        // second clauses keep their original case (pronoun subjects → lowercase start)
        const right = rng.shuffle(items.map((b, i) => ({ t: `${b.clauses[1].join(' ')}.`, i })));
        const rightTexts = right.map((r) => r.t);
        return {
          kind: 'match', instruction: 'Was passt zusammen? Ordnen Sie zu.',
          left, right: rightTexts, pairs: items.map((_, i) => right.findIndex((r) => r.i === i)),
          explain: items.map((b) => `${join(b.toks)} — ${{ weil: 'weil: fiil sonda', denn: 'denn: normal sıra', naemlich: 'nämlich: fiilden sonra', deshalb: 'deshalb: sonuç, devrik' }[b.mode]}`).join('<br>'),
        };
      },
    },
  ],
};
