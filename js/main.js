import { loadTopics, UNITS } from './topics/index.js';
import { makeVocabTopics } from './vocab.js';
import { mountQuestion, h } from './render.js?v=4';
import { makeRng } from './lib/rng.js';
import * as store from './store.js';
import { loadGloss } from './gloss.js';

const app = document.getElementById('app');
let TOPICS = [];
let BYID = {};
let TESTS = [];
const rng = makeRng();

const pct = (x) => Math.round((x ?? 0) * 100);
const esc = (s) => String(s ?? '').replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const plain = (s) => { const d = document.createElement('div'); d.innerHTML = s ?? ''; return d.textContent; };

async function boot() {
  const [grammar, vocab, tests] = await Promise.all([
    loadTopics(),
    fetch('data/vocab.json').then((r) => r.json()).catch(() => []),
    fetch('data/tests.json').then((r) => r.json()).catch(() => []),
  ]);
  await loadGloss();
  TOPICS = [...grammar, ...makeVocabTopics(vocab, UNITS)];
  BYID = Object.fromEntries(TOPICS.map((t) => [t.id, t]));
  TESTS = tests;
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

function route() {
  const [, view, arg] = (location.hash || '#/').split('/');
  window.scrollTo(0, 0);
  if (view === 'topic' && BYID[arg]) return topicView(BYID[arg]);
  if (view === 'practice') return practiceView(decodeURIComponent(arg || 'mix'));
  if (view === 'mistakes') return mistakesView();
  if (view === 'review') return reviewView();
  if (view === 'stats') return statsView();
  if (view === 'tests') return testsView();
  if (view === 'test') return testView(decodeURIComponent(arg));
  if (view === 'fixes') return fixesView();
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

function topicCard(t) {
  const { s, m, lv } = topicStatus(t);
  return h('a', { class: 'card topic', href: `#/topic/${t.id}` },
    h('div', { class: 'row' }, h('div', { class: 't' }, t.title), h('span', { class: 'spacer' }), h('span', { class: `lv ${lv.key}` }, lv.label)),
    h('div', { class: 's' }, t.short),
    h('div', { class: 'meter' }, h('i', { style: `width:${pct(m)}%` })),
    h('div', { class: 'small muted', style: 'margin-top:4px' }, s.n ? `${s.n} soru · son sonuçlarda %${pct(m)}` : 'Henüz soru çözülmedi'));
}

function homeView() {
  setNav('home');
  const g = overall((t) => t.kind === 'grammar'), v = overall((t) => t.kind === 'vocab');
  const open = store.mistakes().filter((m) => !m.resolved).length;
  app.innerHTML = '';
  app.append(
    h('div', { class: 'card hero' },
      h('div', { class: 'ring', style: `--p:${pct((g + v) / 2)}` }, h('b', {}, `%${pct((g + v) / 2)}`)),
      h('div', {}, h('div', { style: 'font-weight:700' }, 'Vize hazırlığı'),
        h('div', { class: 'small muted' }, `Gramer %${pct(g)} · Kelime %${pct(v)}`),
        h('div', { class: 'small muted' }, 'Yüzde, her konudaki son cevaplarına göre hesaplanır.'))),
    h('div', { class: 'actions' },
      h('a', { class: 'primary big', href: '#/practice/mix', style: 'text-align:center' }, '▶ Karışık pratik'),
      h('a', { class: 'secondary big', href: '#/practice/mix-vocab', style: 'text-align:center' }, 'Kelime pratiği'),
      h('a', { class: 'secondary big', href: open ? '#/review' : '#/mistakes', style: 'text-align:center' }, `Yanlışlarım (${open})`),
      h('a', { class: 'secondary big', href: '#/tests', style: 'text-align:center' }, 'Ünite testleri')),
    h('a', { class: 'card', href: '#/fixes', style: 'display:block;margin-top:10px;color:inherit' }, h('b', {}, '📝 Defterindeki hatalar'), h('div', { class: 'small muted' }, 'Kitapta doldurduğun cevaplarda ve ders notlarında bulunan hatalar, doğruları ve açıklamaları.')),
  );
  for (const [u, title] of Object.entries(UNITS)) {
    const ts = TOPICS.filter((t) => t.unit === u);
    if (!ts.length) continue;
    app.append(h('div', { class: 'unit-h' }, h('h2', {}, title), h('span', { class: 'spacer' }),
      h('a', { class: 'small', href: `#/practice/unit:${u}` }, 'Üniteyi çalış ▸')));
    app.append(h('div', { class: 'grid' }, ...ts.sort((a, b) => (a.kind === b.kind ? 0 : a.kind === 'grammar' ? -1 : 1)).map(topicCard)));
  }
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
  app.append(h('div', { class: 'row' }, h('span', { class: `lv ${lv.key}` }, lv.label), h('span', { class: 'small muted' }, s.n ? `${s.n} soru, ${s.ok} doğru · son sonuçlar %${pct(m)}` : 'Henüz soru çözülmedi'), h('span', { class: 'pill' }, t.unit)));
  app.append(h('a', { class: 'primary big', href: `#/practice/${t.id}`, style: 'display:block;text-align:center;margin:14px 0' }, '▶ Pratiğe başla'));
  const det = h('details', { open: s.n < 5 ? true : null, class: 'card' }, h('summary', {}, t.kind === 'vocab' ? 'Kelimeler' : 'Konu anlatımı'));
  if (t.kind === 'vocab') {
    det.append(h('div', { class: 'small muted' }, 'Tam liste Anki destesinde. Burada kısa bir göz atma listesi:'));
    det.append(h('div', { class: 'small', html: t.words.map((w) => `<b>${esc(w.pos === 'Nomen' && w.article ? `${w.article} ${w.lemma}` : w.lemma)}</b> – ${esc(w.en)}`).join('<br>') }));
  } else det.append(explanationNode(t));
  app.append(det);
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
  let pool = TOPICS;
  if (scope === 'mix') pool = TOPICS.filter((t) => t.kind === 'grammar');
  else if (scope === 'mix-vocab') pool = TOPICS.filter((t) => t.kind === 'vocab');
  else if (scope.startsWith('unit:')) pool = TOPICS.filter((t) => t.unit === scope.slice(5));
  else pool = [BYID[scope.split(':')[0]]].filter(Boolean);
  if (pool.length === 1) return pool[0];
  // focus on weak / unseen topics
  return rng.weighted(pool, (t) => { const m = store.mastery(t.id); const n = store.topicStats(t.id).n; return 0.25 + (1 - (m ?? 0)) + (n < 5 ? 0.6 : 0); });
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
    const key = JSON.stringify([q.stem, q.segments, q.tokens, q.choices]);
    if (recent.includes(key) && i < 7) continue;
    recent.push(key); if (recent.length > 40) recent.shift();
    return { t, g, q };
  }
  return null;
}

function practiceView(scope) {
  setNav('home');
  const label = scope === 'mix' ? 'Karışık gramer pratiği' : scope === 'mix-vocab' ? 'Kelime pratiği' : scope.startsWith('unit:') ? UNITS[scope.slice(5)] : BYID[scope.split(':')[0]]?.title ?? 'Pratik';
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
    const meta = h('div', { class: 'qmeta row' }, h('span', {}, `${t.unit} · ${t.title} · ${g.label}`), h('span', { class: 'spacer' }),
      t.kind === 'grammar' ? h('a', { href: 'javascript:void 0', onclick: () => sheet(t.title, explanationNode(t)) }, 'Konu anlatımı') : null);
    const qroot = h('div');
    area.append(meta, qroot);
    mountQuestion(qroot, q, {
      onAnswered(r) {
        total += 1; right += r.ok ? 1 : 0;
        score.textContent = `${right} / ${total}`;
        store.record(t.id, g.id, r.ok ? 1 : 0, r.ok ? null : { q, user: r.user, correct: r.correct, title: t.title, gen: g.label });
        setNav('home');
        const nextBtn = h('button', { class: 'primary big next', type: 'button', onclick: show }, 'Sonraki →');
        area.append(nextBtn);
        nextBtn.focus({ preventScroll: true });
        nextBtn.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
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
  if (Object.keys(by).length) app.append(h('p', { class: 'small muted' }, 'En çok yanlış: ' + Object.entries(by).sort((a, b) => b[1] - a[1]).map(([id, n]) => `${BYID[id]?.title ?? id} (${n})`).join(' · ')));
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
    mountQuestion(qroot, m.q, {
      onAnswered(r) {
        i += 1; if (r.ok) { right += 1; store.resolveMistake(m.id); }
        store.record(m.topicId, m.genId, r.ok ? 1 : 0, null);
        score.textContent = `${right} / ${queue.length}`;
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
  for (const [u, title] of Object.entries(UNITS)) {
    const ts = TOPICS.filter((t) => t.unit === u);
    if (!ts.length) continue;
    app.append(h('h2', {}, title));
    app.append(h('div', { class: 'card' }, ...ts.map((t) => {
      const { s, m, lv } = topicStatus(t);
      return h('a', { class: 'stat-row', href: `#/topic/${t.id}`, style: 'color:inherit' },
        h('div', {}, t.title), h('div', { class: 'small muted' }, s.n ? `${s.ok}/${s.n}` : '–'),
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
  try { box.innerHTML = (await (await fetch('data/corrections.json')).json()).html; } catch { box.textContent = 'Yüklenemedi.'; }
}

// ---------------------------------------------------------------- tests
function testsView() {
  setNav('tests');
  app.innerHTML = '';
  app.append(h('h1', {}, 'Ünite testleri'));
  if (!TESTS.length) { app.append(h('p', { class: 'muted' }, 'Testler hazırlanıyor…')); return; }
  app.append(h('p', { class: 'small muted' }, 'Kitabın ünite sonu TEST sayfalarına benzer, tamamen yeni sorular. Sonunda puanın gösterilir; yanlışların "Yanlışlarım"a eklenir.'));
  const exams = TESTS.filter((t) => t.kind === 'exam');
  if (exams.length) {
    app.append(h('h2', {}, 'Vize provası'));
    app.append(h('div', { class: 'grid' }, ...exams.map(testCard)));
  }
  for (const [u, title] of Object.entries(UNITS)) {
    const ts = TESTS.filter((t) => t.unit === u && t.kind !== 'exam');
    if (!ts.length) continue;
    app.append(h('h2', {}, title), h('div', { class: 'grid' }, ...ts.map(testCard)));
  }
}

function testMax(t) {
  return t.sections.reduce((a, s) => a + s.questions.reduce((b, q) => b + qPoints(q), 0), 0);
}
function qPoints(q) {
  if (q.kind === 'gaps') return q.segments.filter((s) => typeof s !== 'string').length;
  if (q.kind === 'match') return q.left.length;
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
      const ctl = mountQuestion(root, q, { autoCheck: false, hideCheck: true, allowEmpty: true, noAutofocus: true, onAnswered: (r) => { ctl._r = r; } });
      ctl._q = q; ctl._sec = sec.title;
      mounted.push(ctl);
    }
  }
  const result = h('div');
  const finish = h('button', { class: 'primary big', type: 'button', onclick: () => {
    finish.remove();
    const perSec = {};
    let score = 0, max = 0;
    mounted.forEach((c) => {
      c.check();
      const r = c._r;
      perSec[c._sec] ??= { s: 0, m: 0 };
      perSec[c._sec].s += r.score; perSec[c._sec].m += r.max;
      score += r.score; max += r.max;
      if (!r.ok) store.record(`test:${t.unit}`, t.id, 0, { q: c._q, user: r.user, correct: r.correct, title: t.title, gen: c._sec });
    });
    store.recordTest(t.id, score, max);
    const ratio = score / max;
    result.append(h('div', { class: 'card', style: 'margin-top:16px' },
      h('h2', { style: 'margin-top:0' }, `Puan: ${score} / ${max} (%${pct(ratio)})`),
      h('div', {}, ...Object.entries(perSec).map(([k, v]) => h('div', { class: 'stat-row' }, h('div', {}, k), h('div', {}, `${v.s}/${v.m}`), h('div', {}), h('span', {})))),
      h('p', {}, ratio >= 0.85 ? '😀 Çok iyi!' : ratio >= 0.6 ? '🙂 İyi, yanlışlarına bak.' : '😐 Bu üniteyi tekrar et: konu anlatımı + pratik.'),
      h('div', { class: 'row' }, h('a', { class: 'secondary', href: '#/mistakes' }, 'Yanlışlarım'), h('button', { class: 'ghost', onclick: () => testView(id) }, 'Testi tekrar başlat'))));
    setNav('tests');
    result.scrollIntoView({ behavior: 'smooth' });
  } }, 'Testi bitir ve puanla');
  app.append(finish, result);
}

boot();
