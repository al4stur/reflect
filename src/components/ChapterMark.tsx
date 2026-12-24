import { chapter, type ChapterId } from '../content/site';

export function ChapterMark({ id }: { id: ChapterId }) {
  const c = chapter(id);
  return (
    <p className="chapter-mark">
      <span className="chapter-mark__n">{c.n}</span>
      <span className="chapter-mark__t">{c.title}</span>
    </p>
  );
}
