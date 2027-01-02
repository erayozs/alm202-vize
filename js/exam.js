// "Finalde ne çıkacak?": the exam as the teacher announced it (lesson 13, 29.12.2026), linked to the matching practice,
// plus writing tasks with model texts, because "Teil 4: 2 metin" may mean writing.
import { h } from './render.js?v=10';
import { EXAM_GRAMMAR } from './topics/index.js?v=10';

const EXAMPLES = {
  Relativpronomen: 'Ich kenne einen Mann, <b>der</b> in Istanbul wohnt. · … <b>den</b> ich jeden Morgen treffe. · … mit <b>dem</b> ich nicht spreche.',
  'Welch-': 'Welch<b>es</b> Kind weint? · Zu welch<b>em</b> Kind gehören diese Spielzeuge?',
  Präteritum: 'Patricia <b>war</b> lange in einer anderen Stadt. Ihre Familie <b>holte</b> sie am Bahnhof <b>ab</b>.',
  'Indirekte Sätze': 'Darf ich Sie fragen, <b>wann</b> der Bus <b>kommt</b>? · Ich möchte gerne wissen, <b>ob</b> der Bus <b>kommt</b>.',
  'bis ve seitdem': 'Ich verstehe alles besser, <b>seitdem</b> ich in Deutschland <b>lebe</b>. · Ich bleibe in Deutschland, <b>bis</b> mein Studium fertig <b>ist</b>.',
  'lassen ile cümle kurma': 'Hoca örnek yazmadı. 21. ünitedeki tip: Ich <b>lasse</b> mein Auto <b>reparieren</b>.',
};

