// L17 — jemand / niemand / etwas / nichts / einer / keiner
const FORMS = {
  jemand: { nom: 'jemand', akk: 'jemanden', dat: 'jemandem' },
  niemand: { nom: 'niemand', akk: 'niemanden', dat: 'niemandem' },
};
const CASE_TR = { nom: 'Nominativ', akk: 'Akkusativ', dat: 'Dativ' };

// Each sentence fixes the case through its verb. `why` = Turkish reason.
const SENT = [
  { c: 'nom', s: '___ hat gestern bei mir angerufen.', why: 'Cümlenin <b>öznesi</b> (kim aradı?) → Nominativ' },
  { c: 'nom', s: 'Kann ___ mir bitte helfen?', why: '<i>helfen</i> yapan kişi = <b>özne</b> → Nominativ (mir = Dativ olan kişi başka)' },
  { c: 'nom', s: '___ steht vor der Tür.', why: 'Cümlenin <b>öznesi</b> → Nominativ' },
  { c: 'nom', s: 'Gestern hat ___ meinen Schlüssel gefunden.', why: '<i>hat gefunden</i> işini yapan = <b>özne</b> → Nominativ (Akkusativ olan <i>meinen Schlüssel</i>)' },
  { c: 'nom', s: 'Heute Abend kommt ___ zu Besuch.', why: '<i>kommt</i> işini yapan = <b>özne</b> → Nominativ' },
  { c: 'nom', s: 'Im Hotel wartet ___ auf dich.', why: '<i>wartet</i> işini yapan = <b>özne</b> → Nominativ' },
  { c: 'akk', s: 'Ich habe gestern ___ im Park gesehen.', why: '<i>sehen</i> + <b>Akkusativ</b> (kimi gördüm?)' },
  { c: 'akk', s: 'Wir haben ___ zur Party eingeladen.', why: '<i>einladen</i> + <b>Akkusativ</b> (kimi davet ettik?)' },
  { c: 'akk', s: 'Ich kenne hier ___.', why: '<i>kennen</i> + <b>Akkusativ</b> (kimi tanıyorum?)' },
  { c: 'akk', s: 'Hast du heute ___ angerufen?', why: '<i>anrufen</i> + <b>Akkusativ</b> (kimi aradın?)' },
  { c: 'akk', s: 'Sie hat im Zug ___ getroffen.', why: '<i>treffen</i> + <b>Akkusativ</b> (kimle karşılaştı?)' },
  { c: 'akk', s: 'Er hat ___ nach dem Weg gefragt.', why: '<i>fragen</i> + <b>Akkusativ</b> (kime sordu?) — <i>fragen</i> istisna, Dativ almaz' },
  { c: 'akk', s: 'Ich suche ___ für das Praktikum.', why: '<i>suchen</i> + <b>Akkusativ</b> (kimi arıyorum?)' },
  { c: 'dat', s: 'Ich habe ___ bei den Hausaufgaben geholfen.', why: '<i>helfen</i> + <b>Dativ</b> (kime yardım ettim?)' },
  { c: 'dat', s: 'Wir haben ___ zum Geburtstag gratuliert.', why: '<i>gratulieren</i> + <b>Dativ</b> (kimi kutladık?)' },
  { c: 'dat', s: 'Ich habe das Geheimnis ___ erzählt.', why: '<i>erzählen</i>: kişi = <b>Dativ</b>, şey = Akkusativ (<i>das Geheimnis</i>)' },
  { c: 'dat', s: 'Er hat ___ auf die E-Mail geantwortet.', why: '<i>antworten</i> + <b>Dativ</b> (kime cevap verdi?)' },
  { c: 'dat', s: 'Ich möchte mit ___ über das Problem sprechen.', why: '<b>mit</b> her zaman <b>Dativ</b> ister' },
  { c: 'dat', s: 'Das Handy gehört ___ im Kurs.', why: '<i>gehören</i> + <b>Dativ</b> (kimin?)' },
  { c: 'dat', s: 'Wir haben ___ für das Geschenk gedankt.', why: '<i>danken</i> + <b>Dativ</b> (kime teşekkür ettik?)' },
];

