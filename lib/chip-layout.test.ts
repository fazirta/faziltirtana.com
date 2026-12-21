import { describe, expect, it } from 'vitest';
import type { Box, Target } from './chip-layout';
import { CHIP_H, chips, heightFor, scatterLayout, tidyLayout } from './chip-layout';

const sizes = chips.map((chip) => 48 + chip.name.length * 8);
const boxFor = (w: number): Box => ({ w, h: heightFor(w) });

function outside(targets: Target[], box: Box) {
  return chips
    .filter((_, i) => {
      const { x, y } = targets[i];
      return x < 0 || y < 0 || x + sizes[i] > box.w || y + CHIP_H > box.h;
    })
    .map((chip) => chip.name);
}

function overlapping(targets: Target[]) {
  const pairs: string[] = [];
  targets.forEach((a, i) => {
    targets.slice(i + 1).forEach((b, offset) => {
      const j = i + 1 + offset;
      if (a.x < b.x + sizes[j] && b.x < a.x + sizes[i] && a.y < b.y + CHIP_H && b.y < a.y + CHIP_H) {
        pairs.push(`${chips[i].name} and ${chips[j].name}`);
      }
    });
  });
  return pairs;
}

describe.each([1152, 900, 672, 560])('in a %ipx wide playground', (width) => {
  const box = boxFor(width);

  it('tidies every chip into its column without overlaps', () => {
    const targets = tidyLayout(sizes, box, 0);
    expect(outside(targets, box)).toEqual([]);
    expect(overlapping(targets)).toEqual([]);
    expect(targets.every((target) => target.r === 0)).toBe(true);
  });

  it('scatters every chip inside the playground', () => {
    expect(outside(scatterLayout(sizes, box, 11, 0), box)).toEqual([]);
  });
});

describe('scatterLayout', () => {
  const box = boxFor(1000);

  it('gives the same layout for the same seed', () => {
    expect(scatterLayout(sizes, box, 7, 0)).toEqual(scatterLayout(sizes, box, 7, 0));
  });

  it('moves the chips somewhere else for a new seed', () => {
    expect(scatterLayout(sizes, box, 8, 0)).not.toEqual(scatterLayout(sizes, box, 7, 0));
  });
});

describe('tidyLayout', () => {
  it('stamps each tidy with its revision so dragged chips spring back', () => {
    const first = tidyLayout(sizes, boxFor(1000), 1);
    const second = tidyLayout(sizes, boxFor(1000), 2);
    expect(second.map(({ x, y }) => ({ x, y }))).toEqual(first.map(({ x, y }) => ({ x, y })));
    expect(second.every((target) => target.revision === 2)).toBe(true);
  });
});

describe('heightFor', () => {
  it('keeps the playground at least 500px tall', () => {
    expect(heightFor(1152)).toBeGreaterThanOrEqual(500);
    expect(heightFor(672)).toBeGreaterThanOrEqual(500);
  });
});
