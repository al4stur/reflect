export type GarmentShape =
  | 'coat' | 'jacket' | 'knit' | 'tee' | 'shirt'
  | 'trousers' | 'skirt' | 'dress' | 'shoes' | 'bag';

/** How sure the site is about a statement. Shown as a small marker. */
export type ClaimKind = 'observation' | 'assumption' | 'research' | 'proposed' | 'hypothetical' | 'future';

/** A saved post in the moodboard. Accounts are fictional. */
export interface Pin {
  id: string;
  /** Photo slot (see content/images.ts). */
  slot: string;
  handle: string;
  likes: string;
  caption: string;
  /** Color shown while the photo loads. */
  bg: string;
}
