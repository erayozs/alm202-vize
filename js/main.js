// Every file that imports one of these must use the same ?v=, otherwise the browser loads it twice.
import { loadTopics, UNITS, VIZE_UNITS, EXAM_UNIT, EXAM_GRAMMAR, EXAM_TOPICS, unitTitle } from './topics/index.js?v=10';
import { makeVocabTopics } from './vocab.js?v=10';
import { mountQuestion, h } from './render.js?v=10';
import { makeRng } from './lib/rng.js';
import * as store from './store.js?v=10';
import { loadGloss } from './gloss.js?v=10';
import { initCards } from './cards.js?v=10';
import { cardsView, customView, studyView, unitPanel, unitCount, dueCount, sprintCount } from './cards-ui.js?v=10';
import { examView } from './exam.js?v=10';
import { getJson } from './lib/load.js';

const app = document.getElementById('app');
let TOPICS = [];
let BYID = {};
let TESTS = [];
const rng = makeRng();

const EXAM = new Date('2027-01-02T15:00:00+03:00');
const NEW_UNITS = Object.keys(UNITS).filter((u) => !VIZE_UNITS.includes(u));
const isNew = (t) => NEW_UNITS.includes(t.unit);
/** In the final: the announced grammar and the vocabulary of L18–24 (nothing comes from the midterm units). */
const isExam = (t) => EXAM_TOPICS.includes(t.id) || (t.kind === 'vocab' && isNew(t));
const inFinal = (t) => isExam(t) || isNew(t);
/** Mixed practice follows the announced exam: its grammar first, then vocabulary, then the remaining grammar of L18–24. */
const examWeight = (t) => (t.kind === 'vocab' ? 1.8 : isExam(t) ? 3 : 0.7);

// Mixed practice scopes: label + which topics they draw from.
const MIXES = {
  exam: ['Hocanın açıkladığı konular', isExam],
  final: ['Final karışık (gramer + kelime)', inFinal],
  mix: ['Gramer pratiği (L18–24)', (t) => t.kind === 'grammar' && inFinal(t)],
  'mix-vocab': ['Kelime pratiği (L18–24)', (t) => t.kind === 'vocab' && isNew(t)],
  new: ['Vizeden sonraki konular (L18–24)', isNew],
  old: ['Vize konuları tekrarı (L13–17)', (t) => VIZE_UNITS.includes(t.unit)],
};

const pct = (x) => Math.round((x ?? 0) * 100);
const plain = (s) => { const d = document.createElement('div'); d.innerHTML = s ?? ''; return d.textContent; };

async function boot() {
  const [grammar, vocab, tests] = await Promise.all([
    loadTopics(),
    getJson('data/vocab.json?v=10', []),
    getJson('data/tests.json?v=10', []),
  ]);
  await loadGloss();
  TOPICS = [...grammar, ...makeVocabTopics(vocab, UNITS)];
  BYID = Object.fromEntries(TOPICS.map((t) => [t.id, t]));
  TESTS = tests;
  initCards(vocab, EXAM);
  window.addEventListener('hashchange', route);
  route();
  if ('serviceWorker' in navigator && location.protocol.startsWith('http') && location.hostname !== 'localhost') navigator.serviceWorker.register('sw.js').catch(() => {});
}

function setNav(key) {
  document.querySelectorAll('[data-nav]').forEach((a) => a.classList.toggle('active', a.dataset.nav === key));
  const open = store.mistakes().filter((m) => !m.resolved).length;
  const b = document.getElementById('mcount');
  b.hidden = !open; b.textContent = open;
}

let lastScreen = '#/cards'; // where a study session returns to
function route() {
  const [, view, arg] = (location.hash || '#/').split('/');
  window.scrollTo(0, 0);
  if (view === 'study') { setNav('cards'); return studyView(app, decodeURIComponent(arg || 'due'), lastScreen); }
  lastScreen = location.hash || '#/';
  if (view === 'cards') { setNav('cards'); return arg === 'custom' ? customView(app) : cardsView(app); }
  if (view === 'topic' && BYID[arg]) return topicView(BYID[arg]);
  if (view === 'practice') return practiceView(decodeURIComponent(arg || 'mix'));
  if (view === 'mistakes') return mistakesView();
  if (view === 'review') return reviewView();
  if (view === 'stats') return statsView();
  if (view === 'tests') return testsView();
  if (view === 'test') return testView(decodeURIComponent(arg));
  if (view === 'fixes') return fixesView();
  if (view === 'exam') { setNav('home'); return examView(app, { byId: BYID, tests: TESTS, topicPct: (t) => pct(store.mastery(t.id)), testBest: (t) => store.testStats(t.id) }); }
  if (view === 'plan') return planView();
  if (view === 'summary') return summaryView();
  return homeView();
}

// ---------------------------------------------------------------- home
function topicStatus(t) {
  const s = store.topicStats(t.id);
  const m = store.mastery(t.id);
  return { s, m, lv: store.level(m, s.n) };
}

