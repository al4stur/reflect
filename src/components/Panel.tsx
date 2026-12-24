import type { ReactNode } from 'react';
import { photo, hideOnError } from '../content/images';

export type Tone = 'dusk' | 'linen' | 'sage' | 'blush' | 'night' | 'stone';

/** The big rounded media frame. Shows a photo if one exists, otherwise a soft color field. */
export function Panel({ tone = 'dusk', slot, className = '', eager, onImgError, children }: { tone?: Tone; slot?: string; className?: string; eager?: boolean; onImgError?: () => void; children?: ReactNode }) {
  const src = slot ? photo(slot) : undefined;
  return (
    <div className={`panel panel--${tone} ${src ? 'panel--photo' : ''} ${className}`}>
      {src && <img className="panel__img" src={src} alt="" decoding="async" loading={eager ? "eager" : "lazy"} onError={(e) => { hideOnError(e); onImgError?.(); }} />}
      <span className="panel__grain" aria-hidden="true" />
      {children}
    </div>
  );
}
