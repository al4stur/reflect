import type { GarmentShape } from '../content/types';

// Flat editorial cutouts drawn in a 100 × 140 box.
const paths: Record<GarmentShape, { body: string; detail?: string }> = {
  coat: {
    body: 'M36 12 L50 20 L64 12 L82 24 L90 74 L80 76 L76 44 L76 130 L24 130 L24 44 L20 76 L10 74 L18 24 Z',
    detail: 'M50 20 L44 46 L50 130 M50 20 L56 46',
  },
  jacket: {
    body: 'M36 16 L50 24 L64 16 L84 28 L90 80 L80 82 L76 52 L76 104 L24 104 L24 52 L20 82 L10 80 L16 28 Z',
    detail: 'M50 24 V104 M30 70 H44 M56 70 H70',
  },
  knit: {
    body: 'M34 16 L50 22 L66 16 L88 32 L84 82 L74 80 L72 110 H28 L26 80 L16 82 L12 32 Z',
    detail: 'M28 102 H72 M40 18 Q50 30 60 18',
  },
  tee: {
    body: 'M34 22 L50 28 L66 22 L86 36 L78 52 L70 48 L70 106 H30 L30 48 L22 52 L14 36 Z',
    detail: 'M42 24 Q50 34 58 24',
  },
  shirt: {
    body: 'M36 16 L50 22 L64 16 L84 30 L86 84 L76 84 L72 48 L72 112 H28 L28 48 L24 84 L14 84 L16 30 Z',
    detail: 'M50 22 V112 M42 16 L50 30 L58 16',
  },
  trousers: { body: 'M30 12 H70 L76 130 H57 L50 48 L43 130 H24 Z', detail: 'M30 22 H70' },
  skirt: { body: 'M32 24 H68 L86 118 H14 Z', detail: 'M50 24 L46 118 M40 24 L30 118 M60 24 L70 118' },
  dress: { body: 'M40 10 H60 L62 34 L82 130 H18 L38 34 Z', detail: 'M40 10 L44 4 M60 10 L56 4 M38 34 H62' },
  shoes: {
    body: 'M30 58 H48 V92 L80 100 Q90 106 86 114 H26 Q22 114 24 104 Z',
    detail: 'M24 110 H86',
  },
  bag: { body: 'M24 56 H76 L82 122 H18 Z', detail: 'M36 56 Q50 18 64 56' },
};

interface Props {
  shape: GarmentShape;
  fill: string;
  stroke?: string;
  className?: string;
  title?: string;
}

export function Garment({ shape, fill, stroke = 'rgba(0,0,0,.28)', className, title }: Props) {
  const p = paths[shape];
  return (
    <svg viewBox="0 0 100 140" className={className} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      <path d={p.body} fill={fill} />
      {p.detail && <path d={p.detail} fill="none" stroke={stroke} strokeWidth="1.2" strokeLinecap="round" />}
    </svg>
  );
}