function overall(filter = () => true) {
  const ts = TOPICS.filter(filter);
  if (!ts.length) return 0;
  return ts.reduce((a, t) => a + (store.mastery(t.id) ?? 0), 0) / ts.length;
}

/** Mark for everything the teacher announced for the final (same colour everywhere). */
const examTag = (text = '🎯 Finalde') => h('span', { class: 'exam-tag' }, text);

/** showUnit: name the Lektion instead of the exam mark (used inside the exam section, where every card is an exam topic). */
function topicCard(t, showUnit = false) {
  const { s, m, lv } = topicStatus(t);
  const c = t.kind === 'vocab' ? unitCount(t.unit) : null;
  return h('a', { class: `card topic ${isExam(t) ? 'exam-topic' : ''}`, href: `#/topic/${t.id}` },
    h('div', { class: 'row' }, h('div', { class: 't' }, t.title), h('span', { class: 'spacer' }), h('span', { class: `lv ${lv.key}` }, lv.label)),
    !isExam(t) || (showUnit && t.unit === EXAM_UNIT) ? null : h('div', { class: 'tags' }, examTag(showUnit ? UNITS[t.unit].split(' · ')[0] : '🎯 Finalde')),
    h('div', { class: 's' }, t.short),
    h('div', { class: 'meter' }, h('i', { style: `width:${pct(m)}%` })),
    h('div', { class: 'small muted', style: 'margin-top:4px' }, s.n ? `${s.n} soru · son sonuçlarda %${pct(m)}` : 'Henüz soru çözülmedi',
      c ? ` · 🃏 ${c.known + c.due}/${c.total - c.susp} kart öğrenildi${c.ready ? `, ${c.ready} tekrar` : ''}` : null));
}

function countdown() {
  const ms = EXAM - Date.now();
  if (ms <= 0) return null;
  const days = Math.floor(ms / 864e5), hours = Math.floor((ms % 864e5) / 36e5);
  return days ? `${days} gün ${hours} saat kaldı` : hours ? `${hours} saat kaldı` : 'Bir saatten az kaldı';
}

const byKind = (a, b) => (a.kind === b.kind ? 0 : a.kind === 'grammar' ? -1 : 1);

// Collapsible sections of the home page; what the viewer opened or closed is remembered in this browser.
const OPEN_KEY = 'alm202.open';
const openState = (() => { try { return JSON.parse(localStorage.getItem(OPEN_KEY)) ?? {}; } catch { return {}; } })();
function dropdown(id, cls, head, defaultOpen, ...content) {
  return h('details', { class: `drop ${cls}`, 'data-drop': id, open: openState[id] ?? defaultOpen, ontoggle: (e) => {
    openState[id] = e.target.open;
    try { localStorage.setItem(OPEN_KEY, JSON.stringify(openState)); } catch { /* private mode: only for this visit */ }
  } }, h('summary', {}, h('div', { class: 'drop-head' }, head)), h('div', { class: 'drop-body' }, ...content));
}
const dropTitle = (title, sub, value, tag) => [h('div', { class: 'drop-title' }, h('b', {}, title), h('span', { class: 'pill' }, `%${value}`)), h('div', { class: 'small muted' }, sub), tag ? h('div', { class: 'tags' }, tag) : null];

function unitBlock(u) {
  const ts = TOPICS.filter((t) => t.unit === u).sort(byKind);
  if (!ts.length) return null;
  const n = ts.filter(isExam).length;
  return dropdown(u, '', dropTitle(UNITS[u], ts.map((t) => (t.kind === 'vocab' ? 'Kelimeler' : t.title)).join(' · '), pct(overall((t) => t.unit === u)), n ? examTag(`🎯 ${n} final konusu`) : null), false,
    h('a', { class: 'small', href: `#/practice/unit:${u}` }, 'Üniteyi karışık çalış ▸'),
    h('div', { class: 'grid' }, ...ts.map((t) => topicCard(t))));
}

