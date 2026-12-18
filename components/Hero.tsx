'use client';

import { motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react';
import Image from 'next/image';
import type { MouseEvent, PointerEvent } from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { SourceLineData } from '@/data/content';
import { profile } from '@/data/content';
import { ease } from './ui';

const LENS = 175;

function SourceLine({ line }: { line: SourceLineData }) {
  if (line.c) return <div className="opacity-55">{line.c}</div>;
  if (line.p)
    return (
      <div>
        {line.p}
        <span className="opacity-55">: </span>
        <span className="font-semibold">{line.s}</span>
        <span className="opacity-55">,</span>
      </div>
    );
  return (
    <div>
      {line.k && <span className="font-semibold underline decoration-2 underline-offset-4">{line.k}</span>}
      {line.t || ' '}
    </div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const r = useMotionValue(0);
  const spring = { stiffness: 380, damping: 36, mass: 0.6 };
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);
  const sr = useSpring(r, { stiffness: 190, damping: 30 });
  const clipPath = useMotionTemplate`circle(${sr}px at ${sx}px ${sy}px)`;

  function place(clientX: number, clientY: number, jump: boolean) {
    const box = ref.current?.getBoundingClientRect();
    if (!box) return null;
    const px = clientX - box.left;
    const py = clientY - box.top;
    x.set(px);
    y.set(py);
    if (jump) {
      sx.jump(px);
      sy.jump(py);
    }
    return box;
  }

  function onPointerMove(e: PointerEvent<HTMLElement>) {
    if (open || e.pointerType === 'touch') return;
    place(e.clientX, e.clientY, r.get() === 0);
    r.set((e.target as HTMLElement).closest('a, button') ? 0 : LENS);
  }

  function onPointerLeave() {
    if (!open) r.set(0);
  }

  function toggle(e: MouseEvent<HTMLButtonElement>) {
    const button = e.currentTarget.getBoundingClientRect();
    const box = place(button.left + button.width / 2, button.top + button.height / 2, r.get() === 0);
    if (box) r.set(open ? 0 : Math.hypot(box.width, box.height));
    setOpen(!open);
  }

  const close = useCallback(() => {
    r.set(0);
    setOpen(false);
  }, [r]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    const onResize = () => {
      const box = ref.current?.getBoundingClientRect();
      if (box) r.set(Math.hypot(box.width, box.height));
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open, close, r]);

  const names = [profile.firstName, profile.lastName];

  return (
    <section
      id="top"
      ref={ref}
      aria-labelledby="hero-title"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative flex min-h-[100svh] flex-col overflow-hidden px-6 pb-16 pt-24 md:px-12 short:pb-8 short:pt-20"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center py-10 short:py-3">
        <h1
          id="hero-title"
          className="text-[clamp(4rem,23.5vw,7rem)] font-semibold leading-[0.84] tracking-[-0.055em] md:text-[clamp(4rem,min(17.5vw,27svh),15rem)] short:text-[clamp(4rem,min(16vw,22svh),15rem)]"
        >
          <span className="sr-only">{names.join(' ')}</span>
          {names.map((word, i) => (
            <span key={word} aria-hidden className="-mb-[0.06em] block overflow-hidden pb-[0.06em]">
              <motion.span
                data-reveal
                className="inline-block"
                initial={{ y: '108%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, ease, delay: 0.1 + i * 0.12 }}
              >
                {word}
                {i === names.length - 1 && (
                  <span className="ml-[0.06em] inline-block h-[0.7em] w-[0.11em] animate-blink bg-accent" />
                )}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div
          data-reveal
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.55 }}
          className="mt-8 short:mt-5"
        >
          <p className="max-w-[36rem] text-2xl leading-snug tracking-[-0.02em] text-pretty md:text-[1.75rem] short:text-2xl">
            Computer science student at the{' '}
            <span className="whitespace-nowrap">
              <Image
                src="/logos/ui.svg"
                alt=""
                width={28}
                height={28}
                className="mr-1.5 inline-block size-[1.05em] align-[-0.17em]"
              />
              <em className="serif-em">University of Indonesia</em>
            </span>
            .
          </p>
          <a
            href="#work"
            className="mt-8 inline-flex h-12 items-center gap-1.5 rounded-full bg-ink px-6 text-[15px] font-medium text-bg transition-transform hover:-translate-y-0.5 short:mt-6"
          >
            See my work <span aria-hidden>&#8595;</span>
          </a>
        </motion.div>
      </div>

      <motion.div
        aria-hidden
        style={{ clipPath }}
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden bg-accent text-on-accent"
      >
        <div className="dots absolute inset-0 opacity-[0.12]" />
        <div className="relative mx-auto flex h-full max-w-[1440px] flex-col justify-center px-6 md:px-12">
          <pre className="font-mono text-[clamp(12px,min(2.55vw,3.5svh),32px)] leading-[1.55] tracking-tight">
            {profile.source.map((line) => (
              <SourceLine
                key={`${line.k ?? ''}:${line.p ?? ''}:${line.s ?? ''}:${line.c ?? ''}:${line.t ?? ''}`}
                line={line}
              />
            ))}
          </pre>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease, delay: 1.2 }}
        className="absolute right-6 top-[5.75rem] z-20 md:right-12 md:top-1/2"
      >
        <button
          type="button"
          onClick={toggle}
          aria-pressed={open}
          className="group mt-8 flex h-11 cursor-pointer items-center gap-2 rounded-full border border-ink/15 bg-surface pl-2 pr-4 text-sm font-medium text-ink shadow-chip transition-transform hover:-translate-y-0.5 md:mt-0"
        >
          <span
            aria-hidden
            className="grid size-7 place-items-center rounded-full bg-accent font-mono text-[11px] text-on-accent transition-transform group-hover:rotate-12"
          >
            {open ? '×' : '</>'}
          </span>
          {open ? 'Close source' : 'View source'}
        </button>
      </motion.div>
    </section>
  );
}
