// Edit this file to change who the site is by and how to reach you.
export const site = {
  name: 'REFLECT',
  author: 'Alastaire',
  started: 'December 2026',
  // Leave empty to hide. Example: 'mailto:you@example.com'
  contact: '',
  contactLabel: 'Write to me',
};

// The chapter list drives the side index and section ids.
// Ids must be plain ASCII words (they become #anchors).
export const chapters = [
  { n: '01', id: 'observation', title: 'An observation' },
  { n: '02', id: 'question', title: 'A question' },
  { n: '03', id: 'reflection', title: 'The reflection' },
  { n: '04', id: 'behind', title: 'Behind the reflection' },
  { n: '05', id: 'who', title: 'Who is it for?' },
  { n: '06', id: 'beyond', title: 'Beyond the bedroom' },
  { n: '07', id: 'privacy', title: 'The right to your reflection' },
  { n: '08', id: 'viability', title: 'Could this be a business?' },
  { n: '09', id: 'journal', title: 'An ongoing exploration' },
] as const;

export type ChapterId = (typeof chapters)[number]['id'];

export const chapter = (id: ChapterId) => chapters.find((c) => c.id === id)!;