const WRITING = [
  { title: 'Ein halbes Jahr im Ausland', focus: 'Präteritum, seitdem',
    task: 'Sie waren ein halbes Jahr im Ausland. Schreiben Sie eine E-Mail an eine Freundin oder einen Freund (circa 80 Wörter).',
    points: ['Wo waren Sie und warum?', 'Was war am Anfang schwierig?', 'Was haben Sie vermisst?', 'Würden Sie die Reise empfehlen?'],
    model: 'Liebe Mira,\nwie geht es dir? Ich bin seit einer Woche wieder zu Hause. Ein halbes Jahr lebte ich in Lissabon, weil ich dort ein Praktikum machte. Am Anfang war alles schwierig: Ich verstand die Leute nicht und fand lange keine Wohnung. Zum Glück gab es im Büro eine Kollegin, die mir sehr half. Am meisten vermisste ich meine Familie und das Essen von meiner Mutter. Aber ich lernte viele nette Leute kennen, und jeden Sonntag gingen wir ans Meer. Seitdem ich zurück bin, träume ich oft von Portugal. Das würde ich jedem empfehlen!\nLiebe Grüße\nDeniz',
    tr: 'Sevgili Mira, nasılsın? Bir haftadır yine evdeyim. Yarım yıl Lizbon’da yaşadım, çünkü orada staj yaptım. Başta her şey zordu: insanları anlamıyordum ve uzun süre ev bulamadım. Neyse ki ofiste bana çok yardım eden bir iş arkadaşı vardı. En çok ailemi ve annemin yemeklerini özledim. Ama birçok hoş insanla tanıştım ve her pazar denize gittik. Döndüğümden beri sık sık Portekiz’i düşlüyorum. Bunu herkese tavsiye ederim! Sevgiler, Deniz' },
  { title: 'Anfrage an ein Hotel', focus: 'indirekte Sätze, Relativsatz',
    task: 'Sie möchten im Sommer eine Woche in einem Hotel in Österreich verbringen. Schreiben Sie eine E-Mail an das Hotel und stellen Sie höfliche Fragen.',
    points: ['Wann und mit wem möchten Sie kommen?', 'Was für ein Zimmer brauchen Sie?', 'Stellen Sie drei indirekte Fragen (Preis, Frühstück, Parkplatz …).', 'Bitten Sie um eine schnelle Antwort.'],
    model: 'Sehr geehrte Damen und Herren,\nmeine Frau und ich möchten vom 3. bis zum 10. Juli in Ihrem Hotel Urlaub machen. Wir suchen ein ruhiges Doppelzimmer, das einen Balkon hat. Können Sie mir bitte sagen, wie viel das Zimmer pro Nacht kostet? Ich möchte auch gern wissen, ob das Frühstück inklusive ist. Wir kommen mit dem Auto. Darf ich Sie deshalb fragen, ob es am Hotel einen Parkplatz gibt? Bitte antworten Sie mir bald, denn wir müssen unseren Urlaub planen.\nVielen Dank im Voraus!\nMit freundlichen Grüßen\nCan Yılmaz',
    tr: 'Sayın yetkililer, eşim ve ben 3–10 Temmuz arasında otelinizde tatil yapmak istiyoruz. Balkonu olan sessiz bir çift kişilik oda arıyoruz. Odanın gecelik fiyatını söyleyebilir misiniz? Kahvaltının dâhil olup olmadığını da bilmek isterim. Arabayla geliyoruz. Bu yüzden otelde otopark olup olmadığını sorabilir miyim? Lütfen bana yakında cevap yazın, çünkü tatilimizi planlamamız gerekiyor. Şimdiden çok teşekkürler! Saygılarımla' },
  { title: 'Mein Traumberuf', focus: 'Relativsätze, bis',
    task: 'Welcher Beruf passt zu Ihnen? Schreiben Sie einen Text für das Kursforum (circa 80 Wörter).',
    points: ['Was möchten Sie werden?', 'Was macht man in diesem Beruf?', 'Was ist Ihnen wichtig?', 'Was müssen Sie noch machen?'],
    model: 'Mein Traumberuf ist Architektin. Eine Architektin ist eine Person, die Häuser plant. Ich suche einen Beruf, der nie langweilig ist und in dem ich viel zeichnen kann. Als Kind baute ich immer Häuser aus Papier. Geld ist für mich nicht so wichtig, aber ich möchte Kollegen haben, mit denen ich gern arbeite. Eine Chefin, die immer schlechte Laune hat, wäre schrecklich für mich! Jetzt studiere ich im dritten Semester. Bis ich mit dem Studium fertig bin, dauert es noch drei Jahre. Im Sommer mache ich ein Praktikum in einem Büro, das Schulen baut.',
    tr: 'Hayalimdeki meslek mimarlık. Mimar, evleri planlayan kişidir. Hiç sıkıcı olmayan ve içinde çok çizim yapabileceğim bir meslek arıyorum. Çocukken hep kâğıttan evler yapardım. Para benim için o kadar önemli değil ama severek çalışacağım iş arkadaşlarım olsun istiyorum. Keyfi hep kötü olan bir patron benim için korkunç olurdu! Şu an üçüncü dönemdeyim. Okulu bitirmeme daha üç yıl var. Yazın okul inşa eden bir büroda staj yapacağım.' },
  { title: 'Diebstahl: Was ist passiert?', focus: 'Präteritum, Relativsatz, lassen',
    task: 'Jemand hat Ihre Tasche gestohlen. Schreiben Sie einen Bericht für die Polizei.',
    points: ['Wann und wo ist es passiert?', 'Was war in der Tasche?', 'Wie sah der Täter aus?', 'Was machen Sie jetzt?'],
    model: 'Am Montag, dem 14. Dezember, war ich um 18 Uhr im Café Central. Meine Tasche stand neben meinem Stuhl. Ein Mann, der am Nebentisch saß, fragte mich nach der Uhrzeit. Ich sah auf mein Handy, und in diesem Moment nahm er die Tasche und lief weg. In der Tasche waren mein Ausweis, 50 Euro Bargeld und meine EC-Karte. Der Täter war circa 30 Jahre alt, groß und sah sehr sportlich aus. Er trug eine schwarze Jacke. Die Kellnerin, mit der ich danach sprach, kannte ihn nicht. Jetzt lasse ich meine EC-Karte sperren.',
    tr: '14 Aralık Pazartesi günü saat 18’de Café Central’deydim. Çantam sandalyemin yanındaydı. Yan masada oturan bir adam bana saati sordu. Telefonuma baktım ve o anda çantayı alıp kaçtı. Çantada kimliğim, 50 avro nakit ve banka kartım vardı. Hırsız yaklaşık 30 yaşında, uzun boyluydu ve çok sportif görünüyordu. Siyah bir ceket giyiyordu. Sonra konuştuğum garson onu tanımıyordu. Şimdi banka kartımı bloke ettiriyorum.' },
  { title: 'Selbst machen oder machen lassen?', focus: 'lassen, bis / seitdem',
    task: 'Was machen Sie im Alltag selbst, und was lassen Sie machen? Schreiben Sie einen kurzen Text.',
    points: ['Was machen Sie selbst?', 'Was lassen Sie machen und warum?', 'Was war früher anders?'],
    model: 'Ich mache viel selbst. Ich koche, putze meine Wohnung und wasche meine Wäsche. Aber ich kann nicht nähen. Wenn eine Hose zu lang ist, lasse ich sie kürzen. Auch mein Fahrrad lasse ich reparieren, denn dafür habe ich kein Werkzeug. Alle zwei Monate lasse ich mir die Haare schneiden. Früher schnitt meine Mutter sie, aber das sah nicht so gut aus! Seitdem ich allein wohne, muss ich mich um alles kümmern. Bis ich mehr Geld verdiene, streiche ich auch die Wände selbst.',
    tr: 'Çok şeyi kendim yaparım. Yemek yapar, evimi temizler ve çamaşırımı yıkarım. Ama dikiş bilmem. Bir pantolon çok uzunsa onu kısalttırırım. Bisikletimi de tamir ettiririm, çünkü bunun için aletim yok. İki ayda bir saçımı kestiririm. Eskiden annem keserdi ama o kadar iyi görünmüyordu! Tek başıma yaşadığımdan beri her şeyle ilgilenmem gerekiyor. Daha çok para kazanana kadar duvarları da kendim boyuyorum.' },
  { title: 'Einladung zum Konzert', focus: 'Vorschläge machen, welch-',
    task: 'Sie möchten am Wochenende etwas unternehmen. Schreiben Sie einer Freundin oder einem Freund eine Nachricht.',
    points: ['Was möchten Sie machen?', 'Wann und wo ist es? Was kostet es?', 'Warum lohnt es sich?', 'Fragen Sie nach einem Treffpunkt.'],
    model: 'Lieber Tom,\nhast du am Samstag schon etwas vor? Im Stadtpark findet ein Konzert statt, und ich möchte gern hingehen. Die Band, die dort spielt, habe ich letztes Jahr schon einmal gesehen. Sie war ausgezeichnet! Das Konzert beginnt um 20 Uhr und kostet nur zehn Euro. Ich weiß nicht, ob du klassische Musik magst, aber es lohnt sich wirklich. Danach könnten wir noch etwas essen gehen. Welches Restaurant gefällt dir besser: das italienische oder das türkische? Schreib mir bitte, wo wir uns treffen wollen.\nBis bald!\nEce',
    tr: 'Sevgili Tom, cumartesi için bir planın var mı? Şehir parkında bir konser var ve gitmek istiyorum. Orada çalan grubu geçen yıl bir kez izlemiştim. Mükemmeldi! Konser saat 20’de başlıyor ve sadece on avro. Klasik müzik sever misin bilmiyorum ama gerçekten değer. Sonra birlikte yemek de yiyebiliriz. Hangi restoranı daha çok beğeniyorsun: İtalyan mı, Türk mü? Nerede buluşalım, lütfen yaz. Görüşürüz! Ece' },
];

