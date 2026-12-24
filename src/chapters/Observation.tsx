import { pins } from '../content/pins';
import { PinTile } from '../components/PinTile';
import { ChapterMark } from '../components/ChapterMark';
import { Claim } from '../components/Claim';
import { Panel } from '../components/Panel';
import { Glass } from '../components/Glass';
import { Steps } from '../components/Steps';

const steps = [
  { key: 'scroll', title: <>We <mark>scroll.</mark></> },
  { key: 'save', title: <>We <mark>save.</mark></> },
  { key: 'boards', title: <>We build boards for <mark>who we want to be.</mark></> },
  {
    key: 'same',
    title: <>Then we wear <mark>the same four things.</mark></>,
    body: <><Claim kind="observation" /> Numbers are illustrative.</>,
  },
];

const cards = [
  { label: 'Screen time', text: '2 hours of outfits today.' },
  { label: 'Saved', text: '1,284 looks this year.' },
  { label: 'Boards', text: '9 boards. “Fall me.” “Paris me.” “Someday.”' },
  { label: 'Worn', text: '2 of them, so far.' },
];

export function Observation() {
  const feed = [...pins, ...pins];
  return (
    <section id="observation" className="chapter observe">
      <Steps
        steps={steps}
        intro={<ChapterMark id="observation" />}
        media={(i) => (
          <Panel tone="night" className="observe__panel">
            <div className="observe__feed" aria-hidden="true">
              {[0, 1, 2].map((c) => (
                <div key={c} className={`observe__col observe__col--${c}`}>
                  {feed.filter((_, k) => k % 3 === c).map((p, k) => (
                    <PinTile key={`${p.id}-${k}`} pin={p} showNote={c === 1 && k % 3 === 0} />
                  ))}
                </div>
              ))}
            </div>
            <Glass label={cards[i].label} id={i} className="observe__card">
              {cards[i].text}
            </Glass>
          </Panel>
        )}
      />

      <div className="statement">
        <p className="body statement__lead">Inspiration lives on a screen.<br />Getting dressed happens in a room.</p>
        <p className="headline headline--xl"><mark>Nothing connects them.</mark></p>
      </div>
    </section>
  );
}
