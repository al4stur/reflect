import { useState } from 'react';
import { possibilities } from '../content/retail';
import { ChapterMark } from '../components/ChapterMark';
import { Claim } from '../components/Claim';
import { Panel } from '../components/Panel';

export function Beyond() {
  const [shared, setShared] = useState(false);
  return (
    <section id="beyond" className="chapter beyond">
      <div className="scene">
        <div className="scene__text">
          <ChapterMark id="beyond" />
          <h2 className="headline">Your taste, <mark>in any store.</mark></h2>
          <p className="body">Opt in at the door. Your style travels. Your photos don’t.</p>
          <p className="note"><Claim kind="hypothetical" /> No brands involved.</p>
        </div>
        <Panel tone="blush" slot="store" className="scene__panel beyond__panel">
          <div className="glass beyond__card">
            <p className="glass__label">REFLECT</p>
            <div className="glass__body">
              {shared ? (
                <>Shared with this store. <small>Ends when you leave, or in 2 hours.</small></>
              ) : (
                <>Share your style with this store? <small>Profile only. Never photos.</small></>
              )}
            </div>
            <button className="switch" role="switch" aria-checked={shared} onClick={() => setShared((v) => !v)}>
              <span className="switch__track" aria-hidden="true"><span className="switch__thumb" /></span>
              {shared ? 'Sharing' : 'Share'}
            </button>
          </div>
          {shared && (
            <div className="glass beyond__card beyond__card--2">
              <p className="glass__label">In stock, your size</p>
              <div className="glass__body">Long camel coat. Rack 3.</div>
            </div>
          )}
        </Panel>
      </div>

      <ul className="grid4">
        {possibilities.map((p) => (
          <li key={p.title}>
            <h3>{p.title}</h3>
            <p>{p.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
