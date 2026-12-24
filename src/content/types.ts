export type GarmentShape =
  | 'coat' | 'jacket' | 'knit' | 'tee' | 'shirt'
  | 'trousers' | 'skirt' | 'dress' | 'shoes' | 'bag';

/** How sure the site is about a statement. Shown as a small marker. */
export type ClaimKind = 'observation' | 'assumption' | 'research' | 'proposed' | 'hypothetical' | 'future';

export interface Pin {
  id: string;
  shape: GarmentShape;
  bg: string;
  fg: string;
  accent: string;
  /** The note someone might write when saving it. */
  note: string;
  /** Photo slot in src/assets/photos, e.g. 'pin-01'. Falls back to the drawing. */
  slot?: string;
}
