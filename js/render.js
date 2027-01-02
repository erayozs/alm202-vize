// Renders a question object, lets the user answer, grades it and shows feedback.
// Question kinds: 'mc' | 'gaps' | 'order' | 'match' | 'rf'  (schema documented in js/topics/README.md)
import { norm, cap } from './lib/de.js';
import { makeRng } from './lib/rng.js';
import { turkishBlock } from './gloss.js?v=10';

const h = (tag, attrs = {}, ...kids) => {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (v !== false && v != null) el.setAttribute(k, v);
  }
  for (const kid of kids.flat()) if (kid != null) el.append(kid.nodeType ? kid : document.createTextNode(kid));
  return el;
};
export { h };

const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

/** Grade a gap answer against the list of accepted answers. */
const gapOk = (val, answers) => answers.some((a) => norm(a) === norm(val));

/**
 * Mount a question. opts.onAnswered({ ok, score, max, user, correct }) is called once after checking.
 * opts.onChanged(result) is called when the learner accepts a wrong answer by hand (a typo, a slip), or takes that back;
 * without it the buttons for that are not shown.
 * grade() returns items: [{ ok, given, paint(on), anchor }], one per point; anchor is where the accept button goes.
 * Returns { check() } so callers (e.g. test mode) can grade programmatically.
 */
