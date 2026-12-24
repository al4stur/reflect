import type { GarmentShape } from './types';

// Invented example profiles for the mirror simulation in Chapter 04.
// None of these are real people or real accounts.

export type Slot = 'top' | 'bottom' | 'outer' | 'shoes' | 'dress';

export interface WardrobeItem {
  id: string;
  name: string;
  slot: Slot;
  shape: GarmentShape;
  color: string;
  tags: string[];
}

export interface Profile {
  id: string;
  /** The photo shown as your reflection, and which owned item you're wearing in it. */
  look: { photo: string; wearing: string };
  name: string;
  /** How this person's saves would read to a stranger. */
  saves: string;
  palette: string[];
  sources: { pinterestBoards: number; pinterestPins: number; instagramSaves: number; told: string };
  /** Weighted descriptors, 0–1. The "aesthetic profile". */
  descriptors: Record<string, number>;
  wardrobe: WardrobeItem[];
}

export const profiles: Profile[] = [
  {
    id: 'archive',
    look: { photo: 'look-archive', wearing: 'a10' },
    name: 'Quiet archive',
    saves: 'Scans of ’70s Milanese menswear, museum staff uniforms, long coats photographed from behind.',
    palette: ['#3A3A38', '#C9BFAE', '#EDE8DE', '#2B3448'],
    sources: { pinterestBoards: 6, pinterestPins: 412, instagramSaves: 230, told: 'Nothing too tight. I run cold.' },
    descriptors: {
      'muted neutrals': 0.9, 'tailored wool': 0.82, 'long lines': 0.7, 'heavy knit': 0.55,
      'crisp cotton': 0.5, 'loafers': 0.45, 'utility pockets': 0.15, 'color block': 0.08,
    },
    wardrobe: [
      { id: 'a1', name: 'charcoal wide trousers', slot: 'bottom', shape: 'trousers', color: '#3B3B3B', tags: ['tailored wool', 'muted neutrals', 'long lines'] },
      { id: 'a2', name: 'oat crewneck knit', slot: 'top', shape: 'knit', color: '#CDBFA8', tags: ['heavy knit', 'muted neutrals'] },
      { id: 'a3', name: 'white poplin shirt', slot: 'top', shape: 'shirt', color: '#F2F0EA', tags: ['crisp cotton', 'muted neutrals'] },
      { id: 'a4', name: 'navy overcoat', slot: 'outer', shape: 'coat', color: '#27304A', tags: ['tailored wool', 'long lines'] },
      { id: 'a5', name: 'brown loafers', slot: 'shoes', shape: 'shoes', color: '#5A3A28', tags: ['loafers', 'muted neutrals'] },
      { id: 'a6', name: 'olive chore jacket', slot: 'outer', shape: 'jacket', color: '#59604A', tags: ['utility pockets'] },
      { id: 'a7', name: 'cobalt sweater (a gift)', slot: 'top', shape: 'knit', color: '#2350C8', tags: ['color block', 'heavy knit'] },
      { id: 'a8', name: 'black straight jeans', slot: 'bottom', shape: 'trousers', color: '#232323', tags: ['muted neutrals'] },
      { id: 'a9', name: 'white sneakers', slot: 'shoes', shape: 'shoes', color: '#ECECE8', tags: ['muted neutrals'] },
      { id: 'a10', name: 'black long-sleeve shirt', slot: 'top', shape: 'shirt', color: '#1c1c1c', tags: ['muted neutrals', 'crisp cotton'] },
    ],
  },
  {
    id: 'utility',
    look: { photo: 'look-utility', wearing: 'b9' },
    name: 'Soft utility',
    saves: 'Field jackets, hiking gear worn in cities, workwear catalogs, a lot of olive.',
    palette: ['#59604A', '#D9C9A3', '#2E2E2B', '#E07A2E'],
    sources: { pinterestBoards: 3, pinterestPins: 188, instagramSaves: 540, told: 'I bike everywhere. Pockets matter.' },
    descriptors: {
      'utility pockets': 0.85, 'earth tones': 0.8, 'relaxed fit': 0.7, 'technical fabric': 0.6,
      'chunky soles': 0.55, 'color block': 0.25, 'tailored wool': 0.12, 'sheer': 0.05,
    },
    wardrobe: [
      { id: 'b1', name: 'olive cargo trousers', slot: 'bottom', shape: 'trousers', color: '#5E6449', tags: ['utility pockets', 'earth tones', 'relaxed fit'] },
      { id: 'b2', name: 'green field jacket', slot: 'outer', shape: 'jacket', color: '#55603f', tags: ['utility pockets', 'earth tones'] },
      { id: 'b3', name: 'washed black tee', slot: 'top', shape: 'tee', color: '#2E2E2B', tags: ['relaxed fit'] },
      { id: 'b4', name: 'grey shell jacket', slot: 'outer', shape: 'jacket', color: '#8A8E8C', tags: ['technical fabric', 'relaxed fit'] },
      { id: 'b5', name: 'brown trail shoes', slot: 'shoes', shape: 'shoes', color: '#6B4A33', tags: ['chunky soles', 'earth tones'] },
      { id: 'b6', name: 'orange fleece', slot: 'top', shape: 'knit', color: '#E07A2E', tags: ['color block', 'technical fabric'] },
      { id: 'b7', name: 'grey wool trousers', slot: 'bottom', shape: 'trousers', color: '#7C7C78', tags: ['tailored wool'] },
      { id: 'b8', name: 'cream thermal', slot: 'top', shape: 'knit', color: '#E8E0CE', tags: ['earth tones', 'relaxed fit'] },
      { id: 'b9', name: 'black tank top', slot: 'top', shape: 'tee', color: '#1c1c1c', tags: ['relaxed fit'] },
    ],
  },
  {
    id: 'romantic',
    look: { photo: 'look-romantic', wearing: 'c1' },
    name: 'Gallery romantic',
    saves: 'Slip dresses at openings, lace against velvet, ballet flats, rooms lit by one lamp.',
    palette: ['#E9DFD3', '#5B1F2A', '#1E1E22', '#C9C3C7'],
    sources: { pinterestBoards: 11, pinterestPins: 960, instagramSaves: 120, told: 'I want to look like I’m going somewhere.' },
    descriptors: {
      'slip silhouettes': 0.8, 'dark romance': 0.75, 'sheer': 0.7, 'delicate details': 0.65,
      'ballet flats': 0.5, 'oversized': 0.3, 'color block': 0.1, 'utility pockets': 0.05,
    },
    wardrobe: [
      { id: 'c1', name: 'white slip dress', slot: 'dress', shape: 'dress', color: '#ece6dc', tags: ['slip silhouettes', 'delicate details'] },
      { id: 'c2', name: 'cream lace blouse', slot: 'top', shape: 'shirt', color: '#EDE3D4', tags: ['sheer', 'delicate details'] },
      { id: 'c3', name: 'burgundy velvet skirt', slot: 'bottom', shape: 'skirt', color: '#5B1F2A', tags: ['dark romance', 'slip silhouettes'] },
      { id: 'c4', name: 'long black coat', slot: 'outer', shape: 'coat', color: '#232326', tags: ['dark romance'] },
      { id: 'c5', name: 'silver ballet flats', slot: 'shoes', shape: 'shoes', color: '#C9C3C7', tags: ['ballet flats', 'delicate details'] },
      { id: 'c6', name: 'grey oversized cardigan', slot: 'outer', shape: 'jacket', color: '#8E8A8C', tags: ['oversized'] },
      { id: 'c7', name: 'cargo trousers (borrowed)', slot: 'bottom', shape: 'trousers', color: '#5E6449', tags: ['utility pockets'] },
      { id: 'c8', name: 'black fitted tee', slot: 'top', shape: 'tee', color: '#1E1E22', tags: ['dark romance'] },
    ],
  },
  {
    id: 'weekend',
    look: { photo: 'look-weekend', wearing: 'd4' },
    name: 'Loud weekend',
    saves: 'Color-blocked knits, Copenhagen street style, platform sneakers, cartoonish proportions.',
    palette: ['#2350C8', '#E8452C', '#F2D64B', '#F6EFE4'],
    sources: { pinterestBoards: 4, pinterestPins: 270, instagramSaves: 815, told: 'I get bored of my own clothes fast.' },
    descriptors: {
      'color block': 0.85, 'playful': 0.75, 'graphic knits': 0.7, 'platform soles': 0.6,
      'relaxed fit': 0.5, 'tailored wool': 0.2, 'muted neutrals': 0.1, 'sheer': 0.1,
    },
    wardrobe: [
      { id: 'd1', name: 'cobalt striped knit', slot: 'top', shape: 'knit', color: '#2350C8', tags: ['graphic knits', 'color block'] },
      { id: 'd2', name: 'tomato wide pants', slot: 'bottom', shape: 'trousers', color: '#E8452C', tags: ['color block', 'relaxed fit'] },
      { id: 'd3', name: 'yellow jacket', slot: 'outer', shape: 'jacket', color: '#F2C531', tags: ['playful', 'graphic knits'] },
      { id: 'd4', name: 'white oversized shirt', slot: 'top', shape: 'tee', color: '#F6EFE4', tags: ['relaxed fit'] },
      { id: 'd5', name: 'platform sneakers', slot: 'shoes', shape: 'shoes', color: '#F0F0EA', tags: ['platform soles', 'playful'] },
      { id: 'd6', name: 'green pleated skirt', slot: 'bottom', shape: 'skirt', color: '#2F8A57', tags: ['playful', 'color block'] },
      { id: 'd7', name: 'grey wool blazer', slot: 'outer', shape: 'jacket', color: '#7F7F7B', tags: ['tailored wool', 'muted neutrals'] },
      { id: 'd8', name: 'black loafers', slot: 'shoes', shape: 'shoes', color: '#222222', tags: ['muted neutrals'] },
    ],
  },
];
