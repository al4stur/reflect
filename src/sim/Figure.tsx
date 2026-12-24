import type { GarmentShape } from '../content/types';
import type { Slot } from '../content/profiles';

export interface Layer {
  shape: GarmentShape;
  color: string;
  ghost?: boolean;
}

const P = {
  longTop: 'M64 92 Q100 80 136 92 L158 150 L150 214 L140 212 L138 152 L136 228 H64 L62 152 L60 212 L50 214 L42 150 Z',
  tee: 'M64 92 Q100 80 136 92 L154 128 L140 136 L136 228 H64 L60 136 L46 128 Z',
  trousers: 'M64 224 H136 L146 404 H108 L100 274 L92 404 H54 Z',
  skirt: 'M66 224 H134 L156 352 H44 Z',
  dress: 'M68 92 Q100 82 132 92 L136 150 L130 224 L160 384 H40 L70 224 L64 150 Z',
  coat: 'M58 88 Q100 76 142 88 L166 156 L158 300 L146 298 L144 170 L142 326 H58 L56 170 L54 298 L42 300 L34 156 Z',
  jacket: 'M58 88 Q100 76 142 88 L166 156 L158 236 L146 234 L144 170 L142 252 H58 L56 170 L54 234 L42 236 L34 156 Z',
  shoes: 'M54 404 H92 L94 420 H48 Z M108 404 H146 L152 420 H106 Z',
};

function pathFor(slot: Slot, shape: GarmentShape) {
  if (slot === 'dress') return P.dress;
  if (slot === 'top') return shape === 'tee' ? P.tee : P.longTop;
  if (slot === 'bottom') return shape === 'skirt' ? P.skirt : P.trousers;
  if (slot === 'outer') return shape === 'coat' ? P.coat : P.jacket;
  return P.shoes;
}

function Piece({ slot, layer }: { slot: Slot; layer: Layer }) {
  const d = pathFor(slot, layer.shape);
  return (
    <g className={layer.ghost ? 'fig-ghost' : undefined}>
      <path d={d} fill={layer.color} fillOpacity={layer.ghost ? 0.42 : 1} stroke={layer.ghost ? layer.color : 'none'} strokeWidth="1.6" strokeDasharray={layer.ghost ? '4 4' : undefined} />
      {slot === 'outer' && <path d={`M100 88 V${layer.shape === 'coat' ? 326 : 252}`} stroke="rgba(0,0,0,.3)" strokeWidth="1.5" />}
    </g>
  );
}

/** A faceless figure standing in the glass. It is never scored or measured. */
export function Figure({ layers }: { layers: Partial<Record<Slot, Layer>> }) {
  const base = '#7c8684';
  const hasDress = !!layers.dress;
  return (
    <svg viewBox="0 0 200 460" className="figure" aria-hidden="true">
      <g stroke="#b8c0bd" strokeLinecap="round">
        <path d="M80 224 L76 404 M120 224 L124 404" strokeWidth="14" />
        <path d="M60 100 L46 212 M140 100 L154 212" strokeWidth="11" />
      </g>
      <circle cx="100" cy="52" r="22" fill="#b8c0bd" />
      <rect x="92" y="70" width="16" height="20" fill="#b8c0bd" />
      {!hasDress && !layers.bottom && <path d={P.trousers} fill={base} opacity=".55" />}
      {!hasDress && !layers.top && <path d={P.tee} fill={base} opacity=".55" />}
      {hasDress && <Piece slot="dress" layer={layers.dress!} />}
      {!hasDress && layers.bottom && <Piece slot="bottom" layer={layers.bottom} />}
      {!hasDress && layers.top && <Piece slot="top" layer={layers.top} />}
      {layers.outer && <Piece slot="outer" layer={layers.outer} />}
      {layers.shoes ? <Piece slot="shoes" layer={layers.shoes} /> : <path d={P.shoes} fill="#5d6665" opacity=".6" />}
    </svg>
  );
}
