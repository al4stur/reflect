import type { Pin } from '../content/types';
import { photo, hideOnError } from '../content/images';

const Icon = ({ d, filled }: { d: string; filled?: boolean }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="post__icon">
    <path d={d} fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
  </svg>
);
const heart = 'M12 20s-7-4.4-9.2-8.6C1.4 8.6 3 5 6.5 5c2 0 3.3 1.1 4 2.3h3C14.2 6.1 15.5 5 17.5 5 21 5 22.6 8.6 21.2 11.4 19 15.6 12 20 12 20z';
const bubble = 'M20 12a8 8 0 1 1-3.3-6.5A8 8 0 0 1 20 12zm0 0l1 6-5-1.6';
const send = 'M21 3L10 14M21 3l-7 18-4-7-7-4 18-7z';
const save = 'M6 3h12v18l-6-4.5L6 21V3z';

/** A saved post, styled like a social feed. Accounts are fictional. */
export function PinTile({ pin, showNote = true }: { pin: Pin; showNote?: boolean }) {
  const src = photo(pin.slot);
  return (
    <figure className="post">
      <header className="post__head">
        <i className="post__avatar" style={{ background: pin.bg }} aria-hidden="true" />
        <span className="post__handle">{pin.handle}</span>
      </header>
      <div className="post__img" style={{ background: pin.bg }}>
        {src && <img src={src} alt="" loading="lazy" decoding="async" onError={hideOnError} />}
      </div>
      <div className="post__bar">
        <Icon d={heart} /> <Icon d={bubble} /> <Icon d={send} />
        <span className="post__save"><Icon d={save} filled /></span>
      </div>
      {showNote && (
        <figcaption className="post__cap">
          <strong>{pin.likes} likes</strong>
          <span><b>{pin.handle}</b> {pin.caption}</span>
        </figcaption>
      )}
    </figure>
  );
}
