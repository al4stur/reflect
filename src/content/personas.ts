// Chapter 05. Composite sketches, not real people.
// Photos: add persona-<id>.jpg to src/assets/photos.
export interface Persona {
  id: string;
  name: string;
  says: string;
  stuck: string;
  mirror: string;
  shape: 'coat' | 'knit' | 'jacket' | 'dress';
  tone: string;
}

export const personas: Persona[] = [
  {
    id: 'collector',
    name: 'The collector',
    says: '“900 outfits saved. Worn maybe two.”',
    stuck: 'Saves look great on other people, in other closets.',
    mirror: 'Shows which saves she can recreate today.',
    shape: 'coat',
    tone: '#C9BFAE',
  },
  {
    id: 'searcher',
    name: 'The searcher',
    says: '“I don’t know my style. I just know what isn’t it.”',
    stuck: 'Trends tell him what’s popular, not what’s his.',
    mirror: 'Reveals the pattern hiding in his saves.',
    shape: 'knit',
    tone: '#7A7D6A',
  },
  {
    id: 'closet',
    name: 'The full closet',
    says: '“A full closet and nothing to wear.”',
    stuck: 'Sees pieces, not combinations.',
    mirror: 'New outfits from clothes she already owns.',
    shape: 'dress',
    tone: '#5B1F2A',
  },
  {
    id: 'experimenter',
    name: 'The experimenter',
    says: '“Don’t tell me what’s in. Show me what if.”',
    stuck: 'Every bit of style advice comes with a verdict.',
    mirror: 'An experimental mode with no judgment attached.',
    shape: 'jacket',
    tone: '#2350C8',
  },
];
