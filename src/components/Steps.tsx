import { useEffect, useRef, useState, type ReactNode } from 'react';

export interface Step {
  key: string;
  title: ReactNode;
  body?: ReactNode;
}

/**
 * Scroll-told scene: one short statement per screen on one side,
 * a pinned visual on the other that reacts to the active statement.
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
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.i))),
      { rootMargin: '-62% 0px -36% 0px' },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className={`steps steps--${side}`}>
      <div className="steps__media">
        <div className="steps__sticky">{media(active)}</div>
      </div>
      <div className="steps__text">
        {intro && <div className="steps__intro">{intro}</div>}
        {steps.map((s, i) => (
          <div key={s.key} data-i={i} ref={(el) => (refs.current[i] = el)} className={`step ${i === active ? 'is-active' : ''}`}>
            <h3 className="headline step__title">{s.title}</h3>
            {s.body && <p className="body step__body">{s.body}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
