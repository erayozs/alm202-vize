// Topic registry. Modules are loaded dynamically so a missing/broken module never breaks the app.
export const UNITS = {
  L13: 'Lektion 13 · Meine erste Deutschlehrerin',
  L14: 'Lektion 14 · Es werden fleißig Päckchen gepackt',
  L15: 'Lektion 15 · Gleich geht\'s los!',
  L16: 'Lektion 16 · Darf ich fragen, ob …?',
  L17: 'Lektion 17 · Wir wollen nach Rumänien',
};

export const TOPIC_IDS = [
  'als-wenn',
  'passiv', 'werden', 'kausal',
  'dat-akk', 'dativ-verben',
  'indirekte-fragen', 'wegbeschreibung', 'adjektiv',
  'wo-wohin', 'indefinit',
];

export async function loadTopics() {
  const out = [];
  await Promise.all(TOPIC_IDS.map(async (id, i) => {
    try {
      const mod = (await import(`./${id}.js`)).default;
      out[i] = { ...mod, kind: 'grammar' };
    } catch (e) {
      console.warn('topic failed to load', id, e);
    }
  }));
  return out.filter(Boolean);
}
