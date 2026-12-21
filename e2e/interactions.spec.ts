import type { Locator, Page } from '@playwright/test';
import { experience, profile, stack } from '@/data/content';
import { expect, test } from './fixtures';

function lensRadius(page: Page) {
  return page
    .locator('#top > [aria-hidden="true"]')
    .evaluate((lens) => Number.parseFloat(getComputedStyle(lens).clipPath.match(/circle\(([\d.]+)px/)?.[1] ?? '0'));
}

type Point = { x: number; y: number } | null;

const distance = (a: Point, b: Point) => Math.hypot((a?.x ?? 0) - (b?.x ?? 0), (a?.y ?? 0) - (b?.y ?? 0));

async function settle(locator: Locator) {
  let previous = await locator.boundingBox();
  await expect
    .poll(
      async () => {
        const current = await locator.boundingBox();
        const moved = distance(current, previous);
        previous = current;
        return moved;
      },
      { intervals: [200] },
    )
    .toBeLessThan(0.5);
  const box = await locator.boundingBox();
  if (!box) throw new Error('The chip is not on the page');
  return box;
}

test('remembers dark mode on the next visit', async ({ page }) => {
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Dark mode' });
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

  await page.reload({ waitUntil: 'domcontentloaded' });
  expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe('dark');
  await expect(page.getByRole('button', { name: 'Dark mode' })).toHaveAttribute('aria-pressed', 'true');
});

test('view source covers the hero with code until Escape', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'View source' }).click();
  await expect(page.getByRole('button', { name: 'Close source' })).toHaveAttribute('aria-pressed', 'true');

  const diagonal = await page.locator('#top').evaluate((hero) => Math.hypot(hero.clientWidth, hero.clientHeight));
  await expect.poll(() => lensRadius(page)).toBeGreaterThan(diagonal * 0.95);

  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'View source' })).toHaveAttribute('aria-pressed', 'false');
  await expect.poll(() => lensRadius(page)).toBeLessThan(1);
});

test('opens one experience at a time', async ({ page }) => {
  await page.goto('/');
  const rows = page.getByRole('region', { name: "Where I've worked" }).getByRole('button');
  await expect(rows).toHaveCount(experience.length);
  await expect(rows.first()).toHaveAttribute('aria-expanded', 'true');

  await rows.nth(1).click();
  await expect(rows.nth(1)).toHaveAttribute('aria-expanded', 'true');
  await expect(rows.first()).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('#experience-1')).toContainText(experience[1].points[0]);
});

test('copies the email address', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/');
  await page.getByRole('button', { name: `${profile.email} Copy` }).click();

  await expect(page.getByRole('status')).toHaveText('Email address copied');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(profile.email);
});

test.describe('tech stack', () => {
  const items = stack.groups.flatMap((group) => group.items);

  test('lists everything on touch screens', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'The list replaces the playground on touch screens');
    await page.goto('/');

    await expect(page.getByRole('region', { name: 'What I reach for' }).getByRole('listitem')).toHaveCount(
      items.length,
    );
  });

  test('tidy up brings a dragged chip back to its place', async ({ page, isMobile }) => {
    test.skip(isMobile, 'The playground needs a mouse');
    await page.goto('/');
    const section = page.getByRole('region', { name: 'What I reach for' });
    const tidyUp = section.getByRole('button', { name: 'Tidy up' });
    const chip = section.locator('[aria-hidden="true"]').getByText(items[0], { exact: true });

    const start = await chip.boundingBox();
    await tidyUp.click();
    await expect.poll(async () => distance(await chip.boundingBox(), start)).toBeGreaterThan(20);
    const home = await settle(chip);

    await page.mouse.move(home.x + home.width / 2, home.y + home.height / 2);
    await page.mouse.down();
    await page.mouse.move(home.x + home.width / 2 + 200, home.y + home.height / 2 + 120, { steps: 10 });
    await page.mouse.up();
    expect(distance(await settle(chip), home)).toBeGreaterThan(50);

    await tidyUp.click();
    await expect.poll(async () => distance(await chip.boundingBox(), home)).toBeLessThan(2);
  });
});
