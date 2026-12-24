// Chapter 06: the fitting room. Hypothetical. No retailers involved.

/** The three items our example shopper carries in. */
export const basket = [
  { name: 'Wool coat', size: 'M', color: '#8a7a68' },
  { name: 'Ribbed knit', size: 'S', color: '#d8cfc0' },
  { name: 'Wide trousers', size: '30', color: '#34363b' },
];

/** How a camera-free count works: every tag ends in one of these states. */
export const states = [
  { name: 'In', rule: 'Tag read at the fitting-room door.' },
  { name: 'Out', rule: 'Read leaving the room, or at checkout.' },
  { name: 'Left behind', rule: 'Still heard inside after you go. Ready to restock.' },
  { name: 'Missing', rule: 'Went in, never came out, not heard inside. Staff get a quiet alert.' },
];

/** What the store gets. */
export const gains = [
  { title: 'More sales', body: 'Size requests and in-stock pairings, right at the glass.' },
  { title: 'Less loss', body: 'Every tag accounted for, without a single question.' },
  { title: 'Freed-up staff', body: 'Associates help shoppers instead of counting hangers.' },
];

/** Honest limits of RFID, and how the design answers each. */
export const limits = [
  { problem: 'Tags can be cut off or blocked.', answer: 'A tag that goes silent inside the room is flagged, not ignored.' },
  { problem: 'Signals bleed between rooms.', answer: 'Antennas tuned per room, cross-checked with the door reads.' },
  { problem: 'It counts tags, not garments.', answer: 'Works only where every item is already tagged.' },
  { problem: 'A false alarm accuses no one.', answer: 'Alerts go to staff only. The shopper never sees one.' },
];