/** The announced exam as its own section, in the order of its parts. */
function examBlock() {
  const cards = (ids) => h('div', { class: 'grid' }, ...ids.map((id) => BYID[id]).filter(Boolean).map((t) => topicCard(t, true)));
  const part = (title, points) => h('h3', { class: 'row' }, title, examTag(points));
  const words = TOPICS.filter((t) => t.kind === 'vocab' && isNew(t));
  const w = words.map((t) => unitCount(t.unit)).reduce((a, c) => ({ known: a.known + c.known + c.due, total: a.total + c.total - c.susp }), { known: 0, total: 0 });
  return dropdown('final', 'exam', dropTitle('🎯 Finalde çıkacak konular', 'Relativpronomen · Welch- · Präteritum · Indirekte Sätze · bis / seitdem · lassen · Kelime · Okuma · Metin', pct(overall(isExam))), true,
    h('div', { class: 'row' }, h('a', { class: 'small', href: '#/practice/exam' }, 'Hepsini karışık çalış ▸'), h('span', { class: 'spacer' }), h('a', { class: 'small', href: '#/exam' }, 'Puanlar, hocanın örnekleri, yazma ▸')),
    part('Teil 1 · Grammatik', 'yaklaşık 46 puan'), cards(['final-saetze', ...EXAM_GRAMMAR.flatMap(([, ids]) => ids)]),
    part('Teil 2 · Wortschatz', '20 puan'),
    h('div', { class: 'grid' }, h('a', { class: 'card topic exam-topic', href: '#/study/new' }, h('div', { class: 't' }, '🃏 Kelime kartları L18–24'), h('div', { class: 's' }, `${w.known}/${w.total} kart öğrenildi`)),
      h('a', { class: 'card topic exam-topic', href: '#/practice/mix-vocab' }, h('div', { class: 't' }, 'Kelime soruları L18–24'), h('div', { class: 's' }, 'Yedi ünitenin kelimelerinden karışık'))),
    part('Teil 3 · Lesen (R/F)', '14 puan'), cards(['final-lesen']),
    part('Teil 4 · 2 metin', '20 puan'), cards(['final-texte']),
    part('Hepsi bir arada', '100 puan'),
    h('div', { class: 'grid' }, ...TESTS.filter((t) => t.id.startsWith('final-100')).map((t) => testCard(t))));
}

function homeView() {
  setNav('home');
  const all = overall(inFinal), exam = overall(isExam);
  const open = store.mistakes().filter((m) => !m.resolved).length;
  const left = countdown(), due = dueCount(), words = sprintCount();
  const btn = (cls, href, text) => h('a', { class: `${cls} big`, href, style: 'text-align:center' }, text);
  app.innerHTML = '';
  app.append(
    h('div', { class: 'card hero' },
      h('div', { class: 'ring', style: `--p:${pct(all)}` }, h('b', {}, `%${pct(all)}`)),
      h('div', {}, h('div', { style: 'font-weight:700' }, 'Final hazırlığı'),
        left ? h('div', { class: 'small' }, '2 Ocak Cumartesi 15:00 · ', h('b', {}, left)) : null,
        h('div', { class: 'small muted' }, `Hocanın açıkladığı konular: %${pct(exam)}`),
        h('div', { class: 'small muted' }, 'Yüzde, finaldeki ünitelerde (L18–24) son cevaplarına göre hesaplanır.'))),
    h('a', { class: 'card exam-link', href: '#/exam' }, h('b', {}, '🎯 Finalde ne çıkacak?'),
      h('div', { class: 'small' }, 'Hoca 29 Aralık dersinde konuları ve puanları yazdı: 6 gramer konusu, kelime 20, okuma 14, iki metin 20 puan.')),
    h('div', { class: 'actions wide-first' },
      btn('primary', '#/practice/final', '▶ Final karışık'),
      btn('secondary', '#/practice/exam', 'Sadece hocanın konuları'),
      btn('secondary', '#/tests', 'Final provası ve testler'),
      btn('secondary', '#/practice/new', 'Sadece L18–24'),
      btn('secondary', '#/cards', words ? `⚡ Son kelime tekrarı (${words} kaldı)` : due ? `🃏 Kelime kartları (${due} tekrar)` : '🃏 Kelime kartları'),
      btn('secondary', '#/practice/mix-vocab', 'Kelime pratiği'),
      btn('secondary', '#/practice/mix', 'Gramer pratiği'),
      btn('secondary', open ? '#/review' : '#/mistakes', `Yanlışlarım (${open})`)),
    h('div', { class: 'grid links' },
      h('a', { class: 'card', href: '#/plan' }, h('b', {}, '🗓️ Çalışma planı'), h('div', { class: 'small muted' }, 'Finale kadar hangi gün hangi konu.')),
      h('a', { class: 'card', href: '#/summary' }, h('b', {}, '📖 Gramer özeti'), h('div', { class: 'small muted' }, 'L13–24 konu anlatımlarının hepsi tek sayfada.')),
      h('a', { class: 'card', href: '#/fixes' }, h('b', {}, '📝 Defterindeki hatalar'), h('div', { class: 'small muted' }, 'Kitapta ve ders notlarında bulunan hatalar, doğrularıyla.'))),
    examBlock(),
    h('h1', { class: 'part' }, 'Vizeden sonra · Lektion 18–24'),
    ...NEW_UNITS.map(unitBlock).filter(Boolean),
    h('h1', { class: 'part' }, 'Vize konuları · Lektion 13–17'),
    h('p', { class: 'small muted' }, 'Finalde bu ünitelerden soru yok. Tek istisna hocanın listesindeki dolaylı cümleler (Lektion 16). ', h('a', { href: '#/practice/old' }, 'Yine de karışık çalış ▸')),
    ...VIZE_UNITS.map(unitBlock).filter(Boolean),
  );
}

