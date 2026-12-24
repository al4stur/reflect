import type { ReactNode } from 'react';
import { basket, gains, limits, states } from '../content/retail';
import { photo } from '../content/images';
import { ChapterMark } from '../components/ChapterMark';
import { Claim } from '../components/Claim';
import { Panel } from '../components/Panel';
import { Glass } from '../components/Glass';
import { Steps } from '../components/Steps';
import { Fold } from '../components/Fold';
import { RealMirror } from '../components/RealMirror';

type Scene = {
  key: string;
  title: ReactNode;
  body: string;
  glass: ReactNode;
  card: { label: string; text: ReactNode };
};

const List = ({ mark }: { mark?: number }) => (
  <ul className="fr__list">
    {basket.map((b, i) => (
      <li key={b.name} className={mark === i ? 'is-marked' : undefined}>
        <i style={{ background: b.color }} />
        <span>{b.name}</span>
        <em>{mark === i && i === 2 ? '32 requested' : b.size}</em>
      </li>
    ))}
  </ul>
);

const scenes: Scene[] = [
  {
    key: 'door',
    title: <>Walk in. <mark>It already knows what you brought.</mark></>,
    body: 'Tags are read at the door. Nobody asks how many items.',
    glass: <><p className="fr__head">3 items with you</p><List /></>,
    card: { label: 'Staff tablet', text: <>Room 3: 3 items in. <small>Counted at the door.</small></> },
  },
  {
    key: 'blind',
    title: <>It reads the clothes, <mark>not you.</mark></>,
    body: 'No camera in here. Tags say what each piece is.',
    glass: <><p className="fr__head">What you brought</p><List /></>,
    card: { label: 'REFLECT', text: <>I can’t see you. <small>I only read the tags.</small></> },
  },
  {
    key: 'size',
    title: <>Wrong size? <mark>Ask the glass.</mark></>,
    body: 'An associate brings it. You never leave the room.',
    glass: <><p className="fr__head">Trousers in 32?</p><List mark={2} /></>,
    card: { label: 'Staff tablet', text: <>Room 3 wants Wide trousers in 32. <small>2 in stock, rack 6.</small></> },
  },
  {
    key: 'pair',
    title: <>Complete the look, <mark>from what’s in stock.</mark></>,
    body: 'Only this store, only your size, only today.',
    glass: <><p className="fr__head">Goes with your coat</p><p className="fr__pick"><i style={{ background: '#f1efe9' }} />White poplin shirt, M</p><p className="fr__sub">In stock. Want it brought in?</p></>,
    card: { label: 'REFLECT', text: <>Pairs with what you brought. <small>Matched to your saved style, if you opted in.</small></> },
  },
  {
    key: 'exit',
    title: <>Walk out. <mark>The count checks itself.</mark></>,
    body: 'Items in versus items out. No questions at the curtain.',
    glass: <><p className="fr__head">Thanks for trying</p><p className="fr__sub">1 item left here. We’ll hang it back up.</p></>,
    card: { label: 'Staff tablet', text: <>Room 3: in 3, out 2, 1 left inside. <small>All accounted for.</small></> },
  },
];

export function Beyond() {
  return (
    <section id="beyond" className="chapter beyond">
      <Steps
        steps={scenes.map((s) => ({ key: s.key, title: s.title, body: s.body }))}
        intro={
          <>
            <ChapterMark id="beyond" />
            <p className="note"><Claim kind="hypothetical" /> No retailers involved.</p>
          </>
        }
        media={(i) => (
          <Panel tone="stone" slot="fitting" className="fr__panel">
            <div className="fr__mirror">
              <RealMirror reflection={photo('fitting-inside')} cameraOn={false}>
                {scenes[i].glass}
              </RealMirror>
            </div>
            <Glass label={scenes[i].card.label} id={i} className="fr__card">
              {scenes[i].card.text}
            </Glass>
          </Panel>
        )}
      />

      <div className="statement fr__count">
        <h3 className="headline">It can’t see. <mark>So it counts.</mark></h3>
        <ul className="grid4 fr__states">
          {states.map((s) => (
            <li key={s.name} className={s.name === 'Missing' ? 'is-alert' : undefined}>
              <h3>{s.name}</h3>
              <p>{s.rule}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="statement fr__gains">
        <p className="headline headline--xl">More sales. Less loss. <mark>Staff who help, not count.</mark></p>
        <ul className="grid4 fr__gainlist">
          {gains.map((g) => (
            <li key={g.title}><h3>{g.title}</h3><p>{g.body}</p></li>
          ))}
        </ul>
      </div>

      <div className="folds fr__folds">
        <Fold title="Where RFID falls short" hint="4 limits">
          <ul className="rows">
            {limits.map((l) => (
              <li key={l.problem}><strong>{l.problem}</strong><span>{l.answer}</span></li>
            ))}
          </ul>
        </Fold>
      </div>
    </section>
  );
}
