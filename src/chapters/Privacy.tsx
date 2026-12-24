import { useState } from 'react';
import { articles } from '../content/privacy';
import { ChapterMark } from '../components/ChapterMark';
import { Claim } from '../components/Claim';
import { Panel } from '../components/Panel';
import { Glass } from '../components/Glass';
import { Reflected } from '../components/Reflected';

export function Privacy() {
  const [closed, setClosed] = useState(false);
  return (
    <section id="privacy" className="chapter privacy">
      <div className="scene">
        <div className="scene__text">
          <ChapterMark id="privacy" />
          <Reflected className="headline">Your reflection <mark>belongs to you.</mark></Reflected>
          <p className="body">You’ll never see the camera. Inside the frame, a real shutter. Tap it.</p>
        </div>
        <Panel tone="night" className="scene__panel privacy__panel">
          <button className={`lens ${closed ? 'is-closed' : ''}`} onClick={() => setClosed((v) => !v)} aria-pressed={closed}>
            <svg viewBox="0 0 200 200" aria-hidden="true">
              <circle cx="100" cy="100" r="92" className="lens__ring" />
              <circle cx="100" cy="100" r="58" className="lens__glass" />
              <circle cx="100" cy="100" r="26" className="lens__pupil" />
              <circle cx="84" cy="82" r="8" className="lens__glint" />
            </svg>
            <span className="lens__cover" aria-hidden="true" />
            <span className="visually-hidden">{closed ? 'Open the shutter' : 'Close the shutter'}</span>
          </button>
          <Glass id={closed ? 'c' : 'o'} className="privacy__card">
            {closed ? <>Shutter closed. <small>I can’t see. Not won’t. Can’t.</small></> : <>Inside the frame. <small>Tap the lens to close the shutter.</small></>}
          </Glass>
        </Panel>
      </div>

      <ol className="principles">
        {articles.map((a) => (
          <li key={a.title}>
            <h3>{a.title}</h3>
            <p>{a.body}</p>
          </li>
        ))}
      </ol>
      <p className="note privacy__claim"><Claim kind="proposed" /> Principles, not shipped features.</p>
    </section>
  );
}
