// Flashcard screens: deck list, custom study builder, study session, and the card panel inside Wortschatz topics.
import { h } from './render.js?v=10';
import * as store from './store.js?v=10';
import * as cards from './cards.js?v=10';
import { headword } from './vocab.js?v=10';
import { UNITS, VIZE_UNITS } from './topics/index.js?v=10';
import { translationOf } from './gloss.js?v=10';
import { makeRng } from './lib/rng.js';
import { NEW, dayOf, intervalLabel } from './lib/fsrs.js';
import { checkAnswer, allowedGrades } from './lib/check.js';

const rng = makeRng();
const ALL_UNITS = Object.keys(UNITS);
const NEW_UNITS = ALL_UNITS.filter((u) => !VIZE_UNITS.includes(u));
const esc = (s) => String(s ?? '').replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const GRADES = { 1: 'Tekrar', 2: 'Zor', 3: 'İyi', 4: 'Kolay' };
const STATUS_TR = { new: 'Yeni', learn: 'Öğreniliyor', due: 'Tekrarı geldi', known: 'Öğrenildi', susp: 'Askıda' };
const POS_TR = { Nomen: 'isim', Verb: 'fiil', Adjektiv: 'sıfat', Adverb: 'zarf', Ausdruck: 'ifade', Konjunktion: 'bağlaç', Pronomen: 'zamir', Präposition: 'edat' };
const ROUND = 50; // cards per round of the last run-through
const newLimit = () => store.deckGet('newLimit', cards.isFast() ? 0 : 20);
const cardType = () => store.deckGet('type', 'auto');

// ---------------------------------------------------------------- one word
function headHtml(v) {
  if (v.pos === 'Nomen' && v.article) return `<span class="art-${v.article}">${v.article}</span> ${esc(v.lemma)}`;
  if (v.pos === 'Verb' && v.separable_prefix && v.lemma.startsWith(v.separable_prefix)) return `${v.reflexive ? 'sich ' : ''}${esc(v.separable_prefix)}·${esc(v.lemma.slice(v.separable_prefix.length))}`;
  return esc(headword(v));
}
function formsHtml(v) {
  if (v.pos === 'Nomen') return /^nur /.test(v.plural_pattern ?? '') ? esc(v.plural_pattern) : v.plural_form ? `→ <span class="art-die">die</span> ${esc(v.plural_form.replace(/^die /, ''))}` : '';
  return esc([v.praesens_3sg, v.praeteritum_3sg, v.perfekt_3sg].filter(Boolean).join(', '));
}
const infoText = (v) => [POS_TR[v.pos] ?? v.pos, v.rection, v.reflexive === 'sich (Dat.)' ? 'sich = Dativ' : null].filter(Boolean).join(' · ');
const exampleHtml = (c) => (c.cloze ? `${esc(c.cloze.before)}<b>${esc(c.cloze.word)}</b>${esc(c.cloze.after)}` : esc(c.v.example_de));

const wordSide = (c) => [
  h('div', { class: 'fc-head', lang: 'de', html: headHtml(c.v) }),
  formsHtml(c.v) ? h('div', { class: 'fc-forms', lang: 'de', html: formsHtml(c.v) }) : null,
  h('div', { class: 'small muted' }, infoText(c.v)),
  c.v.example_de ? h('div', { class: 'fc-ex', lang: 'de', html: exampleHtml(c) }) : null,
];
const meaningSide = (c) => [
  h('div', { class: 'fc-tr' }, c.v.tr || c.v.en),
  c.v.tr ? h('div', { class: 'small muted' }, c.v.en) : null,
  translationOf(c.v.example_de) ? h('div', { class: 'fc-extr' }, translationOf(c.v.example_de)) : null,
  c.v.note ? h('div', { class: 'small muted fc-note' }, c.v.note) : null,
];

