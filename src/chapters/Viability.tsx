import type { ReactNode } from 'react';
import { challenges, landscape, models, openQuestions, roadmap } from '../content/viability';
import { privacyQuestions } from '../content/privacy';
import { ChapterMark } from '../components/ChapterMark';
import { Claim } from '../components/Claim';

function Fold({ title, hint, children, open }: { title: ReactNode; hint: string; children: ReactNode; open?: boolean }) {
  return (
    <details className="fold" open={open}>
      <summary>
        <span className="fold__title">{title}</span>
        <span className="fold__hint">{hint}</span>
        <span className="fold__icon" aria-hidden="true" />
      </summary>
      <div className="fold__body">{children}</div>
    </details>
  );
}

function Landscape() {
  return (
    <figure className="landscape">
      <div className="landscape__plot">
        <span className="landscape__axis landscape__axis--x" aria-hidden="true" />
        <span className="landscape__axis landscape__axis--y" aria-hidden="true" />
        <span className="landscape__end landscape__end--l">Reads your body</span>
        <span className="landscape__end landscape__end--r">Reads your taste</span>
        <span className="landscape__end landscape__end--b">On a screen</span>
        <span className="landscape__end landscape__end--t">In your room</span>
        <ul>
          {landscape.map((l) => (
            <li key={l.name} className={l.self ? 'is-self' : ''} style={{ left: `${l.x * 100}%`, bottom: `${l.y * 100}%` }}>
              <span className="landscape__dot" aria-hidden="true" />
              <span className="landscape__name">{l.name}</span>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="note">My read of the market, Dec 2026. Not measured.</figcaption>
    </figure>
  );
}

export function Viability() {
  return (
    <section id="viability" className="chapter viability">
      <div className="statement">
        <ChapterMark id="viability" />
        <h2 className="headline headline--xl">Could this be <mark>a business?</mark></h2>
        <p className="body">Maybe. Other smart mirrors read your body. This one reads your taste.</p>
      </div>

      <ol className="path">
        {roadmap.map((r, i) => (
          <li key={r.phase} className={r.status === 'Now' ? 'is-now' : undefined}>
            <span className="path__status">{r.status}</span>
            <h3><span className="path__n">{i}</span> {r.phase}</h3>
            <p>{r.body}</p>
          </li>
        ))}
      </ol>

      <div className="folds">
        <Fold title="How it could make money" hint="4 models">
          <ul className="rows">
            {models.map((m) => (
              <li key={m.name}>
                <strong>{m.name}</strong>
                <span>{m.how}</span>
                <span className="rows__if">Only works if: {m.mustBeTrue}</span>
              </li>
            ))}
          </ul>
        </Fold>
        <Fold title="Where it sits in the market" hint="1 map">
          <Landscape />
        </Fold>
        <Fold title="Hard problems" hint="6 risks">
          <ul className="rows">
            {challenges.map((c) => (
              <li key={c.title}><strong>{c.title}</strong><span>{c.body}</span></li>
            ))}
          </ul>
        </Fold>
        <Fold title="Still to prove" hint="8 questions">
          <ul className="rows">
            {openQuestions.map((q) => (
              <li key={q.text}><Claim kind={q.kind} /><span>{q.text}</span></li>
            ))}
            {privacyQuestions.map((q) => (
              <li key={q}><Claim kind="research" /><span>{q}</span></li>
            ))}
          </ul>
        </Fold>
      </div>
    </section>
  );
}