// ---------------------------------------------------------------- study plan & grammar summary
// Entries: a unit (practice, cards, unit tests), a topic id, a test id, 'cards:<unit>' or 'review'.
const PLAN = [
  ['2026-12-30', '30 Aralık Çarşamba', ['L18', 'L19']],
  ['2026-12-31', '31 Aralık Perşembe · hocanın gramer konuları', ['relativsatz', 'relativsatz-dativ', 'welch-dies', 'lassen', 'bis-seitdem', 'indirekte-fragen', 'final-saetze', 'cards:L20', 'cards:L21', 'cards:L22', 'final-100-1']],
  ['2027-01-01', '1 Ocak Cuma · Präteritum, okuma, metinler', ['praeteritum', 'modal-praeteritum', 'final-lesen', 'final-texte', 'cards:L18', 'cards:L19', 'cards:L23', 'cards:L24', 'final-100-2']],
  ['2027-01-02', '2 Ocak Cumartesi (sınav 15:00)', ['final-100-3', 'review']],
];

function planView() {
  setNav('home');
  const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Istanbul' });
  app.innerHTML = '';
  app.append(h('a', { href: '#/', class: 'small' }, '← Konular'), h('h1', {}, 'Çalışma planı'),
    h('p', { class: 'small muted' }, 'Sıra hocanın açıkladığı konulara göre. Her konuda önce anlatımı oku, sonra soru çöz. Yüzde %70’i geçince sonrakine geç. Günü bir provayla bitir.'));
  const row = (href, text, status) => h('a', { class: 'stat-row plan-row', href }, h('div', {}, text), h('span', { class: 'pill' }, status));
  const testRow = (t) => { const r = store.testStats(t.id); return row(`#/test/${encodeURIComponent(t.id)}`, t.title, r ? `en iyi ${r.best}/${r.max}` : 'çözülmedi'); };
  const cardRow = (u) => { const c = unitCount(u); return row(`#/study/unit:${u}`, `🃏 Kelime kartları ${u}`, `${c.known + c.due}/${c.total - c.susp} öğrenildi`); };
  for (const [date, label, entries] of PLAN) {
    const rows = [];
    for (const x of entries) {
      const t = TESTS.find((y) => y.id === x);
      if (UNITS[x]) rows.push(row(`#/practice/unit:${x}`, UNITS[x], `%${pct(overall((y) => y.unit === x))}`), cardRow(x), ...TESTS.filter((y) => y.unit === x && y.kind === 'unit').map(testRow));
      else if (BYID[x]) rows.push(row(`#/topic/${x}`, isExam(BYID[x]) ? `🎯 ${BYID[x].title}` : BYID[x].title, `%${pct(store.mastery(x))}`));
      else if (x.startsWith('cards:')) rows.push(cardRow(x.slice(6)));
      else if (t) rows.push(testRow(t));
      else if (x === 'review') rows.push(row('#/mistakes', 'Yanlışlarını tekrar çöz', `${store.mistakes().filter((m) => !m.resolved).length} açık`), row('#/summary', 'Gramer özetine son bakış', 'oku'));
    }
    app.append(h('h2', {}, label, date === today ? h('span', { class: 'pill today' }, 'bugün') : null), h('div', { class: `card ${date < today ? 'past' : ''}` }, ...rows));
  }
}

function summaryView() {
  setNav('home');
  app.innerHTML = '';
  app.append(h('a', { href: '#/', class: 'small' }, '← Konular'), h('h1', {}, 'Gramer özeti · L13–24'));
  const section = (title, ts) => { if (ts.length) app.append(h('h2', {}, title), h('div', { class: 'grid' }, ...ts.map((t) => h('details', { class: 'card' },
    h('summary', {}, t.title), h('div', { class: 'small muted' }, t.short), explanationNode(t), h('a', { href: `#/practice/${t.id}` }, 'Bu konudan soru çöz ▸'))))); };
  section('🎯 Hocanın açıkladığı konular', TOPICS.filter((t) => isExam(t) && t.kind === 'grammar'));
  for (const u of [...NEW_UNITS, ...VIZE_UNITS]) section(unitTitle(u), TOPICS.filter((t) => t.unit === u && t.kind === 'grammar' && !isExam(t)));
}

// ---------------------------------------------------------------- topic
function explanationNode(t) {
  return h('div', { class: 'explain-box', html: t.explanation });
}

