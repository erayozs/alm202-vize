// Topic registry. Modules are loaded dynamically so a missing/broken module never breaks the app.
export const UNITS = {
  L13: 'Lektion 13 · Meine erste Deutschlehrerin',
  L14: 'Lektion 14 · Es werden fleißig Päckchen gepackt',
  L15: 'Lektion 15 · Gleich geht\'s los!',
  L16: 'Lektion 16 · Darf ich fragen, ob …?',
  L17: 'Lektion 17 · Wir wollen nach Rumänien',
  L18: 'Lektion 18 · Ich freue mich auf Sonne und Wärme',
  L19: 'Lektion 19 · Wohin gehen wir heute?',
  L20: 'Lektion 20 · Ich durfte eigentlich keine Comics lesen',
  L21: 'Lektion 21 · Ja genau, den meine ich',
  L22: 'Lektion 22 · Seit ich meinen Wagen verkauft habe, …',
  L23: 'Lektion 23 · Der Beruf, der zu mir passt',
  L24: 'Lektion 24 · Wie sah dein Alltag aus?',
};

/** Topics in the exact format of the announced exam; they belong to no Lektion. */
export const EXAM_UNIT = 'Final';
export const unitTitle = (u) => UNITS[u] ?? 'Sınav formatında çalış';

/** The final as the teacher announced it in lesson 13 (29.12.2026): "Teil 1: Grammatik" and its topics. */
export const EXAM_GRAMMAR = [
  ['Relativpronomen', ['relativsatz', 'relativsatz-dativ']],
  ['Welch-', ['welch-dies']],
  ['Präteritum', ['praeteritum', 'modal-praeteritum']],
  ['Indirekte Sätze', ['indirekte-fragen']],
  ['bis ve seitdem', ['bis-seitdem']],
  ['lassen ile cümle kurma', ['lassen']],
];
export const EXAM_TOPICS = ['final-saetze', 'final-lesen', 'final-texte', ...EXAM_GRAMMAR.flatMap(([, ids]) => ids)];

export const TOPIC_IDS = [
  'final-saetze', 'final-lesen', 'final-texte',
  'als-wenn',
  'passiv', 'werden', 'kausal',
  'dat-akk', 'dativ-verben',
  'indirekte-fragen', 'wegbeschreibung', 'adjektiv',
  'wo-wohin', 'indefinit',
  'verben-praep', 'worauf-darauf',
  'woher-wo-wohin',
  'modal-praeteritum',
  'welch-dies', 'lassen', 'n-deklination',
  'bis-seitdem',
  'relativsatz', 'relativsatz-dativ',
  'praeteritum',
];

/** Units covered before the midterm; everything after is new for the final. */
export const VIZE_UNITS = ['L13', 'L14', 'L15', 'L16', 'L17'];

export async function loadTopics() {
  const out = [];
  await Promise.all(TOPIC_IDS.map(async (id, i) => {
    try {
      // a failed import is remembered by the browser, so the retry needs a different URL
      const load = (n) => import(`./${id}.js${n ? `?retry=${n}` : ''}`);
      const mod = (await load(0).catch(() => load(1)).catch(() => load(2))).default;
      out[i] = { ...mod, kind: 'grammar' };
    } catch (e) {
      console.warn('topic failed to load', id, e);
    }
  }));
  return out.filter(Boolean);
}
