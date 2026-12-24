import type { ReactNode } from 'react';

/**
 * A photo composited as a reflection: flipped like a real mirror,
 * tinted like silvered glass, with a sheen and darkened edges.
 */
export function MirrorPhoto({
  src,
  className = '',
  children,
  frame = true,
}: {
  src: string;
  className?: string;
  children?: ReactNode;
  frame?: boolean;
}) {
  return (
    <div className={`mphoto ${frame ? 'mphoto--frame' : ''} ${className}`}>
      <div className="mphoto__glass">
        <img className="mphoto__img" src={src} alt="" decoding="async" />
        <span className="mphoto__tint" aria-hidden="true" />
        <span className="mphoto__sheen" aria-hidden="true" />
        <span className="mphoto__edge" aria-hidden="true" />
        {children}
      </div>
    </div>
  );
}