function wordRow(c, onChange) {
  const dot = h('i', { class: 'dot' });
  const paint = () => { const s = cards.statusOf(c); dot.className = `dot ${s}`; dot.title = STATUS_TR[s]; };
  const body = h('div', { class: 'wbody' });
  const fill = () => {
    const s = store.cardState(c.key), st = cards.statusOf(c);
    body.innerHTML = '';
    body.append(...[...wordSide(c).slice(1), ...meaningSide(c).slice(1)].filter(Boolean),
      h('div', { class: 'row small', style: 'margin-top:8px' },
        h('span', { class: 'muted' }, `${STATUS_TR[st]}${s?.r ? ` · ${s.r} cevap` : ''}${st === 'known' ? ` · ${intervalLabel(s, Date.now())} sonra` : ''}`),
        h('span', { class: 'spacer' }),
        h('button', { class: 'ghost', type: 'button', onclick: () => { cards.suspend(c, st !== 'susp'); paint(); fill(); onChange?.(); } }, st === 'susp' ? 'Yeniden sor' : 'Askıya al')));
  };
  paint();
  return h('details', { class: 'wrow', ontoggle: (e) => { if (e.target.open) fill(); } },
    h('summary', {}, dot, h('b', { lang: 'de', html: headHtml(c.v) }), h('span', { class: 'muted' }, c.v.tr || c.v.en)), body);
}

// ---------------------------------------------------------------- counts
const countsNode = (n) => h('span', { class: 'counts' },
  h('span', { class: 'c-new', title: 'Yeni' }, n.new), h('span', { class: 'c-learn', title: 'Öğreniliyor' }, n.learn), h('span', { class: 'c-due', title: 'Tekrarı gelen' }, n.due));
const legend = () => h('div', { class: 'small muted legend' },
  h('span', { class: 'c-new' }, '■'), ' yeni ', h('span', { class: 'c-learn' }, '■'), ' öğreniliyor ', h('span', { class: 'c-due' }, '■'), ' tekrarı gelen ', h('span', { class: 'c-known' }, '■'), ' öğrenildi');
const share = (n) => { const all = n.total - n.susp || 1; return ['known', 'due', 'learn'].map((k) => h('i', { class: `b-${k}`, style: `width:${(n[k] / all) * 100}%` })); };
const bar = (n) => h('div', { class: 'meter seg' }, ...share(n));

export const unitCount = (unit) => cards.countCards(cards.unitCards(unit));
export const dueCount = () => cards.countCards(cards.allCards()).ready;
const coreCards = (units) => cards.allCards().filter((c) => !c.extra && units.includes(c.unit));
/** Final words still to go through before the exam; 0 outside the last 24 hours. */
export const sprintCount = () => (cards.isLastDay() ? cards.sprintLeft(coreCards(NEW_UNITS)).length : 0);

/** Card block at the top of a Wortschatz topic: counts, start button; and the word list below it. */
export function unitPanel(unit) {
  const list = cards.unitCards(unit);
  const box = h('div', { class: 'card' });
  const draw = () => {
    const n = cards.countCards(list);
    box.innerHTML = '';
    box.append(h('div', { class: 'row' }, h('b', {}, '🃏 Kelime kartları'), h('span', { class: 'spacer' }), countsNode(n)), bar(n), legend(),
      h('div', { class: 'actions' },
        h('a', { class: 'primary big', href: `#/study/unit:${unit}` }, n.ready ? `▶ Kartları çalış (${n.ready} tekrar)` : '▶ Kartları çalış'),
        h('button', { class: 'secondary big', type: 'button', onclick: () => { store.deckSet('last', { ...cards.EMPTY, units: [unit] }); location.hash = '#/cards/custom'; } }, 'Özel çalışma')));
  };
  draw();
  const words = h('details', { class: 'card' }, h('summary', {}, `Kelimeler (${list.length})`),
    h('div', { class: 'small muted' }, 'Ayrıntı için kelimeye dokun. Askıya aldığın kelime kartlarda çıkmaz.'), h('div', { class: 'words' }, ...list.map((c) => wordRow(c, draw))));
  return [box, words];
}

