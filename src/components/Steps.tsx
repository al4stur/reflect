import { useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';

export interface Step {
  key: string;
  title: ReactNode;
  body?: ReactNode;
}

/**
 * A pinned scene, like Aurora's: the text and the panel stay still while you scroll,
 * and each statement blurs out as the next one blurs in. Dots show where you are.
 */
export function Steps({
  steps,
  media,
  intro,
  side = 'right',
}: {
  steps: Step[];
  media: (active: number) => ReactNode;
  intro?: ReactNode;
  side?: 'left' | 'right';
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const i = Math.min(steps.length - 1, Math.max(0, Math.floor(v * steps.length)));
    setActive((prev) => (prev === i ? prev : i));
  });

  // Jump to a step by scrolling to the middle of its slice of the section.
  const goTo = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + ((i + 0.5) / steps.length) * travel, behavior: reduce ? 'auto' : 'smooth' });
  };

  const s = steps[active];
  const swap = reduce
    ? { initial: { opacity: 1 }, animate: { opacity: 1 }, exit: { opacity: 1 } }
    : {
        initial: { opacity: 0, y: 14, filter: 'blur(10px)' },
        animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
        exit: { opacity: 0, y: -10, filter: 'blur(10px)' },
      };

  return (
    <div ref={ref} className={`steps steps--${side}`} style={{ '--n': steps.length } as CSSProperties}>
      <div className="steps__sticky">
        <div className="steps__text">
          {intro && <div className="steps__intro">{intro}</div>}
          <div className="steps__swap" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={s.key} className="step" {...swap} transition={{ duration: 0.45, ease: [0.2, 0.7, 0.1, 1] }}>
                <h3 className="headline step__title">{s.title}</h3>
                {s.body && <p className="body step__body">{s.body}</p>}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <div className="steps__media">
          {media(active)}
          <ol className="steps__dots" aria-label="Steps">
            {steps.map((st, i) => (
              <li key={st.key}>
                <button
                  className={i === active ? 'is-active' : undefined}
                  aria-current={i === active ? 'step' : undefined}
                  aria-label={`Step ${i + 1} of ${steps.length}`}
                  onClick={() => goTo(i)}
                />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
