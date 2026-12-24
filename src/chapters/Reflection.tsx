import type { ReactNode } from 'react';
import { ChapterMark } from '../components/ChapterMark';
import { Claim } from '../components/Claim';
import { RealMirror, type MirrorPart } from '../components/RealMirror';
import { photo } from '../content/images';
import { Panel } from '../components/Panel';
import { Glass } from '../components/Glass';
import { Steps } from '../components/Steps';

const parts: { id: MirrorPart; title: ReactNode; body: string; card: string }[] = [
  { id: 'shutter', title: <>A shutter you can <mark>feel.</mark></>, body: 'Slide it shut. The lens is blocked.', card: 'Shutter closed. I can’t see.' },
  { id: 'light', title: <>A light that <mark>can’t lie.</mark></>, body: 'Camera on means light on. Hard-wired.', card: 'Camera on. Light on.' },
  { id: 'wake', title: <>Wakes only <mark>when touched.</mark></>, body: 'No microphone. No wake word.', card: 'Good morning. What are we wearing?' },
  { id: 'display', title: <>Words <mark>behind the glass.</mark></>, body: 'Low on the mirror. Never over your face.', card: 'Your oat knit, with the wide trousers.' },
  { id: 'compute', title: <>A brain <mark>in the base.</mark></>, body: 'Processed in the room. Nothing uploaded.', card: 'Done. Nothing left this room.' },
];

export function Reflection() {
  return (
    <section id="reflection" className="chapter reflection">
      <div className="statement">
        <ChapterMark id="reflection" />
        <h2 className="headline headline--xl">A mirror <mark>first.</mark></h2>
        <p className="body">Just glass, until you touch it.</p>
      </div>

      <Steps
        steps={parts.map((p) => ({ key: p.id, title: p.title, body: p.body }))}
        side="left"
        media={(i) => (
          <Panel tone="linen" slot="room" className="reflection__panel">
            <div className="reflection__object">
              <RealMirror
                reflection={photo('room')}
                active={parts[i].id}
                cameraOn={parts[i].id === 'light'}
                shutterClosed={parts[i].id === 'shutter'}
              >
                {parts[i].id === 'display' && <p className="reflection__glasstext">Oat knit + wide trousers?</p>}
              </RealMirror>
            </div>
            <Glass id={i} className="reflection__card">{parts[i].card}</Glass>
          </Panel>
        )}
      />
      <p className="note reflection__claim"><Claim kind="proposed" /> A design direction, not a spec.</p>

      <div className="statement verbs">
        <p className="headline headline--xl">
          Sees. Remembers.<br />Suggests. <mark>Learns.</mark>
        </p>
        <p className="body">What you wear. What you save. Outfits from your own closet. Every “yes” and “not me.”</p>
      </div>

      <div className="statement never">
        <h3 className="headline">It never <mark>judges.</mark></h3>
        <ul className="never__list">
          <li><s>Beauty scores</s></li>
          <li><s>“Flattering”</s></li>
          <li><s>Comparisons</s></li>
          <li><s>Trend verdicts</s></li>
        </ul>
      </div>
    </section>
  );
}
