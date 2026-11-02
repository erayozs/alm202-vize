// L16 — Indirekte Fragen mit ob / Fragewort (Hotel, Reise)
import { cap } from '../lib/de.js';

// ---------------------------------------------------------------------------
// Questions. w: 'ob' for yes/no questions, else the question word (chunk). dv: [finite verb, end part?]
// sep: end part is a separable prefix (kommt … an → ankommt). inf: infinitive of the finite verb (hint).
// you: subject "Sie" = the person asked (no "Wissen Sie …?"/du-openers). scr: adverbial may also stand before the subject.
// wn: question word contains a noun (not used for gap exercises). acc: accepted alternatives for the question word.
const I = (w, subj, mid, dv, inf, ctx, o = {}) => ({ w, subj, mid: mid ? [mid] : [], dv, inf, ctx, ...o });
const H = 'hotel', T = 'travel';
const ITEMS = [
  I('ob', 'Sie', 'für heute Nacht noch ein Zimmer frei', ['haben'], 'haben', H, { you: 1, ans: 'Ja, wir haben noch ein Doppelzimmer frei.' }),
  I('ob', 'das Frühstück', 'im Preis inklusive', ['ist'], 'sein', H, { ans: 'Ja, das Frühstück ist inklusive.' }),
  I('ob', 'es', 'im Hotel WLAN', ['gibt'], 'geben', H, { ans: 'Ja, und das WLAN ist kostenlos.' }),
  I('ob', 'das Hotel', 'eine Sauna', ['hat'], 'haben', H, { ans: 'Ja, die Sauna ist im Keller.' }),
  I('ob', 'es', 'hier einen Parkplatz', ['gibt'], 'geben', H, { ans: 'Ja, direkt hinter dem Hotel.' }),
  I('ob', 'ich', 'mit Karte', ['kann', 'bezahlen'], 'können', H, { ans: 'Ja, natürlich.' }),
  I('ob', 'man', 'hier Geld', ['kann', 'wechseln'], 'können', H, { ans: 'Nein, leider nicht. Aber die Bank ist gleich gegenüber.' }),
  I('ob', 'man', 'im Zimmer', ['darf', 'rauchen'], 'dürfen', H, { ans: 'Nein, alle Zimmer sind Nichtraucherzimmer.' }),
  I('ob', 'das Zimmer', 'eine Klimaanlage', ['hat'], 'haben', H, { ans: 'Ja, alle Zimmer haben eine Klimaanlage.' }),
  I('ob', 'ich', 'mein Gepäck bis 15 Uhr hier', ['kann', 'lassen'], 'können', H, { ans: 'Ja, natürlich. Wir haben eine Gepäckaufbewahrung.' }),
  I('ob', 'der Fitnessraum', 'am Sonntag geöffnet', ['ist'], 'sein', H, { ans: 'Ja, von 8 bis 20 Uhr.' }),
  I('ob', 'mein Zimmer', 'schon fertig', ['ist'], 'sein', H, { ans: 'Ja, hier ist Ihr Schlüssel.' }),
  I('ob', 'ich', 'das Zimmer mit Halbpension', ['kann', 'buchen'], 'können', H, { ans: 'Ja, das kostet 20 Euro mehr pro Tag.' }),
  I('ob', 'das Schwimmbad', 'für Gäste kostenlos', ['ist'], 'sein', H, { ans: 'Ja, für Hotelgäste ist es kostenlos.' }),
  I('ob', 'jemand', 'für mich', ['hat', 'angerufen'], 'haben', H, { scr: 1, ans: 'Nein, heute hat niemand angerufen.' }),
  I('ob', 'mein Taxi', 'schon', ['ist', 'angekommen'], 'sein', H, { ans: 'Ja, es wartet vor dem Eingang.' }),
  I('ob', 'das Hotel', 'eine Stadtführung', ['bietet', 'an'], 'anbieten', H, { sep: 1, ans: 'Ja, jeden Samstag um 10 Uhr.' }),
  I('ob', 'ich', 'morgen später', ['kann', 'auschecken'], 'können', H, { ans: 'Ja, bis 12 Uhr ist das kein Problem.' }),
  I('ob', 'Sie', 'ein Zimmer mit Balkon', ['haben'], 'haben', H, { you: 1, ans: 'Ja, im dritten Stock.' }),
  I('ob', 'ich', 'mein Auto in der Tiefgarage', ['kann', 'parken'], 'können', H, { ans: 'Ja, ein Platz kostet 10 Euro pro Tag.' }),
  I('ab wann', 'es', 'Frühstück', ['gibt'], 'geben', H, { ans: 'Ab 6.30 Uhr.', acc: ['wann'] }),
  I('wo', 'der Frühstücksraum', '', ['ist'], 'sein', H, { ans: 'Im Erdgeschoss, gegenüber vom Restaurant.' }),
  I('bis wann', 'ich', 'das Zimmer', ['muss', 'verlassen'], 'müssen', H, { ans: 'Bis 11 Uhr.', acc: ['wann'] }),
  I('um wie viel Uhr', 'der Check-out', '', ['ist'], 'sein', H, { ans: 'Um 11 Uhr.', acc: ['wann'] }),
  I('wie', 'das WLAN-Passwort', '', ['ist'], 'sein', H, { ans: 'Das Passwort ist „Sonne2026“.', acc: ['was'] }),
  I('wie viel', 'ein Doppelzimmer', 'pro Nacht', ['kostet'], 'kosten', H, { scr: 1, ans: '95 Euro mit Frühstück.', acc: ['was'] }),
  I('wie lange', 'die Sauna', 'geöffnet', ['hat'], 'haben', H, { ans: 'Bis 22 Uhr.', acc: ['bis wann', 'wann'] }),
  I('wann', 'das Schwimmbad', '', ['öffnet'], 'öffnen', H, { ans: 'Um 7 Uhr.', acc: ['um wie viel Uhr', 'ab wann'] }),
  I('wo', 'ich', '', ['kann', 'parken'], 'können', H, { ans: 'In der Tiefgarage.' }),
  I('wann', 'die Bar', '', ['macht', 'auf'], 'aufmachen', H, { sep: 1, ans: 'Um 18 Uhr.', acc: ['um wie viel Uhr', 'ab wann'] }),
  I('was', 'das Frühstück', '', ['kostet'], 'kosten', H, { ans: '12 Euro pro Person.', acc: ['wie viel'] }),
  I('wo', 'ich', 'den Fitnessraum', ['finde'], 'finden', H, { ans: 'Im Keller, neben der Sauna.' }),
  I('wann', 'ich', 'morgen', ['muss', 'auschecken'], 'müssen', H, { ans: 'Spätestens um 11 Uhr.', acc: ['um wie viel Uhr', 'bis wann'] }),
  I('warum', 'mein Zimmer', 'noch nicht fertig', ['ist'], 'sein', H, { ans: 'Es wird gerade geputzt.', acc: ['wieso'] }),
  I('wie', 'ich', 'zum Bahnhof', ['komme'], 'kommen', H, { ans: 'Mit dem Bus Nummer 5.' }),
  I('welche Stadtführung', 'Sie', '', ['empfehlen'], 'empfehlen', H, { you: 1, wn: 1, ans: 'Die Altstadt-Tour am Samstag.' }),
  I('wo', 'der Aufzug', '', ['ist'], 'sein', H, { ans: 'Gleich hier links, neben der Treppe.' }),
  I('wie lange', 'die Rezeption', 'geöffnet', ['ist'], 'sein', H, { ans: 'Die Rezeption ist 24 Stunden geöffnet.' }),
  I('ob', 'der Zug aus München', 'Verspätung', ['hat'], 'haben', T, { ans: 'Ja, ungefähr zehn Minuten.' }),
  I('ob', 'ich', 'in Köln', ['muss', 'umsteigen'], 'müssen', T, { ans: 'Nein, der Zug fährt direkt.' }),
  I('ob', 'der Zug', 'in Frankfurt', ['hält'], 'halten', T, { scr: 1, ans: 'Ja, um 14.20 Uhr.' }),
  I('ob', 'der Zug', 'pünktlich', ['kommt', 'an'], 'ankommen', T, { sep: 1, ans: 'Ja, heute ist alles pünktlich.' }),
  I('ob', 'dieser Bus', 'zum Flughafen', ['fährt'], 'fahren', T, { scr: 1, ans: 'Ja, die Fahrt dauert 30 Minuten.' }),
  I('wann', 'der Zug', 'in Hamburg', ['kommt', 'an'], 'ankommen', T, { sep: 1, scr: 1, ans: 'Um 16.45 Uhr.', acc: ['um wie viel Uhr'] }),
  I('um wie viel Uhr', 'der Bus', 'zum Flughafen', ['fährt', 'ab'], 'abfahren', T, { sep: 1, scr: 1, ans: 'Um 6.15 Uhr.', acc: ['wann'] }),
  I('von welchem Gleis', 'der Zug', 'nach Berlin', ['fährt', 'ab'], 'abfahren', T, { sep: 1, scr: 1, wn: 1, ans: 'Von Gleis 4.' }),
  I('wo', 'ich', 'eine Fahrkarte', ['kann', 'kaufen'], 'können', T, { ans: 'Am Automaten neben dem Eingang.' }),
  I('warum', 'der Zug', 'Verspätung', ['hat'], 'haben', T, { ans: 'Es gibt ein technisches Problem.', acc: ['wieso'] }),
  I('wie lange', 'die Fahrt nach München', '', ['dauert'], 'dauern', T, { ans: 'Ungefähr vier Stunden.' }),
  I('wann', 'der nächste Zug nach Wien', '', ['fährt'], 'fahren', T, { ans: 'In zwanzig Minuten.' }),
  I('ob', 'es', 'im Zug ein Restaurant', ['gibt'], 'geben', T, { ans: 'Ja, im Wagen 9.' }),
  I('ob', 'dieser Platz', 'noch frei', ['ist'], 'sein', T, { ans: 'Ja, bitte, setzen Sie sich.' }),
  I('wo', 'der Bus zum Bahnhof', '', ['hält'], 'halten', T, { ans: 'Gleich da vorne, an der Ecke.' }),
  I('wann', 'mein Koffer', '', ['kommt', 'an'], 'ankommen', T, { sep: 1, ans: 'Wahrscheinlich morgen Vormittag.' }),
  I('wie viel', 'eine Fahrkarte nach Salzburg', '', ['kostet'], 'kosten', T, { ans: '39 Euro.', acc: ['was'] }),
  I('ob', 'ich', 'mein Fahrrad im Zug', ['kann', 'mitnehmen'], 'können', T, { ans: 'Ja, aber Sie brauchen eine Fahrradkarte.' }),
  I('ob', 'ich', 'eine Platzreservierung', ['brauche'], 'brauchen', T, { ans: 'Nein, im Regionalzug nicht.' }),
];

