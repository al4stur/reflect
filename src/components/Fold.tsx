import type { ReactNode } from 'react';

/** A tap-to-open row. Keeps detail available without putting it on screen. */
export function Fold({ title, hint, children, open }: { title: ReactNode; hint: string; children: ReactNode; open?: boolean }) {
  return (
    <details className="fold" open={open}>
      <summary>
        <span className="fold__title">{title}</span>
        <span className="fold__hint">{hint}</span>
        <span className="fold__icon" aria-hidden="true" />
      </summary>
      <div className="fold__body">{children}</div>
    </details>
  );
}
