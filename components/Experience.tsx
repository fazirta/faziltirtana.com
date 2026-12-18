'use client';

import { AnimatePresence, motion } from 'motion/react';
import Image from 'next/image';
import { useState } from 'react';
import type { ExperienceItem } from '@/data/content';
import { experience } from '@/data/content';
import TechIcon from './TechIcon';
import { ease, Reveal, SectionTitle } from './ui';

function Row({
  item,
  id,
  open,
  last,
  onToggle,
}: {
  item: ExperienceItem;
  id: string;
  open: boolean;
  last: boolean;
  onToggle: () => void;
}) {
  return (
    <div className={`border-t border-line ${last ? 'border-b' : ''}`}>
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={id}
          className="group relative grid w-full cursor-pointer grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 px-3 py-7 text-left md:grid-cols-[180px_1fr_auto] md:px-5"
        >
          <span
            aria-hidden
            className={`absolute inset-0 origin-left rounded-xl bg-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 ${
              open ? 'scale-x-100' : 'scale-x-0'
            }`}
          />
          <span
            className={`label relative col-span-2 transition-colors md:col-span-1 ${
              open ? 'text-on-accent/70' : 'text-mute group-hover:text-on-accent/70'
            }`}
          >
            {item.period}
          </span>
          <span
            className={`relative flex items-center gap-4 transition-colors duration-300 md:gap-5 ${open ? 'text-on-accent' : 'group-hover:text-on-accent'}`}
          >
            <span className="relative size-11 shrink-0 overflow-hidden rounded-xl ring-1 ring-ink/10 md:size-14">
              <Image src={item.logo} alt="" fill sizes="56px" className="object-cover" />
            </span>
            <span>
              <span className="block text-2xl font-semibold tracking-[-0.03em] md:text-[2.1rem] md:leading-tight">
                {item.role}
              </span>
              <span
                className={`serif-em mt-1 block text-xl transition-colors md:text-2xl ${open ? 'text-on-accent/70' : 'text-mute group-hover:text-on-accent/70'}`}
              >
                {item.org}
              </span>
            </span>
          </span>
          <span
            aria-hidden
            className={`relative grid size-10 place-items-center rounded-full border text-xl transition-[transform,border-color,color] duration-500 ${
              open
                ? 'rotate-45 border-on-accent/30 text-on-accent'
                : 'border-line group-hover:border-on-accent/30 group-hover:text-on-accent'
            }`}
          >
            +
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.55, ease }}
            className="overflow-hidden"
          >
            <div className="grid gap-6 px-3 pb-10 pt-7 md:grid-cols-[180px_1fr] md:gap-x-6 md:px-5">
              <span aria-hidden className="hidden md:block" />
              <div className="md:pl-[76px]">
                <ul className="max-w-2xl list-disc space-y-2 pl-5 text-base leading-relaxed marker:text-mute">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                {item.tags.length > 0 && (
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <li
                        key={tag}
                        className="flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-[13px]"
                      >
                        <TechIcon name={tag} size={14} />
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Experience() {
  const [open, setOpen] = useState(0);
  return (
    <section id="experience" aria-labelledby="experience-title" className="px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionTitle id="experience-title">
          Where I've <em className="serif-em">worked</em>
        </SectionTitle>
        {experience.map((item, i) => (
          <Reveal key={`${item.org}-${item.role}`} delay={i * 0.06}>
            <Row
              item={item}
              id={`experience-${i}`}
              open={open === i}
              last={i === experience.length - 1}
              onToggle={() => setOpen(open === i ? -1 : i)}
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
