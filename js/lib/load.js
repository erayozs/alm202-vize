/** Fetch JSON, trying up to three times (bad mobile connections); fallback if it still fails. */
export async function getJson(url, fallback) {
  for (let i = 0; i < 3; i++) {
    try { const r = await fetch(url); if (r.ok) return await r.json(); } catch { /* try again */ }
    await new Promise((res) => setTimeout(res, 300 * (i + 1)));
  }
  console.warn('could not load', url);
  return fallback;
}
