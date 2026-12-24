import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ChapterMark } from '../components/ChapterMark';

/** The question arrives backwards, the way text reads in a mirror, and turns to face you. */
export function Question() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const rotate = useTransform(scrollYProgress, [0.08, 0.55], [180, 0]);
  const answer = useTransform(scrollYProgress, [0.6, 0.75], [0, 1]);

  return (
    <section id="question" ref={ref} className="question">
      <div className="question__stage">
        <ChapterMark id="question" />
        <div className="question__wrap">
          <motion.h2 className="headline headline--xl question__text" style={reduce ? undefined : { rotateY: rotate }}>
            What if your mirror knew you like <mark>your algorithm does?</mark>
          </motion.h2>
        </div>
        <motion.p className="body question__answer" style={reduce ? undefined : { opacity: answer }}>
          Not what looks good. What looking good means to you.
        </motion.p>
      </div>
    </section>
  );
}
