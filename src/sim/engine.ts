import type { Profile, Slot, WardrobeItem } from '../content/profiles';

// A deliberately simple stand-in for the real thing: score owned garments
// against weighted descriptors. Readable on purpose, so the logic can be explained.

export type Weights = Record<string, number>;

const complements: Record<Slot, Slot[]> = {
  top: ['bottom', 'outer', 'shoes'],
  bottom: ['top', 'outer', 'shoes'],
  dress: ['outer', 'shoes'],
  outer: ['top', 'bottom', 'shoes'],
  shoes: ['top', 'bottom', 'outer'],
};

function jitter(seed: number, id: string) {
  let h = seed * 2654435761;
  for (let i = 0; i < id.length; i++) h = Math.imul(h ^ id.charCodeAt(i), 16777619);
  return ((h >>> 0) % 1000) / 1000;
}

const familiarity = (item: WardrobeItem, w: Weights) =>
  item.tags.reduce((s, t) => s + (w[t] ?? 0), 0) / Math.max(item.tags.length, 1);

export interface Suggestion {
  picks: WardrobeItem[];
  reason: string;
  tag: string;
  isNew: boolean;
}

/** experimental: 0 = stay close to your taste, 1 = push away from it. */
export function suggest(profile: Profile, w: Weights, wearing: WardrobeItem, experimental: number, seed: number): Suggestion {
  const picks: WardrobeItem[] = [];
  for (const slot of complements[wearing.slot]) {
    const pool = profile.wardrobe.filter((i) => i.slot === slot && i.id !== wearing.id);
    if (!pool.length) continue;
    const scored = pool
      .map((i) => {
        const fam = familiarity(i, w);
        return { i, s: (1 - experimental) * fam + experimental * (1 - fam) + jitter(seed, i.id) * 0.22 };
      })
      .sort((a, b) => b.s - a.s);
    picks.push(scored[0].i);
  }

  const tags = [...new Set([wearing, ...picks].flatMap((i) => i.tags))];
  const byWeight = tags.sort((a, b) => (w[b] ?? 0) - (w[a] ?? 0));

  if (experimental > 0.55) {
    const tag = byWeight[byWeight.length - 1];
    return {
      picks,
      tag,
      isNew: true,
      reason: `Something new: “${tag}” barely appears in what you save. No verdict. Try it or don’t.`,
    };
  }
  const tag = byWeight[0];
  const share = Math.round((w[tag] ?? 0) * 38 + 6);
  return {
    picks,
    tag,
    isNew: false,
    reason: `Leans on “${tag}”, which runs through about ${share}% of the looks you’ve saved.`,
  };
}

/** "More like this" nudges the outfit's descriptors up; "Not me" nudges them down. */
export function teach(w: Weights, items: WardrobeItem[], direction: 1 | -1) {
  const next = { ...w };
  const touched = [...new Set(items.flatMap((i) => i.tags))];
  for (const t of touched) {
    const v = (next[t] ?? 0) + (direction > 0 ? 0.07 : -0.09);
    next[t] = Math.min(1, Math.max(0.02, Math.round(v * 100) / 100));
  }
  return { next, touched };
}