function topicView(t) {
  setNav('home');
  const { s, m, lv } = topicStatus(t);
  app.innerHTML = '';
  app.append(h('a', { href: '#/', class: 'small' }, '← Konular'));
  app.append(h('h1', {}, t.title));
  app.append(h('div', { class: 'row' }, h('span', { class: `lv ${lv.key}` }, lv.label), h('span', { class: 'small muted' }, s.n ? `${s.n} soru, ${s.ok} doğru · son sonuçlar %${pct(m)}` : 'Henüz soru çözülmedi'), h('span', { class: 'pill' }, t.unit === EXAM_UNIT ? 'Final' : t.unit), isExam(t) ? examTag('🎯 Finalde çıkacak') : null));
  const start = h('a', { class: 'primary big', href: `#/practice/${t.id}`, style: 'display:block;text-align:center;margin:14px 0' }, t.kind === 'vocab' ? '▶ Soru çöz' : '▶ Pratiğe başla');
  if (t.kind === 'vocab') app.append(h('div', { class: 'grid', style: 'margin-top:14px' }, ...unitPanel(t.unit)), start);
  else app.append(start, h('details', { open: s.n < 5 ? true : null, class: 'card' }, h('summary', {}, 'Konu anlatımı'), explanationNode(t)));
  const gens = t.generators.map((g) => {
    const gs = s.byGen?.[g.id];
    return h('div', { class: 'stat-row' }, h('div', {}, g.label), h('div', { class: 'small muted' }, gs ? `${gs.ok}/${gs.n}` : '–'),
      h('div', { class: 'small' }, gs ? `%${pct(gs.ok / gs.n)}` : ''), h('a', { class: 'small', href: `#/practice/${t.id}:${g.id}` }, 'Çalış'));
  });
  app.append(h('h2', {}, 'Soru tipleri'), h('div', { class: 'card' }, ...gens));
  const ms = store.mistakes().filter((x) => x.topicId === t.id && !x.resolved);
  if (ms.length) app.append(h('p', {}, h('a', { href: '#/review' }, `Bu konuda ${ms.length} açık yanlışın var → tekrar çöz`)));
}

// ---------------------------------------------------------------- practice
function chooseTopic(scope) {
  let pool;
  if (MIXES[scope]) pool = TOPICS.filter(MIXES[scope][1]);
  else if (scope.startsWith('unit:')) pool = TOPICS.filter((t) => t.unit === scope.slice(5));
  else pool = [BYID[scope.split(':')[0]]].filter(Boolean);
  if (pool.length === 1) return pool[0];
  // focus on weak / unseen topics
  return rng.weighted(pool, (t) => { const m = store.mastery(t.id); const n = store.topicStats(t.id).n; return (0.25 + (1 - (m ?? 0)) + (n < 5 ? 0.6 : 0)) * examWeight(t); });
}

function chooseGen(t, fixed) {
  if (fixed) return t.generators.find((g) => g.id === fixed) ?? t.generators[0];
  const s = store.topicStats(t.id);
  return rng.weighted(t.generators, (g) => { const gs = s.byGen?.[g.id]; const acc = gs?.n ? gs.ok / gs.n : 0.5; return (g.weight ?? 1) * (0.6 + (1 - acc)); });
}

const recent = [];
function nextQuestion(scope) {
  for (let i = 0; i < 8; i++) {
    const t = chooseTopic(scope);
    const fixed = scope.includes(':') && !scope.startsWith('unit:') ? scope.split(':')[1] : null;
    const g = chooseGen(t, fixed);
    let q;
    try { q = g.make(rng); } catch (e) { console.error(t.id, g.id, e); continue; }
    const key = JSON.stringify([q.stem, q.segments, q.tokens, q.choices, q.left, q.title]);
    if (recent.includes(key) && i < 7) continue;
    recent.push(key); if (recent.length > 40) recent.shift();
    return { t, g, q };
  }
  return null;
}

function practiceView(scope) {
  setNav('home');
  const label = MIXES[scope] ? MIXES[scope][0] : scope.startsWith('unit:') ? unitTitle(scope.slice(5)) : BYID[scope.split(':')[0]]?.title ?? 'Pratik';
  let right = 0, total = 0;
  app.innerHTML = '';
  const score = h('span', { class: 'score' }, '0 / 0');
  const area = h('div');
  const back = scope.includes(':') && !scope.startsWith('unit:') ? `#/topic/${scope.split(':')[0]}` : BYID[scope] ? `#/topic/${scope}` : '#/';
  app.append(h('div', { class: 'practice-head' }, h('a', { href: back, class: 'small' }, '←'), h('span', { class: 'title' }, label), score), area);
  const show = () => {
    const item = nextQuestion(scope);
    if (!item) { area.textContent = 'Soru üretilemedi.'; return; }
    const { t, g, q } = item;
    area.innerHTML = '';
    const meta = h('div', { class: 'qmeta row' }, h('span', {}, `${t.unit} · ${t.title} · ${g.label}`), isExam(t) ? examTag() : null, h('span', { class: 'spacer' }),
      t.kind === 'grammar' ? h('a', { href: 'javascript:void 0', onclick: () => sheet(t.title, explanationNode(t)) }, 'Konu anlatımı') : null);
    const qroot = h('div');
    area.append(meta, qroot);
    let rec, nextBtn, counted = 0;
    const count = (r) => { right += (r.ok ? 1 : 0) - counted; counted = r.ok ? 1 : 0; score.textContent = `${right} / ${total}`; };
    mountQuestion(qroot, q, {
      onChanged(r) {
        count(r);
        store.amend(rec, counted);
        setNav('home');
        if (r.ok) nextBtn.focus({ preventScroll: true });
      },
      onAnswered(r) {
        total += 1; count(r);
        rec = store.record(t.id, g.id, r.ok ? 1 : 0, r.ok ? null : { q, user: r.user, correct: r.correct, title: t.title, gen: g.label });
        setNav('home');
        nextBtn = h('button', { class: 'primary big next', type: 'button', onclick: show }, 'Sonraki →');
        area.append(nextBtn);
        nextBtn.focus({ preventScroll: true });
        if (r.ok) nextBtn.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); // after a mistake the answers stay in view
      },
    });
  };
  show();
}