// Verb parts at the end of the indirect question.
const vend = (it) => (it.sep ? [it.dv[1] + it.dv[0]] : it.dv[1] ? [it.dv[1], it.dv[0]] : [it.dv[0]]);
const intro = (it) => it.w;
const clauseToks = (it, w = intro(it)) => [w, it.subj, ...it.mid, ...vend(it)];
const clauseAlt = (it) => (it.scr && it.mid.length ? [intro(it), it.mid[0], it.subj, ...vend(it)] : null);
const directToks = (it) => [...(it.w === 'ob' ? [] : [it.w]), it.dv[0], it.subj, ...it.mid, ...(it.dv[1] ? [it.dv[1]] : [])];
const directAlt = (it) => (it.scr && it.mid.length ? [...(it.w === 'ob' ? [] : [it.w]), it.dv[0], it.mid[0], it.subj, ...(it.dv[1] ? [it.dv[1]] : [])] : null);
const direct = (it) => `${cap(directToks(it).join(' '))}?`;

// Openers. q: the whole sentence is a question → "?"; else ".". know: "wissen"-type (odd if the asked person is the subject).
const OP = [
  { de: 'Darf ich Sie fragen', q: 1 }, { de: 'Darf ich fragen', q: 1 }, { de: 'Wissen Sie', q: 1, know: 1 },
  { de: 'Können Sie mir sagen', q: 1 }, { de: 'Könnten Sie mir bitte sagen', q: 1 },
  { de: 'Weißt du', q: 1, know: 1, du: 1 }, { de: 'Kannst du mir sagen', q: 1, du: 1 },
  { de: 'Ich möchte wissen', q: 0 }, { de: 'Ich möchte gern wissen', q: 0 }, { de: 'Ich weiß nicht', q: 0, know: 1, neg: 1 },
];
const opOK = (it, op) => !(it.you && (op.know || op.du));
const punct = (op) => (op.q ? '?' : '.');
const opTok = (op) => (op.de.startsWith('Ich') ? op.de.toLowerCase() : op.de.charAt(0).toLowerCase() + op.de.slice(1));
const full = (op, toks) => `${op.de}, ${toks.join(' ')}${punct(op)}`;
const pickOp = (rng, it, filter = () => true) => rng.pick(OP.filter((o) => opOK(it, o) && filter(o)));