// Sachen: cue in the sentence decides etwas / nichts.
const THING = [
  { s: 'Möchtest du ___ trinken? Kaffee oder Tee?', a: 'etwas', why: 'Teklif/soru: "bir şey" → <b>etwas</b>.' },
  { s: 'Warum bist du so traurig? Ist ___ passiert?', a: 'etwas', why: 'Soru: "bir şey mi oldu?" → <b>etwas</b>.' },
  { s: 'Ich habe Hunger. Ich möchte ___ essen.', a: 'etwas', why: 'Olumlu: "bir şeyler yemek" → <b>etwas</b>.' },
  { s: 'Riechst du das? Hier brennt ___.', a: 'etwas', why: 'Olumlu: "bir şey yanıyor" → <b>etwas</b>.' },
  { s: 'Warte, ich habe ___ für dich.', a: 'etwas', why: 'Olumlu: "senin için bir şeyim var" → <b>etwas</b>.' },
  { s: 'Ich habe Hunger, aber im Kühlschrank ist ___.', a: 'nichts', why: '"aber" ile olumsuz anlam: hiçbir şey yok → <b>nichts</b>.' },
  { s: 'Ich verstehe ___. Kannst du das bitte wiederholen?', a: 'nichts', why: 'Anlamıyorum + tekrar iste → <b>nichts</b> (hiçbir şey).' },
  { s: 'Am Sonntag ist hier ___ los. Es ist total langweilig.', a: 'nichts', why: '"langweilig" olumsuz anlam → <b>nichts</b>.' },
  { s: 'Ich habe heute kein Geld dabei. Ich kann ___ kaufen.', a: 'nichts', why: '"kein Geld" → hiçbir şey alamam → <b>nichts</b>.' },
  { s: 'Ich habe ___ gehört. Es war ganz still.', a: 'nichts', why: '"ganz still" → hiçbir şey duymadım → <b>nichts</b>.' },
  { s: 'Hast du Durst? Ich hole dir ___ zu trinken.', a: 'etwas', why: 'Olumlu: "sana bir şey getireyim" → <b>etwas</b>.' },
  { s: 'Das Geschäft ist zu. Wir können heute ___ einkaufen.', a: 'nichts', why: '"zu" (kapalı) → hiçbir şey alamayız → <b>nichts</b>.' },
  { s: 'Du siehst müde aus. Möchtest du ___ Warmes trinken?', a: 'etwas', why: 'Teklif: "sıcak bir şey" → <b>etwas</b> (etwas Warmes).' },
  { s: 'Ich habe im Urlaub ___ Schönes erlebt.', a: 'etwas', why: 'Olumlu: "güzel bir şey yaşadım" → <b>etwas</b> (etwas Schönes).' },
  { s: 'Wir haben noch ___ zu essen. Der Kühlschrank ist leer.', a: 'nichts', why: '"Kühlschrank ist leer" → yiyecek hiçbir şey yok → <b>nichts</b>.' },
  { s: 'Tut mir leid, ich weiß ___ davon.', a: 'nichts', why: '"Tut mir leid" → bu konuda hiçbir şey bilmiyorum → <b>nichts</b>.' },
  { s: 'Kannst du mir bitte ___ zu trinken bringen?', a: 'etwas', why: 'Rica: "bana bir içecek getir" → <b>etwas</b>.' },
  { s: 'Er hat ___ gesagt. Er war ganz still.', a: 'nichts', why: '"ganz still" → hiçbir şey söylemedi → <b>nichts</b>.' },
  { s: 'Ich brauche dringend ___ Süßes.', a: 'etwas', why: 'Olumlu: "tatlı bir şey" → <b>etwas</b> (etwas Süßes).' },
  { s: 'Im Wald gibt es heute ___ zu sehen. Alles ist grau.', a: 'nichts', why: '"Alles ist grau" → görülecek hiçbir şey yok → <b>nichts</b>.' },
];