function sheet(title, node) {
  const m = h('div', { class: 'modal', onclick: (e) => { if (e.target === m) m.remove(); } },
    h('div', { class: 'sheet' }, h('div', { class: 'row' }, h('h2', { style: 'margin:0' }, title), h('span', { class: 'spacer' }), h('button', { class: 'ghost', onclick: () => m.remove() }, 'Kapat ✕')), node));
  document.body.append(m);
}

// ---------------------------------------------------------------- mistakes
function qSummary(q) {
  if (q.kind === 'mc') return plain(q.stem ?? q.choices.join(' / '));
  if (q.kind === 'gaps') return q.segments.map((s) => (typeof s === 'string' ? s : '___')).join('').replace(/\n/g, ' ');
  if (q.kind === 'order') return plain(q.stem ?? q.tokens.join(' · '));
  if (q.kind === 'match') return q.left.map(plain).join(' / ');
  if (q.kind === 'rf') return `${q.title} (${q.items.length} cümle, richtig / falsch)`;
  return '';
}

function mistakesView() {
  setNav('mistakes');
  const all = store.mistakes();
  const open = all.filter((m) => !m.resolved);
  app.innerHTML = '';
  app.append(h('h1', {}, 'Yanlışlarım'));
  if (!all.length) { app.append(h('p', { class: 'muted' }, 'Henüz yanlışın yok. Pratik yaptıkça yanlış cevapladığın sorular burada toplanır.')); return; }
  // per-topic counts
  const by = {};
  open.forEach((m) => { by[m.topicId] = (by[m.topicId] ?? 0) + 1; });
  app.append(h('div', { class: 'row' },
    open.length ? h('a', { class: 'primary', href: '#/review' }, `▶ ${open.length} yanlışı tekrar çöz`) : h('span', { class: 'muted' }, 'Açık yanlış kalmadı 🎉'),
    h('span', { class: 'spacer' }),
    h('button', { class: 'ghost', onclick: () => { store.clearResolved(); mistakesView(); } }, 'Çözülenleri temizle')));
  if (Object.keys(by).length) app.append(h('p', { class: 'small muted' }, 'En çok yanlış: ' + Object.entries(by).sort((a, b) => b[1] - a[1]).map(([id, n]) => `${BYID[id]?.title ?? id.replace(/^test:/, 'Test ')} (${n})`).join(' · ')));
  app.append(h('div', { class: 'grid' }, ...all.slice(0, 150).map((m) => h('div', { class: `card mistake ${m.resolved ? 'resolved' : ''}` },
    h('div', { class: 'small muted' }, `${m.title} · ${m.gen} · ${new Date(m.at).toLocaleString('tr-TR', { dateStyle: 'short', timeStyle: 'short' })}${m.resolved ? ' · ✓ tekrarında doğru' : ''}`),
    h('div', { class: 'q' }, qSummary(m.q)),
    h('div', { class: 'ans' }, h('span', { class: 'muted' }, 'Senin:'), h('span', { class: 'u' }, m.user), h('span', { class: 'muted' }, 'Doğru:'), h('span', { class: 'c' }, m.correct))))));
}

function reviewView() {
  setNav('mistakes');
  const queue = store.mistakes().filter((m) => !m.resolved).slice().reverse();
  app.innerHTML = '';
  if (!queue.length) { location.hash = '#/mistakes'; return; }
  const score = h('span', { class: 'score' }, `0 / ${queue.length}`);
  const area = h('div');
  app.append(h('div', { class: 'practice-head' }, h('a', { href: '#/mistakes', class: 'small' }, '←'), h('span', { class: 'title' }, 'Yanlışları tekrar çöz'), score), area);
  let i = 0, right = 0;
  const show = () => {
    if (i >= queue.length) {
      area.innerHTML = '';
      area.append(h('div', { class: 'card' }, h('h2', {}, `Bitti: ${right}/${queue.length} doğru`), h('p', { class: 'muted' }, 'Doğru cevapladıkların "çözüldü" olarak işaretlendi.'),
        h('a', { class: 'primary', href: '#/mistakes' }, 'Yanlışlar listesine dön')));
      return;
    }
    const m = queue[i];
    area.innerHTML = '';
    const qroot = h('div');
    area.append(h('div', { class: 'qmeta' }, `${m.title} · ${m.gen}`), qroot);
    let rec, counted = 0;
    const count = (r) => { right += (r.ok ? 1 : 0) - counted; counted = r.ok ? 1 : 0; score.textContent = `${right} / ${queue.length}`; };
    mountQuestion(qroot, m.q, {
      onChanged(r) { count(r); store.amend(rec, counted); store.resolveMistake(m.id, r.ok); },
      onAnswered(r) {
        i += 1; count(r);
        if (r.ok) store.resolveMistake(m.id);
        rec = store.record(m.topicId, m.genId, counted, null);
        area.append(h('button', { class: 'primary big next', type: 'button', onclick: show }, i < queue.length ? 'Sonraki →' : 'Sonucu gör'));
      },
    });
  };
  show();
}

