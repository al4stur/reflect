import type { ElementType, ReactNode } from 'react';

/** A headline with its reflection beneath, like text on glass. Use sparingly. */
export function Reflected({ as: Tag = 'h2', className = '', children }: { as?: ElementType; className?: string; children: ReactNode }) {
  return (
    <div className={`reflected ${className}`}>
      <Tag className="reflected__text">{children}</Tag>
      <div className="reflected__echo" aria-hidden="true">
        <span>{children}</span>
      </div>
    </div>
  );
}