export function mountQuestion(root, q, opts = {}) {
  root.innerHTML = '';
  const card = h('div', { class: 'qcard' });
  root.append(card);
  card.append(h('div', { class: 'instr' }, q.instruction || ''));
  if (q.hint) card.append(h('div', { class: 'hint', html: q.hint }));

  let grade; // () => result
  let isAnswered = () => true;
  let lockInputs;
  const rng = makeRng();

  if (q.kind === 'mc') {
    if (q.stem) card.append(h('div', { class: 'stem', html: q.stem.replace(/___/g, '<span class="blank">_____</span>') }));
    let chosen = null;
    const list = h('div', { class: 'choices' });
    const btns = q.choices.map((c, i) => {
      const b = h('button', { class: 'choice', type: 'button', onclick: () => { if (b.disabled) return; chosen = i; btns.forEach((x) => x.classList.toggle('sel', x === b)); if (opts.autoCheck !== false) doCheck(); } }, h('span', { class: 'letter' }, String.fromCharCode(97 + i)), h('span', { html: c }));
      list.append(b);
      return b;
    });
    card.append(list);
    isAnswered = () => chosen != null;
    grade = () => {
      const ok = chosen === q.answer;
      btns.forEach((b, i) => { b.disabled = true; if (i === q.answer) b.classList.add('right'); else if (i === chosen) b.classList.add('wrong'); });
      return { ok, score: ok ? 1 : 0, max: 1, user: chosen == null ? '—' : stripHtml(q.choices[chosen]), correct: stripHtml(q.choices[q.answer]), answered: chosen != null,
        items: [{ ok, given: chosen != null, paint: (on) => btns[chosen].classList.toggle('wrong', !on) }] };
    };
  }

  if (q.kind === 'gaps') {
    let focused = null;
    const inputs = [];
    if (q.box?.length) {
      const box = h('div', { class: 'wordbox' });
      q.box.forEach((w) => {
        const chip = h('button', { class: 'chip', type: 'button', onclick: () => {
          const target = focused ?? inputs.find((i) => !i.value) ?? inputs[0];
          if (!target || target.disabled) return;
          target.value = w; target.dispatchEvent(new Event('input'));
          const nextEmpty = inputs.find((i) => !i.value);
          (nextEmpty ?? target).focus();
        } }, w);
        box.append(chip);
      });
      card.append(box);
    }
    // One width for every gap in the question, so the box size never reveals the answer
    // (e.g. "wenn" vs "als"). Short answers all get the same minimum width.
    const gapWidth = Math.min(40, Math.max(9, ...q.segments.filter((x) => typeof x !== 'string').map((x) => x.width ?? Math.max(...x.answers.map((a) => a.length)) + 1)));
    const text = h('div', { class: 'gaptext' });
    for (const seg of q.segments) {
      if (typeof seg === 'string') { text.append(h('span', { html: esc(seg).replace(/\n/g, '<br>') })); continue; }
      const inp = h('input', { class: 'gap', type: 'text', autocapitalize: 'off', autocomplete: 'off', autocorrect: 'off', spellcheck: 'false', enterkeyhint: 'next',
        style: `width:${gapWidth}ch`, onfocus: () => { focused = inp; } });
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); const i = inputs.indexOf(inp); if (i < inputs.length - 1) inputs[i + 1].focus(); else doCheck(); }
      });
      inp._seg = seg;
      inputs.push(inp);
      if (seg.prefix) text.append(h('span', { class: 'gpre' }, seg.prefix));
      text.append(inp);
    }
    card.append(text);
    card.append(umlautBar(() => focused ?? inputs[0]));
    isAnswered = () => inputs.some((i) => i.value.trim());
    setTimeout(() => { if (!opts.noAutofocus && matchMedia('(pointer:fine)').matches) inputs[0]?.focus(); }, 30);
    grade = () => {
      let score = 0;
      const user = [], correct = [], items = [];
      inputs.forEach((inp) => {
        const ok = gapOk(inp.value, inp._seg.answers);
        score += ok ? 1 : 0;
        inp.disabled = true;
        inp.classList.add(ok ? 'right' : 'wrong');
        const fix = ok ? null : h('span', { class: 'fix' }, inp._seg.answers[0]);
        if (fix) inp.after(fix);
        items.push({ ok, given: !!inp.value.trim(), anchor: fix, paint: (on) => mark(inp, on) });
        user.push(inp.value.trim() || '—'); correct.push(inp._seg.answers[0]);
      });
      return { ok: score === inputs.length, score, max: inputs.length, user: user.join(' | '), correct: correct.join(' | '), answered: inputs.some((i) => i.value.trim()), items };
    };
  }

  if (q.kind === 'order') {
    if (q.stem) card.append(h('div', { class: 'stem', html: q.stem }));
    const line = h('div', { class: 'orderline' });
    const pool = h('div', { class: 'pool' });
    const picked = [];
    const shuffled = rng.shuffle(q.tokens.map((t, i) => ({ t, i })));
    // avoid presenting tokens already in a correct order
    if (q.accept.some((a) => a.join(' ') === shuffled.map((x) => x.t).join(' ')) && shuffled.length > 1) shuffled.push(shuffled.shift());
    const redraw = () => {
      line.innerHTML = '';
      if (q.prefix) line.append(h('span', { class: 'fixed' }, q.prefix));
      picked.forEach((p, k) => line.append(h('button', { class: 'tok in', type: 'button', onclick: () => { if (locked) return; picked.splice(k, 1); p.btn.hidden = false; redraw(); } }, displayTok(p.t, k === 0 && !q.prefix))));
      if (!picked.length && !q.prefix) line.append(h('span', { class: 'placeholder' }, 'Kelimelere dokunarak cümleyi kur…'));
      if (q.suffix) line.append(h('span', { class: 'fixed' }, q.suffix));
    };
    let locked = false;
    shuffled.forEach((x) => {
      const b = h('button', { class: 'tok', type: 'button', onclick: () => { if (locked) return; picked.push({ ...x, btn: b }); b.hidden = true; redraw(); } }, x.t);
      x.btn = b;
      pool.append(b);
    });
    redraw();
    card.append(line, pool);
    isAnswered = () => picked.length > 0;
    grade = () => {
      locked = true;
      const userSeq = picked.map((p) => p.t);
      const ok = userSeq.length === q.tokens.length && q.accept.some((a) => norm(a.join(' ')) === norm(userSeq.join(' ')));
      line.classList.add(ok ? 'right' : 'wrong');
      const full = (seq) => [q.prefix, seq.map((t, k) => displayTok(t, k === 0 && !q.prefix)).join(' '), q.suffix].filter(Boolean).join(' ');
      return { ok, score: ok ? 1 : 0, max: 1, user: full(userSeq), correct: q.answerText ?? full(q.accept[0]), answered: userSeq.length > 0,
        items: [{ ok, given: userSeq.length > 0, paint: (on) => mark(line, on) }] };
    };
  }

  if (q.kind === 'match') {
    const table = h('div', { class: 'match' });
    const sels = q.left.map((l, i) => {
      const sel = h('select', {}, h('option', { value: '' }, '—'), ...q.right.map((r, j) => h('option', { value: j }, `${String.fromCharCode(97 + j)}) ${stripHtml(r)}`)));
      table.append(h('div', { class: 'mrow' }, h('div', { class: 'mleft', html: `${i + 1}. ${l}` }), sel));
      return sel;
    });
    card.append(table);
    isAnswered = () => sels.some((s) => s.value !== '');
    grade = () => {
      let score = 0;
      const items = [];
      sels.forEach((s, i) => {
        const ok = Number(s.value) === q.pairs[i] && s.value !== '';
        score += ok ? 1 : 0; s.disabled = true; s.classList.add(ok ? 'right' : 'wrong');
        const fix = ok ? null : h('span', { class: 'fix' }, `${String.fromCharCode(97 + q.pairs[i])}) ${stripHtml(q.right[q.pairs[i]])}`);
        if (fix) s.after(fix);
        items.push({ ok, given: s.value !== '', anchor: fix, paint: (on) => mark(s, on) });
      });
      return { ok: score === sels.length, score, max: sels.length, user: sels.map((s) => s.value === '' ? '—' : String.fromCharCode(97 + Number(s.value))).join(' '), correct: q.pairs.map((p) => String.fromCharCode(97 + p)).join(' '), answered: sels.some((s) => s.value !== ''), items };
    };
  }

  if (q.kind === 'rf') {
    // reading text + statements: richtig / falsch
    const LETTER = (v) => (v == null ? '—' : v ? 'R' : 'F');
    const picked = q.items.map(() => null);
    card.append(h('div', { class: 'passage' }, h('b', {}, q.title), h('div', { html: esc(q.text).replace(/\n/g, '<br>') })));
    const rows = q.items.map((it, i) => {
      const btns = [true, false].map((v) => {
        const b = h('button', { class: 'rfb', type: 'button', 'aria-label': v ? 'richtig' : 'falsch', 'aria-pressed': 'false', onclick: () => {
          picked[i] = v;
          btns.forEach((x) => { x.classList.toggle('sel', x === b); x.setAttribute('aria-pressed', x === b); });
        } }, LETTER(v));
        return b;
      });
      const row = h('div', { class: 'rfrow' }, h('div', { class: 'rfs' }, `${i + 1}. ${it.s}`), h('div', { class: 'rfbs' }, btns));
      card.append(row);
      return { row, btns };
    });
    isAnswered = () => picked.some((v) => v != null);
    grade = () => {
      let score = 0;
      const items = [];
      rows.forEach(({ row, btns }, i) => {
        const { ok: truth, why } = q.items[i];
        const ok = picked[i] === truth;
        score += ok ? 1 : 0;
        btns.forEach((b, k) => { b.disabled = true; if ((k === 0) === truth) b.classList.add('right'); else if (picked[i] != null && !ok) b.classList.add('wrong'); });
        const note = h('span', {}), line = h('div', {}, note);
        const paint = (on) => { line.className = `rfwhy ${on ? 'ok' : 'bad'}`; note.textContent = `${on ? '✓' : '✗'} ${truth ? 'Richtig' : 'Falsch'}: ${why}`; };
        paint(ok);
        row.append(line);
        items.push({ ok, given: picked[i] != null, anchor: note, paint: (on) => { paint(on); btns[picked[i] ? 0 : 1].classList.toggle('wrong', !on); } });
      });
      return { ok: score === q.items.length, score, max: q.items.length, user: picked.map(LETTER).join(' '), correct: q.items.map((x) => LETTER(x.ok)).join(' '), answered: picked.some((v) => v != null), items };
    };
  }

  const fb = h('div', { class: 'feedback', hidden: true });
  card.append(fb);
  let done = false;
  function doCheck() {
    if (done) return null;
    if (!opts.allowEmpty && !isAnswered()) return null;
    const r = grade();
    done = true;
    fb.hidden = false;
    const paintHead = (x) => {
      fb.className = 'feedback ' + (x.ok ? 'ok' : x.score > 0 ? 'part' : 'bad');
      fb.querySelector('.fbhead').textContent = x.ok ? (r.ok ? '✓ Doğru!' : '✓ Doğru sayıldı') : x.score > 0 ? `◐ Kısmen doğru (${x.score}/${x.max})` : '✗ Yanlış';
    };
    fb.innerHTML = '<div class="fbhead"></div>' +
      (!r.ok ? `<div class="fbrow"><span>Doğrusu:</span> <b>${esc(r.correct)}</b></div>` : '') +
      (q.explain ? `<div class="explain">${q.explain}</div>` : '') + turkishBlock(q);
    paintHead(r);
    if (opts.onChanged) acceptButtons(r, fb, (x) => { paintHead(x); opts.onChanged(x); });
    opts.onAnswered?.(r);
    return r;
  }
  if (q.kind !== 'mc' || opts.autoCheck === false) {
    const btn = h('button', { class: 'primary check', type: 'button', onclick: () => { const r = doCheck(); if (r) btn.remove(); else flash(btn); } }, 'Kontrol et');
    if (!opts.hideCheck) card.insertBefore(btn, fb);
  }
  return { check: doCheck, get done() { return done; } };
}