// ---------------------------------------------------------------- stats
function statsView() {
  setNav('stats');
  app.innerHTML = '';
  app.append(h('h1', {}, 'İlerleme'));
  for (const u of [EXAM_UNIT, ...Object.keys(UNITS)]) {
    const ts = TOPICS.filter((t) => t.unit === u);
    if (!ts.length) continue;
    app.append(h('h2', {}, unitTitle(u)));
    app.append(h('div', { class: 'card' }, ...ts.map((t) => {
      const { s, m, lv } = topicStatus(t);
      return h('a', { class: 'stat-row', href: `#/topic/${t.id}`, style: 'color:inherit' },
        h('div', {}, isExam(t) ? `🎯 ${t.title}` : t.title), h('div', { class: 'small muted' }, s.n ? `${s.ok}/${s.n}` : '–'),
        h('div', { class: 'bars', title: 'Son cevaplar' }, ...s.hist.slice(-10).map((r) => h('i', { class: r ? '' : 'x', style: 'height:100%' }))),
        h('span', { class: `lv ${lv.key}` }, m == null ? lv.label : `%${pct(m)}`));
    })));
  }
  const tests = TESTS.map((t) => [t, store.testStats(t.id)]).filter(([, s]) => s);
  if (tests.length) {
    app.append(h('h2', {}, 'Testler'));
    app.append(h('div', { class: 'card' }, ...tests.map(([t, s]) => h('div', { class: 'stat-row' }, h('div', {}, t.title), h('div', { class: 'small muted' }, `${s.tries}×`), h('div', { class: 'small' }, `son ${s.score}/${s.max}`), h('span', { class: 'pill' }, `en iyi ${s.best}/${s.max}`)))));
  }
  const ta = h('textarea', { placeholder: 'Başka cihazdan aldığın ilerleme kodunu buraya yapıştır…' });
  app.append(h('h2', {}, 'Cihazlar arası taşıma'),
    h('div', { class: 'card' },
      h('p', { class: 'small muted', style: 'margin-top:0' }, 'İlerleme bu tarayıcıda saklanır. Telefona/bilgisayara taşımak için kodu kopyala, diğer cihazda yapıştır.'),
      h('div', { class: 'row' },
        h('button', { class: 'secondary', onclick: async () => { const c = store.exportState(); ta.value = c; try { await navigator.clipboard.writeText(c); alert('Kod panoya kopyalandı.'); } catch { ta.select(); } } }, 'Kodu kopyala'),
        h('button', { class: 'secondary', onclick: () => { try { store.importState(ta.value); alert('İlerleme yüklendi.'); route(); } catch (e) { alert('Kod geçersiz: ' + e.message); } } }, 'Kodu yükle'),
        h('span', { class: 'spacer' }),
        h('button', { class: 'ghost', onclick: () => { if (confirm('Tüm ilerleme silinsin mi?')) { store.resetAll(); route(); } } }, 'Sıfırla')),
      ta));
}

// ---------------------------------------------------------------- corrections
async function fixesView() {
  setNav('home');
  app.innerHTML = '';
  app.append(h('a', { href: '#/', class: 'small' }, '← Konular'), h('h1', {}, 'Defterindeki hatalar'));
  const box = h('div', { class: 'card explain-box fixes' }, 'Yükleniyor…');
  app.append(box);
  try { box.innerHTML = (await (await fetch('data/corrections.json?v=10')).json()).html; } catch { box.textContent = 'Yüklenemedi.'; }
}

