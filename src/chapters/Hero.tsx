import { useState } from 'react';
import { site } from '../content/site';
import { photo } from '../content/images';
import { Panel } from '../components/Panel';
import { Glass } from '../components/Glass';
import { MirrorObject } from '../components/MirrorObject';
import { MirrorPhoto } from '../components/MirrorPhoto';
import { Reflected } from '../components/Reflected';

export function Hero() {
  const reflection = photo('hero-reflection');
  const [bgFailed, setBgFailed] = useState(false);
  const bg = bgFailed ? undefined : photo('hero-bg');
  return (
    <section id="top" className="hero">
      <Panel tone="dusk" slot={bg ? 'hero-bg' : undefined} eager onImgError={() => setBgFailed(true)} className="hero__panel">
        {!bg && (
          <div className="hero__object" aria-hidden="true">
            {reflection ? <MirrorPhoto src={reflection} /> : <MirrorObject />}
          </div>
        )}
        <Glass className="hero__card">
          Morning. You saved 12 long coats this month and own one. <small>Wear it with your wide trousers?</small>
        </Glass>
        <div className="hero__copy">
          <Reflected as="h1" className="headline headline--xl hero__title">
            Your algorithm, <mark>reflected.</mark>
          </Reflected>
          <p className="hero__lede">A mirror that learns your style from what you save.</p>
        </div>
      </Panel>
      <div className="hero__foot">
        <p className="note">An idea, not a product. A concept by {site.author}.</p>
        <a href="#observation" className="pill pill--ghost">See the idea</a>
      </div>
    </section>
  );
}
