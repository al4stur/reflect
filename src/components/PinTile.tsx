import type { Pin } from '../content/types';
import { photo, hideOnError } from '../content/images';

/** A saved-inspiration tile: a real photo on a color ground. */
export function PinTile({ pin, showNote = true }: { pin: Pin; showNote?: boolean }) {
  const src = pin.slot ? photo(pin.slot) : undefined;
  return (
    <figure className="pin pin--photo" style={{ background: pin.bg }}>
      {src && <img src={src} alt="" loading="lazy" decoding="async" onError={hideOnError} />}
      {showNote && <figcaption className="pin__note">{pin.note}</figcaption>}
    </figure>
  );
}