// ---------------------------------------------------------------- last 24 hours: every word once more
function sprintCard() {
  const progress = (units) => { const all = cards.countCards(coreCards(units)), total = all.total - all.susp, left = cards.sprintLeft(coreCards(units)).length; return { total, left, done: total - left }; };
  const main = progress(NEW_UNITS), old = progress(VIZE_UNITS);
  return h('div', { class: 'card', style: 'margin-bottom:12px' },
    h('div', { class: 'row' }, h('b', {}, '⚡ Son tekrar · L18–24'), h('span', { class: 'spacer' }), h('b', {}, `${main.done} / ${main.total}`)),
    h('div', { class: 'meter seg' }, h('i', { class: 'b-known', style: `width:${(main.done / (main.total || 1)) * 100}%` })),
    h('p', { class: 'small muted', style: 'margin:8px 0 0' }, main.left ? `${ROUND} kartlık turlar, önemli kelimeler önce. Yazmak yok: kelimeyi gör, anlamını hatırla.` : 'Final kelimelerinin hepsini tekrar ettin 🎉 Takıldıkların aşağıda “Tekrarı gelenler”e düşer.'),
    h('div', { class: 'actions' },
      main.left ? h('a', { class: 'primary big', href: '#/study/sprint' }, `▶ ${main.done ? 'Devam et' : 'Başla'} (${main.left} kelime kaldı)`) : null,
      old.left ? h('a', { class: 'secondary big', href: '#/study/sprint:vize' }, `Vize kelimeleri (${old.left} kaldı)`) : null));
}

// ---------------------------------------------------------------- deck list
function choice(options, current, onPick) {
  const box = h('div', { class: 'chips' });
  const draw = (cur) => { box.innerHTML = ''; box.append(...options.map(([k, label]) => h('button', { type: 'button', class: `pick ${k === cur ? 'on' : ''}`, 'aria-pressed': String(k === cur), onclick: () => { onPick(k); draw(k); } }, label))); };
  draw(current);
  return box;
}

export function cardsView(app) {
  const every = cards.allCards(), n = cards.countCards(every);
  const today = store.cardDay(dayOf(Date.now()));
  const saved = store.deckGet('saved', []);
  const deckRow = (href, title, list, wordsHref) => {
    const c = cards.countCards(list);
    return h('div', { class: 'deck' },
      h('a', { class: 'deck-main', href }, h('div', { class: 'row' }, h('span', { class: 't' }, title), h('span', { class: 'spacer' }), countsNode(c)), bar(c)),
      wordsHref ? h('a', { class: 'small deck-side', href: wordsHref }, 'Kelimeler') : null);
  };
  const unitDeck = (u) => deckRow(`#/study/unit:${u}`, UNITS[u].replace('Lektion ', 'L'), cards.unitCards(u), `#/topic/wort-${u}`);
  const savedRow = (s) => h('div', { class: 'deck' },
    h('a', { class: 'deck-main', href: `#/study/saved:${s.id}` }, h('div', { class: 'row' }, h('span', { class: 't' }, s.name), h('span', { class: 'spacer' }), h('span', { class: 'pill' }, `${cards.matchCards(s.cfg).length} kart`))),
    h('button', { class: 'ghost small', type: 'button', onclick: () => { store.deckSet('last', s.cfg); location.hash = '#/cards/custom'; } }, 'Düzenle'),
    h('button', { class: 'ghost small', type: 'button', onclick: () => { if (confirm(`“${s.name}” silinsin mi? Kartların ilerlemesi silinmez.`)) { store.deckSet('saved', saved.filter((x) => x.id !== s.id)); cardsView(app); } } }, 'Sil'));
  const sprint = sprintCount(), lead = sprint ? 'secondary' : 'primary', fast = cards.isFast();
  app.innerHTML = '';
  app.append(h('h1', {}, 'Kelime kartları'), ...(cards.isLastDay() ? [sprintCard()] : []),
    h('div', { class: 'card' },
      h('div', { class: 'row' }, h('b', {}, `${n.known + n.due} / ${n.total - n.susp} kelime öğrenildi`), h('span', { class: 'spacer' }), h('span', { class: 'small muted' }, today ? `Bugün ${today} cevap` : 'Bugün henüz çalışmadın')),
      bar(n), legend(),
      h('div', { class: 'actions' },
        n.ready ? h('a', { class: `${lead} big`, href: '#/study/due' }, `▶ Tekrarı gelenler (${n.ready})`) : sprint ? null : h('a', { class: 'primary big', href: '#/study/new' }, '▶ Final kelimelerini öğren (L18–24)'),
        h('a', { class: 'secondary big', href: '#/cards/custom' }, '＋ Özel çalışma oluştur'))));
  if (saved.length) app.append(h('h2', {}, 'Kayıtlı çalışmalarım'), h('div', { class: 'card decks' }, ...saved.map(savedRow)));
  app.append(
    h('h2', {}, '🎯 Finalde çıkacak · L18–24'), h('div', { class: 'card decks' }, ...NEW_UNITS.map(unitDeck)),
    h('h2', {}, 'Vize konuları · L13–17 (finalde yok)'), h('div', { class: 'card decks' }, ...VIZE_UNITS.map(unitDeck)),
    h('h2', {}, 'Ayarlar'),
    h('div', { class: 'card' },
      ...(cards.isLastDay() ? [h('div', { class: 'lbl' }, 'Tempo'),
        choice([['fast', '⚡ Hızlı (sınava kadar)'], ['normal', 'Normal']], store.deckGet('pace', 'fast'), (k) => { store.deckSet('pace', k); cardsView(app); })] : []),
      h('div', { class: 'lbl' }, 'Ünite destesinde bir oturumda kaç yeni kart gelsin?'),
      choice([[10, '10'], [20, '20'], [40, '40'], [0, 'Hepsi']], newLimit(), (k) => store.deckSet('newLimit', k)),
      h('div', { class: 'lbl' }, 'Kartlar nasıl sorulsun?'),
      choice(Object.entries(cards.TYPES), cardType(), (k) => store.deckSet('type', k)),
      h('p', { class: 'small muted' }, fast ? 'Otomatik: hızlı tempoda her kartta yalnızca anlamı hatırlarsın, yazmak yok.' : 'Otomatik: yeni kelimede anlamını hatırlarsın, oturan kelimeyi Almanca yazarsın, iyice yerleşince cümledeki boşluğu doldurursun.'),
      h('p', { class: 'small muted', style: 'margin-bottom:0' }, fast ? 'Hızlı tempo: ilk görüşte “İyi” ya da “Kolay” dediğin kelime sınava kadar biter. “Tekrar” ya da “Zor” dediğin birkaç kart sonra döner, bilince de 5 saat sonra bir kez daha gelir.' : 'Tekrar aralığını verdiğin cevap belirler. Tekrarı finalden sonraya düşen kart sınav sabahına çekilir; “Kolay” dediklerin finalden önce bir daha gelmez.')));
}

