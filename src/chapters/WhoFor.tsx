import { useLayoutEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { personas } from '../content/personas';
import { ChapterMark } from '../components/ChapterMark';
import { Claim } from '../components/Claim';
import { Panel, type Tone } from '../components/Panel';
import { useMediaQuery } from '../hooks/useMediaQuery';

const tones: Tone[] = ['linen', 'sage', 'blush', 'night'];

/** Four relationships with clothes, moving sideways as you scroll. */
export function WhoFor() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const wide = useMediaQuery('(min-width: 900px)');
  const reduce = useReducedMotion();
  const rail = wide && !reduce;
  const [distance, setDistance] = useState(0);

  useLayoutEffect(() => {
    if (!rail || !track.current) return;
    const measure = () => setDistance(Math.max(0, track.current!.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track.current);
    window.addEventListener('resize', measure);
    return () => { ro.disconnect(); window.removeEventListener('resize', measure); };
  }, [rail]);

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0.04, 0.96], [0, -distance]);

  return (
    <section id="who" ref={section} className={`who ${rail ? 'who--rail' : ''}`} style={rail ? { height: `calc(100vh + ${distance}px)` } : undefined}>
      <div className="who__stage">
        <motion.div className="who__track" ref={track} style={rail ? { x } : undefined}>
          <div className="who__intro">
            <ChapterMark id="who" />
            <h2 className="headline">Not an age group.<br /><mark>A relationship with clothes.</mark></h2>
            <p className="note"><Claim kind="assumption">Composite sketches</Claim> Hypotheses to test.</p>
          </div>
          {personas.map((p, i) => {
            return (
              <article key={p.id} className="persona">
                <Panel tone={tones[i]} slot={`persona-${p.id}`} className="persona__panel">
                  <p className="persona__quote">{p.says}</p>
                </Panel>
                <h3 className="persona__name">{p.name}</h3>
                <p className="persona__fix">{p.mirror}</p>
              </article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
