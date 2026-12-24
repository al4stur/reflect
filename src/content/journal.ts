// Chapter 09. The development journal.
// Add new entries at the TOP of the list. Fields:
//   date:  'YYYY-MM-DD'
//   type:  one of the JournalType values below
//   title: a short sentence
//   body:  one or more paragraphs (use \n\n between paragraphs)
//   image: optional, e.g. './images/prototype-01.jpg' (put files in /public/images)
//   link:  optional { label, href }

export type JournalType = 'Research' | 'Interview' | 'Design' | 'Experiment' | 'Prototype' | 'Discovery';

export interface JournalEntry {
  date: string;
  type: JournalType;
  title: string;
  body: string;
  image?: string;
  link?: { label: string; href: string };
}

export const journal: JournalEntry[] = [
  {
    date: '2026-12-24',
    type: 'Design',
    title: 'The fitting room needs no camera.',
    body: 'RFID can’t see, so it counts. Tags are read at the door, heard inside the room and read again on the way out. Every item ends as out, left behind or missing, and only a missing tag alerts staff.\n\nThe mirror shows what you brought, takes size requests and suggests in-stock pieces. Next: talk to fitting room associates about how counting works today.',
  },
  {
    date: '2026-12-24',
    type: 'Discovery',
    title: 'Instagram closed the door in 2024.',
    body: 'Meta shut down the API personal accounts used on Dec 4, 2024. Saved posts were never available anyway.\n\nNew plan: Pinterest by permission, Instagram by data export. Next: request my own export and see what’s in it.',
  },
  {
    date: '2026-12-24',
    type: 'Design',
    title: 'Built the first prototype: this site.',
    body: 'Explain the idea before building hardware.',
  },
  {
    date: '2026-12-24',
    type: 'Research',
    title: 'Wrote the concept down.',
    body: 'Nine chapters. One big idea: your algorithm, reflected.',
  },
];