// ---------------------------------------------------------------- custom study builder
export function customView(app) {
  const cfg = { ...cards.EMPTY, ...structuredClone(store.deckGet('last', cards.EMPTY)) };
  const info = h('div', { class: 'small' }), list = h('div', { class: 'words' });
  const start = h('a', { class: 'primary big', href: '#/study/custom' }, '▶ Başlat');
  const preview = h('details', {}, h('summary', {}, 'Eşleşen kelimeleri gör'), list);
  const name = h('input', { class: 'text', type: 'text', maxlength: 60, 'aria-label': 'Çalışmanın adı' });
  const fillList = () => {
    if (!preview.open) return;
    const found = cards.matchCards(cfg);
    list.innerHTML = '';
    list.append(...found.slice(0, 150).map((c) => wordRow(c)), ...(found.length > 150 ? [h('div', { class: 'small muted' }, `… ve ${found.length - 150} kelime daha`)] : []));
  };
  preview.addEventListener('toggle', fillList);
  const update = () => {
    store.deckSet('last', cfg);
    const n = cards.matchCards(cfg).length, used = cfg.limit ? Math.min(cfg.limit, n) : n;
    info.innerHTML = n ? `<b>${n}</b> kart eşleşiyor${used < n ? `, bu oturumda <b>${used}</b> tanesi gelecek` : ''}.` : 'Bu seçime uyan kart yok. Bir filtreyi kaldır.';
    start.classList.toggle('off', !n);
    name.placeholder = cards.describe(cfg, ALL_UNITS);
    fillList();
  };
  const redraws = [];
  const multi = (title, key, options, hint) => {
    const box = h('div', { class: 'chips' });
    const draw = () => { box.innerHTML = ''; box.append(...options.map(([k, label]) => h('button', { type: 'button', class: `pick ${cfg[key].includes(k) ? 'on' : ''}`, 'aria-pressed': String(cfg[key].includes(k)),
      onclick: () => { cfg[key] = cfg[key].includes(k) ? cfg[key].filter((x) => x !== k) : [...cfg[key], k]; draw(); update(); } }, label))); };
    redraws.push(draw); draw();
    return [h('div', { class: 'lbl' }, title, hint ? h('span', { class: 'muted' }, ` ${hint}`) : null), box];
  };
  const single = (title, key, options) => [h('div', { class: 'lbl' }, title), choice(options, cfg[key], (k) => { cfg[key] = k; update(); })];
  const check = (key, label) => h('label', { class: 'tick' }, h('input', { type: 'checkbox', checked: cfg[key] ? '' : null, onchange: (e) => { cfg[key] = e.target.checked; update(); } }), h('span', {}, label));
  const quick = (label, units) => h('button', { type: 'button', class: 'ghost small', onclick: () => { cfg.units = [...units]; redraws.forEach((d) => d()); update(); } }, label);
  const opts = (table) => Object.entries(table).map(([k, x]) => [k, Array.isArray(x) ? x[0] : x]);
  const save = h('button', { class: 'secondary', type: 'button', onclick: () => {
    const label = name.value.trim() || name.placeholder;
    const old = store.deckGet('saved', []), same = old.find((x) => x.name === label);
    store.deckSet('saved', same ? old.map((x) => (x === same ? { ...x, cfg: structuredClone(cfg) } : x)) : [...old, { id: Date.now().toString(36), name: label, cfg: structuredClone(cfg) }]);
    location.hash = '#/cards';
  } }, 'Kaydet');

  app.innerHTML = '';
  app.append(h('a', { href: '#/cards', class: 'small' }, '← Kartlar'), h('h1', {}, 'Özel çalışma'),
    h('p', { class: 'small muted' }, 'İstediğin kadar seçim yap. Hiçbir şey seçmediğin grupta hepsi dahildir.'),
    h('div', { class: 'card builder' },
      ...multi('Üniteler', 'units', ALL_UNITS.map((u) => [u, u])),
      h('div', { class: 'row' }, quick('L18–24', NEW_UNITS), quick('L13–17', VIZE_UNITS), quick('Seçimi temizle', [])),
      ...multi('Hangi kartlar?', 'status', opts(cards.STATUS)),
      ...multi('Kelime türü', 'pos', opts(cards.POS)),
      ...multi('Kaynak', 'src', opts(cards.SOURCES)),
      ...single('Nasıl sorulsun?', 'type', opts(cards.TYPES)),
      ...single('Sıra', 'order', opts(cards.ORDERS)),
      ...single('En fazla kaç kart?', 'limit', cards.LIMITS.map((n) => [n, n ? String(n) : 'Hepsi'])),
      check('extra', 'Vize ünitelerinin ek kelimelerini de kat (metinlerde geçen, listede olmayanlar)'),
      check('plan', 'Cevaplarım tekrar planına işlensin (kapalıysa yalnızca alıştırma)')),
    h('div', { class: 'card builder-foot' }, info, start,
      h('div', { class: 'row save' }, name, save), preview));
  update();
}

