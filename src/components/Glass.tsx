import type { CSSProperties, ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/** A frosted card: how the mirror talks. `id` changes animate the swap. */
export function Glass({
  label = 'REFLECT',
  id,
  className = '',
  style,
  children,
}: {
  label?: string;
  id?: string | number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <div className={`glass ${className}`} style={style}>
      <p className="glass__label">{label}</p>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={id ?? 'static'}
          className="glass__body"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.3 }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
