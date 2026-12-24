// Photos. Two sources, local wins:
//  1. Files you drop in src/assets/photos (named by slot, e.g. hero-bg.jpg)
//  2. Free Unsplash photos below, loaded straight from Unsplash's CDN
//     (Unsplash License: free for commercial use, no permission needed).
// To swap a photo, replace its ID. Find IDs in any Unsplash image address:
// images.unsplash.com/photo-<ID>

const files = import.meta.glob('../assets/photos/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

const local: Record<string, string> = {};
for (const [path, url] of Object.entries(files)) {
  local[path.split('/').pop()!.replace(/\.[^.]+$/, '')] = url;
}

export const remote: Record<string, { id: string; by: string; w: number }> = {
  'hero-bg': { id: '1787421295573-d99b4b43cf25', by: 'sofia inductgroup', w: 2000 },
  room: { id: '1771610947362-ade3a22642f2', by: 'Clay Banks', w: 1800 },
  closet: { id: '1774301211236-dab64d553241', by: 'Ashish R. Mishra', w: 1600 },
  store: { id: '1767968037382-8eb9c564339f', by: 'Polina Kuzovkova', w: 1600 },
  'persona-collector': { id: '1652590480678-ad2baa51f76c', by: 'Adele Shafiee', w: 900 },
  'persona-searcher': { id: '1574502482076-933de46e26eb', by: 'Pedram Normohamadian', w: 900 },
  'persona-closet': { id: '1549570652-97324981a6fd', by: 'Daniel Monteiro', w: 900 },
  'persona-experimenter': { id: '1568196004494-b1ee34f3b436', by: 'sobhan joodi', w: 900 },
  'pin-01': { id: '1658627519885-382090702a88', by: 'Carter Saunders', w: 560 },
  'pin-02': { id: '1506152983158-b4a74a01c721', by: 'Tamara Bellis', w: 560 },
  'pin-03': { id: '1615160427242-eb6c040eb3f9', by: 'Simion Andreea-Marina', w: 560 },
  'pin-04': { id: '1580651214613-f4692d6d138f', by: 'Vladimir Fedotov', w: 560 },
  'pin-05': { id: '1764568912404-172039752261', by: 'Ed Parker', w: 560 },
  'pin-06': { id: '1787009357835-426adbefab1b', by: 'Jahanzeb Ahsan', w: 560 },
  'pin-07': { id: '1722261124829-577a2ba0133f', by: 'Deny Hill', w: 560 },
  'pin-08': { id: '1652590480678-ad2baa51f76c', by: 'Adele Shafiee', w: 560 },
  'pin-09': { id: '1721697989507-fed0b42bb453', by: 'TinPics_', w: 560 },
  'pin-10': { id: '1542062700-9b61ccbc1696', by: 'Joshua Chun', w: 560 },
  'pin-11': { id: '1774532738214-6dab904e4d01', by: 'Ruben Mavarez', w: 560 },
  'pin-12': { id: '1556274232-62749405f5fe', by: 'Hannah Reding', w: 560 },
  'look-archive': { id: '1612985767825-aeeb29e59607', by: 'Andrik Langfield', w: 900 },
  'look-utility': { id: '1609600078461-4f1a5d65d850', by: 'Abiodun Ageh', w: 900 },
  'look-romantic': { id: '1715731118312-e0a1491c13e0', by: 'Sierra Koder', w: 900 },
  'look-weekend': { id: '1628591433457-8772481bb8df', by: 'Mohammad reza Razmpour', w: 900 },
};

const unsplash = (id: string, w: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=70&w=${w}`;

export const photo = (slot: string): string | undefined =>
  local[slot] ?? (remote[slot] ? unsplash(remote[slot].id, remote[slot].w) : undefined);

/** Photographers credited in the footer (only for photos still loaded from Unsplash). */
export const photographers = [...new Set(Object.entries(remote).filter(([s]) => !local[s]).map(([, r]) => r.by))];

/** Hide a photo that fails to load, so the color panel behind it shows instead. */
export const hideOnError = (e: { currentTarget: HTMLImageElement }) => {
  e.currentTarget.style.display = 'none';
};
