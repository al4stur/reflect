import { credits } from '../content/credits';

export function Credit({ slot }: { slot: string }) {
  const c = credits[slot];
  return c ? <span className="credit">{c}</span> : null;
}
