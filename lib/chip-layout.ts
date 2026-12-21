import { stack } from '@/data/content';

export interface Box {
  w: number;
  h: number;
}

export interface Target {
  x: number;
  y: number;
  r: number;
  revision: number;
}

const { groups } = stack;

export const CHIP_H = 40;
const BLOCK_H = 56 + Math.max(...groups.map((g) => g.items.length)) * (CHIP_H + 10);

export const chips = groups.flatMap((g, group) => g.items.map((name, index) => ({ name, group, index })));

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

const columnsFor = (w: number) => (w >= 1000 ? groups.length : w >= 600 ? 3 : 2);
const tidyHeight = (w: number) => Math.ceil(groups.length / columnsFor(w)) * BLOCK_H - 26;

export const heightFor = (w: number) => Math.max(500, Math.round(tidyHeight(w) + 56));

export function tidyMetrics(box: Box) {
  const columns = columnsFor(box.w);
  return { columns, colW: box.w / columns, blockH: BLOCK_H, top: Math.max(14, (box.h - tidyHeight(box.w)) / 2) };
}

export function tidyLayout(sizes: number[], box: Box, revision: number): Target[] {
  const { columns, colW, blockH, top } = tidyMetrics(box);
  return chips.map((chip, i) => ({
    x: (chip.group % columns) * colW + (colW - sizes[i]) / 2,
    y: top + Math.floor(chip.group / columns) * blockH + 40 + chip.index * (CHIP_H + 10),
    r: 0,
    revision,
  }));
}

export function scatterLayout(sizes: number[], box: Box, seed: number, revision: number): Target[] {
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
      revision,
    };
  });
}
