// Seeded PRNG + helpers. Every generator receives an rng from makeRng().
export function makeRng(seed = (Date.now() ^ (Math.random() * 1e9)) >>> 0) {
  let a = seed >>> 0;
  const next = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const rng = {
    seed,
    next,
    int: (lo, hi) => lo + Math.floor(next() * (hi - lo + 1)), // inclusive
    chance: (p) => next() < p,
    pick: (arr) => arr[Math.floor(next() * arr.length)],
    shuffle: (arr) => {
      const b = arr.slice();
      for (let i = b.length - 1; i > 0; i--) {
        const j = Math.floor(next() * (i + 1));
        [b[i], b[j]] = [b[j], b[i]];
      }
      return b;
    },
    sample: (arr, n) => rng.shuffle(arr).slice(0, n),
    weighted: (items, w = (x) => x.weight ?? 1) => {
      const total = items.reduce((s, x) => s + w(x), 0);
      let r = next() * total;
      for (const x of items) { r -= w(x); if (r <= 0) return x; }
      return items[items.length - 1];
    },
  };
  return rng;
}
