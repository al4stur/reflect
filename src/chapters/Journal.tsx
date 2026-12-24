import { useState } from 'react';
import { journal, type JournalType } from '../content/journal';
import { ChapterMark } from '../components/ChapterMark';

const types: JournalType[] = ['Research', 'Interview', 'Design', 'Experiment', 'Prototype', 'Discovery'];
const fmt = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

export function Journal() {
  const [filter, setFilter] = useState<JournalType | 'All'>('All');
  const present = types.filter((t) => journal.some((e) => e.type === t));
  const shown = filter === 'All' ? journal : journal.filter((e) => e.type === filter);

  return (
    <section id="journal" className="chapter journal">
      <div className="statement">
        <ChapterMark id="journal" />
        <h2 className="headline headline--xl">Still <mark>reflecting.</mark></h2>
        <p className="body">Every interview, prototype and dead end, logged here.</p>
      </div>

      <div className="journal__filters" role="group" aria-label="Filter entries">
        {(['All', ...present] as const).map((t) => (
          <button key={t} aria-pressed={filter === t} onClick={() => setFilter(t)}>{t}</button>
        ))}
      </div>

      <ol className="entries">
        {shown.map((e) => (
          <li key={`${e.date}-${e.title}`} className="entry">
            <p className="entry__meta"><time dateTime={e.date}>{fmt(e.date)}</time><span>{e.type}</span></p>
            <h3 className="entry__title">{e.title}</h3>
            <div className="entry__body">
              {e.body.split('\n\n').map((para, i) => <p key={i}>{para}</p>)}
              {e.image && <img src={e.image} alt="" loading="lazy" />}
              {e.link && <p><a href={e.link.href}>{e.link.label}</a></p>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
