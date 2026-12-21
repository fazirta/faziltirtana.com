import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { about, awards, experience, profile, projects, stack } from './content';

const missingFromPublic = (src: string) => !existsSync(join(import.meta.dirname, '..', 'public', src));
const duplicates = (values: string[]) => values.filter((value, i) => values.indexOf(value) !== i);

describe('content', () => {
  it('points every image at a file in public/', () => {
    const images = [
      about.photo.src,
      ...experience.map((item) => item.logo),
      ...awards.items.map((award) => award.photo.src),
    ];
    expect(images.filter(missingFromPublic)).toEqual([]);
  });

  it('links to other sites over https', () => {
    const links = [...profile.socials, ...projects.flatMap((project) => project.links), ...awards.sources];
    expect(links.map((link) => link.url).filter((url) => !url.startsWith('https://'))).toEqual([]);
  });

  it('has no duplicate names where they are used as keys', () => {
    expect(duplicates(stack.groups.flatMap((group) => group.items))).toEqual([]);
    expect(duplicates(projects.map((project) => project.name))).toEqual([]);
    expect(duplicates(awards.items.map((award) => award.title))).toEqual([]);
    expect(duplicates(experience.map((item) => `${item.org}-${item.role}`))).toEqual([]);
  });
});