// ---------------------------------------------------------------- study session
/** What a study link means: which cards, in which order, asked how. */
function resolve(spec) {
  const deck = (title, list, limit = newLimit()) => ({ title, list, type: cardType(), plan: true, queue: () => (limit === null ? cards.deckQueue(list, 0).filter((c) => cards.statusOf(c) !== 'new') : cards.deckQueue(list, limit)) });
  const custom = (title, cfg) => ({ title, cfg, type: cfg.type, plan: cfg.plan, queue: () => cards.customQueue(cfg, rng) });
  const core = cards.allCards().filter((c) => !c.extra);
  if (spec === 'sprint' || spec === 'sprint:vize') {
    const list = coreCards(spec === 'sprint' ? NEW_UNITS : VIZE_UNITS);
    return { title: `Son tekrar ${spec === 'sprint' ? 'L18–24' : 'L13–17'}`, list, type: 'recog', plan: true, queue: () => cards.sprintQueue(list, ROUND), left: () => cards.sprintLeft(list).length };
  }
  if (spec === 'due') return deck('Tekrarı gelenler', cards.allCards(), null);
  if (spec === 'all') return deck('Tüm üniteler', core);
  if (spec === 'new') return deck('Final kelimeleri L18–24', core.filter((c) => NEW_UNITS.includes(c.unit)));
  if (spec.startsWith('unit:') && UNITS[spec.slice(5)]) return deck(`${spec.slice(5)} kartları`, cards.unitCards(spec.slice(5)));
  const saved = spec.startsWith('saved:') && store.deckGet('saved', []).find((s) => s.id === spec.slice(6));
  if (saved) return custom(saved.name, { ...cards.EMPTY, ...saved.cfg });
  if (spec === 'custom') { const cfg = { ...cards.EMPTY, ...store.deckGet('last', {}) }; return custom(cards.describe(cfg, ALL_UNITS), cfg); }
  return null;
}

