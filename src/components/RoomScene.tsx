import { photo } from '../content/images';
import { MirrorPhoto } from './MirrorPhoto';
import { Credit } from './Credit';

/** Product mockup: the mirror standing in a real room photo. Hidden until a `room` photo exists. */
export function RoomScene() {
  const room = photo('room');
  if (!room) return null;
  const reflection = photo('hero-reflection') ?? room;
  return (
    <figure className="roomscene">
      <img className="roomscene__room" src={room} alt="A bedroom corner with the REFLECT mirror standing against the wall" />
      <span className="roomscene__shadow" aria-hidden="true" />
      <MirrorPhoto src={reflection} className="roomscene__mirror">
        <div className="roomscene__ui" aria-hidden="true">
          <p>I see a long wool coat.</p>
          <p className="roomscene__try">Try it with a white shirt and wide trousers.</p>
        </div>
      </MirrorPhoto>
      <figcaption>
        Concept mockup. Not a real product photo. <Credit slot="room" />
      </figcaption>
    </figure>
  );
}