function why(it, op) {
  const v = vend(it);
  const verbNote = it.sep ? ` (ayrılan fiil birleşir: <i>${it.dv[0]} … ${it.dv[1]}</i> → <b>${v[0]}</b>)`
    : it.dv[1] ? ` (önce <i>${it.dv[1]}</i>, en sonda çekimli <b>${it.dv[0]}</b>)` : '';
  const head = it.w === 'ob' ? 'Ja/Nein sorusu → <b>ob</b>' : `W-sorusu → soru kelimesi kalır: <b>${it.w}</b>`;
  const p = op ? (op.q ? ` Giriş bir soru (<i>${op.de} …</i>) → sonda <b>?</b>.` : ` Giriş düz cümle (<i>${op.de} …</i>) → sonda <b>.</b>`) : '';
  return `${head}; çekimli fiil sona gider: <i>${v.join(' ')}</i>${verbNote}.${p}`;
}

// ---------------------------------------------------------------------------
const L = (i) => String.fromCharCode(97 + i);
const gapItems = ITEMS.filter((x) => !x.wn);

function obwLines(rng, n) {
  const nOb = rng.int(1, n - 2);
  const obs = rng.sample(gapItems.filter((x) => x.w === 'ob'), nOb);
  const ws = rng.sample(gapItems.filter((x) => x.w !== 'ob'), n - nOb);
  return rng.shuffle([...obs, ...ws]);
}

