import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { profiles } from '../content/profiles';
import { photo } from '../content/images';
import { suggest, teach, type Weights } from './engine';
import { RealMirror } from '../components/RealMirror';

/** One mirror, one reflection, answers on the glass. The frame's strip and camera are the controls. */
export function MirrorSimulator() {
  const [pid, setPid] = useState(profiles[0].id);
  const profile = profiles.find((p) => p.id === pid)!;
  const [weights, setWeights] = useState<Weights>(profile.descriptors);
  const [awake, setAwake] = useState(false);
  const [closed, setClosed] = useState(false);
  const [fresh, setFresh] = useState(false);
  const [seed, setSeed] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  const wearing = profile.wardrobe.find((i) => i.id === profile.look.wearing)!;
  const s = useMemo(() => suggest(profile, weights, wearing, fresh ? 0.85 : 0.15, seed), [profile, weights, wearing, fresh, seed]);
  const top3 = Object.entries(weights).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([t]) => t);

  const choose = (id: string) => {
    const p = profiles.find((x) => x.id === id)!;
    setPid(id); setWeights(p.descriptors); setSeed(0); setFresh(false); setToast(null);
  };
  const respond = (dir: 1 | -1) => {
    const { next } = teach(weights, [wearing, ...s.picks], dir);
    setWeights(next); setSeed((n) => n + 1);
    setToast(dir > 0 ? `More “${s.tag}” from now on.` : `Less “${s.tag}” from now on.`);
  };

  return (
    <div className="sim" id="simulation">
      <div className="sim__head">
        <h3 className="headline">Try <mark>the mirror.</mark></h3>
        <p className="body">Pick a style. Tap the glowing strip on the frame.</p>
        <div className="sim__tabs" role="tablist" aria-label="Example styles">
          {profiles.map((p) => (
            <button key={p.id} role="tab" aria-selected={p.id === pid} className="sim__tab" onClick={() => choose(p.id)}>
              {p.name}
            </button>
          ))}
        </div>
      </div>

      <div className="sim__stage">
        <RealMirror
          reflection={photo(profile.look.photo)}
          awake={awake}
          cameraOn={awake && !closed}
          shutterClosed={closed}
          onWake={() => setAwake((v) => !v)}
          onShutter={() => setClosed((v) => !v)}
          className="sim__mirror"
        >
          <AnimatePresence mode="wait">
            {awake && (
              <motion.div
                key={`${pid}-${seed}-${closed}-${fresh}`}
                className="sim__card"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                aria-live="polite"
              >
                {closed ? (
                  <p className="sim__seen">Camera covered. I can’t see.</p>
                ) : (
                  <>
                    <p className="sim__seen">I see a {wearing.name}.</p>
                    <p className="sim__try">Try: {s.picks.map((p) => p.name.replace(/ \(.*\)/, '')).join(', ')}</p>
                    <p className={`sim__why ${s.isNew ? 'is-new' : ''}`}>{s.reason}</p>
                    <div className="sim__actions">
                      <button onClick={() => respond(1)}>Love it</button>
                      <button onClick={() => respond(-1)}>Not me</button>
                      <button onClick={() => { setFresh((v) => !v); setSeed((n) => n + 1); }}>{fresh ? 'Back to me' : 'Surprise me'}</button>
                    </div>
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </RealMirror>
      </div>

      <p className="sim__foot" aria-live="polite">
        {toast ?? <>Your style: {top3.join(', ')}</>}
      </p>
      <p className="note sim__note">Simulation. Invented profiles. The strip wakes it; the top covers the camera.</p>
    </div>
  );
}