export function studyView(app, spec, back = '#/cards') {
  const job = resolve(spec);
  if (!job) { location.hash = '#/cards'; return; }
  run(app, job, job.queue(), back);
}

function run(app, job, queue, back) {
  const total = queue.length;
  let at = 0, done = new Set(), answers = 0, missed = new Map(), past = [], keys = () => false;
  const count = h('span', { class: 'score' });
  const undoBtn = h('button', { class: 'ghost small', type: 'button', onclick: () => undo() }, '↩ Geri al');
  const fill = h('i');
  const area = h('div', { class: 'study' });
  app.innerHTML = '';
  app.append(h('div', { class: 'practice-head' }, h('a', { href: back, 'aria-label': 'Oturumu bitir' }, '✕'), h('span', { class: 'title' }, job.title), count), h('div', { class: 'meter thin' }, fill), area);

  // Anki keys: Space/Enter shows the answer, 1–4 grades, Z takes the last answer back.
  const onKey = (e) => {
    if (!area.isConnected) { document.removeEventListener('keydown', onKey); return; }
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    if (e.key.toLowerCase() === 'z' ? undo() : keys(e.key)) e.preventDefault();
  };
  document.addEventListener('keydown', onKey);

  const snapshot = (c) => past.push({ c, before: store.cardState(c.key) ?? null, queue, at, done: new Set(done), answers, missed: new Map(missed), counted: false });
  function undo() {
    const p = past.pop();
    if (!p) return false;
    if (job.plan || p.suspended) store.setCard(p.c.key, p.before, dayOf(Date.now()), p.counted ? -1 : 0);
    ({ queue, at, done, answers, missed } = p);
    show();
    return true;
  }

  function grade(c, g, next) {
    snapshot(c);
    if (job.plan) { past.at(-1).counted = true; store.setCard(c.key, next[g], dayOf(Date.now()), 1); }
    answers += 1;
    if (g === 1) missed.set(c.key, c);
    // still being learned: show it again a few cards later in this session
    if (job.plan ? next[g].st !== 2 : g === 1) { queue = [...queue]; queue.splice(Math.min(queue.length, at + (g === 1 ? 6 : 12)), 0, c); } else done.add(c.key);
    at += 1;
    show();
  }

  function show() {
    const c = queue[at];
    keys = () => false;
    area.innerHTML = '';
    fill.style.width = `${total ? (done.size / total) * 100 : 0}%`;
    count.textContent = `${done.size} / ${total}`;
    if (!c) return finish();
    const now = Date.now();
    const state = store.cardState(c.key) ?? NEW;
    const next = cards.nextStates(state, now), fast = cards.isFast(now);
    const kind = cards.presentation(c, job.type);
    const face = h('div', { class: 'qcard fc' }), foot = h('div', { class: 'fc-foot' });
    const tag = h('div', { class: 'fc-tag small muted' }, h('span', {}, c.unit), state.st === 0 ? h('span', { class: 'pill today' }, 'yeni') : state.st !== 2 ? h('span', { class: 'pill' }, 'öğreniliyor') : null);

    const gradeButtons = (allowed) => {
      if (!job.plan) allowed = allowed.length === 1 ? [1] : [1, 3]; // practice only: knew it / did not
      const names = job.plan ? GRADES : { 1: 'Bilemedim', 3: 'Bildim' };
      keys = (k) => { const g = k === ' ' ? 3 : Number(k); if (!allowed.includes(g)) return k === ' '; grade(c, g, next); return true; };
      foot.append(h('div', { class: 'grades', style: `grid-template-columns:repeat(${allowed.length},1fr)` }, ...allowed.map((g) => h('button', { type: 'button', class: `grade g${g}`, onclick: () => grade(c, g, next) },
        names[g], job.plan ? h('small', {}, fast && cards.isDone(next[g]) ? 'bitti' : intervalLabel(next[g], now)) : null))));
    };
    const showBack = (...extra) => { face.innerHTML = ''; face.append(tag, ...[...extra, ...wordSide(c), h('hr'), ...meaningSide(c)].filter(Boolean)); foot.innerHTML = ''; };
    const revealButton = () => {
      const go = () => { showBack(); gradeButtons([1, 2, 3, 4]); return true; };
      keys = (k) => (k === ' ' || k === 'Enter') && go();
      foot.append(h('button', { class: 'primary big', type: 'button', onclick: go }, 'Cevabı göster'));
    };

    if (kind === 'recog') {
      face.append(tag, ...wordSide(c).filter(Boolean));
      revealButton();
    } else {
      const cloze = kind === 'cloze', noun = c.v.pos === 'Nomen';
      const tr = translationOf(c.v.example_de);
      const gapped = c.cloze ? h('div', { class: cloze ? 'fc-gap big-gap' : 'fc-gap', lang: 'de', html: `${esc(c.cloze.before)}<span class="blank">_____</span>${esc(c.cloze.after)}` }) : null;
      const cue = [h('div', { class: 'fc-tr' }, c.v.tr || c.v.en), h('div', { class: 'small muted' }, [c.v.tr ? c.v.en : null, POS_TR[c.v.pos]].filter(Boolean).join(' · '))];
      face.append(tag, h('div', { class: 'small muted' }, cloze ? 'Cümleyi tamamla' : noun ? 'Almancası ne? (artikeliyle)' : 'Almancası ne?'),
        ...(cloze ? [gapped, tr ? h('div', { class: 'fc-extr' }, tr) : null, ...cue.slice(0, 1).map((x) => { x.className = 'small'; x.prepend('Kelime: '); return x; })] : [...cue, gapped]).filter(Boolean));
      if (kind === 'reverse') revealButton();
      else typed(cards.expected(c, kind), noun);
    }

    function typed(answer, noun) {
      const inp = h('input', { class: 'text fc-input', type: 'text', lang: 'de', autocapitalize: 'off', autocomplete: 'off', autocorrect: 'off', spellcheck: 'false', enterkeyhint: 'done', 'aria-label': 'Cevabın' });
      const letters = (target) => h('div', { class: 'umlauts' }, ...['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'].map((ch) => h('button', { type: 'button', class: 'uml', onmousedown: (e) => e.preventDefault(), onclick: () => { target.setRangeText(ch, target.selectionStart, target.selectionEnd, 'end'); target.focus(); target.dispatchEvent(new Event('input')); } }, ch)));
      const right = (msg, allowed) => { showBack(msg); gradeButtons(allowed); };
      const box = (cls, ...kids) => h('div', { class: `feedback ${cls}` }, ...kids);
      const judge = () => {
        const mine = inp.value.trim();
        const r = checkAnswer(mine, answer, noun);
        const good = () => right(box('ok', h('b', {}, '✓ Doğru')), [2, 3, 4]);
        document.activeElement?.blur?.();
        if (r.result === 'correct') return right(box('ok', h('b', {}, '✓ Doğru'), r.notes.length ? ` (${r.notes.join('; ')})` : ''), allowedGrades(r));
        if (mine && kind === 'type' && cards.isSynonym(c, mine)) return right(box('ok', h('b', {}, `✓ „${mine}“ da olur. `), 'Bu kart şu kelimeyi soruyor:'), [2, 3]);
        if (r.result === 'near') {
          const what = r.lead ? `${r.typo ? 'Neredeyse' : 'Kelime doğru'}, ${/^sich /.test(answer) ? '„sich“' : 'artikel'} ${r.lead === 'missing' ? 'eksik' : 'yanlış'}: ` : 'Neredeyse! Doğru yazımı: ';
          return right(box('part', what, h('b', { lang: 'de' }, answer)), allowedGrades(r));
        }
        // wrong: write it once, then the card comes back in a few minutes
        showBack(box('bad', mine ? ['Senin cevabın: ', h('b', {}, mine), h('br')] : '', 'Doğrusu: ', h('b', { lang: 'de' }, answer)));
        const again = h('input', { class: 'text fc-input', type: 'text', lang: 'de', placeholder: 'Doğrusunu bir kez yaz', autocapitalize: 'off', autocomplete: 'off', autocorrect: 'off', spellcheck: 'false', 'aria-label': 'Doğrusunu yaz' });
        const go = h('button', { class: 'primary big', type: 'submit', disabled: '' }, 'Devam');
        const ok = () => checkAnswer(again.value, answer, noun).result === 'correct';
        again.addEventListener('input', () => { go.disabled = !ok(); });
        foot.append(h('form', { onsubmit: (e) => { e.preventDefault(); if (ok()) grade(c, 1, next); } }, again, letters(again), go),
          h('div', { class: 'row fc-links' }, h('button', { class: 'ghost small', type: 'button', onclick: () => grade(c, 1, next) }, 'Yazmadan geç'), mine ? h('button', { class: 'ghost small', type: 'button', onclick: good }, 'Aslında doğruydu') : null));
        if (matchMedia('(pointer:fine)').matches) again.focus();
        return null;
      };
      foot.append(h('form', { onsubmit: (e) => { e.preventDefault(); if (inp.value.trim()) judge(); else inp.focus(); } }, inp, letters(inp),
        h('button', { class: 'primary big', type: 'submit' }, 'Kontrol et')),
      h('div', { class: 'row fc-links' }, h('button', { class: 'ghost small', type: 'button', onclick: () => { inp.value = ''; judge(); } }, 'Bilmiyorum, göster')));
      inp.focus({ preventScroll: true });
    }

    area.append(face, foot, h('div', { class: 'row fc-links' }, past.length ? undoBtn : null, h('span', { class: 'spacer' }),
      h('button', { class: 'ghost small', type: 'button', onclick: () => {
        snapshot(c); past.at(-1).suspended = true;
        cards.suspend(c, true); done.add(c.key);
        queue = queue.filter((x, i) => i < at || x !== c);
        show();
      } }, 'Biliyorum, bir daha sorma')));
    if (foot.querySelector('input')) foot.querySelector('input').focus({ preventScroll: true });
  }

  function finish() {
    const left = job.list ? cards.countCards(job.list) : null;
    const box = h('div', { class: 'card', style: 'margin-top:14px' });
    area.append(box);
    const restart = (label, q, cls = 'primary') => h('button', { class: `${cls} big`, type: 'button', onclick: () => run(app, job, q(), back) }, label);
    const acts = h('div', { class: 'actions' });
    if (!total) {
      box.append(h('h2', { style: 'margin-top:0' }, job.list ? 'Şu an tekrar yok 🎉' : 'Bu seçime uyan kart yok'),
        h('p', { class: 'muted' }, job.list ? 'Bu destede zamanı gelen ya da yeni kart kalmadı.' : 'Filtreleri değiştirip yeniden dene.'));
    } else {
      box.append(h('h2', { style: 'margin-top:0' }, 'Oturum bitti'), h('p', { class: 'muted' }, `${done.size} kart, ${answers} cevap.`));
      if (missed.size) box.append(h('div', { class: 'lbl' }, `Takıldığın kelimeler (${missed.size})`), h('div', { class: 'words' }, ...[...missed.values()].map((c) => wordRow(c))));
    }
    const more = job.queue();
    if (job.list && more.length) acts.append(restart(job.left ? `▶ Sıradaki tur (${job.left()} kelime kaldı)` : `▶ Devam et (${more.length} kart)`, job.queue));
    else if (job.list && left.known) acts.append(restart(`Yine de tekrar et (${Math.min(left.known, 30)} kart)`, () => cards.aheadQueue(job.list, 30), 'secondary'));
    if (job.cfg && total) acts.append(restart('Aynı çalışmayı yeniden başlat', job.queue));
    if (job.cfg) acts.append(h('a', { class: 'secondary big', href: '#/cards/custom' }, 'Seçimi değiştir'));
    acts.append(h('a', { class: 'secondary big', href: '#/cards' }, 'Kartlara dön'));
    box.append(acts);
    if (past.length) area.append(h('div', { class: 'row fc-links' }, undoBtn));
  }
  show();
}
