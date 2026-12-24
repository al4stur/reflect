import type { ReactNode } from 'react';
import { hideOnError } from '../content/images';

export type MirrorPart = 'camera' | 'light' | 'wake' | 'display' | 'compute';

// Where each part sits, as a % of the mirror's box. Used for the pointer dot.
const spots: Record<MirrorPart, { top: string; left: string }> = {
  camera: { top: '6%', left: '50%' },
  light: { top: '2.4%', left: '50%' },
  wake: { top: '46%', left: '98.4%' },
  display: { top: '80%', left: '50%' },
  compute: { top: '98.2%', left: '50%' },
};

/**
 * A layered, photographic mirror: brushed-metal frame and silvered glass that
 * reflects a real photo. No visible camera: it sits behind the glass, and a
 * single soft light in the frame glows only while it's on.
 */
export function RealMirror({
  reflection,
  active,
  awake = true,
  cameraOn = false,
  onWake,
  className = '',
  children,
}: {
  reflection?: string;
  active?: MirrorPart | null;
  awake?: boolean;
  cameraOn?: boolean;
  onWake?: () => void;
  className?: string;
  children?: ReactNode;
}) {
  const Strip = onWake ? 'button' : 'span';
  return (
    <div className={`rm ${awake ? 'is-awake' : ''} ${className}`}>
      <span className="rm__shadow" aria-hidden="true" />
      <div className="rm__frame">
        <div className="rm__glass">
          {reflection && <img className="rm__reflect" src={reflection} alt="" decoding="async" onError={hideOnError} />}
          <span className="rm__tint" aria-hidden="true" />
          <span className="rm__sheen" aria-hidden="true" />
          <span className="rm__depth" aria-hidden="true" />
          {children && <span className="rm__fade" aria-hidden="true" />}
          {children && <div className="rm__display">{children}</div>}
        </div>
        <i className={`rm__led ${cameraOn ? 'is-on' : ''}`} aria-hidden="true" />
        <Strip
          className="rm__strip"
          {...(onWake ? { onClick: onWake, 'aria-pressed': awake, type: 'button' as const } : { 'aria-hidden': true })}
        >
          {onWake && <span className="visually-hidden">{awake ? 'Put the mirror to sleep' : 'Touch the frame to wake the mirror'}</span>}
        </Strip>
      </div>
      <span className="rm__base" aria-hidden="true" />
      {active && <span className="rm__pin" style={spots[active]} aria-hidden="true" />}
    </div>
  );
}
