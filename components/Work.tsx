'use client';

import type { MotionValue } from 'motion/react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import type { ProjectItem } from '@/data/content';
import { projects } from '@/data/content';
import TechIcon from './TechIcon';
import { SectionTitle, useMediaQuery } from './ui';
import Visual from './visuals';

const themes = {
  light: { card: 'bg-surface text-ink border-line', mute: 'text-mute', rule: 'border-line' },
  dark: {
    card: 'bg-night-card text-night-ink border-night-line [--focus:var(--night-ink)]',
    mute: 'text-night-mute',
    rule: 'border-night-line',
  },
  accent: {
    card: 'bg-accent text-on-accent border-transparent [--focus:var(--on-accent)]',
    mute: 'text-on-accent/70',
    rule: 'border-on-accent/15',
  },
} as const;

function Card({
  project,
  index,
  total,
  progress,
  stacked,
}: {
  project: ProjectItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
  stacked: boolean;
}) {
  const t = themes[project.theme] ?? themes.light;
  const scale = useTransform(progress, [index / total, 1], [1, 1 - (total - 1 - index) * 0.035]);
  return (
    <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:items-center lg:pt-14">
      <motion.article
        aria-labelledby={`project-${index}`}
        style={stacked ? { scale, top: (index - (total - 1) / 2) * 18 } : undefined}
        className={`relative mx-auto grid w-full max-w-6xl origin-top gap-8 rounded-[28px] border p-6 shadow-stack md:p-9 lg:h-[min(600px,calc(100svh-150px))] lg:grid-cols-[minmax(0,1.02fr)_minmax(0,1fr)] lg:gap-12 lg:p-11 ${t.card}`}
      >
        <div className="flex min-h-0 flex-col">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h3
              id={`project-${index}`}
              className="text-5xl font-semibold leading-none tracking-[-0.045em] lg:text-6xl [@media(min-width:1024px)_and_(max-height:780px)]:text-5xl"
            >
              {project.name}
            </h3>
            <span className={`label ${t.mute}`}>{project.year}</span>
          </div>
          <p className="serif-em mt-3 max-w-md text-2xl leading-tight lg:text-[1.7rem]">{project.summary}</p>
          <dl className="mt-6 lg:mt-auto">
            {project.rows.map(([term, value]) => (
              <div
                key={term}
                className={`grid gap-1 border-t py-3 sm:grid-cols-[92px_minmax(0,1fr)] sm:gap-4 [@media(min-width:1024px)_and_(max-height:780px)]:py-2 ${t.rule}`}
              >
                <dt className={`label pt-1 ${t.mute}`}>{term}</dt>
                <dd className="text-[15px] leading-relaxed">{value}</dd>
              </div>
            ))}
          </dl>
          <div className={`flex flex-wrap items-center justify-between gap-3 border-t pt-4 ${t.rule}`}>
            {project.tags.length > 0 && (
              <ul className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs ${t.rule}`}
                  >
                    <TechIcon name={tag} size={12} />
                    {tag}
                  </li>
                ))}
              </ul>
            )}
            {project.links.length > 0 && (
              <div className="flex gap-4">
                {project.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium underline decoration-1 underline-offset-4 transition-opacity hover:opacity-60"
                  >
                    {link.label} <span aria-hidden>↗</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="h-64 min-h-0 sm:aspect-[16/10] sm:h-auto lg:aspect-auto">
          <Visual name={project.visual} />
        </div>
      </motion.article>
    </div>
  );
}

export default function Work() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useMediaQuery('(prefers-reduced-motion: reduce)');
  const stacked = useMediaQuery('(min-width: 1024px)') && !reduce;
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  return (
    <section id="work" aria-labelledby="work-title" className="px-6 pt-24 md:px-12 md:pt-32">
      <div className="mx-auto max-w-6xl">
        <SectionTitle id="work-title">
          Things I've <em className="serif-em">shipped</em>
        </SectionTitle>
      </div>
      <div ref={ref} className="space-y-6 lg:space-y-0">
        {projects.map((project, i) => (
          <Card
            key={project.name}
            project={project}
            index={i}
            total={projects.length}
            progress={scrollYProgress}
            stacked={stacked}
          />
        ))}
      </div>
    </section>
  );
}
