// Chapter 08. Every model here is unvalidated. Update `status` as you learn.
export const models = [
  { name: 'Home mirror', how: 'One-time purchase, priced like furniture.', mustBeTrue: 'People pay furniture prices for it.', status: 'Unvalidated' },
  { name: 'Membership', how: 'Ongoing software and new sources.', mustBeTrue: 'Still useful after month one.', status: 'Unvalidated' },
  { name: 'Fitting rooms', how: 'Mirrors plus RFID readers, sold to stores with a monthly fee.', mustBeTrue: 'Extra sales and less loss cover the cost.', status: 'Unvalidated' },
  { name: 'Licensing', how: 'The taste engine, licensed to brands.', mustBeTrue: 'It beats what platforms already have.', status: 'Furthest away' },
];

// Positioning map. x: 0 = reads your body or face, 1 = reads your taste.
// y: 0 = lives on a screen, 1 = a physical object in a room.
// These positions are my reading of the landscape, not measurements.
export const landscape = [
  { name: 'Pinterest, saved-content platforms', x: 0.86, y: 0.12 },
  { name: 'Closet apps (e.g. Whering, Acloset)', x: 0.64, y: 0.2 },
  { name: 'Virtual try-on apps', x: 0.22, y: 0.16 },
  { name: 'Retail smart mirrors (e.g. MemoMi)', x: 0.36, y: 0.82 },
  { name: 'Beauty and skin mirrors (e.g. HiMirror)', x: 0.1, y: 0.64 },
  { name: 'Fitness mirrors', x: 0.16, y: 0.9 },
  { name: 'REFLECT', x: 0.86, y: 0.86, self: true },
];

export const challenges = [
  { title: 'Bedrooms are hard to see in.', body: 'Low light, layers, odd angles.' },
  { title: 'It starts knowing nothing you own.', body: 'Week one still has to be useful.' },
  { title: 'Instagram is closed.', body: 'Onboarding must work without it.' },
  { title: 'Hardware isn’t cheap.', body: 'Glass, display and chip set a high floor.' },
  { title: 'Taste isn’t a tag list.', body: 'Learn it without pushing everyone to one trend.' },
  { title: 'Trust is the product.', body: 'A bedroom camera is a hard sell.' },
];

export const roadmap = [
  { phase: 'Listen', status: 'Now', body: 'Interviews: is the save-vs-wear gap real?' },
  { phase: 'Fake it', status: 'Next', body: 'Tablet behind two-way acrylic. Me picking outfits by hand.' },
  { phase: 'Make it see', status: 'Later', body: 'Camera and chip behind glass. One real wardrobe.' },
  { phase: 'Make it know', status: 'Later', body: 'Profiles from real Pinterest boards.' },
  { phase: 'Leave the bedroom', status: 'Someday', body: 'One boutique. One fitting room.' },
];

export const openQuestions = [
  { kind: 'assumption', text: 'People want to dress like their saves. (Maybe saving is the fun part.)' },
  { kind: 'assumption', text: 'A mirror beats a phone app.' },
  { kind: 'assumption', text: 'People will allow a bedroom camera with good privacy design.' },
  { kind: 'research', text: 'Can AI learn taste without flattening it?' },
  { kind: 'research', text: 'Who pays first: people or stores?' },
] as const;
