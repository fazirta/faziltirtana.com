'use client';

import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { useSyncExternalStore } from 'react';

export const ease = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.8, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

export function SectionTitle({
  id,
  children,
  className = 'mb-12 md:mb-20',
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Reveal className={className}>
      <h2
        id={id}
        className="min-w-0 text-5xl font-semibold leading-[0.95] tracking-[-0.045em] text-balance [overflow-wrap:break-word] md:text-7xl lg:text-8xl"
      >
        {children}
      </h2>
    </Reveal>
  );
}

export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (notify) => {
      const mq = window.matchMedia(query);
      mq.addEventListener('change', notify);
      return () => mq.removeEventListener('change', notify);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}