// Question + answer pairs. pos/neg: accepted answers.
const QA = [
  { q: 'Hast du etwas gekauft?', pre: 'ich habe', post: 'gekauft.', pos: ['etwas'], neg: ['nichts'], why: 'Sache, Akkusativ-nesne: <b>etwas ↔ nichts</b> (değişmez).' },
  { q: 'Möchtest du etwas essen?', pre: 'ich möchte', post: 'essen.', pos: ['etwas'], neg: ['nichts'], why: 'Sache: <b>etwas ↔ nichts</b>.' },
  { q: 'Ist etwas passiert?', pre: 'es ist', post: 'passiert.', pos: ['etwas'], neg: ['nichts'], why: 'Sache: <b>etwas ↔ nichts</b>.' },
  { q: 'Hat jemand angerufen?', pre: '', post: 'hat angerufen.', pos: ['jemand', 'einer'], neg: ['niemand', 'keiner'], why: 'Özne (kişi) → Nominativ: <b>jemand ↔ niemand</b> (einer ↔ keiner de olur).' },
  { q: 'Hilft dir jemand?', pre: '', post: 'hilft mir.', pos: ['jemand', 'einer'], neg: ['niemand', 'keiner'], why: 'Özne (kişi) → Nominativ: <b>jemand ↔ niemand</b>.' },
  { q: 'Hat einer von euch Zeit?', pre: '', post: 'hat Zeit.', pos: ['einer', 'jemand'], neg: ['keiner', 'niemand'], why: '<i>einer von euch</i> → olumsuzu <b>keiner</b> (Nominativ, özne).' },
  { q: 'Hat dir einer geantwortet?', pre: '', post: 'hat mir geantwortet.', pos: ['einer', 'jemand'], neg: ['keiner', 'niemand'], why: 'Özne (kişi) → Nominativ: <b>einer ↔ keiner</b>.' },
  { q: 'Hast du jemanden gesehen?', pre: 'ich habe', post: 'gesehen.', pos: ['jemanden'], neg: ['niemanden'], why: '<i>sehen</i> + Akkusativ → <b>jemanden ↔ niemanden</b>.' },
  { q: 'Hast du jemanden eingeladen?', pre: 'ich habe', post: 'eingeladen.', pos: ['jemanden'], neg: ['niemanden'], why: '<i>einladen</i> + Akkusativ → <b>jemanden ↔ niemanden</b>.' },
  { q: 'Kennst du hier jemanden?', pre: 'ich kenne hier', post: '.', pos: ['jemanden'], neg: ['niemanden'], why: '<i>kennen</i> + Akkusativ → <b>jemanden ↔ niemanden</b>.' },
  { q: 'Hast du jemandem geholfen?', pre: 'ich habe', post: 'geholfen.', pos: ['jemandem'], neg: ['niemandem'], why: '<i>helfen</i> + Dativ → <b>jemandem ↔ niemandem</b>.' },
  { q: 'Hast du jemandem davon erzählt?', pre: 'ich habe es', post: 'erzählt.', pos: ['jemandem'], neg: ['niemandem'], why: '<i>erzählen</i> (kişi) + Dativ → <b>jemandem ↔ niemandem</b>.' },
];

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const fill = (s, w) => { const r = s.replace('___', w); return cap(r); };

// Word-box items for the bulk text.
function pickItems(rng, n) {
  const items = [];
  const used = new Set();
  while (items.length < n) {
    if (rng.chance(0.3)) {
      const t = rng.pick(THING);
      if (used.has(t.s)) continue; used.add(t.s);
      items.push({ s: t.s, a: t.a, why: t.why });
    } else {
      const t = rng.pick(SENT);
      if (used.has(t.s)) continue; used.add(t.s);
      const fam = rng.pick(['jemand', 'niemand']);
      items.push({ s: t.s, a: FORMS[fam][t.c], why: `${t.why} → <b>${FORMS[fam][t.c]}</b>` });
    }
  }
  return items;
}

