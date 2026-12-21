'use client';

import type { MotionValue } from 'motion/react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { AwardItem } from '@/data/content';
import { awards } from '@/data/content';
import { Reveal, SectionTitle, useMediaQuery } from './ui';

const stackRotation = [-5, 3, -2, 6];
const fanRotation = [-8, -2.5, 2.5, 8];
const fanDrop = [34, 0, 0, 34];

function Print({ award }: { award: AwardItem }) {
  return (
    <motion.div
      whileHover={{ y: -18, scale: 1.05 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="h-full rounded-xl border border-print-ink/5 bg-print p-3 pb-5 text-print-ink shadow-print"
    >
      <div className="relative aspect-square overflow-hidden rounded-lg bg-print-well">
        <Image
          src={award.photo.src}
          alt={award.photo.alt}
          fill
          sizes="240px"
          className="object-cover"
          style={{ objectPosition: award.photo.position }}
        />
      </div>
      <div className="px-1 pt-4">
        <h3 className="text-xl font-semibold tracking-[-0.03em]">{award.title}</h3>
        <p className="label mt-1.5 text-[10px] text-print-ink/60">{award.event}</p>
        <p className="serif-em mt-2 text-lg leading-tight">{award.note}</p>
      </div>
    </motion.div>
  );
}

function FanCard({
  award,
  index,
  total,
  progress,
  gap,
}: {
  award: AwardItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
  gap: number;
}) {
  const offset = index - (total - 1) / 2;
  const x = useTransform(progress, [0, 1], [0, offset * gap]);
  const y = useTransform(progress, [0, 1], [0, fanDrop[index % 4]]);
  const rotate = useTransform(progress, [0, 1], [stackRotation[index % 4], fanRotation[index % 4]]);
  return (
    <motion.li style={{ x, y, rotate }} className="absolute left-1/2 top-6 -ml-[120px] w-[240px] hover:z-10">
      <Print award={award} />
    </motion.li>
  );
}

export default function Awards() {
  const ref = useRef<HTMLDivElement>(null);
  const wide = useMediaQuery('(min-width: 1024px)');
  const [width, setWidth] = useState(1100);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'start 0.22'] });
  const spread = useSpring(scrollYProgress, { stiffness: 110, damping: 24 });
  const open = useMotionValue(1);
  const progress = useMediaQuery('(prefers-reduced-motion: reduce)') ? open : spread;
  const total = awards.items.length;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const gap = Math.min(272, (width - 260) / Math.max(1, total - 1));

  return (
    <section id="awards" aria-labelledby="awards-title" className="overflow-x-clip px-6 py-28 md:px-12 md:py-40">
      <div className="mx-auto max-w-6xl">
        <SectionTitle id="awards-title">
          A few <em className="serif-em">good days</em>
        </SectionTitle>
        <div ref={ref}>
          {wide ? (
            <ul className="relative h-[460px]">
              {awards.items.map((award, i) => (
                <FanCard key={award.title} award={award} index={i} total={total} progress={progress} gap={gap} />
              ))}
            </ul>
          ) : (
            <ul
              tabIndex={0}
              aria-label="Awards"
              className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-10 pt-5 md:mx-auto md:grid md:max-w-xl md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0"
            >
              {awards.items.map((award) => (
                <li key={award.title} className="w-[245px] shrink-0 snap-center md:w-auto">
                  <Print award={award} />
                </li>
              ))}
            </ul>
          )}
        </div>
        <Reveal>
          <p className="mt-10 max-w-2xl text-[15px] leading-relaxed text-mute lg:mt-16">
            {awards.team} Written up by{' '}
            {awards.sources.map((source, i) => (
              <span key={source.label}>
                {i > 0 && ' and '}
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-ink underline decoration-1 underline-offset-4 transition-opacity hover:opacity-60"
                >
                  {source.label} <span aria-hidden>↗</span>
                </a>
              </span>
            ))}
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
