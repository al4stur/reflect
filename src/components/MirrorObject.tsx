export type MirrorPart = 'shutter' | 'light' | 'wake' | 'display' | 'compute';

/**
 * The proposed object: a tall arched floor mirror.
 * `active` highlights one part; everything is drawn, no images.
 */
export function MirrorObject({ active, className = '' }: { active?: MirrorPart | null; className?: string }) {
  const on = (p: MirrorPart) => (active === p ? 'mo-part is-on' : active ? 'mo-part is-dim' : 'mo-part');
  return (
    <svg viewBox="0 0 300 760" className={`mirror-object ${className}`} role="img" aria-labelledby="mo-title">
      <title id="mo-title">Drawing of the proposed REFLECT mirror: a tall arched floor mirror with a camera shutter at the top, a touch strip on the frame, a display behind the lower glass and a weighted base.</title>
      <defs>
        <linearGradient id="mo-frame" x1="0" x2="1">
          <stop offset="0" stopColor="#7d8584" />
          <stop offset=".45" stopColor="#c9cecc" />
          <stop offset="1" stopColor="#6f7776" />
        </linearGradient>
        <linearGradient id="mo-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d6dcd9" />
          <stop offset=".55" stopColor="#aab4b1" />
          <stop offset="1" stopColor="#8e9a97" />
        </linearGradient>
        <linearGradient id="mo-streak" x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <clipPath id="mo-clip">
          <path d="M32 700 V150 A118 118 0 0 1 268 150 V700 Z" />
        </clipPath>
      </defs>

      <ellipse cx="150" cy="742" rx="150" ry="10" fill="currentColor" opacity=".12" />

      {/* frame and glass */}
      <path d="M20 712 V150 A130 130 0 0 1 280 150 V712 Z" fill="url(#mo-frame)" />
      <path d="M32 700 V150 A118 118 0 0 1 268 150 V700 Z" fill="url(#mo-glass)" />
      <g clipPath="url(#mo-clip)">
        <g transform="skewX(-18)"><rect className="mo-streak" x="-200" y="0" width="120" height="760" fill="url(#mo-streak)" /></g>
        <rect x="32" y="0" width="236" height="760" fill="#2f5a52" opacity=".06" />
      </g>

      {/* display behind the glass, lower third */}
      <g className={on('display')}>
        <rect x="58" y="560" width="184" height="108" fill="none" stroke="currentColor" strokeOpacity=".0" />
        <rect x="70" y="578" width="96" height="5" fill="#172022" opacity=".35" />
        <rect x="70" y="596" width="140" height="4" fill="#172022" opacity=".22" />
        <rect x="70" y="610" width="120" height="4" fill="#172022" opacity=".22" />
        <circle cx="76" cy="640" r="6" fill="#3b3b3b" opacity=".5" />
        <circle cx="94" cy="640" r="6" fill="#cdbfa8" opacity=".7" />
        <circle cx="112" cy="640" r="6" fill="#27304a" opacity=".5" />
        <rect className="mo-ring" x="58" y="562" width="184" height="104" rx="2" />
      </g>

      {/* camera module + shutter */}
      <g className={on('shutter')}>
        <rect x="124" y="38" width="52" height="18" rx="9" fill="#172022" />
        <circle cx="140" cy="47" r="4.5" fill="#3d4a4d" />
        <rect x="126" y="40" width="26" height="14" rx="7" fill="#8e9694" />
        <rect className="mo-ring" x="118" y="32" width="64" height="30" rx="15" />
      </g>
      <g className={on('light')}>
        <circle cx="166" cy="47" r="2.6" fill="#e9cfa6" />
        <circle className="mo-ring" cx="166" cy="47" r="9" />
      </g>

      {/* wake strip on the frame */}
      <g className={on('wake')}>
        <rect x="274" y="330" width="5" height="130" rx="2.5" fill="#e4e7e3" opacity=".8" />
        <rect className="mo-ring" x="266" y="322" width="21" height="146" rx="10" />
      </g>

      {/* weighted base */}
      <g className={on('compute')}>
        <rect x="10" y="712" width="280" height="16" fill="#5f6766" />
        <rect x="34" y="728" width="232" height="6" fill="#4b5352" />
        <rect x="120" y="717" width="60" height="5" fill="#2f5a52" opacity=".8" />
        <rect className="mo-ring" x="4" y="706" width="292" height="34" rx="4" />
      </g>
    </svg>
  );
}