const draftKey = (i) => `alm202.text.${i}`;
const load = (i) => { try { return localStorage.getItem(draftKey(i)) ?? ''; } catch { return ''; } };
const save = (i, v) => { try { localStorage.setItem(draftKey(i), v); } catch { /* private mode: the text stays on the page only */ } };

/** ctx: { byId, tests, topicPct(topic), testBest(test) } */
export function examView(app, { byId, tests, topicPct, testBest }) {
  const topicLink = (id) => (byId[id] ? h('a', { class: 'stat-row plan-row', href: `#/topic/${id}` }, h('div', {}, byId[id].title), h('span', { class: 'pill' }, `%${topicPct(byId[id])}`)) : null);
  const link = (href, text, status) => h('a', { class: 'stat-row plan-row', href }, h('div', {}, text), h('span', { class: 'pill' }, status));
  const part = (title, points) => h('div', { class: 'exam-part' }, h('h2', {}, title), h('span', { class: 'pill' }, points));
  app.innerHTML = '';
  app.append(
    h('a', { href: '#/', class: 'small' }, '← Konular'), h('h1', {}, 'Finalde ne çıkacak?'),
    h('p', { class: 'small muted' }, 'Kaynak: hocanın 29.12.2026 tarihli 13. ders notu. Sınav 2 Ocak Cumartesi 15:00. Bütün sorular vizeden sonraki ünitelerden (L18–24), kelimeler de. „Lektion 19“ dosyasının sonundaki sınav listesi (Dinleme, Passiv, als …) 2024’ten kalma, bu final için değil.'),
    h('div', { class: 'actions' }, h('a', { class: 'primary big', href: '#/practice/exam' }, '▶ Bu konulardan karışık çöz'), h('a', { class: 'secondary big', href: '#/practice/final-saetze' }, 'Sınav tipi cümleler')),

    part('Teil 1 · Grammatik', 'yaklaşık 46 puan'),
    h('p', { class: 'small muted' }, 'Hoca bu bölümün puanını yazmadı. 46, diğer üç bölüm 100’den çıkarılınca kalan sayı.'),
    ...EXAM_GRAMMAR.map(([name, ids]) => h('div', { class: 'card', style: 'margin-bottom:10px' },
      h('b', {}, name), h('div', { class: 'exam-ex', html: EXAMPLES[name] }), ...ids.map(topicLink).filter(Boolean))),

    part('Teil 2 · Wortschatz', '20 puan'),
    h('div', { class: 'card' }, h('p', { class: 'small muted', style: 'margin-top:0' }, 'Yalnızca Lektion 18–24. Önce sayfa üstündeki Bildlexikon kelimeleri.'),
      link('#/study/new', '🃏 Kelime kartları L18–24', 'aç'), link('#/practice/mix-vocab', 'Kelime soruları L18–24', 'çöz'), link('#/practice/final-texte:wortschatz', 'Kelime kutulu metinler', 'çöz')),

    part('Teil 3 · Lesen, R/F', '14 puan'),
    h('div', { class: 'card' }, topicLink('final-lesen')),

    part('Teil 4 · „2 metin“', '20 puan'),
    h('p', { class: 'small muted' }, 'Hoca yalnızca „2 metin“ yazdı: boşluk doldurma metni de, yazma ödevi de olabilir. İkisine de hazırlan.'),
    h('div', { class: 'card' }, topicLink('final-texte')),
    h('h3', {}, 'Yazma alıştırmaları'),
    h('div', { class: 'grid' }, ...WRITING.map((w, i) => {
      const ta = h('textarea', { placeholder: 'Metnini buraya yaz …', 'aria-label': w.title, spellcheck: 'false', oninput: () => save(i, ta.value) });
      ta.value = load(i);
      return h('details', { class: 'card write' }, h('summary', {}, w.title, ' ', h('span', { class: 'pill' }, w.focus)),
        h('p', {}, w.task), h('ul', {}, ...w.points.map((p) => h('li', {}, p))), ta,
        h('details', {}, h('summary', {}, 'Örnek metni göster'), h('div', { class: 'passage', html: w.model.replace(/\n/g, '<br>') }), h('p', { class: 'small muted' }, w.tr)));
    })),

    part('Bu formatta provalar', '100 puan'),
    h('div', { class: 'card' }, ...tests.filter((t) => t.id.startsWith('final-100')).map((t) => { const b = testBest(t); return link(`#/test/${t.id}`, t.title, b ? `en iyi ${b.best}/${b.max}` : 'çözülmedi'); })),
  );
}