export default {
  id: 'indefinit',
  unit: 'L17',
  title: 'jemand / niemand / etwas / nichts',
  short: 'Kişi: jemand ↔ niemand (Nom/Akk/Dat değişir). Şey: etwas ↔ nichts (değişmez).',
  explanation: `
<p>Belirsiz zamirler: <b>bir kişi / bir şey</b> ve olumsuzları.</p>
<table class="tbl"><tr><th></th><th>olumlu</th><th>olumsuz</th></tr>
<tr><td>Şeyler</td><td><b>etwas</b></td><td><b>nichts</b></td></tr>
<tr><td>Kişiler</td><td><b>jemand</b> / einer</td><td><b>niemand</b> / keiner</td></tr></table>
<p><b>etwas / nichts</b> hiç değişmez. <b>jemand / niemand</b> ise fiile göre çekilir:</p>
<table class="tbl"><tr><th>Hâl</th><th>olumlu</th><th>olumsuz</th><th>örnek fiiller</th></tr>
<tr><td>Nominativ</td><td>jemand</td><td>niemand</td><td>özne</td></tr>
<tr><td>Akkusativ</td><td>jemand<b>en</b></td><td>niemand<b>en</b></td><td>sehen, kennen, anrufen, einladen, treffen, <b>fragen</b></td></tr>
<tr><td>Dativ</td><td>jemand<b>em</b></td><td>niemand<b>em</b></td><td>helfen, gratulieren, antworten, danken, gehören, <b>mit</b> + Dat.</td></tr></table>
<ul>
<li><i>Jemand ist gekommen und hat mir etwas angeboten.</i></li>
<li><i>Ich habe jemanden gesehen.</i> (Akk.)</li>
<li><i>Ich habe jemandem geholfen.</i> (Dat.)</li>
<li><i>Ich habe das Geheimnis niemandem erzählt.</i> (kişi = Dativ)</li>
<li><i>Hast du etwas gekauft? – Nein, ich habe nichts gekauft.</i></li>
<li><i>Hat einer von euch Zeit? – Nein, keiner.</i></li>
</ul>
<p><b>Dikkat:</b> sınıf notundaki "jemandemem" yanlış; doğrusu <b>jemandem</b>. Ayrıca <i>nichts</i> ile <i>nicht</i> karıştırma: <i>Ich verstehe nichts</i> (hiçbir şey) / <i>Ich verstehe nicht</i> (anlamıyorum).</p>`,
  generators: [
    {
      id: 'form', label: 'Doğru biçim: jemand / jemanden / jemandem', weight: 4,
      make(rng) {
        const t = rng.pick(SENT);
        const fam = rng.pick(['jemand', 'niemand']);
        const choices = rng.shuffle(['nom', 'akk', 'dat'].map((c) => FORMS[fam][c]));
        return {
          kind: 'mc', instruction: `Was ist richtig? Ergänzen Sie ${fam}.`,
          stem: t.s, choices, answer: choices.indexOf(FORMS[fam][t.c]),
          hint: `Boşluğa <b>${fam}</b> gelecek; doğru hâli seç.`,
          explain: `${t.why} → <b>${FORMS[fam][t.c]}</b>. (${CASE_TR[t.c]}: ${FORMS[fam].nom} / ${FORMS[fam].akk} / ${FORMS[fam].dat})`,
        };
      },
    },
    {
      id: 'thing', label: 'etwas oder nichts?', weight: 3,
      make(rng) {
        const t = rng.pick(THING);
        const dis = rng.pick(['jemand', 'niemand', 'jemanden']);
        const choices = rng.shuffle(['etwas', 'nichts', dis]);
        return {
          kind: 'mc', instruction: 'Etwas oder nichts? Kreuzen Sie an.', stem: t.s,
          choices, answer: choices.indexOf(t.a),
          explain: `${t.why} <i>jemand/niemand</i> kişiler içindir, burada bir şeyden söz ediliyor.`,
        };
      },
    },
    {
      id: 'answer', label: 'Soruya cevap ver (Ja / Nein)', weight: 4,
      make(rng) {
        const items = rng.sample(QA, 4);
        const segments = [];
        const whys = [];
        items.forEach((it, i) => {
          const yes = rng.chance(0.5);
          const ans = yes ? it.pos : it.neg;
          segments.push(`${String.fromCharCode(97 + i)}) ${it.q}\n– ${yes ? 'Ja' : 'Nein'}, ${it.pre ? it.pre + ' ' : ''}`);
          segments.push({ gap: true, answers: ans, width: 10 });
          segments.push(`${it.post ? (/^[.!?,]/.test(it.post) ? '' : ' ') + it.post : ''}\n`);
          whys.push(`${String.fromCharCode(97 + i)}) ${it.why} → <b>${ans[0]}</b>`);
        });
        return { kind: 'gaps', instruction: 'Ergänzen Sie jemand/niemand (in der richtigen Form), einer/keiner, etwas oder nichts.', segments, explain: whys.join('<br>') };
      },
    },
    {
      id: 'text', label: 'Toplu boşluk doldurma (kutudan)', weight: 4,
      make(rng) {
        const items = pickItems(rng, 5);
        const segments = [];
        items.forEach((it, i) => {
          const [a, b] = it.s.split('___');
          segments.push(`${String.fromCharCode(97 + i)}) ${a}`, { gap: true, answers: [it.a], width: 10 }, `${b}\n`);
        });
        const base = [...new Set(items.map((x) => x.a))];
        const extra = ['jemand', 'niemanden', 'etwas', 'nichts', 'jemandem', 'niemand'].filter((w) => !base.includes(w));
        const box = rng.shuffle([...base, ...rng.sample(extra, 2)]);
        return {
          kind: 'gaps', instruction: 'Ergänzen Sie. Es gibt mehr Wörter als Lücken.', box, segments,
          explain: items.map((it, i) => `${String.fromCharCode(97 + i)}) ${it.why}`).join('<br>'),
        };
      },
    },
    {
      id: 'correct', label: 'Doğru cümleyi seç', weight: 3,
      make(rng) {
        const t = rng.pick(SENT);
        const fam = rng.pick(['jemand', 'niemand']);
        const right = fill(t.s, FORMS[fam][t.c]);
        const wrong = ['nom', 'akk', 'dat'].filter((c) => c !== t.c).map((c) => fill(t.s, FORMS[fam][c]));
        const choices = rng.shuffle([right, ...wrong]);
        return {
          kind: 'mc', instruction: 'Welcher Satz ist richtig?', choices, answer: choices.indexOf(right),
          explain: `${t.why} → <b>${FORMS[fam][t.c]}</b>.`,
        };
      },
    },
  ],
};