export default {
  id: 'indirekte-fragen',
  unit: 'L16',
  title: 'Indirekte Fragen: ob / W-Wort',
  short: 'Ja/Nein sorusu → ob; W-sorusu → soru kelimesi. Çekimli fiil sona gider. Giriş soru ise ?, düz cümle ise .',
  explanation: `
<p>Kibar sorular bir <b>giriş</b> + <b>yan cümle</b>den oluşur. Girişten sonra virgül gelir:</p>
<p class="ex">Darf ich (Sie) fragen, … ? · Wissen Sie, … ? · Können/Könnten Sie mir (bitte) sagen, … ? · Weißt du, … ?<br>Ich möchte (gern) wissen, … . · Ich weiß nicht, … .</p>
<table class="tbl"><tr><th>Doğrudan soru</th><th>Dolaylı soru</th></tr>
<tr><td>Ja/Nein: <i>Hat das Hotel eine Sauna?</i></td><td>Wissen Sie, <b>ob</b> das Hotel eine Sauna <u>hat</u>?</td></tr>
<tr><td>W-Frage: <i>Wo ist der Frühstücksraum?</i></td><td>Können Sie mir sagen, <b>wo</b> der Frühstücksraum <u>ist</u>?</td></tr>
<tr><td>Ayrılan fiil: <i>Wann kommt der Zug an?</i></td><td>Wissen Sie, wann der Zug <u>ankommt</u>?</td></tr>
<tr><td>Modal fiil: <i>Kann ich mit Karte bezahlen?</i></td><td>Darf ich fragen, ob ich mit Karte <u>bezahlen kann</u>?</td></tr>
<tr><td>Perfekt: <i>Hat jemand angerufen?</i></td><td>Ich möchte wissen, ob jemand <u>angerufen hat</u>.</td></tr></table>
<ul>
<li>Ja/Nein sorusunda <b>ob</b> (= -ip -mediği) kullanılır; <s>wenn</s> veya <s>dass</s> değil.</li>
<li>W-sorusunda soru kelimesi aynen kalır (wann, wo, wie viel, wie lange, um wie viel Uhr …); <b>ob</b> eklenmez.</li>
<li>Çekimli fiil <b>en sona</b> gider; ayrılan fiil birleşir (an + kommt → <i>ankommt</i>); modal fiil mastardan sonra gelir (<i>bezahlen kann</i>).</li>
<li><b>Noktalama:</b> giriş soru ise (Wissen Sie …? Können Sie …? Darf ich …?) cümle <b>?</b> ile biter; giriş düz cümle ise (Ich möchte wissen …, Ich weiß nicht …) <b>.</b> ile biter.
<s>Wissen Sie, wann der Zug kommt.</s> → <b>Wissen Sie, wann der Zug kommt?</b></li>
</ul>`,
  generators: [
    {
      id: 'build', label: 'Dolaylı soru kur', weight: 3,
      make(rng) {
        const it = rng.pick(ITEMS);
        if (rng.chance(0.2)) {
          // indirect → direct (AB 25/3)
          const op = pickOp(rng, it);
          const toks = directToks(it), alt = directAlt(it);
          return {
            kind: 'order', instruction: 'Schreiben Sie direkte Fragen.', stem: full(op, clauseToks(it)), tokens: rng.shuffle(toks),
            accept: alt ? [toks, alt] : [toks], answerText: direct(it),
            explain: `${it.w === 'ob' ? '<b>ob</b> silinir, çekimli fiil başa gelir' : `Soru kelimesi (<b>${it.w}</b>) başta, çekimli fiil 2. sırada`}: <i>${direct(it)}</i>${it.sep ? ` (ayrılan fiil yine ayrılır: ${it.dv[0]} … ${it.dv[1]})` : ''}`,
          };
        }
        const op = pickOp(rng, it);
        const toks = [opTok(op), ...clauseToks(it)];
        const alt = clauseAlt(it);
        return {
          kind: 'order', instruction: 'Schreiben Sie höfliche Fragen.', stem: direct(it), tokens: rng.shuffle(toks),
          accept: alt ? [toks, [opTok(op), ...alt]] : [toks], answerText: full(op, clauseToks(it)), explain: why(it, op),
        };
      },
    },
    {
      id: 'obw', label: 'ob mi, soru kelimesi mi?', weight: 3,
      make(rng) {
        const items = obwLines(rng, 4);
        const segs = [], box = [], ex = [];
        items.forEach((it, i) => {
          const op = pickOp(rng, it, (o) => !o.neg);
          const rest = clauseToks(it).slice(1).join(' ');
          segs.push(`${L(i)}) ${op.de}, `, { gap: true, answers: [it.w, ...(it.acc ?? [])] }, ` ${rest}${punct(op)}\n– ${it.ans}${i < items.length - 1 ? '\n' : ''}`);
          box.push(it.w);
          ex.push(`${L(i)}) <b>${it.w}</b>: ${it.w === 'ob' ? 'cevap Ja/Nein → Ja/Nein sorusu' : `cevap „${it.ans}“ → W-sorusu`}`);
        });
        const extra = rng.pick([['wenn'], ['wenn', 'dass'].slice(0, 1).concat(['wer'])]);
        return {
          kind: 'gaps', instruction: 'Ergänzen Sie ob oder ein Fragewort. Die Antworten helfen.', box: rng.shuffle([...box, ...extra]), segments: segs,
          explain: `${ex.join('<br>')}<br><i>wenn</i> burada yanlış: Ja/Nein sorusunda her zaman <b>ob</b>.`,
        };
      },
    },
    {
      id: 'correct', label: 'Doğru cümleyi seç', weight: 3,
      make(rng) {
        const it = rng.pick(ITEMS);
        const op = pickOp(rng, it, (o) => (rng.chance(0.75) ? o.q : true));
        const P = punct(op);
        const sent = (toks, p = P) => `${op.de}, ${toks.join(' ')}${p}`;
        const right = sent(clauseToks(it));
        const W = [];
        // 1) word order of a direct question after the opener
        W.push(sent(it.w === 'ob' ? ['ob', ...directToks(it)] : directToks(it)));
        // 2) verb parts in the wrong order / separable verb not joined
        if (it.dv[1]) W.push(sent([intro(it), it.subj, ...it.mid, it.dv[0], it.dv[1]]));
        else W.push(sent([intro(it), it.dv[0], it.subj, ...it.mid]));
        // 3) wrong conjunction
        W.push(it.w === 'ob' ? sent(clauseToks(it, 'wenn')) : sent(clauseToks(it, 'ob')));
        // 4) punctuation (the student's error: "." after a question opener)
        if (op.q) W.push(sent(clauseToks(it), '.'));
        const wrong = rng.shuffle(W.filter((w, i) => w !== right && W.indexOf(w) === i)).slice(0, 3);
        const opts = rng.shuffle([right, ...wrong]);
        return {
          kind: 'mc', instruction: 'Welcher Satz ist richtig?', stem: `${direct(it)} → ${op.de}, …`, choices: opts, answer: opts.indexOf(right),
          explain: why(it, op),
        };
      },
    },
    {
      id: 'punct', label: 'Nokta mı, soru işareti mi?', weight: 2,
      make(rng) {
        const its = rng.sample(ITEMS, 6);
        const kinds = rng.shuffle([1, 1, 0, 0, rng.int(0, 1), rng.int(0, 1)]);
        const left = [], pairs = [];
        its.forEach((it, i) => {
          const op = pickOp(rng, it, (o) => o.q === kinds[i]);
          left.push(`${op.de}, ${clauseToks(it).join(' ')} ___`);
          pairs.push(op.q ? 1 : 0);
        });
        return {
          kind: 'match', instruction: 'Punkt oder Fragezeichen? Ordnen Sie zu.', left, right: ['Punkt (.)', 'Fragezeichen (?)'], pairs,
          explain: 'Giriş bir soru ise (<i>Wissen Sie / Weißt du / Können Sie mir sagen / Darf ich fragen …</i>) → <b>?</b>. Giriş düz cümle ise (<i>Ich möchte (gern) wissen / Ich weiß nicht …</i>) → <b>.</b>',
        };
      },
    },
    {
      id: 'dialog', label: 'Diyalog: Otelde / Garda', weight: 2,
      make(rng) {
        const ctx = rng.pick([H, H, T]);
        const pool = gapItems.filter((x) => x.ctx === ctx);
        const nOb = rng.int(1, 2);
        const items = rng.shuffle([...rng.sample(pool.filter((x) => x.w === 'ob'), nOb), ...rng.sample(pool.filter((x) => x.w !== 'ob'), 3 - nOb)]);
        const [A, B] = ctx === H ? ['Gast', 'Rezeption'] : ['Reisende', 'Information'];
        const ops = rng.sample(OP.filter((o) => !o.du && !o.neg), 3);
        const segs = [`${B}: ${ctx === H ? 'Guten Tag, wie kann ich Ihnen helfen?' : 'Guten Tag, was kann ich für Sie tun?'}\n`];
        const ex = [];
        items.forEach((it, i) => {
          let op = ops[i];
          if (!opOK(it, op)) op = pickOp(rng, it, (o) => !o.du && !o.neg);
          const v = vend(it);
          const mid = [it.subj, ...it.mid, ...v.slice(0, -1)].join(' ');
          const lead = i === 0 ? 'Guten Tag. ' : i === 2 ? 'Und noch eine Frage: ' : '';
          const opText = lead && i === 2 ? op.de.charAt(0).toLowerCase() + op.de.slice(1) : op.de;
          segs.push(`${A}: ${lead}${lead && i === 2 ? opText.replace(/^ich /, 'Ich ') : opText}, `, { gap: true, answers: [it.w, ...(it.acc ?? [])] }, ` ${mid} `,
            { gap: true, answers: [v[v.length - 1]] }, ` (${it.inf})${punct(op)}\n${B}: ${it.ans}${i < 2 ? '\n' : ''}`);
          ex.push(`${i + 1}. <b>${it.w}</b> … <b>${v[v.length - 1]}</b>${it.sep ? ' (ayrılan fiil birleşir)' : it.dv[1] ? ' (çekimli fiil en sonda)' : ''}`);
        });
        return {
          kind: 'gaps', instruction: 'Ergänzen Sie ob / das Fragewort und das Verb in der richtigen Form.', segments: segs,
          hint: 'Cevaplara bakın: Ja/Nein → ob. Fiil yan cümlede en sonda.',
          explain: `${ex.join('<br>')}<br>Dolaylı soruda çekimli fiil sona gider; ayrılan fiiller birleşir (ankommt, aufmacht).`,
        };
      },
    },
  ],
};
