'use client';

import type { MotionValue } from 'motion/react';
import { motion, useScroll, useTransform } from 'motion/react';
import Image from 'next/image';
import type { ReactNode } from 'react';
import { useRef } from 'react';
import type { AboutPart } from '@/data/content';
import { about } from '@/data/content';
import { Reveal, useMediaQuery } from './ui';

interface TokenWord {
  id: string;
  text: string;
  from: number;
  to: number;
}

interface TokenGroup {
  id: string;
  text: string;
  mark: boolean;
  start: number;
  end: number;
  words: TokenWord[];
}

function tokenize(parts: AboutPart[]): TokenGroup[] {
  const groups = parts.map((part) => {
    const text = typeof part === 'string' ? part : part.mark;
    return { text, mark: typeof part !== 'string', words: text.match(/\s*\S+\s*/g) ?? [] };
  });
  const total = groups.reduce((n, g) => n + g.words.length, 0);
  let i = 0;
  return groups.map((g, gi) => ({
    ...g,
    id: `group-${gi}`,
    start: i / total,
    words: g.words.map((text, wi) => ({ id: `word-${gi}-${wi}`, text, from: i / total, to: ++i / total })),
    end: i / total,
  }));
}

const groups = tokenize(about.paragraph);
const MARKER = '0.42em';

function Word({
  progress,
  from,
  to,
  children,
}: {
  progress: MotionValue<number>;
  from: number;
  to: number;
  children: ReactNode;
}) {
  const opacity = useTransform(progress, [from, to], [0.13, 1]);
  return (
    <motion.span data-reveal style={{ opacity }}>
      {children}
    </motion.span>
  );
}

function Group({ group, progress }: { group: TokenGroup; progress: MotionValue<number> }) {
  const size = useTransform(progress, [group.start, group.end], [`0% ${MARKER}`, `100% ${MARKER}`]);
  const words = group.words.map((w) => (
    <Word key={w.id} progress={progress} from={w.from} to={w.to}>
      {w.text}
    </Word>
  ));
  if (!group.mark) return <>{words}</>;
  return (
    <motion.span data-marker style={{ backgroundSize: size }} className="marker">
      {words}
    </motion.span>
  );
}

function Portrait() {
  return (
    <Reveal className="mx-auto w-full max-w-[300px] lg:mt-3">
      <motion.figure
        initial={{ rotate: 3 }}
        whileHover={{ rotate: 0, scale: 1.02 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="relative rounded-2xl border border-line bg-surface p-3 shadow-float"
      >
        <span aria-hidden className="absolute -top-3 left-1/2 z-10 h-7 w-24 -translate-x-1/2 -rotate-3 bg-accent/80" />
        <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-bg">
          <Image src={about.photo.src} alt={about.photo.alt} fill sizes="276px" className="object-cover" />
        </div>
        <figcaption className="label px-1 pb-1 pt-3 text-mute">{about.caption}</figcaption>
      </motion.figure>
    </Reveal>
  );
}

export default function About() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useMediaQuery('(prefers-reduced-motion: reduce)');
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.82', 'end 0.48'] });

  return (
    <section id="about" aria-labelledby="about-title" className="px-6 py-28 md:px-12 md:py-44">
      <h2 id="about-title" className="sr-only">
        About
      </h2>
      <div className="mx-auto grid max-w-6xl items-start gap-16 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-24">
        <p ref={ref} className="text-[clamp(1.9rem,4.1vw,3.6rem)] font-medium leading-[1.18] tracking-[-0.03em]">
          {reduce
            ? groups.map((g) =>
                g.mark ? (
                  <span key={g.id} className="marker" style={{ backgroundSize: `100% ${MARKER}` }}>
                    {g.text}
                  </span>
                ) : (
                  g.text
                ),
              )
            : groups.map((g) => <Group key={g.id} group={g} progress={scrollYProgress} />)}
        </p>
        <Portrait />
      </div>
    </section>
  );
}
