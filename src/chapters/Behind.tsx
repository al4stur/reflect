import { ChapterMark } from '../components/ChapterMark';
import { Claim } from '../components/Claim';
import { Panel } from '../components/Panel';
import { Glass } from '../components/Glass';
import { Steps } from '../components/Steps';
import { MirrorSimulator } from '../sim/MirrorSimulator';

const sources = [
  { name: 'Pinterest', status: 'Works today', body: 'You approve access to your boards.', ok: true },
  { name: 'Instagram', status: 'Closed since Dec 2024', body: 'No API for personal accounts. Workaround: upload your own data export.', ok: false },
  { name: 'You', status: 'Always works', body: 'Screenshots, photos, or just tell it.', ok: true },
];

const profile = [
  ['long coats', 0.9],
  ['muted neutrals', 0.82],
  ['heavy knits', 0.64],
  ['wide trousers', 0.55],
] as const;

const steps = [
  { key: 'in', title: <>It reads what <mark>you save.</mark></>, body: 'Pinterest boards you approve. Your Instagram export. What you tell it.' },
  { key: 'mix', title: <>Not a label. <mark>A living mix.</mark></>, body: 'Colors, shapes and textures, weighted by how often they show up.' },
  { key: 'move', title: <>It moves <mark>when you do.</mark></>, body: 'Every “yes” and “not me” shifts the mix.' },
];

export function Behind() {
  return (
    <section id="behind" className="chapter behind">
      <Steps
        steps={steps}
        intro={<ChapterMark id="behind" />}
        media={(i) => (
          <Panel tone="sage" slot="closet" className="behind__panel">
            <Glass label="Your style" id={i} className="behind__card">
              {i === 0 && <>412 pins, 230 saves and one note: <small>“Nothing too tight. I run cold.”</small></>}
              {i > 0 && (
                <ul className="mix">
                  {profile.map(([t, w], k) => {
                    const v = i === 2 && k === 2 ? w + 0.2 : w;
                    return (
                      <li key={t}>
                        <span>{t}</span>
                        <span className="mix__bar"><i style={{ width: `${Math.min(v, 1) * 100}%` }} /></span>
                      </li>
                    );
                  })}
                </ul>
              )}
              {i === 2 && <small>You said yes to a chunky knit. Moved up.</small>}
            </Glass>
            <div className="behind__swatches" aria-hidden="true">
              {['#3a3a38', '#c9bfae', '#ede8de', '#2b3448'].map((c) => <i key={c} style={{ background: c }} />)}
            </div>
          </Panel>
        )}
      />

      <div className="sources">
        <h3 className="headline">Getting inspiration <mark>in.</mark></h3>
        <ul className="sources__list">
          {sources.map((s) => (
            <li key={s.name} className={s.ok ? '' : 'is-closed'}>
              <span className="sources__name">{s.name}</span>
              <span className="sources__status">{s.status}</span>
              <span className="sources__body">{s.body}</span>
            </li>
          ))}
        </ul>
        <p className="note"><Claim kind="research">Checked Dec 2026</Claim> Policies change. Re-check before building.</p>
      </div>

      <MirrorSimulator />
    </section>
  );
}
