'use client';

import { animate, motion, useInView, useMotionValue } from 'motion/react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { stack } from '@/data/content';
import TechIcon from './TechIcon';
import { Reveal, SectionTitle, useMediaQuery } from './ui';

interface Chip {
  name: string;
  group: number;
  index: number;
}

interface Target {
  x: number;
  y: number;
  r: number;
}

interface Box {
  w: number;
  h: number;
}

interface LayoutState {
  mode: 'scatter' | 'tidy';
  seed: number;
  revision: number;
}

function seededRandom(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const { groups } = stack;
const CHIP_H = 40;
const BLOCK_H = 56 + Math.max(...groups.map((g) => g.items.length)) * (CHIP_H + 10);

const columnsFor = (w: number) => (w >= 1000 ? groups.length : w >= 600 ? 3 : 2);
const tidyHeight = (w: number) => Math.ceil(groups.length / columnsFor(w)) * BLOCK_H - 26;
const heightFor = (w: number) => Math.max(500, Math.round(tidyHeight(w) + 56));

function tidyMetrics(box: Box) {
  const columns = columnsFor(box.w);
  return { columns, colW: box.w / columns, blockH: BLOCK_H, top: Math.max(14, (box.h - tidyHeight(box.w)) / 2) };
}

function tidyLayout(chips: Chip[], sizes: number[], box: Box): Target[] {
  const { columns, colW, blockH, top } = tidyMetrics(box);
  return chips.map((chip, i) => ({
    x: (chip.group % columns) * colW + (colW - sizes[i]) / 2,
    y: top + Math.floor(chip.group / columns) * blockH + 40 + chip.index * (CHIP_H + 10),
    r: 0,
  }));
}

function scatterLayout(chips: Chip[], sizes: number[], box: Box, seed: number): Target[] {
  const rand = seededRandom(seed);
  const cols = Math.max(2, Math.min(6, Math.round(box.w / 230)));
  const rows = Math.ceil(chips.length / cols);
  const cells = chips.map((_, i) => i).sort(() => rand() - 0.5);
  const cw = box.w / cols;
  const ch = (box.h - 24) / rows;
  return chips.map((_, i) => {
    const cell = cells[i];
    return {
      x: (cell % cols) * cw + rand() * Math.max(0, cw - sizes[i] - 12) + 6,
      y: Math.floor(cell / cols) * ch + rand() * Math.max(0, ch - CHIP_H) + 12,
      r: (rand() - 0.5) * 26,
    };
  });
}

function Chip({
  name,
  target,
  order,
  limits,
  visible,
  register,
}: {
  name: string;
  target: Target | null;
  order: number;
  limits: { left: number; top: number; right: number; bottom: number } | false;
  visible: boolean;
  register: (node: HTMLDivElement | null) => void;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(-80);
  const rotate = useMotionValue(0);

  useEffect(() => {
    if (!target || !visible) return;
    const options = { type: 'spring' as const, stiffness: 170, damping: 19, delay: order * 0.025 };
    const controls = [animate(x, target.x, options), animate(y, target.y, options), animate(rotate, target.r, options)];
    return () => {
      for (const control of controls) control.stop();
    };
  }, [target, visible, order, x, y, rotate]);

  return (
    <motion.div
      ref={register}
      drag
      dragConstraints={limits}
      dragElastic={0.12}
      dragTransition={{ power: 0.18, timeConstant: 180 }}
      whileDrag={{ scale: 1.1, zIndex: 20 }}
      style={{ x, y, rotate }}
      initial={{ opacity: 0 }}
      animate={{ opacity: visible && target ? 1 : 0 }}
      className="absolute left-0 top-0 flex h-10 cursor-grab touch-none select-none items-center gap-2 whitespace-nowrap rounded-full border border-ink/15 bg-surface px-4 text-sm font-medium shadow-chip active:cursor-grabbing"
    >
      <TechIcon name={name} />
      {name}
    </motion.div>
  );
}

const sameSizes = (a: number[] | null, b: number[]) => a && a.length === b.length && a.every((v, i) => v === b[i]);

function Playground() {
  const bounds = useRef<HTMLDivElement>(null);
  const nodes = useRef<(HTMLDivElement | null)[]>([]);
  const inView = useInView(bounds, { once: true, margin: '0px 0px -25% 0px' });
  const [layout, setLayout] = useState<LayoutState>({ mode: 'scatter', seed: 11, revision: 0 });
  const [box, setBox] = useState<Box | null>(null);
  const [sizes, setSizes] = useState<number[] | null>(null);

  const chips = useMemo<Chip[]>(
    () => groups.flatMap((g, group) => g.items.map((name, index) => ({ name, group, index }))),
    [],
  );

  useEffect(() => {
    const el = bounds.current;
    if (!el) return;
    const measure = () => {
      const w = el.clientWidth;
      setBox((b) => (b && b.w === w ? b : { w, h: heightFor(w) }));
      const next = nodes.current.map((n) => n?.offsetWidth ?? 120);
      setSizes((prev) => (sameSizes(prev, next) ? prev : next));
    };
    measure();
    document.fonts?.ready.then(measure);
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const targets = useMemo(() => {
    if (!box || !sizes) return null;
    if (layout.mode === 'tidy') {
      // Returning fresh target objects per revision lets dragged chips spring back on repeated Tidy Up clicks.
      return tidyLayout(chips, sizes, box).map((t) => ({ ...t }));
    }
    return scatterLayout(chips, sizes, box, layout.seed + layout.revision * 0);
  }, [chips, sizes, box, layout]);

  const register = useCallback(
    (i: number) => (node: HTMLDivElement | null) => {
      nodes.current[i] = node;
    },
    [],
  );
  const tidy = box ? tidyMetrics(box) : null;

  return (
    <>
      <div
        ref={bounds}
        aria-hidden
        style={{ height: box ? box.h : 500 }}
        className="relative isolate overflow-hidden rounded-[28px] border border-line bg-surface/50"
      >
        <div className="dots absolute inset-0 -z-10 text-ink opacity-[0.06]" />
        {groups.map((g, i) => (
          <span
            key={g.name}
            className="label pointer-events-none absolute text-center text-mute transition-opacity duration-500"
            style={
              tidy
                ? {
                    left: (i % tidy.columns) * tidy.colW,
                    width: tidy.colW,
                    top: tidy.top + 8 + Math.floor(i / tidy.columns) * tidy.blockH,
                    opacity: layout.mode === 'tidy' ? 1 : 0,
                  }
                : { opacity: 0 }
            }
          >
            {g.name}
          </span>
        ))}
        {chips.map((chip, i) => (
          <Chip
            key={chip.name}
            name={chip.name}
            order={i}
            target={targets?.[i] ?? null}
            limits={
              box && sizes
                ? { left: 0, top: 0, right: Math.max(0, box.w - sizes[i]), bottom: Math.max(0, box.h - CHIP_H) }
                : false
            }
            visible={inView}
            register={register(i)}
          />
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="label text-mute">{stack.hint}</p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setLayout((prev) => ({ mode: 'scatter', seed: prev.seed + 1, revision: prev.revision + 1 }))}
            className="h-11 cursor-pointer rounded-full border border-line bg-surface px-5 text-sm font-medium transition-colors hover:border-ink"
          >
            Shuffle
          </button>
          <button
            type="button"
            onClick={() => setLayout((prev) => ({ ...prev, mode: 'tidy', revision: prev.revision + 1 }))}
            className="h-11 cursor-pointer rounded-full bg-ink px-5 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5"
          >
            Tidy up
          </button>
        </div>
      </div>
    </>
  );
}

function GroupedList({ hidden }: { hidden: boolean }) {
  const list = (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {groups.map((g) => (
        <div key={g.name}>
          <h3 className="label text-mute">{g.name}</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {g.items.map((item) => (
              <li
                key={item}
                className="flex h-10 items-center gap-2 whitespace-nowrap rounded-full border border-ink/15 bg-surface px-4 text-sm font-medium shadow-chip"
              >
                <TechIcon name={item} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
  if (hidden) return <div className="sr-only">{list}</div>;
  return (
    <Reveal>
      <div className="relative isolate overflow-hidden rounded-[28px] border border-line bg-surface/50 p-6 md:p-8">
        <div aria-hidden className="dots absolute inset-0 -z-10 text-ink opacity-[0.06]" />
        {list}
      </div>
    </Reveal>
  );
}

export default function Stack() {
  const canPlay = useMediaQuery('(hover: hover) and (pointer: fine) and (min-width: 768px)');
  return (
    <section id="stack" aria-labelledby="stack-title" className="px-6 pb-28 md:px-12 md:pb-40">
      <div className="mx-auto max-w-6xl">
        <SectionTitle id="stack-title">
          What I <em className="serif-em">reach for</em>
        </SectionTitle>
        <GroupedList hidden={canPlay} />
        {canPlay && <Playground />}
      </div>
    </section>
  );
}
