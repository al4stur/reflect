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
  'pin-01': { id: '1578632292335-df3abbb0d586', by: 'Max Titov', w: 560 },
  'pin-02': { id: '1506152983158-b4a74a01c721', by: 'Tamara Bellis', w: 560 },
  'pin-03': { id: '1774254379298-e8f28f8b03af', by: 'Ragnar Beaverson', w: 560 },
  'pin-04': { id: '1580651214613-f4692d6d138f', by: 'Vladimir Fedotov', w: 560 },
  'pin-05': { id: '1772757844633-0f1e20b8a199', by: 'Nicolas Ladino Silva', w: 560 },
  'pin-06': { id: '1479064555552-3ef4979f8908', by: 'NordWood Themes', w: 560 },
  'pin-07': { id: '1787009357835-426adbefab1b', by: 'Jahanzeb Ahsan', w: 560 },
  'pin-08': { id: '1550614000-4895a10e1bfd', by: 'naeim jafari', w: 560 },
  'pin-09': { id: '1542062700-9b61ccbc1696', by: 'Joshua Chun', w: 560 },
  'pin-10': { id: '1715731118312-e0a1491c13e0', by: 'Sierra Koder', w: 560 },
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
