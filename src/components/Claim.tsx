import type { ClaimKind } from '../content/types';

const labels: Record<ClaimKind, string> = {
  observation: 'Observation',
  assumption: 'Assumption',
  research: 'Open research',
  proposed: 'Proposed design',
  hypothetical: 'Hypothetical',
  future: 'Future ambition',
};

/** Marks how certain a statement is. The site's honesty system. */
export function Claim({ kind, children }: { kind: ClaimKind; children?: string }) {
  return <span className={`claim claim--${kind}`}>{children ?? labels[kind]}</span>;
}