// ---------------------------------------------------------------- tests
function testsView() {
  setNav('tests');
  app.innerHTML = '';
  app.append(h('h1', {}, 'Testler'));
  if (!TESTS.length) { app.append(h('p', { class: 'muted' }, 'Testler hazırlanıyor…')); return; }
  app.append(h('p', { class: 'small muted' }, 'Kitabın ünite sonu TEST sayfalarına benzer, tamamen yeni sorular. Sonunda puanın gösterilir; yanlışların "Yanlışlarım"a eklenir.'));
  const group = (title, ts) => { if (ts.length) app.append(h('h2', {}, title), h('div', { class: 'grid' }, ...ts.map(testCard))); };
  const exams = TESTS.filter((t) => t.kind === 'exam');
  const full = (t) => t.id.startsWith('final-100');
  group('Final provası · hocanın açıkladığı format (100 puan)', exams.filter(full));
  group('Kısa karışık provalar · L13–24 (vize konuları da var)', exams.filter((t) => t.id.startsWith('final') && !full(t)));
  for (const u of [...NEW_UNITS, ...VIZE_UNITS]) group(UNITS[u], TESTS.filter((t) => t.unit === u && t.kind !== 'exam'));
  group('Eski vize provaları · L13–17', exams.filter((t) => !t.id.startsWith('final')));
}

function testMax(t) {
  return t.sections.reduce((a, s) => a + s.questions.reduce((b, q) => b + qPoints(q), 0), 0);
}
function qPoints(q) {
  if (q.kind === 'gaps') return q.segments.filter((s) => typeof s !== 'string').length;
  if (q.kind === 'match') return q.left.length;
  if (q.kind === 'rf') return q.items.length;
  return 1;
}

function testCard(t) {
  const s = store.testStats(t.id);
  return h('a', { class: 'card topic', href: `#/test/${encodeURIComponent(t.id)}` },
    h('div', { class: 'row' }, h('div', { class: 't' }, t.title), h('span', { class: 'spacer' }), s ? h('span', { class: 'pill' }, `en iyi ${s.best}/${s.max}`) : h('span', { class: 'pill' }, `${testMax(t)} puan`)),
    h('div', { class: 's' }, t.sections.map((x) => x.title).join(' · ')));
}

function testView(id) {
  setNav('tests');
  const t = TESTS.find((x) => x.id === id);
  if (!t) { location.hash = '#/tests'; return; }
  app.innerHTML = '';
  app.append(h('a', { href: '#/tests', class: 'small' }, '← Testler'), h('h1', {}, t.title),
    h('p', { class: 'small muted' }, 'Tüm soruları cevapla, sonra en alttaki "Testi bitir" ile puanını gör.'));
  const mounted = [];
  let n = 0;
  for (const sec of t.sections) {
    app.append(h('h2', {}, sec.title));
    for (const q of sec.questions) {
      n += 1;
      const root = h('div');
      app.append(h('div', { class: 'test-q' }, h('div', { class: 'num' }, `${n}.`), root));
      const ctl = mountQuestion(root, q, { autoCheck: false, hideCheck: true, allowEmpty: true, noAutofocus: true, onAnswered: (r) => { ctl._r = r; }, onChanged: (r) => regrade(ctl, r) });
      ctl._q = q; ctl._sec = sec.title;
      mounted.push(ctl);
    }
  }
  const result = h('div');
  const sum = (ctls) => ctls.reduce((a, { _r }) => [a[0] + _r.score, a[1] + _r.max], [0, 0]);
  let bestBefore = 0;
  const showResult = () => {
    const [score, max] = sum(mounted), ratio = score / max;
    result.innerHTML = '';
    result.append(h('div', { class: 'card', style: 'margin-top:16px' },
      h('h2', { style: 'margin-top:0' }, `Puan: ${score} / ${max} (%${pct(ratio)})`),
      h('div', {}, ...t.sections.map(({ title }) => h('div', { class: 'stat-row' }, h('div', {}, title), h('div', {}, sum(mounted.filter((c) => c._sec === title)).join('/')), h('div', {}), h('span', {})))),
      h('p', {}, ratio >= 0.85 ? '😀 Çok iyi!' : ratio >= 0.6 ? '🙂 İyi, yanlışlarına bak.' : '😐 Bu üniteyi tekrar et: konu anlatımı + pratik.'),
      h('div', { class: 'row' }, h('a', { class: 'secondary', href: '#/mistakes' }, 'Yanlışlarım'), h('button', { class: 'ghost', onclick: () => testView(id) }, 'Testi tekrar başlat'))));
    setNav('tests');
  };
  // an answer was accepted by hand after the test was graded
  const regrade = (ctl, r) => {
    ctl._r = r;
    if (ctl._rec) store.amend(ctl._rec, r.ok ? 1 : 0);
    store.amendTest(t.id, sum(mounted)[0], bestBefore);
    showResult();
  };
  const finish = h('button', { class: 'primary big', type: 'button', onclick: () => {
    finish.remove();
    mounted.forEach((c) => {
      c.check();
      const r = c._r;
      if (!r.ok) c._rec = store.record(`test:${t.unit}`, t.id, 0, { q: c._q, user: r.user, correct: r.correct, title: t.title, gen: c._sec });
    });
    bestBefore = store.recordTest(t.id, ...sum(mounted));
    showResult();
    result.scrollIntoView({ behavior: 'smooth' });
  } }, 'Testi bitir ve puanla');
  app.append(finish, result);
}

boot();