const mark = (el, on) => { el.classList.toggle('right', on); el.classList.toggle('wrong', !on); };

/** Let the learner count a wrong answer as right (and undo it): next to each wrong item, or in the feedback if there is only one. */
function acceptButtons(r, fb, onChange) {
  const wrong = r.items.filter((x) => !x.ok && x.given), single = r.max === 1;
  for (const item of wrong) {
    let on = false;
    const btn = h('button', { class: single ? 'accept' : 'accept mini', type: 'button', onclick: () => {
      on = !on; item.on = on;
      item.paint(on); label();
      const score = r.score + wrong.filter((x) => x.on).length;
      onChange({ ...r, score, ok: score === r.max });
    } });
    const label = () => { btn.textContent = on ? '↩ geri al' : single ? 'Aslında doğruydu' : 'doğru say'; };
    label();
    if (single) fb.querySelector('.fbhead').after(btn); else item.anchor.after(btn);
  }
}

function displayTok(t, first) { return first ? cap(t) : t; }
function stripHtml(s) { const d = document.createElement('div'); d.innerHTML = s; return d.textContent; }
function flash(el) { el.classList.add('shake'); setTimeout(() => el.classList.remove('shake'), 400); }

function umlautBar(getTarget) {
  const bar = h('div', { class: 'umlauts' });
  ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'].forEach((c) => bar.append(h('button', { type: 'button', class: 'uml', onmousedown: (e) => e.preventDefault(), onclick: () => {
    const t = getTarget(); if (!t || t.disabled) return;
    const s = t.selectionStart ?? t.value.length, e = t.selectionEnd ?? s;
    t.value = t.value.slice(0, s) + c + t.value.slice(e);
    t.focus(); t.setSelectionRange(s + 1, s + 1);
  } }, c)));
  return bar;
}
