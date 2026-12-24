import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { profiles, type Slot } from '../content/profiles';
import { suggest, teach, type Weights } from './engine';
import { Figure, type Layer } from './Figure';

/**
 * A conceptual demonstration of the mirror's interface.
 * The buttons on the frame stand in for touching the physical object.
 */
export function MirrorSimulator() {
  const [pid, setPid] = useState(profiles[0].id);
  const profile = profiles.find((p) => p.id === pid)!;
  const [weights, setWeights] = useState<Weights>(profile.descriptors);
  const [wearingId, setWearingId] = useState(profile.wardrobe[0].id);
  const [awake, setAwake] = useState(false);
  const [shutterOpen, setShutterOpen] = useState(true);
  const [experimental, setExperimental] = useState(20);
  const [seed, setSeed] = useState(0);
  const [change, setChange] = useState<string | null>(null);

  const wearing = profile.wardrobe.find((i) => i.id === wearingId) ?? profile.wardrobe[0];
  const s = useMemo(
    () => suggest(profile, weights, wearing, experimental / 100, seed),
    [profile, weights, wearing, experimental, seed],
  );

  const choose = (id: string) => {
    const p = profiles.find((x) => x.id === id)!;
    setPid(id);
    setWeights(p.descriptors);
    setWearingId(p.wardrobe[0].id);
    setSeed(0);
    setChange(null);
  };

  const respond = (dir: 1 | -1) => {
    const { next, touched } = teach(weights, [wearing, ...s.picks], dir);
    setWeights(next);
    setSeed((n) => n + 1);
    const names = touched.slice(0, 3).map((t) => `“${t}”`).join(', ');
    setChange(dir > 0 ? `Moved toward ${names}.` : `Moved away from ${names}.`);
  };

  const layers: Partial<Record<Slot, Layer>> = { [wearing.slot]: { shape: wearing.shape, color: wearing.color } };
  if (awake) s.picks.forEach((p) => (layers[p.slot] = { shape: p.shape, color: p.color, ghost: true }));

  const cameraOn = awake && shutterOpen;
  const bars = Object.entries(weights).sort((a, b) => b[1] - a[1]);

  return (
    <div className="sim" id="simulation">
      <div className="sim__head">
        <h3 className="headline">Try <mark>the mirror.</mark></h3>
        <p className="body sim__intro">Pick a profile. Tap the frame’s edge to wake it.</p>
        <div className="sim__tabs" role="tablist" aria-label="Example aesthetic profiles">
          {profiles.map((p) => (
            <button
              key={p.id}
              role="tab"
              aria-selected={p.id === pid}
              className="sim__tab"
              onClick={() => choose(p.id)}
            >
              <span className="sim__swatches" aria-hidden="true">
                {p.palette.map((c) => (
                  <i key={c} style={{ background: c }} />
                ))}
              </span>
              {p.name}
            </button>
          ))}
        </div>
      </div>

      <div className="sim__body">
        <aside className="sim__profile" aria-label="Aesthetic profile">
          <p className="sim__saves">{profile.saves}</p>
          <dl className="sim__sources">
            <div><dt>Pinterest</dt><dd>{profile.sources.pinterestBoards} boards, {profile.sources.pinterestPins} pins, authorized</dd></div>
            <div><dt>Instagram</dt><dd>{profile.sources.instagramSaves} saves, from a data export</dd></div>
            <div><dt>Told the mirror</dt><dd>“{profile.sources.told}”</dd></div>
          </dl>
          <h4 className="sim__label">Aesthetic profile</h4>
          <ul className="sim__bars">
            {bars.map(([tag, v]) => (
              <motion.li layout key={tag} className={tag === s.tag ? 'is-lit' : undefined} transition={{ duration: 0.4 }}>
                <span>{tag}</span>
                <span className="sim__bar"><motion.i animate={{ width: `${v * 100}%` }} transition={{ duration: 0.4 }} /></span>
              </motion.li>
            ))}
          </ul>
          <p className="sim__change" aria-live="polite">{change ?? 'React to a suggestion. Watch this move.'}</p>
        </aside>

        <div className="sim__mirror">
          <div className={`sim__frame ${awake ? 'is-awake' : ''}`}>
            <button
              className={`sim__shutter ${shutterOpen ? '' : 'is-closed'}`}
              onClick={() => setShutterOpen((v) => !v)}
              aria-pressed={!shutterOpen}
            >
              <span className="sim__lens" aria-hidden="true" />
              <span className="sim__cover" aria-hidden="true" />
              <span className={`sim__led ${cameraOn ? 'is-on' : ''}`} aria-hidden="true" />
              <span className="visually-hidden">{shutterOpen ? 'Close the camera shutter' : 'Open the camera shutter'}</span>
            </button>
            <button className="sim__wake" onClick={() => setAwake((v) => !v)} aria-pressed={awake}>
              <span className="visually-hidden">{awake ? 'Touch the frame to put the mirror to sleep' : 'Touch the frame to wake the mirror'}</span>
            </button>

            <div className="sim__glass">
              <Figure layers={layers} />
              <div className="sim__display" aria-live="polite">
                <AnimatePresence mode="wait">
                  {!awake ? (
                    <motion.p key="sleep" className="sim__sleep" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      Just a mirror. Touch the frame’s edge to wake it.
                    </motion.p>
                  ) : (
                    <motion.div key={`${pid}-${wearingId}-${seed}-${shutterOpen}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                      <p className="sim__seen">
                        {shutterOpen ? `I see ${wearing.name}.` : `Camera covered. You told me: ${wearing.name}.`}
                      </p>
                      <ul className="sim__picks">
                        {s.picks.map((p) => (
                          <li key={p.id}><i style={{ background: p.color }} aria-hidden="true" />{p.name}</li>
                        ))}
                      </ul>
                      <p className={`sim__reason ${s.isNew ? 'is-new' : ''}`}>{s.reason}</p>
                      <div className="sim__actions">
                        <button onClick={() => respond(1)}>More like this</button>
                        <button onClick={() => respond(-1)}>Not me</button>
                        <button onClick={() => setSeed((n) => n + 1)}>Show another</button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
          <p className="sim__hint">
            Simulation only. Invented profiles, simple scoring rule.
          </p>
        </div>

        <div className="sim__controls">
          <label className="sim__field">
            <span className="sim__label">{shutterOpen ? 'Stand in front of it wearing' : 'Tell it what you’re wearing'}</span>
            <select value={wearingId} onChange={(e) => setWearingId(e.target.value)}>
              {profile.wardrobe.map((i) => (
                <option key={i.id} value={i.id}>{i.name}</option>
              ))}
            </select>
          </label>
          <label className="sim__field">
            <span className="sim__label">How far from your usual</span>
            <input type="range" min={0} max={100} value={experimental} onChange={(e) => setExperimental(Number(e.target.value))} />
            <span className="sim__range"><span>Familiar</span><span>Experimental</span></span>
          </label>
          <dl className="sim__state">
            <div><dt>Mirror</dt><dd>{awake ? 'Awake' : 'Asleep'}</dd></div>
            <div><dt>Camera</dt><dd>{cameraOn ? 'On, light lit' : shutterOpen ? 'Off' : 'Physically covered'}</dd></div>
            <div><dt>Recognition</dt><dd>{shutterOpen ? 'By camera, on device' : 'Manual, by you'}</dd></div>
          </dl>
        </div>
      </div>
    </div>
  );
}
