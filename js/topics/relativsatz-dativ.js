// L23 (lesson notes) — Relativsätze: Dativ, Präposition + Relativpronomen, Genitiv, all cases mixed.
import { GROUPS, build, full, relText, why, several, letter, pronAnswers, correctQuestion, orderQuestion, writeQuestion } from './relativsatz.js';

const split = (b) => full(b, relText(b, '___')).split('___');

export default {
  id: 'relativsatz-dativ',
  unit: 'L23',
  title: 'Relativsätze: Dativ, Präposition, Genitiv',
  short: 'mit dem, bei der, denen, dessen/deren: hocanın ders notundaki tüm haller + karışık.',
  explanation: `
<p>Derste Relativpronomen <b>tüm hallerde</b> işlendi:</p>
<table class="tbl"><tr><th></th><th>maskulin</th><th>feminin</th><th>neutral</th><th>Plural</th></tr>
<tr><td>Nominativ</td><td>der</td><td>die</td><td>das</td><td>die</td></tr>
<tr><td>Akkusativ</td><td><b>den</b></td><td>die</td><td>das</td><td>die</td></tr>
<tr><td>Dativ</td><td><b>dem</b></td><td><b>der</b></td><td><b>dem</b></td><td><b>denen</b></td></tr>
<tr><td>Genitiv</td><td><b>dessen</b></td><td><b>deren</b></td><td><b>dessen</b></td><td><b>deren</b></td></tr></table>
<p>Artikel tablosundan yalnızca iki yerde ayrılır: Dativ Plural <b>denen</b> ve Genitiv <b>dessen/deren</b>.</p>
<p><b>1. Dativ:</b> helfen, gehören, gratulieren, vertrauen, gefallen… veya "wem?" → <i>Der Mann, <b>dem</b> ich geholfen habe, … · Die Leute, <b>denen</b> das Café gehört, …</i></p>
<p><b>2. Edat + zamir:</b> Edat yan cümlenin <b>başına</b>, zamirin önüne gelir; hali edat (veya fiil + edat) belirler.</p>
<table class="tbl"><tr><th>İki cümle</th><th>Relativsatz</th></tr>
<tr><td>Ich spreche oft <u>mit dem Kind</u>.</td><td>das Kind, <b>mit dem</b> ich oft spreche</td></tr>
<tr><td>Ich arbeite <u>bei dieser Firma</u>.</td><td>die Firma, <b>bei der</b> ich arbeite</td></tr>
<tr><td><u>In der Stadt</u> leben viele Menschen.</td><td>die Stadt, <b>in der</b> viele Menschen leben</td></tr>
<tr><td>Ich tue alles <u>für ihn</u>.</td><td>der Freund, <b>für den</b> ich alles tue</td></tr></table>
<ul><li>Her zaman Dativ: mit, bei, von, zu, aus, nach · her zaman Akkusativ: für, ohne, um, durch, gegen</li>
<li>in, an, auf, über, vor, neben: Wo? → Dativ, Wohin? → Akkusativ; fiille kalıplaşmışsa ezber: warten auf + Akk., Angst haben vor + Dat.</li></ul>
<p><b>3. Genitiv (aitlik):</b> sein/ihr yerine <b>dessen</b> (m./n.) veya <b>deren</b> (f./Pl.); arkasından <b>artikelsiz</b> isim gelir:</p>
<p class="ex">Ich liebe eine Frau. <u>Ihre</u> Haare sind sehr schön. → Ich liebe eine Frau, <b>deren</b> Haare sehr schön sind.<br>Das Kind, <b>dessen</b> Eltern ich kenne, geht in einen Kindergarten.</p>
<p>dessen/deren <b>sahibe</b> göre seçilir, sahip olunan isme göre değil: <i>der Mann, <b>dessen</b> Tochter …</i></p>
<p><b>Typische Fehler:</b></p>
<ul><li><i>die Leute, mit <s>den</s> <b>denen</b> ich spreche</i></li>
<li><i>der Mann, <s>dem ich mit</s> <b>mit dem</b> ich spreche</i></li>
<li><i>der Mann, <s>dem sein</s> <b>dessen</b> Haus …</i> · <i>dessen <s>das</s> Haus</i></li>
<li>Kaynaştırma yok: <i>das Haus, <s>im</s> <b>in dem</b> ich wohne</i></li>
<li>Fiil yine <b>en sonda</b>.</li></ul>`,
  generators: [
    {
      id: 'mc', label: 'Seçmeli: dem / der / denen / dessen …', weight: 3,
      make(rng) {
        const b = build(rng, ['D', 'P', 'P', 'G']);
        const ch = b.r.k === 'G' ? ['dessen', 'deren', 'dem', 'der']
          : b.r.c === 'D' ? ['den', 'dem', 'der', 'denen'] : ['den', 'die', 'das', b.g === 'pl' ? 'denen' : 'dem'];
        return { kind: 'mc', instruction: 'Was ist richtig? Kreuzen Sie an.', stem: full(b, relText(b, '___')), choices: ch, answer: ch.indexOf(b.pron), explain: why(b) };
      },
    },
    {
      id: 'prep', label: 'Boşluk: Präposition + Relativpronomen', weight: 3,
      make(rng) {
        const bs = several(rng, 4, ['P']);
        const segments = [];
        bs.forEach((b, k) => {
          const [pre, post] = full(b, relText(b, '___')).replace(`${b.r.prep} ___`, '___').split('___');
          segments.push(`${k ? '\n' : ''}${letter(k)}${pre}`, { gap: true, answers: pronAnswers(b, `${b.r.prep} `) }, `${post} (${b.r.s2})`);
        });
        return { kind: 'gaps', instruction: 'Ergänzen Sie Präposition und Relativpronomen.', segments, explain: bs.map((b, k) => letter(k) + why(b)).join('<br>') };
      },
    },
    {
      id: 'genitiv', label: 'Boşluk: dessen / deren', weight: 2,
      make(rng) {
        const bs = several(rng, 4, ['G']);
        const segments = [];
        bs.forEach((b, k) => {
          const [pre, post] = split(b);
          segments.push(`${k ? '\n' : ''}${letter(k)}${pre}`, { gap: true, answers: [b.pron] }, `${post} (${b.r.s2})`);
        });
        return { kind: 'gaps', instruction: 'Ergänzen Sie dessen oder deren.', segments, explain: bs.map((b, k) => letter(k) + why(b)).join('<br>') };
      },
    },
    {
      id: 'mix', label: 'Karışık: tüm haller', weight: 4,
      make(rng) {
        let bs, segments = [];
        if (rng.chance(0.5)) { // one noun, one pronoun per case
          const grp = rng.pick(GROUPS.filter((x) => x.G && x.P));
          const kinds = rng.shuffle(['N', 'A', grp.D && rng.chance(0.5) ? 'D' : 'P', 'G']);
          bs = kinds.map((k) => ({ ...build(rng, [k], grp), frame: grp.f.find((f) => /^Das (ist|sind) /.test(f[0])) }));
          segments.push(`${bs[0].frame[0]},\n`);
          bs.forEach((b, k) => segments.push(`${k ? '\n' : ''}${letter(k)}${b.r.prep ? b.r.prep + ' ' : ''}`, { gap: true, answers: pronAnswers(b) }, ` ${b.r.ch.join(' ')}.`));
        } else {
          do bs = several(rng, 5, ['N', 'A', 'D', 'P', 'G']); while (new Set(bs.map((b) => b.r.c)).size < 4);
          bs.forEach((b, k) => { const [pre, post] = split(b); segments.push(`${k ? '\n' : ''}${letter(k)}${pre}`, { gap: true, answers: pronAnswers(b) }, post); });
        }
        return { kind: 'gaps', instruction: 'Ergänzen Sie die Relativpronomen.', segments, explain: bs.map((b, k) => letter(k) + why(b)).join('<br>') };
      },
    },
    {
      id: 'join', label: 'İki cümleyi birleştir', weight: 3,
      make(rng) {
        const b = build(rng, ['D', 'P', 'P', 'G']);
        return rng.chance(0.65) ? orderQuestion(rng, b) : writeQuestion(b);
      },
    },
    { id: 'correct', label: 'Doğru cümleyi seç', weight: 2, make: (rng) => correctQuestion(rng, build(rng, ['D', 'P', 'P', 'G'])) },
  ],
};
