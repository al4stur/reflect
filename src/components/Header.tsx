import { chapters, site } from '../content/site';
import { useActiveChapter } from '../hooks/useActiveChapter';

export function Header() {
  const active = useActiveChapter();
  const current = chapters.find((c) => c.id === active);
  return (
    <>
      <header className="masthead">
        <a href="#top" className="masthead__mark" aria-label={`${site.name}, back to the beginning`}>
          <span className="masthead__word">{site.name}</span>
          <span className="masthead__echo" aria-hidden="true">{site.name}</span>
        </a>
        <p className="masthead__now" aria-live="polite">
          {current ? (
            <>
              <span className="masthead__n">{current.n}</span> {current.title}
            </>
          ) : (
            <>A concept by {site.author}</>
          )}
        </p>
        <a href="#journal" className="masthead__link">Journal</a>
      </header>

      <nav className="index" aria-label="Chapters">
        <ol>
          {chapters.map((c) => (
            <li key={c.id}>
              <a href={`#${c.id}`} className={c.id === active ? 'is-active' : undefined} aria-current={c.id === active ? 'true' : undefined}>
                <span className="index__tick" aria-hidden="true" />
                <span className="index__label">
                  {c.n} {c.title}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
